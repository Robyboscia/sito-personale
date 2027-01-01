# Brevo — verbale e checklist di rilascio, 1 dicembre 2026

Il 30 novembre TEST #2 ha superato otto prove sul solo indirizzo autorizzato: filtro/rientro, revoca con canale transazionale disponibile, assenza di esecuzione prima del DOI, conferma con tre scritture e benvenuto, revoca durante l'attesa, aggiunta manuale alla lista #6, richieste ripetute con riuso dello stesso link DOI, reiscrizione volontaria. Due link distinti confermati non sono stati provati. Benvenuti riscontrati alle 22:35 e 22:49. Il 1 dicembre TEST #2 e Welcome message #1 risultavano inattive. TEST #2 resta riferimento di collaudo; #1 mostrava ancora il trigger lista.

## Bozza per il modulo e il messaggio dopo l'invio

> Riceverai un'email di conferma, generalmente entro 5 minuti. Se non la trovi nella posta in arrivo, controlla anche Spam e Promozioni. Per completare l'iscrizione, clicca sul link contenuto nell'email.

## Verifiche prima del rilascio

- [x] Welcome #1: trigger e filtri trasferiti. Parità residua verificata in sola lettura il 14 dicembre. Entrambe le automazioni sono inattive.
- [ ] Verificare anteprima mobile del modulo aggiornato senza invii. Mantenere consenso esplicito, DOI e link privacy.
- [ ] Mantenere newsletter volontaria, richieste via canale separato, guida ad accesso diretto e clienti fuori dal marketing automatico. Evitare passaggio di risposte, punteggi, diari o dati wearable.
- [ ] Approvare una modifica privacy alla volta. Verificare DPA e trasferimenti per l'account, conservazione e tracking effettivi. Conservare evento DOI, revoca e testo/versione effettiva del consenso; la data di esecuzione del workflow non sostituisce il timestamp DOI. Revoca marketing e posta di servizio restano distinte.
- [ ] Ottenere approvazione esplicita per pubblicare il modulo, unire la PR e attivare #1. Verificare che #2 resti inattiva. In caso di problemi disattivare #1, ripristinare il rilascio precedente e conservare la prova del consenso e della revoca.

## Aggiornamento integrazione portale

Il successivo resoconto dell'operatore Brevo riferisce il salvataggio di Welcome #1 con trigger Modulo inviato limitato a Newsletter, doppio controllo prima delle scritture, rientro abilitato, nessun filtro di prova; #1 e #2 inattive. Il testo del modulo/post-iscrizione non è stato modificato a causa dell'interruzione dell'editor Moduli. Questi sono riscontri riferiti, non verifiche live effettuate da GitHub. Prima del rilascio verificare parità di trigger, filtri, attese e azioni rispetto alla copia collaudata, nonché versione effettiva dell'informativa. I due link DOI distinti entrambi confermati restano un caso non provato.

Sul branch crm/brevo-newsletter, PR #30, è stata predisposta l'integrazione tecnica del portale:
- Homepage, Laboratorio, Autovalutazione, guida gratuita dei sette giorni e Contatti utilizzano lo stesso collegamento al modulo ospitato Brevo, con apertura esplicita, senza referrer, parametri personali o raccolta di dati nel codice d'integrazione.
- Strumenti e guida restano accessibili senza iscrizione. Il canale professionale Zoho in Contatti resta indipendente. Mental Pro mantiene il rinvio al sito ufficiale; nessuna integrazione checkout, nessuna sincronizzazione clienti, nessun trasferimento dei dati dei questionari. BioSignal Sleep non è stato modificato; il canale generale Contatti è già presente.
- Il collegamento è validato rispetto all'origine e al percorso configurati; i nuovi pannelli restano nascosti se non configurato. La guida stampabile non contiene il pannello newsletter.
- Aggiunto scripts/test-newsletter-links.cjs alla QA browser esistente: 5 pagine × 3 profili desktop/mobile, navigazione intercettata localmente senza invii a Brevo. Verifica statica dei cinque collegamenti completata; esito del nuovo test browser da verificare nei run della PR. Non equivale a verifica mobile del modulo Brevo ospitato.
- Nessuna modifica alle informative in questo intervento; DPA, conservazione, tracking effettivo e aggiornamento della versione consenso restano da approvare punto per punto. Nessun merge, pubblicazione o attivazione Brevo. Il Worker Cloudflare resta sospeso.

## Riscontri del 14 dicembre 2026

- Nell’editor Brevo, Welcome #1 usa il trigger «Modulo inviato» per la stessa Newsletter di TEST #2. Il ramo A supera due controlli su DOUBLE_OPT-IN, OPT_IN e iscrizione alle campagne prima delle tre scritture e del benvenuto. Entrambi i rami B terminano con Uscita. Filtro di prova e attesa di cinque minuti presenti solo in TEST #2. Il rientro è disabilitato in entrambe al momento dell’ispezione. Nessun test inviato da #1.
- Le statistiche storiche di TEST #2 mostrano tre passaggi per ciascuna azione #18, #17 e #16. Il contatto autorizzato mostra data 01/12/2026, versione 2026-11-13 e fonte Newsletter. La data dinamica è del workflow. Il momento di conferma DOI resta negli eventi.
- Modulo pubblico raggiunto dal collegamento su Contatti di staging. A larghezza 390 px, campo di consenso obbligatorio e deselezionato, link all’informativa visibile, nessuno scorrimento orizzontale. Il messaggio salvato invita a controllare la posta. La frase della bozza su cinque minuti, Spam e Promozioni è in attesa di pubblicazione.
- Chromium mobile, prova integrata del modulo guida e del Worker con provider simulati: destinatario estraneo respinto, unico invio SMTP simulato senza operazioni Newsletter o Contatti, segreti lato Worker. Consegna reale in staging ancora da verificare.
- La versione attualmente pubblicata dell’informativa è del 13 novembre 2026, coerente con il valore configurato in Brevo. Prima del rilascio, approvare per punto il testo aggiornato, verificare gli accordi applicabili, la conservazione del consenso e il tracciamento dei modelli, poi allineare la nuova versione salvata nel workflow.

Nessuna automazione attivata, nessun invio, nessuna modifica al modulo pubblico e nessuna modifica legale pubblicata.
