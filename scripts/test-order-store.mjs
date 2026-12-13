import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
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
   assert.throws(() => store.markShipped(order.id), /must be paid/);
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
   assert.deepEqual(store.status(order.id), {status:'test_paid',shipped:false});
   assert.deepEqual(store.updateSession(order.id, 'cs_test_a', 'evt_1',
     () => assert.fail('Duplicate event ran again')), paid);
   store.updateSession(order.id, 'cs_test_a', 'evt_2', value => value);
   assert.deepEqual(store.eventsAfter(), [
     {seq:1,eventId:'evt_1',orderId:order.id,kind:'payment.paid'}
   ]);
   assert.deepEqual(store.eventsAfter(1), []);
   assert.equal(store.markShipped(order.id).fulfillment, 'shipped');
   store.markShipped(order.id);
   assert.deepEqual(store.status(order.id), {status:'test_paid',shipped:true});
   assert.deepEqual(store.eventsAfter(1), [
     {seq:2,eventId:'shipment:' + order.id,orderId:order.id,kind:'order.shipped'}
   ]);
 } finally {
   store.close();
   rmSync(dir, {recursive:true, force:true});
 }
});

test('upgrading an existing payment event table retains consumer cursors', () => {
 const dir = mkdtempSync(join(tmpdir(), 'docboscia-migrate-'));
 const path = join(dir, 'orders.sqlite');
 const old = new DatabaseSync(path);
 old.exec(`
   CREATE TABLE orders (id TEXT PRIMARY KEY, snapshot TEXT, session_id TEXT, checkout_url TEXT);
   CREATE TABLE order_events (seq INTEGER PRIMARY KEY, source_id TEXT, order_id TEXT, kind TEXT);
   INSERT INTO orders VALUES ('order_a', '{}', NULL, NULL);
   INSERT INTO order_events VALUES (9, 'evt_a', 'order_a', 'payment.paid');
 `);
 old.close();
 const store = openOrderStore(path);
 try {
   assert.deepEqual(store.eventsAfter(8), [
     {seq:9,eventId:'evt_a',orderId:'order_a',kind:'payment.paid'}
   ]);
 } finally {
   store.close();
   rmSync(dir, {recursive:true, force:true});
 }
});
