---
title: "Assistente AI: fai domande sui tuoi test in linguaggio naturale"
sidebar_label: Assistente AI
sidebar_position: 8
description: Collega il tuo assistente AI a UNGUESS e ottieni risposte su test, bug e registrazioni in chat, poi agisci sui risultati senza uscire dalla conversazione.
---

I risultati dei tuoi test sono in UNGUESS, ma le domande arrivano ovunque: in riunione, mentre scrivi un report, mentre pianifichi il prossimo sprint. Collega il tuo assistente AI a UNGUESS e chiedi dei tuoi test, dei bug e delle registrazioni in linguaggio naturale. Le risposte arrivano dai tuoi dati, con i link per ritrovarli sulla piattaforma.

## Cosa ottieni

- **Risposte senza cercare.** Chiedi "Quali sono i cinque bug con priorità più alta nel test del checkout?" e ricevi la lista, invece di filtrare e aprire i bug uno per uno.
- **Prove dalle registrazioni.** Il tuo assistente cerca cosa hanno detto i tester in tutte le trascrizioni e ti dà la citazione, il tester e il link al momento esatto del video.
- **Report in pochi minuti.** Chiedi un riassunto di una pagina, un confronto tra due test o una bozza per i tuoi stakeholder, costruiti su bug, trascrizioni e highlight.
- **Agisci sui risultati dalla chat.** Quando glielo chiedi, il tuo assistente può commentare un bug, cambiarne priorità o stato, aggiungere o modificare un highlight, o rinominare un progetto.
- **I tuoi permessi, niente di più.** Il tuo assistente vede solo ciò che vedi tu in UNGUESS e non può eliminare test, bug, video o highlight.

## Quando usarla

- Prima di una riunione, per avere un breve stato di un test o di tutti i test di un progetto.
- Quando uno stakeholder chiede "Qualcuno ha avuto problemi con il login?" e vuoi rispondere con i momenti del video a supporto.
- Dopo un test, per raggruppare i bug per problema e decidere cosa correggere prima.
- Quando lavori con altri strumenti collegati allo stesso assistente, come il tuo sistema di ticketing, e vuoi portarci i bug di UNGUESS.

## Collega il tuo assistente AI

Ti servono un account UNGUESS e un assistente AI che supporti i connettori personalizzati. In tutti gli assistenti usi lo stesso indirizzo, `https://mcp.unguess.io/mcp`, e accedi con il tuo solito account UNGUESS.

### Claude

Disponibile nei piani Free, Pro, Max, Team ed Enterprise. Con il piano Free puoi aggiungere un solo connettore personalizzato.

Con un piano Free, Pro o Max:

1. Apri **Customize** → **Connectors**.
2. Clicca **+ Add**, poi **Add custom connector**.
3. Inserisci il nome "UNGUESS" e l'URL `https://mcp.unguess.io/mcp`, poi clicca **Continue**.
4. In **OAuth client** scegli **Register automatically**, poi clicca **Add**.
5. Clicca **Connect** accanto a UNGUESS e accedi con il tuo account UNGUESS.

Con un piano Team o Enterprise, un Owner aggiunge prima UNGUESS in **Organization settings** → **Connectors**, con lo stesso nome e lo stesso URL. Poi ogni membro apre **Customize** → **Connectors**, clicca **Connect** accanto a UNGUESS e accede.

Claude ti chiede conferma prima di usare UNGUESS: puoi consentirlo una volta, consentirlo sempre o negarlo.

### ChatGPT

Disponibile nei piani Business, Enterprise ed Edu, su ChatGPT web. Un admin o owner configura l'app una volta sola:

1. Vai in **Workspace settings** → **Apps** → **Create**.
2. Inserisci il nome "UNGUESS" e l'URL `https://mcp.unguess.io/mcp`, e scegli OAuth come autenticazione.
3. Accedi con il tuo account UNGUESS per provare l'app, poi clicca **Publish**.

Poi ogni membro apre **Apps** in ChatGPT, cerca UNGUESS, clicca **Connect** e accede. In chat, scegli UNGUESS dal menu degli strumenti o citalo nella domanda.

### Microsoft Copilot

In Copilot aggiungi UNGUESS come strumento a un agente in Copilot Studio. Chi usa quell'agente accede con il proprio account UNGUESS.

1. In Copilot Studio apri la pagina **Tools** del tuo agente.
2. Seleziona **Add a tool** → **New tool** → **Model Context Protocol**.
3. Inserisci il nome "UNGUESS", una breve descrizione come "Test, bug e trascrizioni video da UNGUESS" e l'URL `https://mcp.unguess.io/mcp`.
4. Scegli **OAuth 2.0** come autenticazione e **Dynamic discovery** come tipo, poi seleziona **Create**.
5. Seleziona **Create a new connection**, accedi con il tuo account UNGUESS, poi seleziona **Add to agent**.

:::note I menu possono cambiare

I menu di questi assistenti AI cambiano spesso. Se quello che vedi è diverso da questi passaggi, segui la guida completa [Collega il tuo assistente AI a UNGUESS](../integrations/connect-your-ai-assistant.md), che rimanda alla guida ufficiale di ciascun assistente.

:::

## Provala in 5 minuti

