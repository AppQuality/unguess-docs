# UNGUESS Docs

Support center di UNGUESS: sito [Docusaurus 3.10](https://docusaurus.io) (en/it) con editor
web degli articoli su **`/admin`** ([Sveltia CMS](https://sveltiacms.app), open source,
compatibile con la config di Decap/Netlify CMS). Ogni salvataggio dall'admin è un commit su
GitHub; la GitHub Action ricostruisce l'immagine e la pubblica su **ECS Fargate** via CDK.

```
.
├── docs/                                   articoli EN (lingua di default)
├── i18n/it/docusaurus-plugin-content-docs/ articoli IT
├── static/admin/                           CMS: index.html + config.yml
├── static/img/uploads/                     immagini caricate dal CMS
├── src/css/custom.css                      tema UNGUESS
├── server/server.mjs                       server di produzione (statico + OAuth GitHub), zero dipendenze
├── Dockerfile
└── infra/                                  AWS CDK (ECS Fargate)
```

## Sviluppo locale

```bash
npm install          # copia anche il bundle del CMS in static/admin (postinstall)
npm start            # http://localhost:3000 (solo EN; `npm start -- --locale it` per IT)
npm run build && npm run start:server   # build di produzione servita dal server Node su :8080
```

Editor in locale: apri `http://localhost:3000/admin/` con Chrome/Edge e scegli
**Work with Local Repository** (seleziona la cartella del repo). Nessun login necessario,
le modifiche vengono scritte direttamente sui file; poi fai commit tu.

## Come funziona `/admin`

- Collezioni **Docs (English)** → `docs/` e **Docs (Italiano)** → `i18n/it/.../current/`, con
  sottocartelle (la sidebar di Docusaurus è autogenerata dalle cartelle).
- Frontmatter gestito: `title`, `sidebar_label`, `sidebar_position`, `description`, `slug`.
- Gli admonition di Docusaurus (`:::tip Titolo … :::`) sono un blocco dedicato nell'editor
  visuale, così non vengono "rotti" al salvataggio.
- I `.md` sono compilati come CommonMark (`markdown.format: 'detect'`): un `{` o `<` scritto
  dall'editor non rompe la build. Per JSX usare file `.mdx` (modificabili solo da codice).
- Login: **Sign in with GitHub** (OAuth gestito da `server/server.mjs` su `/oauth/*`) oppure con
  un Personal Access Token. Può scrivere solo chi ha permessi di push sul repo; con
  `oauthAllowedUsers` si può restringere ulteriormente.

## Setup (una tantum)

### 1. GitHub OAuth App

GitHub → Settings → Developer settings → OAuth Apps → *New* (meglio sotto l'org AppQuality):

| Campo | Valore |
| --- | --- |
| Homepage URL | `https://docs.unguess.io` |
| Authorization callback URL | `https://docs.unguess.io/oauth/callback` |

### 2. Credenziali in SSM Parameter Store (gratis, a differenza di Secrets Manager)

```bash
aws ssm put-parameter --region eu-west-1 --name /unguess-docs/github-oauth-client-id \
  --type String --value <CLIENT_ID>
aws ssm put-parameter --region eu-west-1 --name /unguess-docs/github-oauth-client-secret \
  --type SecureString --value <CLIENT_SECRET>
```

### 3. Configurazione CDK

Tutto in `infra/cdk.json` → `context.docs`:

| Chiave | Note |
| --- | --- |
| `domainName` | es. `docs.unguess.io`. Vuoto = solo HTTP sul DNS dell'ALB (utile per un primo test) |
| `hostedZoneName` | zona Route 53 (es. `unguess.io`): crea record alias e certificato ACM |
| `certificateArn` | in alternativa, certificato ACM esistente nella stessa region |
| `vpcId` | riusa una VPC esistente (subnet pubbliche). Vuoto = VPC nuova **senza NAT** |
| `albListenerArn`, `albSecurityGroupId` (+ `albDnsName`, `albCanonicalHostedZoneId` per il DNS) | riusa il listener HTTPS di un ALB esistente con una regola host-header → **~25 $/mese in meno** |
| `spot` | `true` (default) Fargate Spot; `false` on-demand |
| `cpu` / `memoryMiB` | default 256 / 512 (x86_64) |
| `githubRepo`, `githubBranch` | repo usato da CMS, link "Edit this page" e ruolo di deploy |
| `githubOidcProviderArn` | se l'account ha già il provider OIDC di GitHub (ce n'è uno solo per account) |
| `oauthAllowedUsers` | opzionale, login GitHub ammessi all'admin (separati da virgola) |

Ricorda di aggiornare anche `backend.repo` / `branch` in `static/admin/config.yml`.

### 4. Primo deploy (dal tuo computer, serve Docker)

```bash
cd infra
npm ci
npx cdk bootstrap        # solo la prima volta per account/region
npx cdk deploy
```

Gli output includono `SiteUrl`, `AdminUrl` e `GithubDeployRoleArn`.

### 5. Deploy automatico

Nel repo GitHub → Settings → Variables → Actions:

- `AWS_DEPLOY_ROLE_ARN` = output `GithubDeployRoleArn`
- `AWS_REGION` = `eu-west-1` (opzionale)

Da qui ogni push su `master` (anche dal CMS) esegue `cdk deploy` su un runner GitHub (`ubuntu-latest`).
Deploy rolling senza downtime, con rollback automatico se il nuovo task non diventa healthy.

## Costi (indicativi, eu-west-1, traffico basso)

| Voce | ALB dedicato | ALB condiviso |
| --- | --- | --- |
| Application Load Balancer | ~19 $ | – |
| IPv4 pubblici (2 ALB + 1 task) | ~11 $ | ~3,7 $ |
| Fargate Spot x86 0.25 vCPU / 0.5 GB, 1 task | ~2–3 $ | ~2–3 $ |
| CloudWatch Logs (7 gg), ECR, SSM | < 1 $ | < 1 $ |
| **Totale** | **~33 $/mese** | **~7 $/mese** |

Scelte fatte per contenere i costi: nessun NAT Gateway (~35 $/mese risparmiati) né VPC
endpoint, task con IP pubblico ma raggiungibile solo dall'ALB, Spot, Container
Insights spento, log a 7 giorni, parametri SSM invece di Secrets Manager, asset
precompressi (CPU minima). Con un solo task Spot un'interruzione può causare 1–2 minuti di
indisponibilità: se non è accettabile metti `spot: false` (~+5 $/mese).

Le immagini dei deploy precedenti restano nel repo ECR di bootstrap CDK: ogni tanto
`npx cdk gc --unstable=gc` le ripulisce.
