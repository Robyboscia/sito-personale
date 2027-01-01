import assert from 'node:assert/strict';
import test from 'node:test';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {openManualPaymentStore} from '../integrations/shop/manual-payment-store.mjs';

const config = {recipient:'payments@example.test'};
const operator = {operatorAuthenticated:true};
const request = id => ({id,items:[{id:'mp-1',quantity:1}],shippingCents:500});
const proof = (id,transactionId='PAYPAL_TX_123') => ({
  provider:'paypal',orderId:id,transactionId,currency:'EUR',amountCents:5200
});
test('reservation persists across restart; server calculates amount and never trusts buyer prices', async () => {
  const dir=mkdtempSync(join(tmpdir(),'manual-shop-'));
  let store;
  try {
    const path=join(dir,'orders.sqlite');
    store=openManualPaymentStore(path,config);
    const handoff=await store.reserve({...request('order1'),items:[{id:'mp-1',quantity:1,cents:1}]});
    assert.equal(handoff.amountCents,5200);
    assert.equal(handoff.paymentConfirmed,false);
    store.close();
    store=openManualPaymentStore(path,config);
    assert.equal(store.status('order1').status,'awaiting_manual_payment');
    await assert.rejects(store.reserve({...request('order1'),shippingCents:0}),/contents changed/);
    assert.equal(store.eventsAfter().length,0);
  } finally {store?.close();rmSync(dir,{recursive:true,force:true});}
});
test('confirmation requires operator and exact payment, emits one event even on retry', async () => {
  const store=openManualPaymentStore(':memory:',config);
  try {
    await store.reserve(request('order1'));
    assert.throws(()=>store.confirm('order1',proof('order1'),{}),/operator/);
    assert.throws(()=>store.confirm('order1',{...proof('order1'),amountCents:1},operator),/match/);
    assert.equal(store.status('order1').paymentConfirmed,false);
    assert.equal(store.confirm('order1',proof('order1'),operator).status,'paid_manual');
    store.confirm('order1',proof('order1'),operator);
    assert.equal(store.eventsAfter().length,1);
    assert.equal(store.eventsAfter()[0].kind,'payment.paid');
    assert.equal(store.eventsAfter(1).length,0);
    assert.equal((await store.reserve(request('order1'))).paymentConfirmed,true);
    assert.throws(()=>store.confirm('order1',proof('order1','OTHER_TX_123'),operator),/Conflicting/);
  } finally {store.close();}
});
test('transaction cannot pay two orders and failed confirmation rolls back', async () => {
  const store=openManualPaymentStore(':memory:',config);
  try {
    await store.reserve(request('order1'));
    await store.reserve(request('order2'));
    store.confirm('order1',proof('order1'),operator);
    assert.throws(()=>store.confirm('order2',proof('order2'),operator));
    assert.equal(store.status('order2').paymentConfirmed,false);
    assert.equal(store.eventsAfter().length,1);
    store.confirm('order2',proof('order2','SECOND_TX_123'),operator);
    assert.equal(store.eventsAfter().length,2);
  } finally {store.close();}
});

test('manual dispatch requires verified payment and matching carrier evidence',async()=>{
  const store=openManualPaymentStore(':memory:',config);
  const parcel={carrier:'Test',tracking:'TRACK_123'};
  try {
    await store.reserve(request('a'));
    assert.throws(()=>store.ship('a',parcel,operator),/payment/);
    store.confirm('a',proof('a'),operator);
    assert.throws(()=>store.ship('a',parcel,{}),/operator/);
    assert.throws(()=>store.confirmDelivery('a',parcel.tracking,operator),/mismatch/);
    const first=store.ship('a',parcel,operator);
    assert.deepEqual(store.ship('a',parcel,operator),first);
    assert.throws(()=>store.ship('a',{...parcel,tracking:'OTHER'},operator),/Conflicting/);
    await store.reserve(request('b'));
    store.confirm('b',proof('b','PAYPAL_TX_456'),operator);
    assert.throws(()=>store.ship('b',parcel,operator),/UNIQUE/);
    assert.throws(()=>store.confirmDelivery('a','OTHER',operator),/mismatch/);
    assert.throws(()=>store.confirmDelivery('a',parcel.tracking,{}),/operator/);
    const delivered=store.confirmDelivery('a',parcel.tracking,operator);
    assert.ok(delivered.delivered_at>=first.shipped_at);
    assert.deepEqual(store.confirmDelivery('a',parcel.tracking,operator),delivered);
    assert.equal(store.eventsAfter().length,2);
    assert.equal(JSON.stringify(store.status('a')).includes(parcel.tracking),false);
  } finally {store.close()}
});
