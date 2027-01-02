# MENTAL PRO — registro master

## 2 gennaio 2027 · Rilascio e autenticazione verificati

Il pannello https://mental-pro-ordini.mentalpro.workers.dev/ ha aperto la sessione operatore e letto la prima pagina del registro, con zero ordini visibili. Una seconda scheda con campo vuoto ha ricevuto Accesso negato. Nessuna chiave registrata nel codice.

La versione attiva del registro è integrations/shop/registry-worker.mjs al commit d975fa2. L’inserimento è manuale per ordini già concordati. Lo stato iniziale è in attesa. Non sono disponibili comandi di incasso. Le spedizioni richiedono una ricevuta verificata. Le comunicazioni ordine aprono una bozza nel client di posta. Nessun invio automatico per gli ordini.

La route HTTPS esatta della homepage mentalpro.it usa landing-worker.mjs. Verificate le tre preselezioni 1, 3 e 6. La richiesta del carrello resta una bozza email facoltativa e non crea un ordine. I test GitHub Shop offline QA e Mental Pro carrello pubblico sono passati. Tracking e consegna verificati con dati di prova, senza transazioni o spedizioni reali. Restano sospesi gli incassi e il collaudo commerciale completo.

## 1 gennaio 2027 · Stato verificato

- Newsletter attiva sul sito personale con PR #34. Conferma e benvenuto verificati sulla casella di prova.
- PR #35 pubblicata su /mental-pro/carrello/ del sito personale. Controllo desktop e mobile sul dominio reale superato. La richiesta prepara un messaggio nel client email. Nessun ordine, pagamento o iscrizione automatica.
- Il dominio mentalpro.it rimane separato. Prezzo singolo 47 euro più spedizione da confermare. Pacchetti da tre e sei rispettivamente 117 e 222 euro con spedizione inclusa.
- Creato il database D1 mental-pro-ordini in UE. Verificati cinque tabelle, vista mp_order_status e Worker https://mental-pro-ordini.mentalpro.workers.dev/health. Il servizio registry-worker.mjs registra ordini concordati dietro OPERATOR_KEY e LIMITER. Invii e incassi esclusi dalla versione distribuita. PR #36 per le selezioni da pagina esterna. Nessun ordine reale registrato.
- Pannello riservato e test nel branch di #33. La configurazione iniziale genera solo modalità sandbox con funzioni di scrittura disattivate. Il generatore scripts/build-orders-config.mjs richiede MP_D1_ID del database dedicato. Non versionare la configurazione generata. Applicare prima order-ledger.sql e poi operations.sql solo al database dedicato. Impostare OPERATOR_KEY come segreto casuale lungo almeno 40 caratteri e MERCHANT come identificativo ambiente. Non inserire mai le credenziali nel repository.
- L'inserimento manuale di un ordine concordato richiede REGISTER. Le notifiche di servizio richiedono NOTIFY, BREVO_API_KEY e modalità live. Una risposta accepted prova la presa in carico, non la consegna. Per sending o review controllare Brevo prima di ritentare.
- La spedizione richiede FULFILL e una ricevuta verificabile tramite PayPal. Nessun comando di incasso nel pannello. Da completare il collegamento al checkout quando sarà disponibile il conto idoneo. Verificare anche condizioni di vendita, identità del venditore e dati di spedizione prima dell'apertura.
- Il testo seguente documenta lo stato storico.

Aggiornato il 30 dicembre 2026 dopo verifica live della pagina Mental Pro e nuova esecuzione dei test offline. Registro tecnico del lavoro svolto nel repository, con distinzione tra prove documentate, test ripetuti in questa sessione e attività ancora dipendenti da accessi o decisioni.

## Stato sintetico

Il CRM dispone di un modulo newsletter e di flussi Brevo già collaudati in precedenza secondo i verbali del repository, ma nessuna automazione di produzione è stata riattivata in questa sessione. La pagina live di mentalpro.it mostra offerte correnti da €47 (1 confezione), €117 (3 confezioni) ed €222 (6 confezioni), con spedizione gratuita esplicita per i bundle da 3 e 6. Il catalogo offline contiene gli stessi importi ma resta disabilitato. La pagina non mostra il costo di spedizione della confezione singola e i CTA non avviano un checkout. Le modifiche di questo intervento sono nella PR draft #32, senza merge o deploy. PayPal con account personale non offre qui una conferma API verificabile: è stato aggiunto un adapter di pagamento manuale, non ancora collegato al sito. Non è stato eseguito alcun pagamento reale, campagna o ordine di produzione.

