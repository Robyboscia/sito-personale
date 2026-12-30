# MENTAL PRO — registro master

Aggiornato il 30 dicembre 2026. Registro tecnico del lavoro svolto nel repository, con distinzione tra prove documentate, test ripetuti in questa sessione e attività ancora dipendenti da accessi o decisioni.

## Stato sintetico

Il CRM dispone di un modulo newsletter e di flussi Brevo già collaudati in precedenza secondo i verbali del repository, ma nessuna automazione di produzione è stata riattivata in questa sessione. Il negozio disponibile è una demo locale che usa un catalogo con prezzi dichiarati illustrativi. Le modifiche di questo intervento sono nella PR draft #32, senza merge o deploy. PayPal con account personale non offre qui una conferma API verificabile: è stato aggiunto un adapter di pagamento manuale, non ancora collegato al sito. Non è stato eseguito alcun pagamento reale, campagna o ordine di produzione.

## Inventario verificato

| Componente | Evidenza corrente | Stato |
|---|---|---|
| `Robyboscia/sito-personale` | Repository pubblico, branch predefinito `main` a `f34c085` | Consultato; nessuna modifica a `main` |
| PR #30 | `crm/brevo-newsletter` a `6647168`, aperta, in bozza, non unita | Revisione CRM/privacy e QA. Non equivale a rilascio |
| `crm/brevo-newsletter` | Contiene modulo CRM, documentazione e QA; include verifiche accessibilità/privacy e riferimenti a Brevo | Branch più aggiornato per CRM e revisioni, ancora separato da `main` |
| `dev/shop-checkout` | `9c1d7b2`, base di questo intervento | Checkout Stripe solo test, ordini SQLite locali e spedizione di test. Contiene già il worker email CRM e i test CRM, ma non tutte le successive modifiche legali/accessibilità della PR #30 |
| `codex/mental-pro-paypal-manual-20261230` | PR draft #32, head `051ba5e` (ultimo head verificato) | Include adapter PayPal manuale, mock FRADEPO, QA offline e 27 file CRM/privacy/accessibilità riconciliati con checkout in merge pulito. PR aperta, non unita |
| `shop/cart-prototype` | `828cb37` | Prototipo carrello e fulfillment offline; non è il checkout più completo |
| Brevo | Account live consultato in questa sessione; mittente verificato, `drrobertoboscia.com` autenticato e branded, DMARC configurato | Nessun cambiamento ai dati o alle automazioni; flussi #1 e #2 inattivi |
| Zoho Mail | Tentativo di accesso; la password salvata è stata rifiutata come obsoleta. OTP email richiesto | OTP non recuperabile dal Gmail collegato, che è un’altra casella. Accesso non completato |
| Cloudflare | Dashboard login consultata; la pagina restituisce ripetutamente “There was a problem with verification” anche dopo un ricaricamento | Nessun accesso o deploy; errore di accesso segnalato, non aggirato |
| `mentalpro.it`, `dormirefacile.com`, hub/Marketing Manager/Workspace–Social Bridge | Non presenti in modo verificabile nel checkout locale e nessun endpoint/account collegato rilevato | Stato live non determinato |
| FRADEPO | Email del 7–8 ottobre con quotazione indicativa; email/pratica SUAP del 14 ottobre; stand-by confermato il 21 ottobre e sollecito del 10 novembre. Allegato SUAP è una distinta non firmata, non prova una registrazione completata | Adattatore offline simulato aggiunto; nessun contratto firmato, ricevuta finale, API, credenziali o procedura operativa confermata |

## Verifiche Brevo live del 30 dicembre 2026

