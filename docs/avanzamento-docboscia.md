# Avanzamento tecnico DocBoscia

Aggiornato il 13 dicembre 2026. Il portale resta in pre-lancio. Le modifiche del sito sono in [PR #30](https://github.com/Robyboscia/sito-personale/pull/30), aperta in bozza. Lo shop di prova è isolato sul ramo `dev/shop-checkout`.

| Cantiere | Evidenza verificata | Verifica ancora aperta |
| --- | --- | --- |
| Shop Stripe | Suite offline passata al commit `9c1d7b2`. Il webhook HTTP con firma sintetica calcolata dall’SDK aggiorna SQLite, gestisce una riconsegna una sola volta e mantiene distinti pagamento e spedizione di prova. Il carrello è stato provato su desktop e Pixel 7. [CI shop](https://github.com/Robyboscia/sito-personale/actions/runs/49167490257) | Checkout ospitato e consegna webhook dal provider nella sandbox autorizzata. Il connettore richiede una nuova autenticazione. |
| CRM Brevo | Otto prove di TEST #2 archiviate. Il 1 dicembre il collegamento dallo staging ha portato allo stesso modulo Brevo. Il nuovo DOI è arrivato alle 22:50 e un benvenuto è arrivato dopo la conferma alle 22:55. TEST #2 è stata poi disattivata. Il canale Contatti è un collegamento email indipendente. [Verbale Brevo](verbale-brevo-2026-12-01.md) | Consegna Contatti nel client e nella casella professionale. Verifiche autorizzate su #1, modello effettivo, conservazione e impostazioni di monitoraggio Brevo. La QA simulata del modulo di servizio copre rifiuto del destinatario, Turnstile e minimizzazione. |
| GDPR tecnico | CMP e licenza ospitati sul sito. Chromium ha confermato il caricamento dalla stessa origine su 12 pagine. La CI legale ha verificato rifiuto, revoca e default denied su tre profili, sette tentativi di invio bloccati e assenza di richieste verso tracker noti nelle pagine esaminate. [QA CMP locale](https://github.com/Robyboscia/sito-personale/actions/runs/49169446072) | DPA, conservazione e impostazioni effettive dei fornitori. Le modifiche ai testi legali vanno approvate per punto. [Checklist](checklist-audit-legale-20-punti.md) |
| Accessibilità | QA automatica superata sul commit del CMP locale. Contrasto corretto su home, Mental Pro, Libro e Assetto Biologico. Verifica tastiera del menu e del collegamento «Vai al contenuto» passata in Chromium Pixel 7 e in CI sui profili iPhone SE (Chromium) e iPhone 13 (WebKit), commit `561ad7f`. [CI menu](https://github.com/Robyboscia/sito-personale/actions/runs/49169600083) | Revisione dei casi di contrasto non determinabili automaticamente e prova con lettore di schermo. |

Gli esiti offline e simulati riguardano il perimetro indicato. Nessun merge, rilascio, invio ai clienti o pagamento reale.


## Impostazioni Brevo verificate il 13 dicembre

- TEST #2 e Welcome message #1 risultano entrambe inattive. In #1 il trigger «Modulo inviato» è limitato alla Newsletter. Sono visibili due controlli con DOUBLE_OPT-IN e OPT_IN, i tre aggiornamenti degli attributi e il benvenuto. La versione configurata è 2026-11-13 e la fonte è Newsletter. L’ispezione non prova la parità integrale delle condizioni con TEST #2 o l’esecuzione di #1.
- Consenso al tracciamento per contatto attivo. Monitoraggio dei contatti con consenso sconosciuto impostato su No.
- Nelle impostazioni transazionali, «Tracciamento anonimo delle email?» è impostato su No. I log di tutti i mittenti e le anteprime sono conservati per un mese. Pixel e link dei singoli modelli, DPA e applicabilità delle impostazioni al singolo flusso richiedono un riscontro dedicato.
- Verifica in sola lettura. Nessuna automazione attivata, nessuna email inviata.


## Riscontro sui messaggi di prova già consegnati

Lettura del MIME HTML in Gmail il 13 dicembre, limitata ai due messaggi del test staging del 1 dicembre. Nel DOI delle 22:50 e nel benvenuto delle 22:55 compaiono, ciascuno, due riferimenti immagine sul percorso `/tr/op/` del dominio di recapito, di cui almeno uno con dimensione dichiarata di un pixel. Sullo stesso dominio il DOI contiene un collegamento `/tr/cl/`; il benvenuto ne contiene tre. Le richieste ai pixel e i reindirizzamenti non sono stati eseguiti. I dati dei destinatari e gli URL individuali non sono riportati.

Il riscontro riguarda i messaggi storici e prova la presenza dei riferimenti HTML. Le impostazioni correnti e il comportamento di un nuovo invio non possono essere dedotti dal MIME del 1 dicembre. Prima del rilascio, verificare il comportamento attuale su un recapito di collaudo autorizzato nel quadro dell’approvazione sul tracking. Nessun nuovo invio o modifica a Brevo.
