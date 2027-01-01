import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import test from 'node:test';
import {openOrderStore} from '../integrations/shop/order-store.mjs';
import {createTestOrder} from '../integrations/shop/orders.mjs';
import {testCheckout} from '../integrations/shop/stripe-test.mjs';
import {shopServer} from '../integrations/shop/test-server.mjs';

const require=createRequire(import.meta.url);
const Stripe=require(process.env.SHOP_STRIPE_MODULE || 'stripe');
const apiKey='sk_test_local_fixture';
const secret='whsec_local_fixture';
const stripe=new Stripe(apiKey);
const id='729aee5d-daf7-4e31-8284-d14db7798c8f';
const session='cs_test_local_fixture';

test('signed Stripe HTTP events reconcile the order and expose test shipment status', async t => {
 const store=openOrderStore(':memory:');
 t.after(() => store.close());
 const origin='http://127.0.0.1:49184';
 const order=createTestOrder({id,items:[{id:'mp-1',quantity:1}],shippingCents:500});
 store.reserve(order);
 store.bindSession(id,session,'https://checkout.stripe.com/test');
 const checkout=testCheckout({Stripe,apiKey,store,webhookSecret:secret,origin,shippingCents:500});
 const server=shopServer({checkout,origin}).listen(49184,'127.0.0.1');
 t.after(() => new Promise(resolve => server.close(resolve)));
 await once(server,'listening');
 const fixture=(event, paymentStatus)=>JSON.stringify({
  id:'evt_'+event,livemode:false,
  type:event==='pending'?'checkout.session.completed':'checkout.session.async_payment_succeeded',
  data:{object:{id:session,livemode:false,client_reference_id:id,currency:'eur',amount_total:5200,
    payment_status:paymentStatus,payment_intent:'pi_test_local_fixture'}}
 });
 const deliver=async payload => {
  const response=await fetch(origin+'/api/shop-test/webhook',{
   method:'POST', body:payload,
   headers:{'Content-Type':'application/json','Stripe-Signature':stripe.webhooks.generateTestHeaderString({payload,secret})}
  });
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{received:true});
 };
 const status=async () => {
  const response=await fetch(origin+'/api/shop-test/order-status',{
   method:'POST',body:JSON.stringify({id}),headers:{'Content-Type':'application/json',origin}
  });
  assert.equal(response.status,200);
  return response.json();
 };
 const pending=fixture('pending','unpaid');
 await deliver(pending);
 assert.deepEqual(await status(),{status:'awaiting_test_payment',shipped:false});
 const paid=fixture('paid','paid');
 await deliver(paid);
 await deliver(paid);
 assert.deepEqual(await status(),{status:'test_paid',shipped:false});
 const recorded=store.eventsAfter(0,20);
 assert.deepEqual(recorded,[{seq:1,eventId:'evt_paid',orderId:id,kind:'payment.paid'}]);
 store.markShipped(id);
 assert.deepEqual(await status(),{status:'test_paid',shipped:true});
});
