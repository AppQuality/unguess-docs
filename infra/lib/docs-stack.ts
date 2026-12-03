import * as path from 'node:path';
import * as cdk from 'aws-cdk-lib/core';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as ecrAssets from 'aws-cdk-lib/aws-ecr-assets';
import * as ecs from 'aws-cdk-lib/aws-ecs';
import * as elbv2 from 'aws-cdk-lib/aws-elasticloadbalancingv2';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as logs from 'aws-cdk-lib/aws-logs';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';
import * as ssm from 'aws-cdk-lib/aws-ssm';
import {Construct} from 'constructs';

export interface DocsStackProps extends cdk.StackProps {
  /** Public host name, e.g. docs.unguess.io. Without it the site is served over plain HTTP on the ALB DNS name. */
  readonly domainName?: string;
  /** Route 53 zone for domainName (e.g. unguess.io): creates the alias record and, if needed, the certificate. */
  readonly hostedZoneName?: string;
  /** Existing ACM certificate (same region) for domainName. */
  readonly certificateArn?: string;

  /** Reuse an existing VPC (its public subnets). Default: a new VPC without NAT gateways. */
  readonly vpcId?: string;

  /**
   * Reuse an existing ALB HTTPS listener (saves ~18 $/month + 2 public IPs).
   * Requires vpcId, albSecurityGroupId and domainName (host-header rule).
   */
  readonly albListenerArn?: string;
  readonly albSecurityGroupId?: string;
  readonly albDnsName?: string;
  readonly albCanonicalHostedZoneId?: string;
  readonly listenerRulePriority?: number;

  /** Fargate Spot (~70% cheaper, rare short interruptions). Default true. */
  readonly spot?: boolean;
  readonly cpu?: number;
  readonly memoryMiB?: number;

  /** GitHub repo "owner/name" hosting the docs (CMS + editUrl + CI role). */
  readonly githubRepo: string;
  readonly githubBranch: string;
  /** Create an IAM role that GitHub Actions (OIDC) can assume to run `cdk deploy`. */
  readonly createDeployRole?: boolean;
  /** Existing GitHub OIDC provider ARN (there can be only one per account). If absent, one is created. */
  readonly githubOidcProviderArn?: string;

  /** SSM parameter names holding the GitHub OAuth App credentials. */
  readonly oauthClientIdParam: string;
  readonly oauthClientSecretParam: string;
  /** Optional comma separated GitHub logins allowed to sign in to /admin. */
  readonly oauthAllowedUsers?: string;
}

export class DocsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: DocsStackProps) {
    super(scope, id, props);

    const reuseAlb = Boolean(props.albListenerArn);
    if (reuseAlb && (!props.vpcId || !props.albSecurityGroupId || !props.domainName)) {
      throw new Error('albListenerArn requires vpcId, albSecurityGroupId and domainName');
    }
    const useHttps = Boolean(props.domainName && (props.certificateArn || props.hostedZoneName || reuseAlb));
    if (props.domainName && !useHttps) {
      throw new Error(`domainName "${props.domainName}" needs certificateArn or hostedZoneName (or a shared ALB listener)`);
    }
    const publicUrl = useHttps ? `https://${props.domainName}` : undefined;

    // --- Network: public subnets only, no NAT gateway (the main cost trap) ----
    const vpc = props.vpcId
      ? ec2.Vpc.fromLookup(this, 'Vpc', {vpcId: props.vpcId})
      : new ec2.Vpc(this, 'Vpc', {
          maxAzs: 2, // an ALB needs two AZs
          natGateways: 0,
          subnetConfiguration: [{name: 'public', subnetType: ec2.SubnetType.PUBLIC, cidrMask: 24}],
        });

    // --- Cluster ------------------------------------------------------------
    const cluster = new ecs.Cluster(this, 'Cluster', {
      vpc,
      enableFargateCapacityProviders: true,
      containerInsightsV2: ecs.ContainerInsights.DISABLED,
    });

    // --- Task -----------------------------------------------------------------
    const taskDef = new ecs.FargateTaskDefinition(this, 'TaskDef', {
      cpu: props.cpu ?? 256,
      memoryLimitMiB: props.memoryMiB ?? 512,
      runtimePlatform: {
        cpuArchitecture: ecs.CpuArchitecture.X86_64, // x86: image builds natively on dev machines and CI
        operatingSystemFamily: ecs.OperatingSystemFamily.LINUX,
      },
    });

