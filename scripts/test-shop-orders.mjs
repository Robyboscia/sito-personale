import test from 'node:test';
import assert from 'node:assert/strict';
import {createTestOrder,applyTestPayment} from '../integrations/shop/orders.mjs';
const order=()=>createTestOrder({id:'test_1',items:[{id:'mp-3',quantity:1,cents:1}],shippingCents:500});
const event=()=>({mode:'test',orderId:'test_1',paymentId:'test_pay',currency:'EUR',amount:12200,status:'succeeded'});
test('order snapshots catalog prices and explicit fixture shipping',()=>{const o=order();assert.equal(o.total,12200);assert.equal(o.status,'awaiting_test_payment');assert.ok(Object.isFrozen(o.lines[0]));});
test('rejects empty cart and missing shipping',()=>{assert.throws(()=>createTestOrder({id:'test_1',items:[],shippingCents:0}));assert.throws(()=>createTestOrder({id:'test_1',items:[{id:'mp-1',quantity:1}]}));});
test('test payment is idempotent',()=>{const paid=applyTestPayment(order(),event());assert.equal(paid.status,'test_paid');assert.equal(applyTestPayment(paid,event()),paid);assert.throws(()=>applyTestPayment(paid,{...event(),paymentId:'other'}));});
test('rejects mismatched and live events',()=>{for(const patch of [{mode:'live'},{amount:1},{currency:'USD'},{orderId:'other'},{status:'failed'},{paymentId:''}])assert.throws(()=>applyTestPayment(order(),{...event(),...patch}));});
