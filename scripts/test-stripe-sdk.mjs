import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import test from 'node:test';
import {openOrderStore} from '../integrations/shop/order-store.mjs';
import {createTestOrder} from '../integrations/shop/orders.mjs';
import {testCheckout} from '../integrations/shop/stripe-test.mjs';

const require=createRequire(import.meta.url);
const Stripe=require(process.env.SHOP_STRIPE_MODULE || 'stripe');
const apiKey='sk_test_local_fixture';
const secret='whsec_local_fixture';
const stripe=new Stripe(apiKey);
const id='729aee5d-daf7-4e31-8284-d14db7798c8f';
const session='cs_test_local_fixture';

test('official Stripe SDK verifies signed events before updating the SQLite order', async () => {
 const store=openOrderStore(':memory:');
 try {
  const order=createTestOrder({id,items:[{id:'mp-1',quantity:1}],shippingCents:500});
  store.reserve(order);
  store.bindSession(id,session,'https://checkout.stripe.com/test');
  const checkout=testCheckout({Stripe,apiKey,store,webhookSecret:secret,origin:'http://127.0.0.1:8789',shippingCents:500});
  const fixture=(event, paymentStatus)=>JSON.stringify({
   id:'evt_'+event,livemode:false,
   type:event==='pending'?'checkout.session.completed':'checkout.session.async_payment_succeeded',
   data:{object:{id:session,livemode:false,client_reference_id:id,currency:'eur',amount_total:5200,
     payment_status:paymentStatus,payment_intent:'pi_test_local_fixture'}}
  });
  const deliver=(payload)=>checkout.receive(Buffer.from(payload),
   stripe.webhooks.generateTestHeaderString({payload,secret}));
  const pending=fixture('pending','unpaid');
  await deliver(pending);
  assert.deepEqual(store.status(id),{status:'awaiting_test_payment',shipped:false});
  const paid=fixture('paid','paid');
  await deliver(paid);
  await deliver(paid);
  assert.deepEqual(store.status(id),{status:'test_paid',shipped:false});
  const recorded=store.eventsAfter(0,20);
  assert.deepEqual(recorded,[{seq:1,eventId:'evt_paid',orderId:id,kind:'payment.paid'}]);
 } finally {
  store.close();
 }
});
