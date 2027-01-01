import test from 'node:test';
import assert from 'node:assert/strict';
import {paypalOrders} from '../integrations/shop/paypal-orders.mjs';

const config = {mode:'sandbox',clientId:'fixture',secret:'fixture',merchantId:'MERCHANT1'};
const order = {id:'mp-abc',paypalId:'PAYPAL1',total:4700,currency:'EUR'};
const amount = {currency_code:'EUR',value:'47.00'};
function fixture(change=()=>{}) {
  const calls = [];
  let paid = false;
  const transport = async (url,options)=>{
    assert.equal(new URL(url).origin,'https://api-m.sandbox.paypal.com');
    assert.equal(options.redirect,'error');
    if(url.endsWith('/token')) return Response.json({access_token:'fixture'});
    calls.push(options);
    if(url.endsWith('/capture')) paid = true;
    const capture = {id:'CAPTURE1',amount:{...amount},status:'COMPLETED',final_capture:true};
    const unit = {custom_id:order.id,payee:{merchant_id:config.merchantId},amount:{...amount},
      payments:{captures:paid?[capture]:[]}};
    const remote = {id:order.paypalId,status:paid?'COMPLETED':'APPROVED',intent:'CAPTURE',purchase_units:[unit]};
    change(remote,unit,capture);
    return Response.json(remote);
  };
  return {api:paypalOrders(config,transport),calls,transport};
}
test('server issues fixed EUR amount and captures once across retries',async()=>{
  const {api,calls}=fixture();
  assert.equal(await api.create({...order,paypalId:null}),order.paypalId);
  assert.deepEqual(JSON.parse(calls[0].body).purchase_units[0].amount,amount);
  await assert.rejects(api.verify(order));
  const result=await api.capture(order);
  assert.equal(result.transactionId,'CAPTURE1');
  assert.equal(result.mode,'sandbox');
  assert.deepEqual(await api.capture(order),result);
  assert.deepEqual(calls.filter(x=>x.method==='POST').map(x=>x.headers['PayPal-Request-Id']),['new-mp-abc','pay-mp-abc']);
});
test('mismatched orders never reach capture',async()=>{
  for(const change of [r=>r.id='OTHER1',(r,u)=>u.payee.merchant_id='OTHER1',
    (r,u)=>u.custom_id='other',(r,u)=>u.amount.value='0.01',r=>r.intent='AUTHORIZE',
    r=>r.status='VOIDED',r=>r.purchase_units.push({})]){
    const {api,calls}=fixture(change);
    await assert.rejects(api.capture(order));
    assert.equal(calls.some(x=>x.method==='POST'),false);
  }
});
test('order completion alone cannot release shipping',async()=>{
  for(const change of [(r,u,c)=>c.amount.currency_code='USD',(r,u,c)=>c.amount.value='0.01',
    (r,u,c)=>c.status='PENDING',(r,u,c)=>c.status='REFUNDED',(r,u,c)=>c.final_capture=false,
    (r,u)=>u.payments.refunds=[{}],(r,u,c)=>u.payments.captures.push(c)]){
    await assert.rejects(fixture(change).api.capture(order));
  }
});
test('fail closed on invalid config or unsuccessful provider response',async()=>{
  assert.throws(()=>paypalOrders({...config,mode:''}));
  const api=paypalOrders(config,async()=>new Response(null,{status:503}));
  await assert.rejects(api.verify(order),/503/);
});

import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {orderLedger} from '../integrations/shop/order-ledger.mjs';
test('order, verified receipt and manual shipment are linked and idempotent',async()=>{
  const sql=new DatabaseSync(':memory:');
  sql.exec(readFileSync(new URL('../integrations/shop/order-ledger.sql',import.meta.url),'utf8'));
  const db={prepare:q=>({bind:(...args)=>({first:()=>sql.prepare(q).get(...args),run:()=>sql.prepare(q).run(...args)})})};
  const {transport}=fixture();
  const ledger=orderLedger(db,config,transport);
  const auth={operatorAuthenticated:true};
  const quote={id:order.id,lines:[{id:'mp-1',subtotal:4700}],shippingCents:0,total:4700,currency:'EUR'};
  const status=()=>sql.prepare('SELECT status FROM mp_order_status').get().status;
  assert.equal(await ledger.start(quote),order.paypalId);
  assert.equal(await ledger.start(quote),order.paypalId);
  await assert.rejects(ledger.start({...quote,total:4800,shippingCents:100}));
  await assert.rejects(ledger.ship(order.id,'Test','TRACK1',auth));
  assert.equal(status(),'awaiting_payment');
  assert.throws(()=>sql.exec("INSERT INTO mp_receipts VALUES('mp-abc','live','MERCHANT1',4700,'PAYPAL1','CAPTURE1','EUR',1)"));
  await ledger.capture(order.id);
  await ledger.capture(order.id);
  assert.equal(status(),'paid');
  await assert.rejects(ledger.ship(order.id,'Test','TRACK1',{}));
  await ledger.ship(order.id,'Test','TRACK1',auth);
  await ledger.ship(order.id,'Test','TRACK1',auth);
  await assert.rejects(ledger.ship(order.id,'Test','TRACK2',auth));
  assert.equal(status(),'shipped');
  await assert.rejects(ledger.deliver(order.id,'TRACK2',auth));
  await ledger.deliver(order.id,'TRACK1',auth);
  assert.equal(status(),'delivered');
  sql.close();
});