## Inventario verificato

| Componente | Evidenza corrente | Stato |
|---|---|---|
| `Robyboscia/sito-personale` | Repository pubblico, branch predefinito `main` a `f34c085` | Consultato; nessuna modifica a `main` |
| `Robyboscia/dormire-facile` | Repository pubblico, branch `main`, commit `c223cf9` del 12/06/2026, CNAME `www.dormirefacile.com` | Pagina live verificata: libro €29,90 con spedizione gratuita. CTA principale punta a `#` e non apre un checkout; nessun form/endpoint ordine nel repo |
| PR #30 | `crm/brevo-newsletter` a `6647168`, aperta, in bozza, non unita | Revisione CRM/privacy e QA. Non equivale a rilascio |
| `crm/brevo-newsletter` | Contiene modulo CRM, documentazione e QA; include verifiche accessibilità/privacy e riferimenti a Brevo | Branch più aggiornato per CRM e revisioni, ancora separato da `main` |
| `dev/shop-checkout` | `9c1d7b2`, base di questo intervento | Checkout Stripe solo test, ordini SQLite locali e spedizione di test. Contiene già il worker email CRM e i test CRM, ma non tutte le successive modifiche legali/accessibilità della PR #30 |
| `codex/mental-pro-paypal-manual-20261230` | PR draft #32, head da verificare prima del push di questo aggiornamento | Include adapter PayPal manuale, mock FRADEPO, QA offline e 27 file CRM/privacy/accessibilità riconciliati con checkout in merge pulito. PR aperta, non unita |
| `shop/cart-prototype` | `828cb37` | Prototipo carrello e fulfillment offline; non è il checkout più completo |
| Brevo | Account live consultato in questa sessione; mittente verificato, `drrobertoboscia.com` autenticato e branded, DMARC configurato | Nessun cambiamento ai dati o alle automazioni; flussi #1 e #2 inattivi |
| Zoho Mail | Tentativo di accesso; la password salvata è stata rifiutata come obsoleta. OTP email richiesto | OTP non recuperabile dal Gmail collegato, che è un’altra casella. Accesso non completato |
| Cloudflare | Dashboard login consultata; la pagina restituisce ripetutamente “There was a problem with verification” anche dopo un ricaricamento | Nessun accesso o deploy; errore di accesso segnalato, non aggirato |
| `mentalpro.it` | Il sito è live e verificato; l’elenco repo GitHub del profilo non mostra una repository `mentalpro`. Il backend/hosting non è stato verificato. La pagina mostra €47/€117/€222, bonus per bundle e spedizione gratuita dai 3 pezzi, ma i CTA restano `/#` e non si apre checkout | Integrazione e checkout non verificati |
| `dormirefacile.com` | Repository separato e pagina live verificati. La pagina carica GA4 solo dopo consenso cookie; gli ordini non sono collegati perché la CTA principale è `href="#"` | Nessun flusso ordine o API rilevato; prezzo libro €29,90 e spedizione gratuita visibili |
| Hub/Marketing Manager/Workspace–Social Bridge | Non individuati come repo o endpoint proprietari nei controlli GitHub/repository locali effettuati | Stato e hosting non determinati |
| FRADEPO | Email del 7–8 ottobre con quotazione indicativa; email/pratica SUAP del 14 ottobre; stand-by confermato il 21 ottobre e sollecito del 10 novembre. Allegato SUAP è una distinta non firmata, non prova una registrazione completata | Adattatore offline simulato aggiunto; nessun contratto firmato, ricevuta finale, API, credenziali o procedura operativa confermata |

## Verifiche Brevo live del 30 dicembre 2026

