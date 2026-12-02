import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simulateCheckout} from '../integrations/shop/checkout-test.mjs';
import {recordTestShipment,testOrderMessage} from '../integrations/shop/fulfillment-test.mjs';
const order = outcome => simulateCheckout({id:'demo',items:[{id:'mp-1',quantity:1}],shippingCents:0,outcome}).order;
const event={mode:'test',orderId:'demo',shipmentId:'ship_1'};
test('shipment requires paid test order',()=>{
 assert.throws(()=>recordTestShipment(order('failed'),event));
 assert.throws(()=>recordTestShipment(order('succeeded'),{...event,mode:'live'}));
 assert.throws(()=>recordTestShipment(order('succeeded'),{...event,orderId:'other'}));
});
test('shipment is idempotent and preserves payment',()=>{
 const paid=order('succeeded'), shipped=recordTestShipment(paid,event);
 assert.equal(shipped.status,'test_paid');
 assert.equal(shipped.fulfillmentStatus,'test_shipped');
 assert.equal(paid.fulfillmentStatus,undefined);
 assert.equal(recordTestShipment(shipped,event),shipped);
 assert.throws(()=>recordTestShipment(shipped,{...event,shipmentId:'ship_2'}));
});
test('plain text messages are gated by order state',()=>{
 const paid=order('succeeded');
 assert.throws(()=>testOrderMessage(order('cancelled'),'payment'));
 assert.throws(()=>testOrderMessage(paid,'shipment'));
 assert.match(testOrderMessage(paid,'payment').text,/Nessun addebito reale/);
 assert.match(testOrderMessage(recordTestShipment(paid,event),'shipment').text,/Nessun invio reale/);
});
