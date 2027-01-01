import assert from 'node:assert/strict';
import test from 'node:test';
import {openCommerceQueue} from '../integrations/crm/commerce-queue.mjs';
import {openManualPaymentStore} from '../integrations/shop/manual-payment-store.mjs';
const contact={id:'fixture',emailValid:true,marketingConsent:true,marketingConfirmed:true,marketingRevoked:false,marketingBlocked:false};
const cart={id:'cart',contactId:contact.id,state:'abandoned',hasSubsequentOrder:false,hasPendingPayment:false};
test('queue deduplicates jobs, waits and checks fresh revocation before dispatch',()=>{
 const queue=openCommerceQueue(':memory:');
 try{
  const job={id:'cart:1',kind:'cart.abandoned',entityId:'cart',dueAt:100};
  queue.enqueue(job);queue.enqueue(job);
  assert.throws(()=>queue.enqueue({...job,dueAt:200}),/Conflicting/);
  assert.equal(queue.simulateDue(99,()=>{throw Error('not due');}).length,0);
  const r=queue.simulateDue(100,()=>({contact:{...contact,marketingRevoked:true},cart}));
  assert.equal(r[0].state,'simulated_excluded');
  assert.equal(queue.simulateDue(101,()=>({contact,cart})).length,0);
 }finally{queue.close();}
});
test('checkout events can be replayed into the queue without duplicate jobs or test sends',async()=>{
 const store=openManualPaymentStore(':memory:',{recipient:'payments@example.test'});
 const queue=openCommerceQueue(':memory:');
 try{
  await store.reserve({id:'order1',items:[{id:'mp-1',quantity:1}],shippingCents:500});
  store.confirm('order1',{provider:'paypal',orderId:'order1',transactionId:'PAYPAL_TEST_123',currency:'EUR',amountCents:5200},{operatorAuthenticated:true});
  for(let i=0;i<2;i++) for(const e of store.eventsAfter()) queue.enqueue({id:e.eventId,kind:e.kind,entityId:e.orderId,dueAt:0});
  const result=queue.simulateDue(0,()=>({contact,order:{id:'order1',contactId:contact.id,mode:'test',status:'paid_manual',cancelled:false,refunded:false}}));
  assert.equal(result.length,1);assert.equal(result[0].eligible,false);
 }finally{queue.close();store.close();}
});
test('subsequent purchases stop queued recovery and a resolver failure rolls back the batch',()=>{
 const q=openCommerceQueue(':memory:');
 try{
  for(const id of ['a','b'])q.enqueue({id,kind:'cart.abandoned',entityId:id,dueAt:0});
  assert.throws(()=>q.simulateDue(0,j=>{if(j.id==='b')throw Error('offline');return {contact,cart};}),/offline/);
  assert.equal(q.status('a').state,'pending');
  assert.deepEqual(q.simulateDue(0,()=>({contact,cart:{...cart,hasSubsequentOrder:true}})).map(r=>r.state),['simulated_excluded','simulated_excluded']);
 }finally{q.close();}
});