- Mittente `Dr. Roberto Boscia <info@drrobertoboscia.com>`: stato `Verified`, IP condiviso. La pagina indicava che il dominio del mittente è conforme ai requisiti sender di Google, Yahoo e Microsoft e mostrava DMARC configurato.
- Dominio `drrobertoboscia.com`: stato `Authenticated`, branding `Branded`, sottodominio di tracking branded `email`. Brevo riportava “All domains are authenticated.”
- Automazione #1 `Welcome message`: `Inactive`, ultima modifica circa 29 giorni fa (1 dicembre). Trigger `Form submitted` per il modulo Newsletter – Dr. Roberto Boscia, nessun contact filter sul trigger. La canvas mostrava due split condizionali con `DOUBLE_OPT-IN` / `OPT_IN` e una sola azione visibile di aggiornamento `VERSIONE_INFORMATIVA_MARKETING` al valore `2026-11-13`. Non risultavano visibili le scritture `FONTE_CONSENSO_MARKETING` e `DATA_CONFERMA_MARKETING` né un’azione email. Differisce dai verbali che descrivevano tre scritture. Non attivare.
- Automazione #2 `TEST – Newsletter`: `Inactive`, ultima modifica 1 dicembre. Il trigger è lo stesso modulo senza contact filters; include split di consenso, attesa di cinque minuti, invio di benvenuto e tre aggiornamenti attributo. Nel report con intervallo 30/11–30/12/2026 risultavano 4 avviati, 4 conclusi, 0 attivi, 0 rimossi, 3 consegnati, 0 aperture, 1 clic unico e 0 disiscrizioni. La vista canvas riportava invece per il nodo email 4 contatti, 1 apertura (25%) e 1 clic (25%). La discrepanza tra viste non è stata risolta. Non attivare.
- Non è stata inviata alcuna email di test, campagna o modifica live. La pagina live mentalpro.it è stata osservata senza modifiche: offerte €47/€117/€222 e CTA che puntano a `/#`. I verbali storici restano l’unica evidenza dei precedenti otto test.

## Lavoro effettuato in questa sessione

- Recuperati metadata del repository, branch indicati e PR #30. La PR è aperta e draft. Il suo testo dichiara che checkout, pixel, pubblicazione e invii marketing non erano attivati. Gli Actions associati al head della PR #30 sono stati verificati via API: QA CRM service, autovalutazione, portale legale e diari privacy hanno conclusione `success` (run 55, 85, 26 e 47). Sono CI del branch CRM, non prove di produzione né del checkout integrato.
- Recuperato e verificato il branch `dev/shop-checkout`. Il server è loopback-only, richiede segreti Stripe di test, database locale e spedizione esplicita di prova. Il ritorno dal checkout non conferma pagamento.
- Verificata la pagina pubblica mentalpro.it: €47 per 1 confezione, €117 per 3 confezioni (€39/unità), €222 per 6 confezioni (€37/unità); spedizione gratuita indicata per bundle da 3 e 6. I tre importi corrispondono al catalogo offline esistente. Questo non abilita ordini: i CTA live puntano a `/#`, il catalogo resta disabilitato e il costo di spedizione per 1 confezione non è pubblicato.
- Aggiunto `integrations/shop/paypal-manual.mjs`. Espone istruzioni d'attesa e una regola pura di conferma che richiede operatore fidato, ID transazione, corrispondenza ordine/importo/valuta e stato iniziale in attesa. Non esegue chiamate PayPal e non viene ancora collegato all'HTTP pubblico.
- Aggiunto `scripts/test-paypal-manual.mjs` con 4 test offline. Collegato il test al workflow shop QA. Aperta la PR draft #32 contro `dev/shop-checkout`, senza merge.
- Aggiornata la documentazione shop per registrare lo stato reale e i prerequisiti del flusso PayPal.
- Nessuna modifica a copy commerciale, prezzi, dati CRM, account collegati o siti pubblici.
- Recuperata la corrispondenza FRADEPO: costi indicativi, funzioni, chiarimenti sulla riga d’ordine, pratica SUAP non firmata e stato di stand-by. Aggiunto `integrations/shop/fradepo-adapter.mjs` solo come simulazione offline con test di validazione e tracking mock.
- Confrontati `crm/brevo-newsletter` e `dev/shop-checkout`; merge-tree e merge effettivo in worktree isolato non hanno conflitti. I 27 file CRM/privacy/accessibilità distinti dal checkout sono stati riportati nella PR draft #32 senza toccare `main`, `dev/shop-checkout` o PR #30. Nel worktree combinato, i 38 test offline passano e `git diff --check` è pulito. Nessun deploy effettuato.
- Inventariate le repository GitHub del profilo proprietario: `dormire-facile` è l’altro repository pertinente. Il sito pubblico mostra il libro a €29,90 con spedizione gratuita, ma la CTA principale è un link `#` senza checkout. La repository non contiene form o endpoint ordine. In `index.html` GA4 viene caricato solo dopo consenso cookie. Nessuna modifica al sito separato è stata fatta.

