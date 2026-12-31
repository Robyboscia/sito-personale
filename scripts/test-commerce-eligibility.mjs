import assert from 'node:assert/strict';
import test from 'node:test';
import {commerceEligibility} from '../integrations/crm/commerce-eligibility.mjs';
const contact={id:'fixture',emailValid:true,marketingConsent:true,marketingConfirmed:true,marketingRevoked:false,marketingBlocked:false};
const order={id:'order',contactId:contact.id,status:'paid_manual',cancelled:false,refunded:false,hasSubsequentOrder:false,hasPendingPayment:false};
const cart={id:'cart',contactId:contact.id,state:'abandoned',hasSubsequentOrder:false,hasPendingPayment:false};
const base={contact,order,cart,now:100,dueAt:100};
const allowed=(kind,patch={})=>commerceEligibility({...base,kind,...patch}).eligible;
test('revocation blocks all commercial events while preserving eligible service messages',()=>{
 for(const kind of ['cart.abandoned','customer.reorder','customer.reactivate','customer.feedback','customer.cross_sell']){
  assert.equal(allowed(kind),true);
  assert.equal(allowed(kind,{contact:{...contact,marketingRevoked:true}}),false);
  assert.equal(allowed(kind,{contact:{...contact,marketingConfirmed:false}}),false);
 }
 assert.equal(allowed('payment.paid',{contact:{...contact,marketingRevoked:true}}),true);
});
test('cart recovery stops for subsequent orders, pending payments and unrelated contacts',()=>{
 for(const patch of [{hasSubsequentOrder:true},{hasPendingPayment:true},{contactId:'other'},{state:'converted'}])
  assert.equal(allowed('cart.abandoned',{cart:{...cart,...patch}}),false);
});
test('paid events require real confirmed payment, shipping and digital state',()=>{
 for(const status of ['awaiting_manual_payment','test_paid']) assert.equal(allowed('payment.paid',{order:{...order,status}}),false);
 assert.equal(allowed('payment.paid',{order:{...order,mode:'test'}}),false);
 assert.equal(allowed('order.shipped'),false);
 assert.equal(allowed('order.shipped',{order:{...order,fulfillment:'shipped'}}),true);
 assert.equal(allowed('digital.delivery'),false);
 assert.equal(allowed('digital.delivery',{order:{...order,hasDigital:true}}),true);
});
test('reorder, scheduling and retries fail closed',()=>{
 assert.equal(allowed('customer.reorder',{order:{...order,hasSubsequentOrder:true}}),false);
 assert.equal(allowed('customer.reactivate',{order:{...order,refunded:true}}),false);
 assert.equal(allowed('customer.reorder',{dueAt:101}),false);
 assert.equal(allowed('customer.reorder',{alreadySent:true}),false);
 assert.equal(allowed('unknown'),false);
});
