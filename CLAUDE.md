# CLAUDE.md

Support center UNGUESS (`docs.unguess.io`): sito **Docusaurus 3.10** bilingue (EN default, IT),
editor web su `/admin` con **Sveltia CMS**, servito da un server Node senza dipendenze in un
container su **ECS Fargate** (AWS CDK). Setup, costi e config CDK sono descritti in `README.md`.

## Mappa

| Percorso | Cosa |
| --- | --- |
| `docs/` | articoli EN. Sidebar autogenerata dalle cartelle (`sidebars.ts`), ordine via `sidebar_position` / `_category_.json` |
| `i18n/it/docusaurus-plugin-content-docs/current/` | articoli IT, stessa struttura di `docs/` |
| `docusaurus.config.ts` | config sito. `SITE_URL`, `GITHUB_REPO`, `GITHUB_BRANCH` sovrascrivibili via env (build arg Docker) |
| `src/css/custom.css` | tema UNGUESS |
| `static/admin/` | CMS: `config.yml` (collezioni, campi) + `index.html` (init manuale, componente admonition) |
| `static/img/uploads/` | media caricati dal CMS |
| `scripts/copy-cms.mjs` | `postinstall`: copia il bundle Sveltia da `node_modules` in `static/admin` (gitignored) |
| `server/server.mjs` | server di produzione: statici da `build/`, `/healthz`, OAuth GitHub su `/oauth/*` per il CMS |
| `server/precompress.mjs` | genera `.br` / `.gz` accanto agli asset di `build/` |
| `Dockerfile` | build Docusaurus + runtime `node:22-alpine` (solo `build/` e `server.mjs`) |
| `infra/` | progetto CDK separato (proprio `package.json`). Stack in `infra/lib/docs-stack.ts`, config in `infra/cdk.json` → `context.docs` |
| `.github/workflows/` | `ci.yml` su PR (typecheck + build, tsc + jest infra); `deploy.yml` su push a `master` → `cdk deploy` |

## Comandi

```bash
npm install                      # anche copia CMS (postinstall)
npm start                        # dev server :3000, solo EN
npm start -- --locale it         # dev server in italiano
npm run typecheck                # tsc
npm run build                    # build completa (en + it); fallisce su link rotti
npm run precompress && npm run start:server   # prod locale su :8080

cd infra && npm ci && npx tsc && npx jest     # check infra (come CI)
cd infra && npx cdk diff                      # serve accesso AWS
```

Prima di dichiarare finito un cambio a contenuti o config: `npm run typecheck && npm run build`.
Per `infra/`: `npx tsc && npx jest` dentro `infra/`.

## Regole e insidie

- **Contenuti**: i `.md` sono CommonMark (`markdown.format: 'detect'`), quindi niente JSX nei `.md`.
  Per JSX serve `.mdx`, ma il CMS gestisce solo `.md`: un `.mdx` sarà modificabile solo da codice.
- **EN e IT vanno tenuti allineati**: ogni articolo nuovo o spostato in `docs/` va creato/spostato
  anche sotto `i18n/it/.../current/` con lo stesso percorso (e `_category_.json`).
- `onBrokenLinks: 'throw'`: un link interno rotto blocca la build e il deploy.
- Admonition nel formato `:::tipo Titolo` … `:::` con righe vuote attorno al contenuto: è il formato
  che il componente in `static/admin/index.html` riconosce e riscrive. Tipi: note, tip, info, warning, danger.
- Frontmatter supportato dal CMS: `title`, `sidebar_label`, `sidebar_position`, `description`, `slug`.
  Campi nuovi vanno aggiunti anche in `static/admin/config.yml` (`doc_fields`), se no il CMS li perde.
- `trailingSlash: false`: le pagine escono come `<route>.html`; `server.mjs` risolve `x`, `x.html`,
  `x/index.html`. Cambiare `trailingSlash` richiede di verificare `resolveStatic`.
- `/admin` deve finire con `/` (il CMS carica `./config.yml` relativo): il server fa redirect 301.
- `server/server.mjs` deve restare **senza dipendenze npm**: nel runtime Docker c'è solo quel file.
- Locale nuova: aggiornarla in `docusaurus.config.ts` (`i18n.locales`), in `LOCALES` di
  `server.mjs` (404 localizzate) e aggiungere una collezione in `static/admin/config.yml`.
- Repo/branch sono ripetuti in più posti: `docusaurus.config.ts`, `Dockerfile`, `infra/cdk.json`,
  `static/admin/config.yml` (`backend.repo`). Cambiarli in tutti.
- **Ogni push su `master` va in produzione** (anche i salvataggi dal CMS). Lavorare su branch + PR.
- Infra pensata a basso costo (niente NAT, Spot, task piccolo, log 7 gg): i test in
  `infra/test/docs-stack.test.ts` lo verificano. Non introdurre NAT Gateway, Secrets Manager o
  Container Insights senza motivo esplicito.
- Credenziali OAuth in SSM Parameter Store (`/unguess-docs/github-oauth-client-*`), mai nel repo.