## Test ed evidenze

| Test | Risultato in questa sessione | Limiti |
|---|---:|---|
| `scripts/test-crm-service.mjs` e `scripts/test-crm-staging-form.mjs` | 12 PASS | Simulati/offline, nessuna email reale |
| `scripts/test-shop-cart.mjs` | 6 PASS | Valori catalogo corrispondenti alla pagina live, checkout ancora disabilitato |
| `scripts/test-shop-orders.mjs` | 4 PASS | Ordini di test |
| `scripts/test-order-store.mjs` | 2 PASS | SQLite locale e dati fixture |
| `scripts/test-shop-http.mjs` | 1 PASS | Server demo locale |
| `scripts/test-paypal-manual.mjs` | 4 PASS | Regole pure, nessuna transazione PayPal |
| `scripts/test-fradepo-adapter.mjs` | 8 PASS | Solo handoff e tracking simulati, nessun invio al fornitore |
| **Totale ripetuto** | **38 PASS** | Test browser separato bloccato dal Chromium mancante; nessun test live |

La GitHub Actions `Shop offline QA`, run #26 sul commit dell’adapter Fradepo, risultava `queued` all’ultima verifica; le due workflow di legal/diari sul commit successivo risultavano run #29 e #49 `queued`, quindi nessun esito CI remoto è disponibile. Il test browser `scripts/test-shop-browser.mjs` non è passato localmente. `/usr/bin/chromium` è un launcher senza il binario `/usr/lib/chromium/chromium`; anche `npx playwright install chromium` non ha potuto scaricare il browser perché il CDN ha restituito HTTP 403 nell’ambiente. La GitHub Actions installa Chromium prima del test, ma il run #26 era `queued` all’ultima verifica. Il workflow GitHub Actions installa Chromium prima del test. Il verbale `docs/verbale-brevo-2026-12-01.md` documenta otto prove su Brevo TEST #2 superate in precedenza e specifica che #1/#2 erano inattive al successivo controllo. Sono prove storiche riferite dal documento, non ripetute o verificate live oggi. Le automazioni di produzione restano non attivate.

## Prezzi, copy e decisioni

- La pagina pubblica attuale di mentalpro.it mostra €47 per 1 confezione, €117 per 3 confezioni (€39/unità) e €222 per 6 confezioni (€37/unità). Indica spedizione gratuita per i bundle da 3 e 6, ma non il costo del singolo ordine. I CTA puntano a `/#`, quindi sono importi mostrati sul sito, non una prova di un checkout funzionante. Il catalogo offline usa gli stessi valori e rimane disabilitato. La mail cliente del 24/07/2024 riportava €8 spedizione e sconti diversi: dato storico in conflitto con l’offerta pubblica attuale, non viene applicato.
- Il costo di spedizione del test è una fixture esplicita. La pagina live afferma spedizione gratuita per bundle da 3 e 6 e indica tempi/tracking, ma non la tariffa per 1 confezione. Le tariffe FRADEPO recuperate via email sono indicazioni IVA esclusa, non confermate contrattualmente e non sono usate nel checkout.
- Copy approvati non modificati. Dove manca il copy operativo, non è stato inventato testo promozionale.
- PayPal personale: si mantiene il percorso di verifica manuale. Un pagamento è registrato solo da una procedura server-side autorizzata dopo verifica nel conto. Non affidarsi al ritorno del cliente o ad autocertificazioni.
- Stripe resta presente solo per QA test. Per eventuale attivazione va mantenuto dietro un provider adapter e con segreti server-side.

## Blocchi effettivi

