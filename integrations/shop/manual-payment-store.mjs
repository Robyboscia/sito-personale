// Offline/staging ledger. No public endpoint, real payments, customer data or email.
import {DatabaseSync} from 'node:sqlite';
import {createTestOrder} from './orders.mjs';
import {paypalManualProvider} from './paypal-manual.mjs';

export function openManualPaymentStore(path, {recipient}) {
  const provider = paypalManualProvider({recipient});
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS manual_orders (
      id TEXT PRIMARY KEY, snapshot TEXT NOT NULL, transaction_id TEXT UNIQUE
    );
    CREATE TABLE IF NOT EXISTS manual_events (
      seq INTEGER PRIMARY KEY, order_id TEXT NOT NULL UNIQUE REFERENCES manual_orders(id),
      kind TEXT NOT NULL CHECK(kind = 'payment.paid')
    );
  `);
  const select = db.prepare('SELECT * FROM manual_orders WHERE id = ?');
  const insert = db.prepare('INSERT INTO manual_orders (id,snapshot) VALUES (?,?)');
  const save = db.prepare('UPDATE manual_orders SET snapshot = ?, transaction_id = ? WHERE id = ?');
  const event = db.prepare("INSERT INTO manual_events (order_id,kind) VALUES (?, 'payment.paid')");
  const read = db.prepare("SELECT seq, 'manual:' || order_id AS eventId, order_id AS orderId, kind FROM manual_events WHERE seq > ? ORDER BY seq LIMIT ?");
  const tx = fn => {
    db.exec('BEGIN IMMEDIATE');
    try { const result = fn(); db.exec('COMMIT'); return result; }
    catch (error) { db.exec('ROLLBACK'); throw error; }
  };
  return {
    async reserve({id,items,shippingCents}) {
      const fixture = createTestOrder({id,items,shippingCents});
      const candidate = {...fixture,status:'awaiting_manual_payment',paymentProvider:'paypal-manual'};
      const order = tx(() => {
        const row = select.get(id);
        if (!row) { insert.run(id,JSON.stringify(candidate)); return candidate; }
        const existing = JSON.parse(row.snapshot);
        if (JSON.stringify(existing.lines) !== JSON.stringify(candidate.lines) ||
            existing.shippingCents !== candidate.shippingCents) throw new Error('Order contents changed');
        return existing;
      });
      if (order.status === 'paid_manual') return {orderId:id,status:order.status,paymentConfirmed:true};
      return provider.start(order);
    },
    // Caller must supply a server-derived authentication context, never buyer input.
    confirm(id,evidence,authContext) {
      if (authContext?.operatorAuthenticated !== true) throw new Error('Trusted operator required');
      return tx(() => {
        const row = select.get(id);
        if (!row) throw new Error('Order not found');
        const current = JSON.parse(row.snapshot);
        if (current.status === 'paid_manual') {
          if (evidence?.provider !== 'paypal' || evidence.orderId !== id ||
              evidence.transactionId !== row.transaction_id || evidence.amountCents !== current.total ||
              evidence.currency !== current.currency) throw new Error('Conflicting payment evidence');
          return current;
        }
        const next = provider.confirm(current,evidence,authContext);
        save.run(JSON.stringify(next),next.paymentReference,id);
        event.run(id);
        return next;
      });
    },
    status(id) {
      const row = select.get(id);
      if (!row) return null;
      const order = JSON.parse(row.snapshot);
      return {orderId:id,status:order.status,paymentConfirmed:order.status==='paid_manual'};
    },
    eventsAfter(cursor=0,limit=100) {
      if (!Number.isSafeInteger(cursor) || cursor < 0 ||
          !Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new RangeError('Invalid event window');
      return read.all(cursor,limit).map(row=>({...row}));
    },
    close() {db.close();}
  };
}