- Mittente `Dr. Roberto Boscia <info@drrobertoboscia.com>`: stato `Verified`, IP condiviso. La pagina indicava che il dominio del mittente è conforme ai requisiti sender di Google, Yahoo e Microsoft e mostrava DMARC configurato.
- Dominio `drrobertoboscia.com`: stato `Authenticated`, branding `Branded`, sottodominio di tracking branded `email`. Brevo riportava “All domains are authenticated.”
- Automazione #1 `Welcome message`: `Inactive`, ultima modifica circa 29 giorni fa (1 dicembre). Trigger `Form submitted` per il modulo Newsletter – Dr. Roberto Boscia, nessun contact filter sul trigger. La canvas mostrava due split condizionali con `DOUBLE_OPT-IN` / `OPT_IN` e una sola azione visibile di aggiornamento `VERSIONE_INFORMATIVA_MARKETING` al valore `2026-11-13`. Non risultavano visibili le scritture `FONTE_CONSENSO_MARKETING` e `DATA_CONFERMA_MARKETING` né un’azione email. Differisce dai verbali che descrivevano tre scritture. Non attivare.
- Automazione #2 `TEST – Newsletter`: `Inactive`, ultima modifica 1 dicembre. Il trigger è lo stesso modulo senza contact filters; include split di consenso, attesa di cinque minuti, invio di benvenuto e tre aggiornamenti attributo. Nel report con intervallo 30/11–30/12/2026 risultavano 4 avviati, 4 conclusi, 0 attivi, 0 rimossi, 3 consegnati, 0 aperture, 1 clic unico e 0 disiscrizioni. La vista canvas riportava invece per il nodo email 4 contatti, 1 apertura (25%) e 1 clic (25%). La discrepanza tra viste non è stata risolta. Non attivare.
- Non è stata inviata alcuna email di test, campagna o modifica live. I verbali storici restano l’unica evidenza dei precedenti otto test.

## Lavoro effettuato in questa sessione

- Recuperati metadata del repository, branch indicati e PR #30. La PR è aperta e draft. Il suo testo dichiara che checkout, pixel, pubblicazione e invii marketing non erano attivati. Gli Actions associati al head della PR #30 sono stati verificati via API: QA CRM service, autovalutazione, portale legale e diari privacy hanno conclusione `success` (run 55, 85, 26 e 47). Sono CI del branch CRM, non prove di produzione né del checkout integrato.
- Recuperato e verificato il branch `dev/shop-checkout`. Il server è loopback-only, richiede segreti Stripe di test, database locale e spedizione esplicita di prova. Il ritorno dal checkout non conferma pagamento.
- Verificati i prezzi del catalogo corrente. Sono marcati nel codice come illustrativi, perciò non sono stati promossi a prezzi commerciali.
- Aggiunto `integrations/shop/paypal-manual.mjs`. Espone istruzioni d'attesa e una regola pura di conferma che richiede operatore fidato, ID transazione, corrispondenza ordine/importo/valuta e stato iniziale in attesa. Non esegue chiamate PayPal e non viene ancora collegato all'HTTP pubblico.
- Aggiunto `scripts/test-paypal-manual.mjs` con 4 test offline. Collegato il test al workflow shop QA. Aperta la PR draft #32 contro `dev/shop-checkout`, senza merge.
- Aggiornata la documentazione shop per registrare lo stato reale e i prerequisiti del flusso PayPal.
- Nessuna modifica a copy commerciale, prezzi, dati CRM, account collegati o siti pubblici.
- Recuperata la corrispondenza FRADEPO: costi indicativi, funzioni, chiarimenti sulla riga d’ordine, pratica SUAP non firmata e stato di stand-by. Aggiunto `integrations/shop/fradepo-adapter.mjs` solo come simulazione offline con test di validazione e tracking mock.
- Confrontati `crm/brevo-newsletter` e `dev/shop-checkout`; merge-tree e merge effettivo in worktree isolato non hanno conflitti. I 27 file CRM/privacy/accessibilità distinti dal checkout sono stati riportati nella PR draft #32 senza toccare `main`, `dev/shop-checkout` o PR #30. Nel worktree combinato, i 38 test offline passano e `git diff --check` è pulito. Nessun deploy effettuato.

## Test ed evidenze