1. **Prezzi e offerta** — la pagina live mostra €47/1, €117/3 e €222/6, con spedizione gratuita per i bundle da 3 e 6. La spedizione singola non è indicata; CTA senza checkout. La mail cliente del 2024 contiene regole ormai divergenti. Prima di abilitare ordini restano da accertare tariffa singola, corrispondenza tra bonus digitali e bundle, gestione rimborsi e dati fiscali/legali. Non vengono inferite condizioni ulteriori.
2. **Spedizione** — per Mental Pro mancano tariffa, zone, soglie, tempi e condizioni approvate. Il sito del libro mostra €29,90 con spedizione gratuita, ma non ha checkout operativo. FRADEPO ha fornito solo valori indicativi per i prodotti in deposito, non una conferma per il libro né un listino contrattuale.
3. **Dati dell'ordine e adempimenti** — manca conferma del soggetto venditore, dati fiscali, condizioni di vendita, recesso, IVA, fatturazione e privacy effettiva.
4. **PayPal** — per pagamento automatico e riconciliazione serve un account/configurazione abilitata alle API, webhook e credenziali non recuperabili dal repository. Il percorso manuale richiede accesso a PayPal e un endpoint admin protetto; non è stato pubblicato né attivato.
5. **Brevo live** — mittente e dominio risultano autenticati. Restano da verificare DPA/conservazione, liste/attributi effettivi e integrazione ordini/clienti. Le automazioni #1 e #2 sono inattive; #1 diverge dai verbali e #2 mostra statistiche discrepanti tra viste. Non attivare finché non è chiarita la configurazione e verificata l’eleggibilità dei destinatari.
6. **Zoho e Cloudflare** — Zoho richiede un OTP email non raggiungibile dal Gmail collegato; la password salvata è obsoleta. Cloudflare resta bloccato dall’errore di verifica mostrato alla login anche dopo un reload. Il repository `dormire-facile` è GitHub Pages con dominio custom, ma non sono state modificate DNS o impostazioni. Lo stato di hosting/backend di `mentalpro.it` resta non verificato.
7. **FRADEPO** — recuperata una quotazione indicativa via email (7–8 ottobre 2026), capacità e condizioni preliminari, più corrispondenza su requisiti sanitari. Il 14 ottobre è stata inviata una distinta SUAP non firmata che elenca una notifica sanitaria come allegato, non prova l’invio o l’accettazione definitiva. Il fornitore attendeva conferma per predisporre il contratto. Il 21 ottobre il progetto è stato messo in stand-by mentre si risolvevano questioni amministrative e tempi di produzione. Il 10 novembre è stato chiesto un aggiornamento. Mancano contratto firmato, ricevuta SUAP finale, tariffa packaging, procedura resi, canale ordine e specifiche/API. L’adapter è simulato e non trasmette ordini.
8. **Qualità e rilascio** — PR #30 resta draft e PR #32 resta draft. Nessun merge sul branch base o deploy è stato eseguito. Sul commit `451158c`, i workflow combinati `QA portale legale (bozza)` run #29 e `QA Diari privacy` run #49 risultavano `queued` all’ultima verifica (nessuna conclusione disponibile). Le suite offline integrate passano 38/38; i workflow combinati legal/diari run #29/#49 sono `queued`.

## Ripristino

Le modifiche restano nella PR draft #32, con PR #30 e branch di partenza intatti. `main` non è stato modificato. Per tornare allo stato di PR #32 prima della riconciliazione CRM, il commit head precedente era `8a69b18659098afe6269cd9d3f936af2abb16e9a`; il branch `crm/brevo-newsletter` conserva comunque tutte le versioni CRM originarie. Per rollback completo del lavoro PayPal/FRADEPO restano disponibili anche `dev/shop-checkout` e PR #30. Nessun segreto o dato cliente è stato aggiunto.

## Punto esatto per riprendere

1. Rivedere il diff e i check della PR draft #32 e il workflow GitHub Actions. La workflow è stata estesa per eseguire anche i test dell’adapter Fradepo nel branch di lavoro.
2. Dopo l’accesso agli account, verificare discrepanza e destinatari delle automazioni Brevo senza inviare a contatti reali; controllare liste/attributi e policy di revoca.
3. Accedere a Zoho e Cloudflare, poi completare l’inventario e le attività dipendenti dagli account.
4. Il merge pulito dei 27 file CRM/privacy/accessibilità è stato riportato nella PR draft #32. Verificare i workflow #28 e #48 e rivedere il diff completo prima di qualunque merge/deploy. I test CRM e checkout offline passano nel worktree integrato.
6. Collegare `dormirefacile.com` al checkout centralizzato solo quando il flusso live è autorizzato e collaudato. La CTA `href="#"` è ancora rotta e non è stata cambiata. Il prezzo live rilevato è €29,90 con spedizione gratuita; trattarlo come prezzo del libro del sito, non come prezzo Mental Pro.
7. Quando disponibili gli accessi e le decisioni commerciali, implementare persistenza ordini e percorso server-side PayPal manuale autenticato, poi collegare il provider al checkout.
8. Integrare solo i siti e moduli autorizzati, con test e staging senza invii massivi.
9. Per FRADEPO, riprendere la conferma commerciale e raccogliere contratto, prova di registrazione sanitaria, tariffe packaging/spedizione definitive, regole resi, schema di handoff/tracking e autenticazione. La richiesta non è stata inviata da questa sessione. Poi sostituire il mock solo con specifiche documentate e collaudare un ambiente autorizzato.

