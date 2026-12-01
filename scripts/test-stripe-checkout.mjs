import assert from 'node:assert/strict';
import test from 'node:test';
import {testCheckout} from '../integrations/shop/stripe-test.mjs';

test('checkout uses catalog prices and reconciles signed paid events once', async () => {
 let order, sessionId, request;
 const seen = new Set();
 class Stripe {
   checkout = {sessions:{create:async (...args) => {
     request = args;
     return {id:'cs_test_fixture', livemode:false, url:'https://checkout.stripe.com/test'};
   }}};
   webhooks = {constructEventAsync:async (body, signature) => {
     if (signature !== 'fixture') throw new Error('Invalid signature');
     return body;
   }};
 }
 const store = {
   reserve(value) { return order ??= value; },
   bindSession(id, value) { assert.equal(id, order.id); sessionId = value; },
   updateSession(id, session, event, update) {
     assert.equal(id, order.id);
     assert.equal(session, sessionId);
     if (seen.has(event)) return order;
     order = update(order);
     seen.add(event);
     return order;
   }
 };
 const config = {Stripe, apiKey:'rk_test_fixture', store, shippingCents:500,
   origin:'http://localhost:3000', webhookSecret:'whsec_fixture'};
 assert.throws(() => testCheckout({...config, apiKey:'sk_live_fixture'}), /test credentials/);
 const checkout = testCheckout(config);
 await checkout.start({id:'fixture', items:[{id:'mp-1', quantity:1, cents:1}]});
 assert.equal(request[0].line_items[0].price_data.unit_amount, 4700);
 assert.equal(request[1].idempotencyKey, 'docboscia-test-checkout:fixture');
 const object = {id:sessionId, livemode:false, client_reference_id:order.id,
   currency:'eur', amount_total:5200, payment_intent:'pi_test_fixture'};
 const event = {id:'evt_unpaid', livemode:false, type:'checkout.session.completed',
   data:{object:{...object, payment_status:'unpaid'}}};
 await assert.rejects(checkout.receive(event, 'bad'), /Invalid signature/);
 assert.equal((await checkout.receive(event, 'fixture')).status, 'awaiting_test_payment');
 const paid = {...event, id:'evt_paid', type:'checkout.session.async_payment_succeeded',
   data:{object:{...object, payment_status:'paid'}}};
 assert.equal((await checkout.receive(paid, 'fixture')).status, 'test_paid');
 assert.equal(await checkout.receive(paid, 'fixture'), order);
});
