import test from 'node:test';
import assert from 'node:assert/strict';
import {simulateCheckout} from '../integrations/shop/checkout-test.mjs';
const input={id:'checkout_1',items:[{id:'mp-1',quantity:2,cents:1}],shippingCents:500};
test('checkout uses catalog totals and marks only successful simulation paid',()=>{
 const result=simulateCheckout({...input,outcome:'succeeded'});
 assert.equal(result.order.total,9900);
 assert.equal(result.order.status,'test_paid');
 assert.equal(result.order.mode,'test');
});
test('failed and cancelled simulations never mark an order paid',()=>{
 for(const outcome of ['failed','cancelled']){
  const result=simulateCheckout({...input,outcome});
  assert.equal(result.outcome,outcome);
  assert.equal(result.order.status,'awaiting_test_payment');
  assert.equal(result.order.paymentId,null);
 }
});
test('checkout rejects unsupported outcomes and missing shipping',()=>{
 assert.throws(()=>simulateCheckout({...input,outcome:'live'}));
 assert.throws(()=>simulateCheckout({...input,shippingCents:undefined,outcome:'succeeded'}));
});