| Test | Risultato in questa sessione | Limiti |
|---|---:|---|
| `scripts/test-crm-service.mjs` e `scripts/test-crm-staging-form.mjs` | 12 PASS | Simulati/offline, nessuna email reale |
| `scripts/test-shop-cart.mjs` | 6 PASS | Prezzi demo |
| `scripts/test-shop-orders.mjs` | 4 PASS | Ordini di test |
| `scripts/test-order-store.mjs` | 2 PASS | SQLite locale e dati fixture |
| `scripts/test-shop-http.mjs` | 1 PASS | Server demo locale |
| `scripts/test-paypal-manual.mjs` | 4 PASS | Regole pure, nessuna transazione PayPal |
| `scripts/test-fradepo-adapter.mjs` | 8 PASS | Solo handoff e tracking simulati, nessun invio al fornitore |
| **Totale ripetuto** | **38 PASS** | Test browser separato bloccato dal Chromium mancante; nessun test live |

La GitHub Actions `Shop offline QA`, run #26 sul commit dell’adapter Fradepo, risultava `queued` all’ultima verifica, quindi nessun esito CI è disponibile. Il test browser `scripts/test-shop-browser.mjs` non è passato localmente. `/usr/bin/chromium` è un launcher senza il binario `/usr/lib/chromium/chromium`; anche `npx playwright install chromium` non ha potuto scaricare il browser perché il CDN ha restituito HTTP 403 nell’ambiente. La GitHub Actions installa Chromium prima del test, ma il run #26 è ancora `queued` all’ultima verifica. Il workflow GitHub Actions installa Chromium prima del test. Il verbale `docs/verbale-brevo-2026-12-01.md` documenta otto prove su Brevo TEST #2 superate in precedenza e specifica che #1/#2 erano inattive al successivo controllo. Sono prove storiche riferite dal documento, non ripetute o verificate live oggi. Le automazioni di produzione restano non attivate.

## Prezzi, copy e decisioni

- Nel checkout non è stato trovato un listino commerciale corrente approvato. È stata recuperata una mail cliente del 24/07/2024 con prezzo allora comunicato di €47 per flacone, €8 spedizione, 10% di sconto da 2 unità e 10% più spedizione gratuita da 3. È una comunicazione storica, non una conferma del listino attuale, quindi non viene applicata. Il catalogo corrente (`47`, `117`, `222` euro) è esplicitamente etichettato illustrativo e non deve essere usato per ordini.
- Il costo di spedizione del test è una fixture esplicita. Le tariffe FRADEPO recuperate via email sono indicazioni IVA esclusa, non confermate contrattualmente e non sono usate nel checkout.
- Copy approvati non modificati. Dove manca il copy operativo, non è stato inventato testo promozionale.
- PayPal personale: si mantiene il percorso di verifica manuale. Un pagamento è registrato solo da una procedura server-side autorizzata dopo verifica nel conto. Non affidarsi al ritorno del cliente o ad autocertificazioni.
- Stripe resta presente solo per QA test. Per eventuale attivazione va mantenuto dietro un provider adapter e con segreti server-side.

## Blocchi effettivi

