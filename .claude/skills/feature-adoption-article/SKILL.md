---
name: feature-adoption-article
description: Scrive un articolo di adozione (EN + IT) per una funzionalità client-facing di UNGUESS nel support center, con screenshot presi dall'app unguess-react avviata con API mockate. Usala quando l'utente chiede un articolo/guida su una funzionalità UNGUESS per i clienti ("articolo su Insights", "guida adozione video", "scrivi l'articolo per la funzionalità X").
---

# Articolo di adozione funzionalità UNGUESS

Obiettivo: per una funzionalità della piattaforma UNGUESS, produrre **un articolo in inglese e la sua versione italiana** nel support center (`docs.unguess.io`). L'articolo spiega cosa ottiene il cliente e lo guida a provarla in pochi passi semplici. Non è documentazione tecnica.

Percorsi usati sotto:
- `$DOCS`: root di questo repo (`git rev-parse --show-toplevel`).
- `$MONOREPO`: checkout di tryber-monorepo. Vale `$TRYBER_MONOREPO` se la variabile d'ambiente è impostata (il workflow `.github/workflows/feature-adoption.yml` lo fa in CI), altrimenti `$DOCS/../tryber-monorepo`. Se non esiste, chiedi all'utente dov'è.

Risolvili all'inizio e usa sempre percorsi assoluti.

Argomento: il nome della funzionalità (vedi catalogo sotto). Se manca, chiedi quale, mostrando il catalogo.

## Lettore

Cliente UNGUESS: product manager, UX researcher, QA lead, marketer. Conosce i suoi prodotti e i suoi test, non sa come funziona UNGUESS dentro. Ha poco tempo e vuole capire in 30 secondi "cosa ci guadagno" e in 5 minuti "come lo provo".

## Regole di contenuto

- **Valore prima di tutto.** Ogni sezione risponde a "cosa ottengo", non a "come è fatto".
- **Zero tecnicismi.** Mai nominare API, endpoint, modelli AI, fornitori (OpenAI, Azure, Cognito…), nomi di componenti, feature flag, ID interni. "L'AI genera gli highlight" va bene, "il workflow generate-observations" no.
- **Solo ciò che esiste.** Ogni capacità descritta va verificata nel codice di `$MONOREPO/packages/unguess-react` (e `unguess-api` se serve). Niente funzioni promesse, niente numeri inventati (tempi risparmiati, percentuali). Se un beneficio non è dimostrabile, descrivilo in modo qualitativo.
- **Vocabolario cliente**, uguale a quello della UI: leggi le etichette in `unguess-react/src/locales/en/translation.json` e `src/locales/it/translation.json` e usa gli stessi termini (es. "Observation", "Insights", "Use case"). Nei passi, i nomi di bottoni/menu vanno in **grassetto** esattamente come appaiono nella UI di quella lingua.
- **Funzionalità a pagamento o abilitate da feature flag**: se il codice la nasconde dietro una feature o un ruolo, scrivi che va attivata col proprio CSM, senza spiegare il meccanismo.
- Tono: diretto, seconda persona ("you" / "tu"), frasi brevi, niente marketing gonfio ("rivoluzionario", "game changer").
- L'italiano è una **localizzazione**, non una traduzione letterale: frasi naturali, stessi contenuti, stessa struttura.
- **L'app cliente oggi è solo in inglese**: `src/features/templates/Page.tsx` forza `i18n.changeLanguage('en')` su tutte le pagine loggate e molte chiavi IT sono vuote. Finché resta così, nell'articolo IT: usa gli screenshot `en-*.png` (niente `it-*.png`), scrivi le etichette UI in inglese in grassetto come appaiono a schermo, con una glossa italiana tra parentesi la prima volta, e aggiungi un `:::note` di una riga che dice che l'interfaccia è in inglese. Ricontrolla quel file prima di ogni run: se la forzatura sparisce, torna a screenshot ed etichette in italiano. Eccezioni da verificare caso per caso: pagine fuori dal layout loggato (bug pubblico, intervista vocale del partecipante).

## Struttura dell'articolo

