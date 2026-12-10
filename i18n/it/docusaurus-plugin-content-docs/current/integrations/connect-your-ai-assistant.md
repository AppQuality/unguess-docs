---
title: Collega il tuo assistente AI a UNGUESS
slug: /connnect-your-ai-assistant
sidebar_label: Collega il tuo assistente AI
sidebar_position: 2
unlisted: false
---

Collega il tuo assistente AI a UNGUESS in pochi minuti: potrai fare domande sui tuoi studi, sui bug e sulle trascrizioni dei video in linguaggio naturale, e agire sui risultati.

## **Cosa fa l’MCP di UNGUESS**

Il Model Context Protocol (MCP) è uno standard aperto che permette agli assistenti AI di collegarsi in modo sicuro agli strumenti che usi già. Con l’MCP di UNGUESS il tuo assistente AI può leggere i tuoi dati UNGUESS e rispondere alle tue domande, senza che tu debba esportare, copiare o incollare i risultati. Su tua richiesta può anche apportare modifiche per te, per esempio commentare un bug o creare un’osservazione. L’accesso è limitato a ciò che puoi vedere e fare in UNGUESS.

## **Cosa puoi fare**

Il tuo assistente AI sceglie e combina questi strumenti da solo: tu devi solo fare la domanda.

| **Strumento** | **Cosa ottieni** |
| --- | --- |
| List workspaces | I workspace a cui hai accesso, incluso il tuo customer success manager UNGUESS |
| Search campaigns | Gli studi che contengono una parola chiave nel titolo, anche entro un intervallo di date |
| List campaigns | Tutti i tuoi studi con date, stato, tipo e progetto |
| Get campaign | Tutti i dettagli di uno studio, inclusa la descrizione |
| List campaign bugs | I bug di uno studio, dal più recente: gravità, priorità, stato, tipo, use case, dispositivo, duplicati e commenti |
| Get bug | Tutto su un bug: passi per riprodurlo, risultato atteso e ottenuto, dispositivo, commenti e link a screenshot e video |
| List campaign videos | Le registrazioni video di uno studio per use case, con durata, data di caricamento e dispositivo |
| Get video transcript | La trascrizione di una registrazione, con interlocutori e timestamp |
| Search video evidence | Dove è stato detto qualcosa nelle registrazioni di un workspace, con interlocutore, tester, timestamp e link al momento del video |
| List video observations | Le osservazioni (highlight) di una registrazione, con titolo, note, citazioni, timestamp, tipologia e tag |
| List observation tags | I temi, le tipologie e i tag extra di uno studio, con quante volte è usato ciascuno |
| List users | Le persone con cui è condiviso un workspace, un progetto o uno studio, per esempio per menzionarle in un commento |

Il tuo assistente AI può anche apportare queste modifiche in UNGUESS. Lo fa solo quando glielo chiedi, e solo con i tuoi permessi.

| **Strumento** | **Cosa modifica** |
| --- | --- |
| Comment on bug | Aggiunge un commento a un bug a tuo nome; le persone menzionate ricevono un’email |
| Set bug priority | Imposta la priorità di un bug, per esempio alta o bassa |
| Set bug status | Imposta lo stato di un bug, per esempio da ritestare, risolto o non è un bug |
| Create observation | Aggiunge un’osservazione per un momento di un video, con note, citazione, tema, tipologia e tag |
| Update observation | Modifica note, citazione, tempi, tema, tipologia o tag di un’osservazione |
| Create theme | Aggiunge a uno studio un nuovo tema, cioè il titolo mostrato per un’osservazione |
| Create tag | Aggiunge un nuovo tag extra per le osservazioni di uno studio |
| Update project | Rinomina un progetto o ne modifica la descrizione |

## **Domande di esempio**

Usale come punto di partenza e adattale ai tuoi studi.

### **Avere una panoramica**

- “Quali studi abbiamo fatto negli ultimi tre mesi?”
- “Dammi un breve stato di tutti gli studi del progetto X.”

### **Bug e qualità**

- “Quali sono i cinque bug con priorità più alta nello studio X?”
- “Quali bug dello studio X sono stati segnalati da più tester?”
- “Quali bug dello studio X si verificano solo su dispositivi Android?”
- “Raggruppa tutti i bug dello studio X per problema e suggerisci cosa correggere prima.”
- “Confronta i bug dello studio X e dello studio Y. Cosa è migliorato, cosa è peggiorato?”

### **Ricerca e video**

- “Riassumi cosa hanno detto i tester nei video dello studio X.”
- “Trova cosa hanno detto i tester sul prezzo nello studio X, con i timestamp.”
- “Quali use case dello studio X hanno confuso di più i tester, in base alle trascrizioni?”
- “In quali sessioni i tester hanno avuto difficoltà con il login? Linka i momenti nei video.”

### **Agire sui risultati**

