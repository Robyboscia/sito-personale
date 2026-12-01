import {checkoutItems} from './preview.mjs';

const button = document.querySelector('#checkout');
const status = document.querySelector('#checkout-status');
let enabled = false;
let pending = false;
let attempt;
const refresh = () => { button.disabled = !enabled || pending || !checkoutItems().length; };
document.addEventListener('shop-cart-change', refresh);

button.addEventListener('click', async () => {
 const items = checkoutItems();
 if (!enabled || pending || !items.length) return;
 const snapshot = JSON.stringify(items);
 if (attempt?.snapshot !== snapshot) attempt = {snapshot, id:crypto.randomUUID()};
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
 if (outcome === 'ritorno') status.textContent = 'Rientro da Stripe. Lo stato dell’ordine dipende dalla conferma del pagamento.';
 if (outcome === 'annullato') status.textContent = 'Checkout annullato.';
}
refresh();