```markdown
---
title: <Nome funzionalità>: <beneficio in poche parole>
sidebar_label: <Nome funzionalità>
sidebar_position: <n>
description: <una frase, max ~155 caratteri, per anteprima e SEO>
---

<Intro di 2-3 frasi: il problema del cliente e cosa risolve la funzionalità.>

![<alt descrittivo>](/img/uploads/features/<slug>/en-overview.png)

## What you get           (IT: ## Cosa ottieni)
3-5 punti elenco. Ogni punto: **beneficio in grassetto**, poi una frase concreta.

## When to use it         (IT: ## Quando usarla)
2-4 situazioni reali del cliente (es. "prima di un rilascio", "per convincere uno stakeholder").

## Try it in 5 minutes    (IT: ## Provala in 5 minuti)
Lista numerata, 3-6 passi, uno per azione, partendo da dove il cliente si trova (la dashboard).
Screenshot solo dove il passo non è ovvio.

## How to tell it's working   (IT: ## Come capire se funziona per te)
2-4 segnali semplici che il cliente può osservare da solo per valutare il valore
(es. "riesci a condividere i 3 problemi principali senza guardare tutti i video").

## Next steps             (IT: ## Prossimi passi)
Link ad articoli correlati del support center (solo se esistono e non sono nascosti, vedi vincoli) e invito a parlare col CSM.
```

Admonition ammesse, nel formato riconosciuto dal CMS (righe vuote attorno al contenuto):

```markdown
:::tip Titolo

Testo.

:::
```

Tipi: note, tip, info, warning, danger. Usane al massimo una o due per articolo.

## Vincoli del repo docs (da CLAUDE.md)

- Solo `.md` CommonMark, niente JSX/MDX.
- EN in `docs/features/<slug>.md`, IT in `i18n/it/docusaurus-plugin-content-docs/current/features/<slug>.md`, stesso percorso e stesso `sidebar_position`.
- La cartella `features/` ha `_category_.json` in entrambe le lingue (EN label "Features", IT "Funzionalità", `link.type: generated-index` con descrizione breve). Crealo se manca.
- Frontmatter solo con i campi supportati dal CMS: `title`, `sidebar_label`, `sidebar_position`, `description`, `slug`, `unlisted`.
- Link interni solo verso pagine esistenti: `onBrokenLinks: 'throw'` blocca la build.
- **Mai link ad articoli nascosti**, in nessuna sezione e in nessuna lingua. Un articolo è nascosto se ha `unlisted: true` nel frontmatter, oppure se sta in una cartella (o sottocartella) il cui `_category_.json` ha `"customProps": {"hidden": true}` (oggi `getting-started/`). Controlla entrambi i casi, in EN e in IT, prima di inserire ogni link. Se l'unico articolo pertinente è nascosto, non linkarlo.
- Immagini in `static/img/uploads/features/<slug>/`, referenziate come `/img/uploads/features/<slug>/<file>.png`. Nome file: `<locale>-<scena>.png` (es. `en-overview.png`).
- Lavora su un branch (`docs/feature-<slug>`), mai su `master`: ogni push su `master` va in produzione.

## Screenshot con API mockate

unguess-react ha già un'infrastruttura Playwright con API mockate: riusala, non scriverne una nuova.

- Page object: `$MONOREPO/packages/unguess-react/tests/fixtures/pages/*.ts` (estendono `UnguessPage`, con metodi `loggedIn()`, `mockWorkspace()`, `mockWorkspacesList()`, `mockPreferences()` e mock specifici per pagina).
- Risposte JSON: `tests/api/<percorso API>/_<metodo>/200_*.json`.
- Esempi d'uso: `tests/e2e/*.spec.ts` (insights, video, bug, plan, templates, campaign…).
- Il dev server di test parte da solo (`webServer` in `playwright.config.ts`: `npx vite --mode test` su :3000).

Procedura:

