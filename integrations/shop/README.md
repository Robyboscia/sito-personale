# Checkout dimostrativo

## PayPal con verifica manuale

`paypal-manual.mjs` definisce un adapter provider separato per l'eventuale conto personale. Il flusso prepara istruzioni d'attesa e non genera un ordine PayPal via API. Il ritorno del browser, una schermata del cliente o una sua dichiarazione non confermano il pagamento. L'ordine può essere marcato `paid_manual` solo dopo che un operatore fidato ha verificato nel conto PayPal la transazione, l'identificativo, l'importo esatto, la valuta e il riferimento all'ordine. La funzione di conferma richiede un contesto di autenticazione server-side separato dai dati inviati dall'acquirente.

Questo adapter è codice di dominio e test isolato, non è ancora collegato al server o al sito pubblico. Nessun endpoint amministrativo di conferma va esposto finché non è definita e collaudata un'autenticazione server-side. Il destinatario va configurato lato server, mai inserito in JavaScript pubblico. Il codice Stripe rimane nel repository per una migrazione futura e continua a rifiutare eventi live.

Il catalogo attuale usa prezzi esplicitamente illustrativi e il test Stripe richiede un costo di spedizione dimostrativo. Perciò il checkout pubblico resta disabilitato. Prima di attivare ordini reali occorrono i prezzi approvati, una regola di spedizione effettiva, dati fiscali e commerciali approvati, disponibilità e tempi di consegna verificati, e un percorso protetto per la conferma manuale.

Usare Node 24 e installare il pacchetto ufficiale `stripe@23.2.0` nell'ambiente locale di sviluppo. Avviare `node integrations/shop/test-server.mjs` dalla radice dopo avere configurato:

- `STRIPE_TEST_KEY` con credenziali del sandbox, fuori da Git.
- `STRIPE_TEST_WEBHOOK_SECRET` con la firma del listener di test.
- `SHOP_TEST_DB` con un percorso SQLite locale fuori da Git.
- `SHOP_TEST_SHIPPING_CENTS` con un intero dimostrativo esplicito, in centesimi.
- `SHOP_TEST_PORT` facoltativa, predefinita a 8789.

L'interfaccia è su `http://127.0.0.1:8789/negozio-test/`. Inoltrare gli eventi del sandbox a `/api/shop-test/webhook`. La pagina di ritorno non conferma il pagamento. La conferma richiede un evento verificato e la corrispondenza tra sessione, valuta e totale dell'ordine.

Questo server ascolta solo in loopback. Non contiene istruzioni di distribuzione pubblica.

Il registro interno `eventsAfter(cursor, limit)` restituisce le transizioni
`payment.paid`, `payment.failed` e `order.shipped` in ordine di sequenza. Scrittura dell'ordine,
deduplicazione del webhook e registrazione della transizione condividono la stessa
transazione SQLite. Le righe contengono solo ID tecnici, sequenza e tipo: nessun
indirizzo email, payload Stripe o dato sanitario. Un futuro consumatore deve
salvare il proprio cursore dopo l'elaborazione e deduplicare per `eventId`.
Il registro non è esposto via HTTP e non invia email né iscrive contatti.

Per simulare una spedizione, impostare `SHOP_TEST_DB` come per il server ed
eseguire `node integrations/shop/mark-test-shipped.mjs UUID_ORDINE`.
Il comando accetta solo un ordine di test pagato. Una seconda esecuzione per lo
stesso ordine non crea un altro evento. Lo stato di pagamento rimane distinto
dallo stato della spedizione.

## Fradepo fulfillment (simulazione offline)

`fradepo-adapter.mjs` prepara un handoff simulato per ordini già pagati, controlla righe/quantità e indirizzo, e può registrare un tracking simulato. Non effettua chiamate di rete, non salva dati e non invia ordini a Fradepo. Non esiste un endpoint o un’autenticazione documentata.

La corrispondenza del 7–8 ottobre 2026 contiene un’indicazione economica non contrattuale: setup senza costo; deposito €10/mese fino a 4 cartoni, €15 da 5 a 7, €20 da 8 in su; ricevimento €2/cartone; preparazione €0,80 per riga; packaging a consuntivo; spedizione indicativa circa €4,85 per pacco fino a 3 kg in Italia con ricarico; nessun minimo nei primi tre mesi, poi minimo €50/mese. Il fornitore ha confermato che più unità dello stesso SKU costituiscono una sola riga. Sono importi IVA esclusa e non sono usati come tariffe di vendita o checkout.

Il fornitore dichiarava gestione FEFO, registrazione lotto/scadenza, registro condiviso, DDT e tracking. Il 14 ottobre ha inviato una distinta SUAP non firmata relativa alla notifica sanitaria e ha chiesto conferma per predisporre il contratto. Il 21 ottobre il progetto è stato messo in stand-by in attesa di questioni amministrative e tempi di produzione. Non risultano contratto firmato, ricevuta SUAP definitiva, tariffa d’imballaggio confermata o canale tecnico.

## Staging locale PayPal e coda CRM

Con Node 24, configurare SHOP_TEST_DB (SQLite fuori da Git), SHOP_TEST_SHIPPING_CENTS (fixture esplicita), SHOP_TEST_OPERATOR_TOKEN (segreto casuale di almeno 32 caratteri, fuori da Git). Avviare `node integrations/shop/manual-staging-server.mjs`, porta 8790 predefinita. Il server accetta solo loopback e origine esatta; aprire http://127.0.0.1:8790/negozio-test/. Il pulsante crea un ordine simulato, senza collegamenti o destinatario PayPal reale. La conferma POST /api/manual-test/confirm richiede token Bearer e origine esatta, ID ordine e oggetto evidence con provider, orderId, transactionId, currency, amountCents. Usare esclusivamente dati sintetici. Non distribuire questo server in produzione.

La coda SQLite `integrations/crm/commerce-queue.mjs` conserva job tecnici deduplicati e rivaluta lo stato corrente al momento della simulazione. Non invia email e non registra invii reali. Il test di integrazione riproduce gli eventi di pagamento dal registro verso la coda, verificando che eventi di test siano esclusi. La configurazione live, l'acquisizione dei dati cliente, il resolver autorevole Brevo, i tempi e i template approvati e la consegna effettiva restano separati. Non usare il token di test come autenticazione di produzione.