1. Collega il tuo assistente AI come spiegato in [Collega il tuo assistente AI](#collega-il-tuo-assistente-ai).
2. Apri una nuova chat e chiedi una panoramica: "Quali test UNGUESS abbiamo fatto negli ultimi tre mesi?"
3. Scegli un test e chiedi dei suoi problemi: "Quali sono i cinque bug con priorità più alta in [nome del test]? Raggruppali per use case."
4. Chiedi prove dalle registrazioni: "Trova cosa hanno detto i tester su [argomento] in [nome del test], con i link ai momenti nei video."
5. Apri uno dei link della risposta per verificare il momento in UNGUESS.

:::tip Usa i nomi che vedi in UNGUESS

Scrivi il nome del test o del progetto come appare in UNGUESS e cita UNGUESS nella domanda, così il tuo assistente sa dove cercare. Se manca un test, aggiungi il nome del progetto o un intervallo di date.

:::

## Casi d'uso e prompt da cui partire

Copia un prompt, sostituisci le parti tra parentesi quadre con il tuo test, progetto o argomento e adattalo alle tue esigenze.

| Caso d'uso | Prompt |
| --- | --- |
| Panoramica dei test recenti | "Elenca i test UNGUESS che abbiamo fatto negli ultimi tre mesi, con date, tipo e progetto, dal più recente." |
| Stato di un progetto prima di una riunione | "Dammi un breve stato di ogni test del progetto UNGUESS [nome del progetto]: date, numero di bug per gravità e i tre problemi più importanti." |
| Cosa correggere prima | "Nel test UNGUESS [nome del test] raggruppa i bug per problema, ordina i gruppi per gravità e priorità e suggerisci cosa correggere prima. Includi gli ID dei bug." |
| Bug su un dispositivo o una piattaforma | "Quali bug del test UNGUESS [nome del test] si verificano solo su [Android / iOS / desktop]? Mostra titolo, gravità, dispositivo e ID del bug in una tabella." |
| Problemi visti da molti tester | "Quali bug del test UNGUESS [nome del test] hanno duplicati? Ordinali per numero di duplicati." |
| Confronto tra due test | "Confronta i bug dei test UNGUESS [test A] e [test B]: cosa è migliorato, cosa è peggiorato e cosa è ancora aperto." |
| Prove per uno stakeholder | "Trova cosa hanno detto i tester su [argomento] nel test UNGUESS [nome del test]. Dammi fino a cinque citazioni con tester, timestamp e link al momento del video." |
| Riassunto di una sessione | "Riassumi in cinque punti la registrazione di [tester] nel test UNGUESS [nome del test], con una citazione per ogni punto." |
| Dove gli utenti hanno avuto difficoltà | "In base alle trascrizioni del test UNGUESS [nome del test], quali use case hanno confuso di più i tester? Spiega perché, con citazioni e link ai video." |
| Highlight già segnati | "Elenca gli highlight del test UNGUESS [nome del test] raggruppati per tema, con quanti ce ne sono per ogni tema." |
| Report di una pagina | "Scrivi un report di una pagina per il management sul test UNGUESS [nome del test]: obiettivo, tre risultati chiave con prove, bug principali e prossimi passi consigliati." |
| Triage dei bug | "Nel test UNGUESS [nome del test] imposta su alta la priorità di tutti i bug critici. Mostrami la lista prima di modificare qualcosa." |
| Chiedere a un collega di ritestare | "Commenta il bug [ID del bug] in UNGUESS e chiedi a [nome] di ritestarlo su [dispositivo]. Mostrami il commento prima di pubblicarlo." |
| Segnare un momento chiave | "Nel test UNGUESS [nome del test] crea un highlight per il momento in cui [tester] parla di [argomento], con la citazione e il tema [tema]." |
| Portare i bug nel tuo sistema di ticketing | "Per ogni bug critico del test UNGUESS [nome del test], crea un ticket in [il tuo strumento] con i passi per riprodurlo e il dispositivo, poi aggiungi il link al ticket come commento al bug in UNGUESS." |

L'ultimo prompt funziona solo se il tuo assistente AI è collegato anche al tuo sistema di ticketing. Report e tabelle dipendono da cosa sa creare il tuo assistente AI.

## Come capire se funziona per te

- Rispondi in chat alla domanda di uno stakeholder su un test, senza aprire prima la piattaforma.
- Le citazioni nelle risposte, se le clicchi, ti portano al momento giusto del video.
- Prepari il riassunto di un test o la lista di cosa correggere prima in pochi minuti, e in UNGUESS controlli solo i punti chiave.
- Il tuo team gestisce i bug (priorità, stato, commenti) dalla stessa chat in cui ne discute.

## Prossimi passi

- [Collega il tuo assistente AI a UNGUESS](../integrations/connect-your-ai-assistant.md): configurazione, elenco completo di cosa può leggere e modificare il tuo assistente, altre domande di esempio e risoluzione dei problemi.
- [Bug](./bugs.md): come dare priorità ai bug e condividerli sulla piattaforma.
- [Video e highlight](./video-observations.md): come lavorare con trascrizioni e highlight.

Per domande sul collegamento del tuo assistente o su quali dati può usare, contatta il tuo CSM.