## Checkpoint 31 dicembre 2026 — ripresa operativa

Ripreso il lavoro sulla PR draft #32, senza riscrivere gli adapter esistenti o toccare main.

- `integrations/shop/manual-payment-store.mjs`: persistenza SQLite per ordini PayPal di test, importo derivato dal catalogo, riserva idempotente, conferma riservata al contesto operatore, riferimento transazione univoco a livello DB, evento payment.paid atomico e deduplicato. Non è un endpoint pubblico né una verifica automatica su PayPal. Nessun dato cliente salvato. Recipient in configurazione, non nel repository.
- `scripts/test-manual-payment-store.mjs`: tre test su persistenza, importi, conferma e riuso della transazione. Commit workflow 287739b: GitHub Actions Shop offline QA completato con success, run 53021388863 (https://github.com/Robyboscia/sito-personale/actions/runs/53021388863). Ciò riguarda la suite di sviluppo, non la produzione.
- `integrations/crm/commerce-eligibility.mjs`: gate puro per consensi, revoca, destinatario, scadenze, acquisto successivo, carrello già convertito, pagamento in attesa, riordino, riattivazione, feedback, cross-selling e messaggi transazionali. Non invia email e non contiene intervalli o testi commerciali inventati. Non è collegato a Brevo; necessita di dati autorevoli aggiornati al momento dell'invio, coda persistente e deduplicazione effettiva.
- `scripts/test-commerce-eligibility.mjs`: quattro test offline aggiunti alla QA. Commit 7c29874; run 53021511759 in coda alla prima verifica. Esito da ricontrollare.
- La PR #32 era ancora draft aperta, non unita. Nessun rilascio, pagamento, modifica dei consensi o invio reale. Il catalogo resta disabilitato. I precedenti blocchi di accesso/condizioni commerciali restano da risolvere; ricerca plugin Brevo/Cloudflare non ha restituito connettori specifici disponibili.

Prossimo punto tecnico: collegamento del registro al checkout di staging con autentica conferma operatore, flusso eventi verso una coda CRM persistente, verifiche end-to-end con dati sintetici. Nessuna attivazione live fino al collaudo e alle dipendenze documentate.

## Checkpoint successivo — integrazione staging e coda

- Verificato esito positivo GitHub Actions 53021511759 per regole di eleggibilità commerciale e registro PayPal.
- Creati server e UI PayPal locale `manual-staging-server.mjs`, `manual-staging-ui.mjs`: carrello collegato al registro persistente, importo determinato dal server, stato pagamento in attesa, conferma simulata protetta da token operatore e origine/loopback. Nessun pagamento reale o destinatario PayPal esposto. Non è un server di produzione.
- Creata `integrations/crm/commerce-queue.mjs`: job persistenti deduplicati, scadenze esplicite, rivalutazione consenso/stato ordine al momento della simulazione e rollback su errore. Non invia email. Aggiunto test di replay eventi dal registro alla coda, che esclude pagamenti di prova. Il collegamento automatico e l'invio Brevo live non sono implementati.
- Aggiunti test HTTP staging e test coda (4 nuovi casi), inclusi nel workflow shop QA al commit becddc42. Run 53022587624 in corso all'ultima verifica: https://github.com/Robyboscia/sito-personale/actions/runs/53022587624. Documentazione di avvio in integrations/shop/README.md.
- Nessun deploy o modifica account. Restano necessari accessi Brevo/Cloudflare/Zoho, individuazione ambiente di hosting Mental Pro, conferma dei dati commerciali e logistici mancanti, configurazione dei template approvati e prova live. Non sono state sostenute spese per accessi alternativi.