1. **Prezzi e offerta** — recuperata una comunicazione al cliente del 24/07/2024 con €47/flacone, €8 spedizione, 10% da 2 unità e 10% più spedizione gratuita da 3. Non è confermata come offerta attuale. Servono listino corrente e regole approvate per multipack, promozioni, bump, upsell e rimborsi. I prezzi demo non sono autorizzazione commerciale.
2. **Spedizione** — mancano tariffa, zone, soglie, tempi e condizioni approvate.
3. **Dati dell'ordine e adempimenti** — manca conferma del soggetto venditore, dati fiscali, condizioni di vendita, recesso, IVA, fatturazione e privacy effettiva.
4. **PayPal** — per pagamento automatico e riconciliazione serve un account/configurazione abilitata alle API, webhook e credenziali non recuperabili dal repository. Il percorso manuale richiede accesso a PayPal e un endpoint admin protetto; non è stato pubblicato né attivato.
5. **Brevo live** — mittente e dominio risultano autenticati. Restano da verificare DPA/conservazione, liste/attributi effettivi e integrazione ordini/clienti. Le automazioni #1 e #2 sono inattive; #1 diverge dai verbali e #2 mostra statistiche discrepanti tra viste. Non attivare finché non è chiarita la configurazione e verificata l’eleggibilità dei destinatari.
6. **Zoho e Cloudflare** — Zoho richiede un OTP email non raggiungibile dal Gmail collegato; la password salvata è obsoleta. Cloudflare resta bloccato dall’errore di verifica mostrato alla login anche dopo un reload. Mancano ancora accesso di deploy/hosting per mentalpro.it e dormirefacile.com e verifica del CMS/hosting effettivo.
7. **FRADEPO** — recuperata una quotazione indicativa via email (7–8 ottobre 2026), capacità e condizioni preliminari, più corrispondenza su requisiti sanitari. Il 14 ottobre è stata inviata una distinta SUAP non firmata che elenca una notifica sanitaria come allegato, non prova l’invio o l’accettazione definitiva. Il fornitore attendeva conferma per predisporre il contratto. Il 21 ottobre il progetto è stato messo in stand-by mentre si risolvevano questioni amministrative e tempi di produzione. Il 10 novembre è stato chiesto un aggiornamento. Mancano contratto firmato, ricevuta SUAP finale, tariffa packaging, procedura resi, canale ordine e specifiche/API. L’adapter è simulato e non trasmette ordini.
8. **Qualità e rilascio** — PR #30 resta draft e PR #32 resta draft. Nessun merge sul branch base o deploy è stato eseguito. Dopo la riconciliazione, i workflow `QA portale legale` run #28 e `QA Diari privacy` run #48 risultano `queued`; attendere esiti effettivi. Le suite offline integrate passano 38/38.

## Ripristino

Le modifiche restano nella PR draft #32, con PR #30 e branch di partenza intatti. `main` non è stato modificato. Per tornare allo stato di PR #32 prima della riconciliazione CRM, il commit head precedente era `8a69b18659098afe6269cd9d3f936af2abb16e9a`; il branch `crm/brevo-newsletter` conserva comunque tutte le versioni CRM originarie. Per rollback completo del lavoro PayPal/FRADEPO restano disponibili anche `dev/shop-checkout` e PR #30. Nessun segreto o dato cliente è stato aggiunto.

## Punto esatto per riprendere

1. Rivedere il diff e i check della PR draft #32 e il workflow GitHub Actions. La workflow è stata estesa per eseguire anche i test dell’adapter Fradepo nel branch di lavoro.
2. Dopo l’accesso agli account, verificare discrepanza e destinatari delle automazioni Brevo senza inviare a contatti reali; controllare liste/attributi e policy di revoca.
3. Accedere a Zoho e Cloudflare, poi completare l’inventario e le attività dipendenti dagli account.
4. Il merge pulito dei 27 file CRM/privacy/accessibilità è stato riportato nella PR draft #32. Verificare i workflow #28 e #48 e rivedere il diff completo prima di qualunque merge/deploy. I test CRM e checkout offline passano nel worktree integrato.
5. Quando disponibili gli accessi e le decisioni commerciali, implementare persistenza ordini e percorso server-side PayPal manuale autenticato, poi collegare il provider al checkout.
6. Integrare solo i siti e moduli autorizzati, con test e staging senza invii massivi.
7. Per FRADEPO, riprendere la conferma commerciale e raccogliere contratto, prova di registrazione sanitaria, tariffe packaging/spedizione definitive, regole resi, schema di handoff/tracking e autenticazione. La richiesta non è stata inviata da questa sessione. Poi sostituire il mock solo con specifiche documentate e collaudare un ambiente autorizzato.
