import {applyTestPayment, createTestOrder} from './orders.mjs';

// Server only. Stripe is the SDK constructor, and store is a durable repository.
export function testCheckout({Stripe, apiKey, store, webhookSecret, origin, shippingCents}) {
 if (!/^(rk|sk)_test_[A-Za-z0-9_]+$/.test(apiKey ?? '')) {
   throw new Error('Stripe test credentials required');
 }
 const base = new URL(origin);
 if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password ||
     (base.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(base.hostname))) {
   throw new Error('Invalid checkout origin');
 }
 if (!webhookSecret?.startsWith('whsec_')) throw new Error('Webhook secret required');
 const stripe = new Stripe(apiKey);

 async function start({id, items}) {
   const candidate = createTestOrder({id, items, shippingCents});
   const order = await store.reserve(candidate);
   if (order.status !== 'awaiting_test_payment') throw new Error('Order is no longer payable');
   const cached = await store.checkoutUrl?.(order.id);
   if (cached) return {url:cached};
   const line_items = order.lines.map(line => ({
     quantity: line.quantity,
     price_data: {currency:'eur', unit_amount:line.cents, product_data:{name:line.name}}
   }));
   if (order.shippingCents) line_items.push({
     quantity:1, price_data:{currency:'eur', unit_amount:order.shippingCents,
       product_data:{name:'Spedizione dimostrativa'}}
   });
   const session = await stripe.checkout.sessions.create({
     mode:'payment', client_reference_id:order.id, line_items,
     integration_identifier:'docboscia-test-hvjmqnbc',
     success_url:new URL('/negozio-test/?esito=ritorno', base).href,
     cancel_url:new URL('/negozio-test/?esito=annullato', base).href
   }, {idempotencyKey:'docboscia-test-checkout:' + order.id});
   if (session.livemode !== false || !session.id?.startsWith('cs_test_')) {
     throw new Error('Expected a Stripe test session');
   }
   const url = new URL(session.url);
   if (url.origin !== 'https://checkout.stripe.com') throw new Error('Unexpected checkout URL');
   await store.bindSession(order.id, session.id, url.href);
   return {url:url.href};
 }

 async function receive(rawBody, signature) {
   const event = await stripe.webhooks.constructEventAsync(rawBody, signature, webhookSecret);
   if (event.livemode !== false) throw new Error('Live events are not accepted');
   if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded',
     'checkout.session.async_payment_failed'].includes(event.type)) return 'ignored';
   const session = event.data.object;
   if (session.livemode !== false || !session.id?.startsWith('cs_test_') ||
       !session.client_reference_id) throw new Error('Invalid test session');
   return store.updateSession(session.client_reference_id, session.id, event.id, order => {
     if (session.currency !== order.currency.toLowerCase() || session.amount_total !== order.total) {
       throw new Error('Checkout total mismatch');
     }
     if (event.type === 'checkout.session.async_payment_failed') {
       return order.status === 'test_paid' ? order : {...order, status:'test_payment_failed'};
     }
     if (session.payment_status !== 'paid') return order;
     return applyTestPayment(order, {mode:'test', orderId:order.id,
       paymentId:session.payment_intent, currency:order.currency,
       amount:session.amount_total, status:'succeeded'});
   });
 }
 return {start, receive, status:id => store.status(id)};
}