1. Trova lo spec e2e e il page object della pagina. Copia il loro `beforeEach` (stessi mock).
2. Scrivi uno spec temporaneo in `tests/docs-screenshots/<slug>.spec.ts` dentro unguess-react. **Non va committato** nel monorepo: alla fine cancellalo.
3. Per ogni lingua da catturare (oggi solo `en`, vedi regola sull'inglese) apri l'URL con il prefisso lingua corretto (vedi `langPathPrefixes` in `src/common/Pages.tsx`), aspetta che spariscano gli skeleton di caricamento, poi:
   ```ts
   await page.setViewportSize({ width: 1440, height: 900 });
   await page.screenshot({
     path: '<$DOCS assoluto>/static/img/uploads/features/<slug>/en-overview.png',
   });
   ```
   Per un dettaglio usa `locator.screenshot()` sull'area interessata invece della pagina intera.
4. Lancia da `packages/unguess-react`: `npx playwright test tests/docs-screenshots/<slug>.spec.ts`.
5. **Guarda ogni PNG con Read** prima di usarlo. Scartalo se mostra spinner, stati vuoti non voluti, errori, testo in lingua sbagliata o chiavi i18n non tradotte (`__QUALCOSA`).
6. Dati nei mock: devono sembrare realistici ma essere finti. Se un JSON contiene nomi di clienti reali, email o contenuti sensibili, sovrascrivi la risposta nello spec con `page.route(...)` e dati dimostrativi neutri (es. "Checkout app – usability test", tester "T12345"). Non modificare i JSON condivisi dei test.
7. Se la pagina non ha mock sufficienti, aggiungili nello spec temporaneo con `page.route`, prendendo la forma della risposta dai tipi generati in `src/features/api/index.ts`.

Massimo 3-4 screenshot per articolo: overview, il passo chiave, il risultato.

## Catalogo funzionalità

| Slug | Funzionalità | Dove guardare nel codice | Spec / page object esistenti |
| --- | --- | --- | --- |
| `video-observations` | Video, trascrizioni, osservazioni, highlight AI, sentiment, traduzione | `src/pages/Video/` | `tests/e2e/video/`, `fixtures/pages/Video.ts` |
| `insights` | Insights: raccolta osservazioni e widget di sintesi | `src/pages/Insights/` | `tests/e2e/insights.spec.ts`, `fixtures/pages/Insights.ts` |
| `bugs` | Gestione bug: lista, filtri, dettaglio, commenti, priorità/stato, link pubblico, dashboard funzionale | `src/pages/Bugs/`, `src/pages/Bug/`, `src/pages/BugPublic/`, `src/pages/Campaign/useWidgets/Functional/` | `tests/e2e/bug/`, `bug_public/`, `campaign.spec.ts` |
| `plan-and-templates` | Creare un test in autonomia: template, plan builder, richiesta preventivo/acquisto | `src/pages/Plan/`, `src/pages/Templates/`, `src/pages/Template/` | `tests/e2e/plan/`, `templates/`, `template/` |
| `ai-interviews` | Interviste moderate dall'AI: creazione guida in chat, dashboard intervista | `src/pages/Plan/modules/Factory/modules/Interview/`, `src/pages/Campaign/useWidgets/Interview/` | da creare nello spec temporaneo |
| `hubs` | Hub: caricare i propri video e analizzarli | `src/pages/Hubs/`, `src/features/mediaUpload/` | `tests/e2e/campaign.spec.ts` (verifica) |
| `ai-assistant-mcp` | Collegare l'assistente AI a UNGUESS | esiste già `docs/89ec73eb10da.md`: aggiorna/collega, non duplicare | nessuno (niente screenshot app) |
| `workspace-collaboration` | Progetti, inviti, watcher, notifiche | `src/pages/Dashboard/`, `src/pages/Campaign/WatcherList/`, `src/pages/Profile/` | `project.spec.ts`, `dashboard_home.spec.ts`, `profile/` |
| `integrations` | Integrazioni: invio bug a Jira, Azure DevOps o file CSV/XML | `src/pages/Integrations/`, `src/pages/Campaign/EntityPageWrapper.tsx` | `tests/docs-screenshots/` (mock con `page.route`) |

## Flusso di lavoro

1. Verifica la funzionalità nel codice (pagine, etichette UI EN/IT, condizioni di visibilità). Annota 3-5 benefici reali.
2. Fai gli screenshot (sezione sopra) e controllali.
3. Scrivi l'articolo EN, poi la versione IT.
4. Verifica: `npm run typecheck && npm run build` nel repo docs. Deve passare senza link rotti.
5. Cancella `tests/docs-screenshots/` nel monorepo e controlla che `git status` lì sia pulito.
6. Riporta all'utente: file creati, screenshot usati, cosa non è stato possibile verificare o mostrare. Non fare commit né push senza conferma.

## Checklist finale

- [ ] Nessun termine tecnico interno, nessun fornitore o modello AI nominato.
- [ ] Ogni capacità citata esiste nel codice.
- [ ] Etichette UI in grassetto identiche alla UI della lingua dell'articolo.
- [ ] EN e IT: stesso percorso, stessa struttura, screenshot nella lingua giusta.
- [ ] Screenshot controllati a vista, senza dati reali.
- [ ] Nessun link verso articoli `unlisted` o dentro cartelle `hidden`.
- [ ] Build docs verde.
