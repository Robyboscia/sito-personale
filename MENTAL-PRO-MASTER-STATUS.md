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
| `dev/shop-checkout` | `9c1d7b2`, base di questo intervento | Checkout Stripe solo test, ordini SQLite locali e spedizione di test |
| `codex/mental-pro-paypal-manual-20261230` | Branch del presente intervento, PR draft #32 | Adapter PayPal manuale isolato, test offline, registro master. Non unito |
| `shop/cart-prototype` | `828cb37` | Prototipo carrello e fulfillment offline; non è il checkout più completo |
| Brevo | Documenti `verbale-brevo-2026-12-01.md`, `collaudo-crm-brevo.md`, `piano-brevo-nativo.md` | Non accesso live verificato in questa sessione |
| Zoho Mail | Riferimenti a messaggi/test precedenti nei verbali | Non accesso live verificato in questa sessione |
| Cloudflare | Codice Worker e procedura staging presenti | Nessun Worker distribuito o segreto verificato |
| `mentalpro.it`, `dormirefacile.com`, hub/Marketing Manager/Workspace–Social Bridge | Non presenti in modo verificabile nel checkout locale e nessun endpoint/account collegato rilevato | Stato live non determinato |
| FRADEPO | Nessun preventivo, contratto, endpoint o credenziale trovato nel repository esaminato o nella ricerca Drive | Adattatore definitivo non realizzabile senza dati contrattuali/tecnici |

## Lavoro effettuato in questa sessione

- Recuperati metadata del repository, branch indicati e PR #30. La PR è aperta e draft. Il suo testo dichiara che checkout, pixel, pubblicazione e invii marketing non erano attivati.
- Recuperato e verificato il branch `dev/shop-checkout`. Il server è loopback-only, richiede segreti Stripe di test, database locale e spedizione esplicita di prova. Il ritorno dal checkout non conferma pagamento.
- Verificati i prezzi del catalogo corrente. Sono marcati nel codice come illustrativi, perciò non sono stati promossi a prezzi commerciali.
- Aggiunto `integrations/shop/paypal-manual.mjs`. Espone istruzioni d'attesa e una regola pura di conferma che richiede operatore fidato, ID transazione, corrispondenza ordine/importo/valuta e stato iniziale in attesa. Non esegue chiamate PayPal e non viene ancora collegato all'HTTP pubblico.
- Aggiunto `scripts/test-paypal-manual.mjs` con 4 test offline. Collegato il test al workflow shop QA. Aperta la PR draft #32 contro `dev/shop-checkout`, senza merge.
- Aggiornata la documentazione shop per registrare lo stato reale e i prerequisiti del flusso PayPal.
- Nessuna modifica a copy commerciale, prezzi, dati CRM, account collegati o siti pubblici.

## Test ed evidenze

| Test | Risultato in questa sessione | Limiti |
|---|---:|---|
| `scripts/test-crm-service.mjs` e `scripts/test-crm-staging-form.mjs` | 12 PASS | Simulati/offline, nessuna email reale |
| `scripts/test-shop-cart.mjs` | 5 PASS | Prezzi demo |
| `scripts/test-shop-orders.mjs` | 4 PASS | Ordini di test |
| `scripts/test-order-store.mjs` | 2 PASS | SQLite locale e dati fixture |
| `scripts/test-shop-http.mjs` | 1 PASS | Server demo locale |
| `scripts/test-paypal-manual.mjs` | 4 PASS | Regole pure, nessuna transazione PayPal |
| **Totale ripetuto** | **30 PASS** | Test browser separato bloccato dal Chromium mancante; nessun test live |

Il test browser `scripts/test-shop-browser.mjs` è stato tentato e non eseguito: Playwright segnala che manca il binario Chromium. Il workflow GitHub Actions installa Chromium prima del test. Il verbale `docs/verbale-brevo-2026-12-01.md` documenta otto prove su Brevo TEST #2 superate in precedenza e specifica che #1/#2 erano inattive al successivo controllo. Sono prove storiche riferite dal documento, non ripetute o verificate live oggi. Le automazioni di produzione restano non attivate.

## Prezzi, copy e decisioni

- Nessun prezzo commerciale approvato è stato trovato nei componenti checkout verificati. Il catalogo corrente (`47`, `117`, `222` euro) è esplicitamente etichettato illustrativo e non deve essere usato per ordini.
- Il costo di spedizione del test è una fixture esplicita e non un listino FRADEPO.
- Copy approvati non modificati. Dove manca il copy operativo, non è stato inventato testo promozionale.
- PayPal personale: si mantiene il percorso di verifica manuale. Un pagamento è registrato solo da una procedura server-side autorizzata dopo verifica nel conto. Non affidarsi al ritorno del cliente o ad autocertificazioni.
- Stripe resta presente solo per QA test. Per eventuale attivazione va mantenuto dietro un provider adapter e con segreti server-side.

## Blocchi effettivi

1. **Prezzi e offerta** — servono catalogo/prezzi commerciali approvati e regole per multipack, promozioni, bump, upsell e rimborsi. I prezzi demo non sono autorizzazione commerciale.
2. **Spedizione** — mancano tariffa, zone, soglie, tempi e condizioni approvate.
3. **Dati dell'ordine e adempimenti** — manca conferma del soggetto venditore, dati fiscali, condizioni di vendita, recesso, IVA, fatturazione e privacy effettiva.
4. **PayPal** — per pagamento automatico e riconciliazione serve un account/configurazione abilitata alle API, webhook e credenziali non recuperabili dal repository. Il percorso manuale richiede accesso a PayPal e un endpoint admin protetto; non è stato pubblicato né attivato.
5. **Brevo live** — per autenticazione mittenti/domini, liste, attributi, integrazione clienti e automazioni occorrono accesso live, verifica di domini e DPA/conservazione. I verbali chiedono inoltre controllo puntuale della parità #1/#2 e mantenimento delle esclusioni.
6. **Siti e hosting** — manca accesso di deploy/hosting per mentalpro.it e dormirefacile.com, oltre a verifica del CMS/hosting effettivo e dei domini mittenti.
7. **FRADEPO** — nessun preventivo/contratto, API/endpoint, schema ordine, autenticazione, tracking o processo resi reperito.
8. **Qualità e rilascio** — test accessibilità citati nella PR richiedono ricollaudo, e PR #30 resta draft. Nessun deploy o merge è stato eseguito.

## Ripristino

Le modifiche sono isolate nel branch `codex/mental-pro-paypal-manual-20261230` e nella PR draft #32, lasciando intatti `main`, PR #30 e branch di partenza. Per rollback del solo adapter eliminare i nuovi file `integrations/shop/paypal-manual.mjs` e `scripts/test-paypal-manual.mjs`, rimuovere il test aggiunto da `.github/workflows/shop-qa.yml` e ripristinare la sezione PayPal in `integrations/shop/README.md`. Nessun segreto o dato cliente è stato aggiunto.

## Punto esatto per riprendere

1. Rivedere il diff e i check della PR draft #32 e il workflow GitHub Actions.
2. Unire in un branch d'integrazione le correzioni CRM/a11y della PR #30 con il checkout più recente di `dev/shop-checkout`, senza pubblicare.
3. Quando disponibili account/accessi e decisioni commerciali, implementare persistenza ordini e percorso server-side PayPal manuale autenticato, poi collegare il provider al checkout.
4. Integrare solo i siti e moduli autorizzati, con test e staging senza invii massivi.
5. Completare Brevo, FRADEPO, automazioni e produzione solo dopo verifiche live e dipendenze disponibili.
