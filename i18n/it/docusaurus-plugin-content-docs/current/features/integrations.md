---
title: "Integrazioni: manda i bug a Jira, Azure DevOps o in un file"
sidebar_label: Integrazioni
sidebar_position: 9
description: Collega una sola volta il tuo account Jira o Azure DevOps, scegli i campi da compilare e invia i bug di un test al tracker del tuo team in pochi clic, oppure scaricali in un file.
---

I bug trovati in un test servono solo se gli sviluppatori li vedono dove lavorano. Con le Integrazioni li mandi direttamente nel tracker del tuo team, con i campi che scegli già compilati, invece di copiarli uno a uno.

![La scheda Integrations di un test, dove scegli Jira, Azure DevOps o CSV / XML](/img/uploads/features/integrations/en-overview.png)

:::note Interfaccia in inglese

L'interfaccia di UNGUESS è in inglese: per questo i nomi di bottoni e menu sono riportati in inglese, come li vedi sullo schermo.

:::

:::note Disponibilità

Le integrazioni sono disponibili per i test che restituiscono bug. Se non vedi la scheda **Integrations** nei tuoi test, parlane col tuo CSM.

:::

## Cosa ottieni

- **I bug nel tuo tracker, non in un foglio di calcolo.** Invia i bug di un test a **Jira** o **Azure DevOps** e ognuno diventa una issue. Ogni bug conserva il link alla sua issue.
- **Issue scritte come piace al tuo team.** Scegli progetto e tipo di issue, poi decidi cosa mettere in ogni campo con testo, valori fissi o dati del bug (titolo, passi per riprodurlo, gravità, dispositivo, tag, link ai media e altro). Una **Preview** (anteprima) mostra come sarà la issue prima di inviare qualsiasi cosa.
- **Nessun account? Scarica un file.** **CSV / XML** è sempre disponibile: scarichi i bug in un file da importare in qualsiasi bug tracker.
- **Lo configuri una volta.** Colleghi l'account una sola volta per tutto il workspace, condividi la connessione con i colleghi e copi la configurazione di un test precedente nel successivo.
- **Controllo su cosa viene inviato.** Selezioni i bug uno a uno, oppure filtri con **Only not exported** (solo non esportati), **Only unique (no duplicates)** (solo unici) e **Only approved** (solo approvati). I bug già inviati non vengono reinviati, a meno che tu scelga di aggiornarli.

## Quando usarle

- **Dopo il triage**, per portare nel backlog dello sprint i bug che il team ha deciso di correggere.
- **A ogni nuovo test**, per inviare i nuovi bug con la stessa configurazione, senza rifarla da capo.
- **Se il tuo team non usa un tracker supportato**, per ottenere un file con tutti i bug e importarlo dove preferisci.

## Provale in 5 minuti

1. Dalla dashboard apri un test con dei bug e clicca la scheda **Integrations**.
2. In **Start from scratch** (parti da zero) scegli lo strumento sotto **Bugs**: **Jira**, **Azure DevOps** o **CSV / XML**. Se hai già configurato un test simile, usa invece **Copy from a previous campaign** (copia da una campagna precedente) e controlla la configurazione prima di salvare.
3. Segui i passi della configurazione: **Account** (collega il tuo account Jira o Azure DevOps con **Connect**, oppure scegline uno già collegato), **Destination** (progetto e tipo di issue) e **Fields** (campi).
4. In **Fields** compila ciò che la destinazione richiede (la pagina ti dice quanti **required fields** mancano ancora), aggiungi altri campi con **Add a field** e controlla il risultato con **Preview**. Poi clicca **Save**.
5. Tornato nella scheda **Integrations**, seleziona i bug da inviare. Usa la ricerca e i filtri per trovarli.
6. Clicca **Export … to Jira** (o **Azure DevOps**), oppure **Download … bugs** per un file. **Export history** elenca chi ha inviato cosa e quando, con il link a ogni issue.

:::tip Riconnetti quando richiesto

Se l'autorizzazione di un account scade, la scheda mostra **Needs reconnection**. Clicca **Reconnect** e puoi esportare di nuovo. I bug già inviati restano nel tuo tracker.

:::

## Come capire se funziona per te

- I bug che hai deciso di correggere compaiono nel tuo tracker con tutte le informazioni utili agli sviluppatori.
- Gli sviluppatori aprono una issue senza dover chiedere come riprodurre il bug.
- Vedi a colpo d'occhio quali bug sono già stati inviati: la lista li segnala e **Export history** dice chi li ha inviati.
- Configurare il test successivo richiede un minuto, grazie a **Copy from a previous campaign**.

## Prossimi passi

- Smista i bug prima di inviarli: [Bug](./bugs.md).
- Invita i colleghi nel tuo workspace: [Collaborazione nel workspace](./workspace-collaboration.md).
- Ti serve un altro strumento o aiuto con la configurazione? Parlane col tuo CSM.
