import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {openOrderStore} from '../integrations/shop/order-store.mjs';
import {createTestOrder} from '../integrations/shop/orders.mjs';

test('checkout binding and consumed webhook survive reopening the database', () => {
 const dir = mkdtempSync(join(tmpdir(), 'docboscia-test-'));
 const path = join(dir, 'orders.sqlite');
 const order = createTestOrder({id:'test_1', items:[{id:'mp-1', quantity:1}], shippingCents:500});
 const url = 'https://checkout.stripe.com/test';
 let store = openOrderStore(path);
 try {
   store.reserve(order);
   assert.throws(() => store.reserve({...order, shippingCents:0}), /contents changed/);
   store.bindSession(order.id, 'cs_test_a', url);
   assert.throws(() => store.bindSession(order.id, 'cs_test_b', url), /Conflicting/);
   assert.throws(() => store.updateSession(order.id, 'cs_test_b', 'evt_1', () => order), /not bound/);
   assert.throws(() => store.updateSession(order.id, 'cs_test_a', 'evt_1', () => { throw Error('retry'); }), /retry/);
   assert.deepEqual(store.eventsAfter(), []);
   const paid = {...order, status:'test_paid'};
   store.updateSession(order.id, 'cs_test_a', 'evt_1', () => paid);
   store.close();
   store = openOrderStore(path);
   assert.equal(store.checkoutUrl(order.id), url);
   assert.equal(store.status(order.id), 'test_paid');
   assert.deepEqual(store.updateSession(order.id, 'cs_test_a', 'evt_1',
     () => assert.fail('Duplicate event ran again')), paid);
   store.updateSession(order.id, 'cs_test_a', 'evt_2', value => value);
   assert.deepEqual(store.eventsAfter(), [
     {seq:1,eventId:'evt_1',orderId:order.id,kind:'payment.paid'}
   ]);
   assert.deepEqual(store.eventsAfter(1), []);
 } finally {
   store.close();
   rmSync(dir, {recursive:true, force:true});
 }
});
