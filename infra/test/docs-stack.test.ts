import * as cdk from 'aws-cdk-lib/core';
import {Match, Template} from 'aws-cdk-lib/assertions';
import {DocsStack} from '../lib/docs-stack';

const base = {
  env: {account: '111111111111', region: 'eu-west-1'},
  githubRepo: 'AppQuality/unguess-docs',
  githubBranch: 'master',
  oauthClientIdParam: '/unguess-docs/github-oauth-client-id',
  oauthClientSecretParam: '/unguess-docs/github-oauth-client-secret',
};

test('cost guards: no NAT, Spot, small task, short log retention', () => {
  const app = new cdk.App();
  const stack = new DocsStack(app, 'T1', {...base, domainName: 'docs.example.com', certificateArn: 'arn:aws:acm:eu-west-1:111111111111:certificate/x'});
  const t = Template.fromStack(stack);
  t.resourceCountIs('AWS::EC2::NatGateway', 0);
  t.resourceCountIs('AWS::ElasticLoadBalancingV2::LoadBalancer', 1);
  t.hasResourceProperties('AWS::ECS::Service', {
    DesiredCount: 1,
    CapacityProviderStrategy: [Match.objectLike({CapacityProvider: 'FARGATE_SPOT'})],
  });
  t.hasResourceProperties('AWS::ECS::TaskDefinition', {
    Cpu: '256',
    Memory: '512',
    RuntimePlatform: {CpuArchitecture: 'X86_64', OperatingSystemFamily: 'LINUX'},
  });
  t.hasResourceProperties('AWS::Logs::LogGroup', {RetentionInDays: 7});
  t.hasResourceProperties('AWS::ElasticLoadBalancingV2::Listener', {Port: 443, Protocol: 'HTTPS'});
});

test('shared ALB mode creates no load balancer, only a host-header rule', () => {
  const app = new cdk.App();
  const stack = new DocsStack(app, 'T2', {
    ...base,
    domainName: 'docs.example.com',
    albListenerArn: 'arn:aws:elasticloadbalancing:eu-west-1:111111111111:listener/app/shared/abc/def',
    albSecurityGroupId: 'sg-123',
    vpcId: 'vpc-123',
  });
  const t = Template.fromStack(stack);
  t.resourceCountIs('AWS::ElasticLoadBalancingV2::LoadBalancer', 0);
  t.hasResourceProperties('AWS::ElasticLoadBalancingV2::ListenerRule', {
    Conditions: [Match.objectLike({Field: 'host-header'})],
  });
});
