// Private server module. Never bind operator or order records from a request body.
import {paypalOrders} from './paypal-orders.mjs';

export function orderLedger(db,config,transport) {
  const provider = paypalOrders(config,transport);
  const statement = (sql,...args)=>db.prepare(sql).bind(...args);
  async function get(id) {
    const row=await statement('SELECT id,total,paypal_id AS paypalId FROM mp_orders WHERE id=? AND mode=? AND merchant=?',
      id,config.mode,config.merchantId).first();
    if (!row) throw new Error('Unknown order');
    return {...row,currency:'EUR'};
  }
  function operator(context) {
    if (context?.operatorAuthenticated !== true) throw new Error('Operator required');
  }
  return {
    async start({id,lines,total,shippingCents,currency}) {
      if (!/^[a-zA-Z0-9_-]{1,34}$/.test(id) || typeof id!=='string' || currency!=='EUR' ||
          !Number.isSafeInteger(total) || total<=0 || total>99999999 ||
          !Number.isSafeInteger(shippingCents) || shippingCents<0 ||
          !Array.isArray(lines) || !lines.length ||
          lines.some(l=>!Number.isSafeInteger(l.subtotal)||l.subtotal<=0) ||
          lines.reduce((s,l)=>s+l.subtotal,shippingCents)!==total) throw new Error('Invalid quote');
      const items=JSON.stringify(lines);
      await statement('INSERT INTO mp_orders(id,mode,merchant,items,total,shipping) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING',
        id,config.mode,config.merchantId,items,total,shippingCents).run();
      const row=await get(id);
      if(!await statement('SELECT id FROM mp_orders WHERE id=? AND items=? AND total=? AND shipping=?',id,items,total,shippingCents).first())
        throw new Error('Order changed');
      if(row.paypalId) return row.paypalId;
      const paypalId=await provider.create(row);
      await statement('UPDATE mp_orders SET paypal_id=? WHERE id=? AND paypal_id IS NULL',paypalId,id).run();
      return (await get(id)).paypalId;
    },
    async capture(id) {
      const evidence=await provider.capture(await get(id));
      await statement('INSERT INTO mp_receipts(order_id,mode,merchant,total,paypal_id,capture_id,currency) VALUES(?,?,?,?,?,?,?) ON CONFLICT(order_id) DO NOTHING',
        id,evidence.mode,evidence.merchantId,evidence.amountCents,evidence.paypalId,evidence.transactionId,evidence.currency).run();
      if(!await statement('SELECT order_id FROM mp_receipts WHERE order_id=? AND capture_id=?',id,evidence.transactionId).first())
        throw new Error('Payment conflict');
      return {id,status:'paid',mode:config.mode};
    },
    async ship(id,carrier,tracking,context) {
      operator(context);
      if(typeof carrier!=='string'||typeof tracking!=='string'|| !/^[a-z0-9][a-z0-9 .-]{0,49}$/i.test(carrier)||
        !/^[a-z0-9_-]{4,80}$/i.test(tracking)) throw new Error('Invalid shipment');
      const evidence=await provider.verify(await get(id));
      carrier=carrier.trim().toUpperCase();
      const row=await statement('INSERT INTO mp_shipments(order_id,carrier,tracking) SELECT order_id,?,? FROM mp_receipts WHERE order_id=? AND capture_id=? ON CONFLICT(order_id) DO NOTHING RETURNING order_id',carrier,tracking,id,evidence.transactionId).first();
      if(!row&&!await statement('SELECT order_id FROM mp_shipments WHERE order_id=? AND carrier=? AND tracking=?',id,carrier,tracking).first())
        throw new Error('Shipping conflict');
    },
    async deliver(id,tracking,context) {
      operator(context);
      await get(id);
      if(!await statement('UPDATE mp_shipments SET delivered_at=coalesce(delivered_at,unixepoch()) WHERE order_id=? AND tracking=? RETURNING order_id',id,tracking).first())
        throw new Error('Shipment mismatch');
    }
  };
}
