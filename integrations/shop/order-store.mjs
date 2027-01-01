import {DatabaseSync} from 'node:sqlite';

export function openOrderStore(path) {
 const db = new DatabaseSync(path);
 db.exec(`
   PRAGMA busy_timeout = 5000;
   PRAGMA foreign_keys = ON;
   CREATE TABLE IF NOT EXISTS orders (
     id TEXT PRIMARY KEY, snapshot TEXT NOT NULL, session_id TEXT UNIQUE, checkout_url TEXT
   );
   CREATE TABLE IF NOT EXISTS stripe_events (
     id TEXT PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id)
   );
 `);
 const eventSchema = `
   CREATE TABLE order_events (
     seq INTEGER PRIMARY KEY,
     source_id TEXT NOT NULL UNIQUE,
     order_id TEXT NOT NULL REFERENCES orders(id),
     kind TEXT NOT NULL CHECK(kind IN ('payment.paid', 'payment.failed', 'order.shipped'))
   )
 `;
 db.exec('BEGIN IMMEDIATE');
 try {
   const existing = db.prepare("SELECT sql FROM sqlite_master WHERE name = 'order_events' AND type = 'table'").get();
   if (!existing) db.exec(eventSchema);
   else if (!existing.sql.includes("'order.shipped'")) {
     db.exec(`
       ALTER TABLE order_events RENAME TO order_events_previous;
       ${eventSchema};
       INSERT INTO order_events SELECT seq, source_id, order_id, kind FROM order_events_previous;
       DROP TABLE order_events_previous;
     `);
   }
   db.exec('COMMIT');
 } catch (error) {
   db.exec('ROLLBACK');
   db.close();
   throw error;
 }
 const get = db.prepare('SELECT * FROM orders WHERE id = ?');
 const insert = db.prepare('INSERT OR IGNORE INTO orders (id, snapshot) VALUES (?, ?)');
 const bind = db.prepare('UPDATE orders SET session_id = ?, checkout_url = ? WHERE id = ? AND session_id IS NULL');
 const seen = db.prepare('SELECT order_id FROM stripe_events WHERE id = ?');
 const record = db.prepare('INSERT INTO stripe_events (id, order_id) VALUES (?, ?)');
 const save = db.prepare('UPDATE orders SET snapshot = ? WHERE id = ?');
 const enqueue = db.prepare('INSERT INTO order_events (source_id, order_id, kind) VALUES (?, ?, ?)');
 const readEvents = db.prepare(`
   SELECT seq, source_id AS eventId, order_id AS orderId, kind
   FROM order_events WHERE seq > ? ORDER BY seq LIMIT ?
 `);
 const orderOf = row => JSON.parse(row.snapshot);
 const transaction = fn => {
   db.exec('BEGIN IMMEDIATE');
   try {
     const result = fn();
     db.exec('COMMIT');
     return result;
   } catch (error) {
     db.exec('ROLLBACK');
     throw error;
   }
 };
 return {
   reserve(candidate) {
     return transaction(() => {
       insert.run(candidate.id, JSON.stringify(candidate));
       const existing = orderOf(get.get(candidate.id));
       if (JSON.stringify(existing.lines) !== JSON.stringify(candidate.lines) ||
           existing.shippingCents !== candidate.shippingCents) throw new Error('Order contents changed');
       return existing;
     });
   },
   checkoutUrl(id) { return get.get(id)?.checkout_url; },
   status(id) {
     const row = get.get(id);
     if (!row?.session_id) return null;
     const order = orderOf(row);
     return {status:order.status, shipped:order.fulfillment === 'shipped'};
   },
   bindSession(id, session, url) {
     return transaction(() => {
       bind.run(session, url, id);
       if (get.get(id)?.session_id !== session) throw new Error('Conflicting Checkout session');
     });
   },
   updateSession(id, session, event, update) {
     return transaction(() => {
       const row = get.get(id);
       if (!row || row.session_id !== session) throw new Error('Checkout session not bound');
       if (typeof event !== 'string' || !event.startsWith('evt_')) throw new Error('Missing Stripe event ID');
       const previous = seen.get(event);
       if (previous?.order_id === id) return orderOf(row);
       if (previous) throw new Error('Conflicting Stripe event');
       const current = orderOf(row);
       const next = update(current);
       save.run(JSON.stringify(next), id);
       record.run(event, id);
       if (current.status !== next.status) {
         if (next.status === 'test_paid') enqueue.run(event, id, 'payment.paid');
         if (next.status === 'test_payment_failed') enqueue.run(event, id, 'payment.failed');
       }
       return next;
     });
   },
   eventsAfter(cursor = 0, limit = 100) {
     if (!Number.isSafeInteger(cursor) || cursor < 0 ||
         !Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
       throw new RangeError('Invalid event window');
     }
     return readEvents.all(cursor, limit).map(row => ({...row}));
   },
   markShipped(id) {
     return transaction(() => {
       const row = get.get(id);
       if (!row) throw new Error('Order not found');
       const order = orderOf(row);
       if (order.mode !== 'test' || order.status !== 'test_paid') throw new Error('Order must be paid');
       if (order.fulfillment === 'shipped') return order;
       const next = {...order, fulfillment:'shipped'};
       save.run(JSON.stringify(next), id);
       enqueue.run('shipment:' + id, id, 'order.shipped');
       return next;
     });
   },
   close() { db.close(); }
 };
}
