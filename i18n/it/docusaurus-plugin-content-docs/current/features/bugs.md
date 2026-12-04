---
title: "Bug: trova, ordina per priorità e condividi cosa correggere"
sidebar_label: Bug
sidebar_position: 3
description: Analizza i bug trovati nei tuoi test funzionali, filtra quelli importanti, imposta stato e priorità, discutine col team e condividili con un link pubblico.
---

Un test funzionale può restituire decine di bug trovati su tanti dispositivi. Ti serve capire in fretta quali sono gravi, quali sono già noti e chi del tuo team se ne occupa. UNGUESS raccoglie tutti i bug in un'unica lista, raggruppa i duplicati sotto un bug unico e ti dà gli strumenti per smistarli e seguirli senza uscire dalla piattaforma.

![La Bug list di un test, raggruppata per use case, con gravità, priorità, stato e duplicati di ogni bug](/img/uploads/features/bugs/en-overview.png)

:::note Interfaccia in inglese

L'interfaccia di UNGUESS è in inglese: per questo i nomi di bottoni e menu sono riportati in inglese, come li vedi sullo schermo.

:::

## Cosa ottieni

- **Una lista chiara, senza rumore.** I bug che riproducono lo stesso problema su altri dispositivi sono raggruppati sotto un bug unico. Con **Unique only** (solo bug unici) vedi ogni problema una sola volta, e la colonna **Duplicates** ti dice quante volte è stato segnalato.
- **Trovi in pochi secondi quello che conta.** Cerchi per parola chiave, filtri per gravità, priorità, stato, use case, dispositivo, OS, tipologia o tag, e organizzi la lista **By Use Case**, **By Status** o come **Single list**.
- **Il tuo flusso di lavoro.** Imposti **Status** (stato) e **Priority** (priorità) di ogni bug, aggiungi **Tags** e crei i tuoi stati con **Create or edit status**.
- **Tutti i dettagli in una pagina.** Ogni bug mostra i passi per riprodurlo, il risultato previsto e quello ottenuto, dispositivo e OS, immagini e video allegati, e i bug collegati trovati su altri dispositivi.
- **Facile da condividere.** Commenti con il tuo team e con il team UNGUESS, menzioni i colleghi con @, mandi un link pubblico a chi non ha un account UNGUESS o scarichi un report con tutti i bug.

## Quando usarla

- **Durante il test**, per vedere i nuovi bug man mano che arrivano e controllare prima i più gravi.
- **Prima di un rilascio**, per decidere cosa blocca il rilascio e cosa può aspettare.
- **Quando passi i bug agli sviluppatori**, per dar loro un link con tutti i dettagli o un report da inserire nel loro processo.
- **Dopo una correzione**, per tenere aggiornato lo stato di ogni bug e vedere cosa è ancora aperto.

## Provala in 5 minuti

1. Dalla dashboard, apri un test funzionale. La scheda **Overview** mostra l'avanzamento del test, il numero di bug unici e quelli critici.

   ![La scheda Overview di un test funzionale, con Status, Unique bugs e Critical bugs](/img/uploads/features/bugs/en-dashboard.png)

2. Apri la scheda **Bug list** (lista bug). Lascia selezionato **Unique only** e scegli **By highest severity** per vedere prima i problemi più gravi. Usa **Severity** o **All filters** per restringere la lista.
3. Clicca un bug per aprirne l'anteprima accanto alla lista. Per vedere la pagina completa, clicca l'icona di apertura (**Open bug**).
4. In **Manage this bug in an easy way**, imposta **Status** e **Priority**, e aggiungi in **Tags** un tag come il nome del rilascio.

   ![La pagina di un bug con la descrizione a sinistra e Status, Priority, Tags e commenti a destra](/img/uploads/features/bugs/en-bug-detail.png)

5. Scrivi un commento nel riquadro dei commenti. Usa @ per menzionare un collega, poi clicca **Send**.
6. Per condividere il bug con qualcuno fuori da UNGUESS, apri il menu **…** in alto nella pagina del bug e scegli **Share Public Link** (condividi link pubblico).

:::tip Condividi un bug fuori dal tuo team

Il link pubblico apre il bug senza login a UNGUESS e resta disponibile per 50 giorni. Per condividere tutti i bug insieme, usa **Download report** nel menu del test.

:::

## Come capire se funziona per te

- Sai dire quali sono i 3 problemi più gravi del test senza leggere tutti i bug.
- Ogni bug unico ha uno stato e una priorità condivisi dal tuo team.
- Gli sviluppatori ricevono un link o un report con tutto quello che serve, e ti fanno meno domande su come riprodurre un bug.
- La discussione su un bug avviene nei suoi commenti, non in email e chat sparse.

## Prossimi passi

- Leggi [Tipologie di bug](../getting-started/bug-types.md) per capire le tipologie che vedi nella lista.
- Invita i tuoi colleghi a commentare e seguire il test: vedi [Collaborazione nel workspace](./workspace-collaboration.md).
- Fai domande sui tuoi bug in linguaggio naturale: [Collega il tuo assistente AI a UNGUESS](../integrations/connect-your-ai-assistant.md).
- Vuoi mandare i bug negli strumenti che il tuo team usa già? Apri **Integrate with other tools** nel menu del test, oppure parlane col tuo CSM.