    const logGroup = new logs.LogGroup(this, 'Logs', {
      retention: logs.RetentionDays.ONE_WEEK,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // SSM Parameter Store (standard tier) is free, unlike Secrets Manager.
    const clientId = ssm.StringParameter.fromStringParameterName(this, 'OAuthClientId', props.oauthClientIdParam);
    const clientSecret = ssm.StringParameter.fromSecureStringParameterAttributes(this, 'OAuthClientSecret', {
      parameterName: props.oauthClientSecretParam,
    });

    const image = ecs.ContainerImage.fromAsset(path.join(__dirname, '..', '..'), {
      platform: ecrAssets.Platform.LINUX_AMD64,
      exclude: ['infra', 'node_modules', 'build', '.docusaurus', '.git'],
      buildArgs: {
        SITE_URL: publicUrl ?? 'http://localhost',
        GITHUB_REPO: props.githubRepo,
        GITHUB_BRANCH: props.githubBranch,
      },
    });

    taskDef.addContainer('web', {
      image,
      portMappings: [{containerPort: 8080}],
      logging: ecs.LogDrivers.awsLogs({logGroup, streamPrefix: 'web'}),
      environment: {
        PORT: '8080',
        ...(publicUrl ? {PUBLIC_URL: publicUrl} : {}),
        OAUTH_ALLOWED_USERS: props.oauthAllowedUsers ?? '',
      },
      secrets: {
        GITHUB_CLIENT_ID: ecs.Secret.fromSsmParameter(clientId),
        GITHUB_CLIENT_SECRET: ecs.Secret.fromSsmParameter(clientSecret),
      },
      healthCheck: {
        command: ['CMD-SHELL', 'wget -qO- http://127.0.0.1:8080/healthz || exit 1'],
        interval: cdk.Duration.seconds(30),
        timeout: cdk.Duration.seconds(5),
        startPeriod: cdk.Duration.seconds(10),
      },
    });

    // --- Service ----------------------------------------------------------------
    const serviceSg = new ec2.SecurityGroup(this, 'ServiceSg', {vpc, description: 'unguess-docs tasks'});

    const service = new ecs.FargateService(this, 'Service', {
      cluster,
      taskDefinition: taskDef,
      desiredCount: 1,
      // Public IP instead of NAT/VPC endpoints: cheapest way to reach ECR, SSM and logs.
      assignPublicIp: true,
      vpcSubnets: {subnetType: ec2.SubnetType.PUBLIC},
      securityGroups: [serviceSg],
      capacityProviderStrategies:
        props.spot === false
          ? [{capacityProvider: 'FARGATE', weight: 1}]
          : [{capacityProvider: 'FARGATE_SPOT', weight: 1}],
      // Rolling deploy without downtime: start the new task before stopping the old one.
      minHealthyPercent: 100,
      maxHealthyPercent: 200,
      circuitBreaker: {enable: true, rollback: true},
      healthCheckGracePeriod: cdk.Duration.seconds(30),
    });

    const targetProps: elbv2.AddApplicationTargetsProps = {
      port: 8080,
      protocol: elbv2.ApplicationProtocol.HTTP,
      targets: [service],
      deregistrationDelay: cdk.Duration.seconds(10),
      healthCheck: {
        path: '/healthz',
        interval: cdk.Duration.seconds(15),
        healthyThresholdCount: 2,
        unhealthyThresholdCount: 3,
      },
    };

    // --- Load balancer ----------------------------------------------------------
    let albDnsName: string;
    let albZoneId: string;

    if (reuseAlb) {
      const albSg = ec2.SecurityGroup.fromSecurityGroupId(this, 'AlbSg', props.albSecurityGroupId!);
      const listener = elbv2.ApplicationListener.fromApplicationListenerAttributes(this, 'Listener', {
        listenerArn: props.albListenerArn!,
        securityGroup: albSg,
      });
      serviceSg.addIngressRule(albSg, ec2.Port.tcp(8080), 'From shared ALB');
      const targetGroup = new elbv2.ApplicationTargetGroup(this, 'DocsTargetGroup', {
        vpc,
        port: targetProps.port,
        protocol: targetProps.protocol,
        targets: targetProps.targets,
        deregistrationDelay: targetProps.deregistrationDelay,
        healthCheck: targetProps.healthCheck,
      });
      listener.addTargetGroups('Docs', {
        targetGroups: [targetGroup],
        priority: props.listenerRulePriority ?? 100,
        conditions: [elbv2.ListenerCondition.hostHeaders([props.domainName!])],
      });
      albDnsName = props.albDnsName ?? '';
      albZoneId = props.albCanonicalHostedZoneId ?? '';
    } else {
      const alb = new elbv2.ApplicationLoadBalancer(this, 'Alb', {
        vpc,
        internetFacing: true,
        vpcSubnets: {subnetType: ec2.SubnetType.PUBLIC, onePerAz: true}, // an ALB takes at most one subnet per AZ
      });
      serviceSg.addIngressRule(alb.connections.securityGroups[0], ec2.Port.tcp(8080), 'From ALB');

      if (useHttps) {
        const certificate = props.certificateArn
          ? acm.Certificate.fromCertificateArn(this, 'Cert', props.certificateArn)
          : new acm.Certificate(this, 'Cert', {
              domainName: props.domainName!,
              validation: acm.CertificateValidation.fromDns(
                route53.HostedZone.fromLookup(this, 'ZoneForCert', {domainName: props.hostedZoneName!}),
              ),
            });
        alb.addRedirect({sourcePort: 80, targetPort: 443});
        const https = alb.addListener('Https', {
          port: 443,
          certificates: [certificate],
          sslPolicy: elbv2.SslPolicy.RECOMMENDED_TLS,
        });
        https.addTargets('Docs', targetProps);
      } else {
        alb.addListener('Http', {port: 80}).addTargets('Docs', targetProps);
      }
      albDnsName = alb.loadBalancerDnsName;
      if (!publicUrl) {
        // HTTP-only (no domain yet): the OAuth callback goes to the ALB DNS name.
        taskDef.defaultContainer!.addEnvironment('PUBLIC_URL', `http://${alb.loadBalancerDnsName}`);
      }
      albZoneId = alb.loadBalancerCanonicalHostedZoneId;
      new cdk.CfnOutput(this, 'AlbDnsName', {value: alb.loadBalancerDnsName});
    }

    // --- DNS ------------------------------------------------------------------
    if (props.domainName && props.hostedZoneName && albDnsName && albZoneId) {
      const zone = route53.HostedZone.fromLookup(this, 'Zone', {domainName: props.hostedZoneName});
      new route53.ARecord(this, 'Alias', {
        zone,
        recordName: props.domainName,
        target: route53.RecordTarget.fromAlias({
          bind: () => ({dnsName: albDnsName, hostedZoneId: albZoneId}),
        } satisfies route53.IAliasRecordTarget),
      });
    }

    // --- GitHub Actions deploy role (OIDC, no long-lived keys) -----------------
    if (props.createDeployRole !== false) {
      const provider = props.githubOidcProviderArn
        ? iam.OidcProviderNative.fromOidcProviderArn(this, 'GithubOidc', props.githubOidcProviderArn)
        : new iam.OidcProviderNative(this, 'GithubOidc', {
            url: 'https://token.actions.githubusercontent.com',
            clientIds: ['sts.amazonaws.com'],
          });

      const role = new iam.Role(this, 'GithubDeployRole', {
        description: `cdk deploy from ${props.githubRepo}@${props.githubBranch}`,
        maxSessionDuration: cdk.Duration.hours(1),
        assumedBy: new iam.WebIdentityPrincipal(provider.oidcProviderArn, {
          StringEquals: {'token.actions.githubusercontent.com:aud': 'sts.amazonaws.com'},
          StringLike: {
            'token.actions.githubusercontent.com:sub': `repo:${props.githubRepo}:ref:refs/heads/${props.githubBranch}`,
          },
        }),
      });
      // `cdk deploy` only needs to assume the bootstrap roles.
      role.addToPolicy(
        new iam.PolicyStatement({
          actions: ['sts:AssumeRole'],
          resources: [`arn:${this.partition}:iam::${this.account}:role/cdk-*`],
        }),
      );
      new cdk.CfnOutput(this, 'GithubDeployRoleArn', {value: role.roleArn});
    }

    new cdk.CfnOutput(this, 'SiteUrl', {value: publicUrl ?? `http://${albDnsName}`});
    new cdk.CfnOutput(this, 'AdminUrl', {value: `${publicUrl ?? `http://${albDnsName}`}/admin/`});
    new cdk.CfnOutput(this, 'LogGroupName', {value: logGroup.logGroupName});
  }
}