- “Imposta su alta la priorità di tutti i bug critici dello studio X.”
- “Commenta il bug [ID] e chiedi a [Nome] di ritestarlo su Android.”
- “Imposta il bug [ID] su ‘da ritestare’.”
- “Crea un’osservazione per il momento del video [ID] in cui il tester parla del prezzo, con la citazione e il tema ‘Prezzo’.”
- “Rinomina il progetto X in ‘Redesign checkout’.”

Il tuo assistente apporta queste modifiche solo quando glielo chiedi. Controlla il testo di un commento prima che venga pubblicato.

### **Report, dashboard e slide**

- “Crea un report di una pagina per il management sui problemi principali dello studio X.”
- “Crea una dashboard interattiva di tutti i bug del progetto X, con filtri per gravità, dispositivo e use case.”
- “Riassumi tutti gli studi di quest’anno in due slide: problemi ricorrenti e come sono cambiati nel tempo numero e gravità dei bug.”
- “Dammi un feedback di alto livello sullo studio X, ancora in corso, e chiudi con i temi che potremmo approfondire in ricerche successive.”

Dashboard e slide dipendono da cosa sa creare il tuo assistente AI.

### **Combinare UNGUESS con gli altri tuoi strumenti**

Se il tuo assistente AI è collegato anche ad altri strumenti, come Jira, può combinarli con i tuoi dati UNGUESS. Per esempio: “Per ogni bug critico dello studio X, crea un ticket Jira con i passi per riprodurlo e il dispositivo.” Il ticket viene creato tramite la connessione Jira del tuo assistente, che poi può aggiungere il link Jira come commento al bug in UNGUESS.

**Suggerimenti:** usa il nome dello studio o del progetto come appare in UNGUESS e cita UNGUESS nella domanda, così il tuo assistente sa dove cercare. Verifica i risultati importanti sulla piattaforma prima di condividerli.

## **Requisiti**

- Un account UNGUESS. L’MCP è disponibile per tutti i clienti.
- Un assistente AI che supporta connettori MCP personalizzati:
- **Claude:** piani Free, Pro, Max, Ultra, Team ed Enterprise; con Free puoi aggiungere un solo connettore personalizzato. Su Team o Enterprise, un Owner deve prima aggiungere il connettore.
- **ChatGPT:** piano Business, Enterprise o Edu, su ChatGPT web. Un admin o owner deve prima aggiungere l’app.
- **Microsoft Copilot:** un agente in Copilot Studio con UNGUESS aggiunto come strumento.

## **Configurazione e collegamento in Claude**

### **Piano Free, Pro o Max**

1. Apri Customize → Connectors.
2. Clicca + Add, poi Add custom connector.
3. Inserisci il nome “UNGUESS” e l’URL https://mcp.unguess.io/mcp, poi clicca Continue.
4. Controlla le impostazioni di autenticazione. In OAuth client scegli Register automatically, poi clicca Add.
5. Clicca Connect accanto a UNGUESS e accedi con il tuo account UNGUESS.

### **Piano Team o Enterprise**

Un Owner aggiunge il connettore una volta sola:

1. Apri Organization settings → Connectors e clicca Add.
2. Passa il mouse su Custom e seleziona Web.
3. Inserisci il nome “UNGUESS” e l’URL https://mcp.unguess.io/mcp, poi clicca Continue.
4. Controlla le impostazioni di autenticazione. In OAuth client scegli Register automatically, poi clicca Add.

Poi ogni membro si collega con il proprio account:

1. Apri Customize → Connectors.
2. Trova UNGUESS, contrassegnato come “Custom”, e clicca Connect.
3. Accedi con il tuo account UNGUESS.

**Guida del provider:** [Claude Help Center](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). Se i menu di Claude sono diversi dai passaggi qui sopra, segui questa guida.

### **Quando inizi a usarlo**

- Claude chiede conferma prima di usare uno strumento: consenti una volta, consenti sempre o nega. Puoi cambiare questa impostazione per ogni strumento nella pagina del connettore.
- Puoi attivare o disattivare il connettore per una conversazione con il pulsante + → Connectors.

## **Collegamento con ChatGPT**

ChatGPT supporta i connettori MCP personalizzati come “app” nei piani Business, Enterprise ed Edu, su ChatGPT web.

Un admin o owner configura l’app una volta sola:

1. Attiva la modalità sviluppatore in Settings → Apps → Advanced settings, oppure parti direttamente da Workspace settings → Apps → Create.
2. Crea l’app: inserisci il nome “UNGUESS” e l’URL del server MCP https://mcp.unguess.io/mcp, e scegli OAuth come autenticazione.
3. Accedi con il tuo account UNGUESS per provarla. L’app compare come bozza in Workspace settings → Apps → Drafts.
4. Clicca Publish e leggi le note di sicurezza. Ora l’app compare nelle impostazioni Apps dei membri, contrassegnata come “custom”.

Poi ogni membro si collega:

