import {checkoutItems} from './preview.mjs';

const button = document.querySelector('#checkout');
const status = document.querySelector('#checkout-status');
let enabled = false;
let pending = false;
let attempt;
const attemptKey = 'docboscia.shop-test.attempt.v1';
try { attempt = JSON.parse(sessionStorage.getItem(attemptKey)); } catch {}
const refresh = () => { button.disabled = !enabled || pending || !checkoutItems().length; };
document.addEventListener('shop-cart-change', refresh);

button.addEventListener('click', async () => {
 const items = checkoutItems();
 if (!enabled || pending || !items.length) return;
 const snapshot = JSON.stringify(items);
 if (attempt?.snapshot !== snapshot || typeof attempt.id !== 'string') {
   attempt = {snapshot, id:crypto.randomUUID()};
   try { sessionStorage.setItem(attemptKey, JSON.stringify(attempt)); } catch {}
 }
 pending = true;
 refresh();
 status.textContent = 'Apertura del checkout di test…';
 try {
   const response = await fetch('/api/shop-test/checkout', {
     method:'POST', headers:{'Content-Type':'application/json'},
     body:JSON.stringify({id:attempt.id, items})
   });
   if (!response.ok) throw new Error('Checkout unavailable');
   const url = new URL((await response.json()).url);
   if (url.origin !== 'https://checkout.stripe.com') throw new Error('Unexpected checkout URL');
   location.assign(url.href);
 } catch {
   status.textContent = 'Checkout di test non disponibile. Riprova tra poco.';
 } finally {
   pending = false;
   refresh();
 }
});

try {
 const response = await fetch('/api/shop-test/status');
 enabled = response.ok && (await response.json()).enabled === true;
} catch {
 // The static preview remains usable without the test server.
}
if (enabled) {
 button.textContent = 'Apri checkout Stripe di test';
 const outcome = new URLSearchParams(location.search).get('esito');
 if (outcome === 'ritorno') {
   status.textContent = 'Verifica del pagamento di test…';
   try {
     const response = await fetch('/api/shop-test/order-status', {
       method:'POST', headers:{'Content-Type':'application/json'},
       body:JSON.stringify({id:attempt?.id})
     });
     if (!response.ok) throw new Error('Order unavailable');
     const result = await response.json();
     const messages = {
       awaiting_test_payment:'Pagamento di test in attesa di conferma. Ricarica per aggiornare.',
       test_paid:'Pagamento di test confermato.',
       test_payment_failed:'Pagamento di test non riuscito.'
     };
     status.textContent = Object.hasOwn(messages, result.status) ? messages[result.status] : 'Stato ordine non disponibile.';
     if (result.status === 'test_paid' && result.shipped === true) {
       status.textContent += ' Spedizione di test registrata.';
     }
     if (result.status === 'test_paid' || result.status === 'test_payment_failed') {
       attempt = {...attempt, snapshot:null};
       try { sessionStorage.setItem(attemptKey, JSON.stringify(attempt)); } catch {}
     }
   } catch {
     status.textContent = 'Stato ordine non disponibile. Ricarica per riprovare.';
   }
 }
 if (outcome === 'annullato') status.textContent = 'Checkout annullato.';
}
refresh();
