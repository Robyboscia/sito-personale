# Checkout dimostrativo

Usare Node 24 e installare il pacchetto ufficiale `stripe@23.2.0` nell'ambiente locale di sviluppo. Avviare `node integrations/shop/test-server.mjs` dalla radice dopo avere configurato:

- `STRIPE_TEST_KEY` con credenziali del sandbox, fuori da Git.
- `STRIPE_TEST_WEBHOOK_SECRET` con la firma del listener di test.
- `SHOP_TEST_DB` con un percorso SQLite locale fuori da Git.
- `SHOP_TEST_SHIPPING_CENTS` con un intero dimostrativo esplicito, in centesimi.
- `SHOP_TEST_PORT` facoltativa, predefinita a 8789.

L'interfaccia è su `http://127.0.0.1:8789/negozio-test/`. Inoltrare gli eventi del sandbox a `/api/shop-test/webhook`. La pagina di ritorno non conferma il pagamento. La conferma richiede un evento verificato e la corrispondenza tra sessione, valuta e totale dell'ordine.

Questo server ascolta solo in loopback. Non contiene istruzioni di distribuzione pubblica.
