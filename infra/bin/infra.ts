#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import {DocsStack} from '../lib/docs-stack';

const app = new cdk.App();

// All settings live in cdk.json under "context" -> "docs".
// One-off override from the CLI: -c 'docs={"domainName":"docs.example.com", ...}' (replaces the whole object).
const rawCfg = app.node.tryGetContext('docs') ?? {};
const cfg = (typeof rawCfg === 'string' ? JSON.parse(rawCfg) : rawCfg) as Record<string, unknown>;
const str = (k: string) => (typeof cfg[k] === 'string' && cfg[k] !== '' ? (cfg[k] as string) : undefined);
const bool = (k: string) => (typeof cfg[k] === 'boolean' ? (cfg[k] as boolean) : undefined);
const num = (k: string) => (typeof cfg[k] === 'number' ? (cfg[k] as number) : undefined);

new DocsStack(app, str('stackName') ?? 'UnguessDocs', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: str('region') ?? process.env.CDK_DEFAULT_REGION ?? 'eu-west-1',
  },
  domainName: str('domainName'),
  hostedZoneName: str('hostedZoneName'),
  certificateArn: str('certificateArn'),
  vpcId: str('vpcId'),
  albListenerArn: str('albListenerArn'),
  albSecurityGroupId: str('albSecurityGroupId'),
  albDnsName: str('albDnsName'),
  albCanonicalHostedZoneId: str('albCanonicalHostedZoneId'),
  listenerRulePriority: num('listenerRulePriority'),
  spot: bool('spot'),
  cpu: num('cpu'),
  memoryMiB: num('memoryMiB'),
  githubRepo: str('githubRepo') ?? 'AppQuality/unguess-docs',
  githubBranch: str('githubBranch') ?? 'master',
  createDeployRole: bool('createDeployRole'),
  githubOidcProviderArn: str('githubOidcProviderArn'),
  oauthClientIdParam: str('oauthClientIdParam') ?? '/unguess-docs/github-oauth-client-id',
  oauthClientSecretParam: str('oauthClientSecretParam') ?? '/unguess-docs/github-oauth-client-secret',
  oauthAllowedUsers: str('oauthAllowedUsers'),
  tags: {project: 'unguess-docs'},
});