1. Apri Apps in ChatGPT e cerca UNGUESS.
2. Clicca Connect e accedi con il tuo account UNGUESS.
3. Usa UNGUESS in una chat selezionandolo nel menu degli strumenti o citandolo nella domanda.

**Guida del provider:** [OpenAI Help Center](https://help.openai.com/en/articles/12584461). Se i menu di ChatGPT sono diversi dai passaggi qui sopra, segui questa guida.

**Buono a sapersi:** ChatGPT non rileva da solo i nuovi strumenti di UNGUESS. Un admin deve cliccare Refresh nelle impostazioni dell’app; nei piani Business potrebbe essere necessario creare e pubblicare di nuovo l’app.

## **Collegamento con Microsoft Copilot**

Microsoft Copilot usa i server MCP tramite agenti creati in Copilot Studio: un maker aggiunge UNGUESS come strumento a un agente e chiunque usi quell’agente accede con il proprio account UNGUESS.

1. In Copilot Studio apri la pagina Tools del tuo agente.
2. Seleziona Add a tool → New tool → Model Context Protocol.
3. Inserisci il nome del server “UNGUESS”, una breve descrizione come “Studi, bug e trascrizioni video da UNGUESS” e l’URL del server https://mcp.unguess.io/mcp.
4. Scegli OAuth 2.0 come autenticazione e Dynamic discovery come tipo, poi seleziona Create e Next.
5. Seleziona Create a new connection e accedi con il tuo account UNGUESS.
6. Seleziona Add to agent.

**Guida del provider:** [Microsoft Learn](https://learn.microsoft.com/it-it/microsoft-copilot-studio/mcp-add-existing-server-to-agent). Se i menu di Copilot Studio sono diversi dai passaggi qui sopra, segui questa guida.

**Buono a sapersi:** la descrizione aiuta l’agente a capire quando usare UNGUESS, quindi rendila specifica. Se la tua organizzazione ha policy sui dati per i connettori Power Platform, valgono anche per i server MCP: un admin potrebbe dover prima consentire UNGUESS.

## **Scollegamento**

In qualsiasi strumento AI apri l’elenco dei connettori, seleziona UNGUESS e scollegalo. L’accesso ai tuoi dati UNGUESS si interrompe subito. L’accesso termina anche quando l’account UNGUESS viene chiuso o il suo accesso viene limitato sulla piattaforma.

In Claude, per esempio:

1. Apri Customize → Connectors.
2. Seleziona UNGUESS.
3. Clicca Disconnect.

Per rimuovere del tutto il connettore, usa i tre puntini accanto e scegli Remove. Gli Owner possono rimuoverlo per tutta l’organizzazione in Organization settings → Connectors.

## **Buono a sapersi**

- Il tuo assistente AI vede solo ciò che vedi tu in UNGUESS, con gli stessi permessi.
- Le risposte possono includere il nome dei tester con l’iniziale del cognome, gli ID dei tester, nome ed email del tuo customer success manager e tutto ciò che nelle trascrizioni non è oscurato.
- Il tuo assistente AI apporta modifiche in UNGUESS solo quando glielo chiedi, e solo quelle elencate in “Cosa puoi fare”. Non può eliminare studi, bug, video o osservazioni. Quando apre un bug, il bug viene segnato come letto.
- I commenti vengono pubblicati a tuo nome e le osservazioni sono uguali a quelle che crei sulla piattaforma. Le persone menzionate in un commento ricevono un’email.
- I link a screenshot e video nei dettagli dei bug scadono dopo 20 minuti. Chiedi al tuo assistente di riaprire il bug per avere un link nuovo.
- I file video non sono disponibili, solo i loro dettagli e le trascrizioni.
- Insight, report e descrizioni degli use case non sono ancora disponibili.

## **In arrivo**

Gli assistenti AI ora possono leggere i tuoi studi, bug, trascrizioni video e osservazioni, e apportare le modifiche elencate in “Cosa puoi fare”. Aggiungeremo altri strumenti e funzionalità gradualmente e annunceremo ogni novità. Se dopo un aggiornamento i nuovi strumenti non compaiono, chiedi al tuo assistente AI di aggiornare l’elenco degli strumenti UNGUESS; se non funziona, ricollega UNGUESS.

## **Risoluzione dei problemi**

| **Vedi** | **Cosa fare** |
| --- | --- |
| “A connector with this URL already exists in your organization” | Il tuo Owner ha già aggiunto UNGUESS. Collegati dall’elenco dei connettori. |
| Manca uno studio che ti aspetti | Aggiungi alla domanda il nome del progetto o un intervallo di date. |
| Un link a screenshot o video non si apre | Il link è scaduto. Chiedi al tuo assistente di riaprire il bug. |
| Dopo un aggiornamento i nuovi strumenti non compaiono | Chiedi al tuo assistente di aggiornare l’elenco degli strumenti UNGUESS. Se non funziona, scollega e ricollega UNGUESS. |

## **Domande**

Contatta il tuo customer success manager UNGUESS.
