import assert from 'node:assert/strict';
import test from 'node:test';
import {paypalManualProvider} from '../integrations/shop/paypal-manual.mjs';

const provider = paypalManualProvider({recipient:'payments@example.test'});
const order = Object.freeze({id:'order_123',currency:'EUR',total:5200,status:'awaiting_manual_payment'});
const verified = Object.freeze({provider:'paypal',transactionId:'PAYPAL_TX_12345',orderId:order.id,
  amountCents:order.total,currency:'EUR'});
const trustedContext = Object.freeze({operatorAuthenticated:true});

test('checkout handoff remains unconfirmed until a trusted operator verifies PayPal', async () => {
  const handoff = await provider.start(order);
  assert.equal(handoff.paymentConfirmed,false);
  assert.equal(handoff.status,'awaiting_manual_payment');
  assert.equal(handoff.amountCents,5200);
  assert.throws(() => provider.confirm(order,verified),/trusted operator/);
  assert.equal(order.status,'awaiting_manual_payment');
});

test('verified exact PayPal transaction confirms once with an auditable reference', () => {
  const paid = provider.confirm(order,verified,trustedContext);
  assert.equal(paid.status,'paid_manual');
  assert.equal(paid.paymentProvider,'paypal-manual');
  assert.equal(paid.paymentReference,verified.transactionId);
  assert.throws(() => provider.confirm(paid,verified,trustedContext),/not awaiting/);
});

test('rejects amount, currency, order, provider, and transaction mismatches', () => {
  for (const patch of [
    {amountCents:1}, {currency:'USD'}, {orderId:'other'}, {provider:'stripe'},
    {transactionId:'x'}
  ]) assert.throws(() => provider.confirm(order,{...verified,...patch},trustedContext));
});

test('requires a configured recipient and an eligible order', async () => {
  assert.throws(() => paypalManualProvider({recipient:''}),/recipient/);
  await assert.rejects(provider.start({...order,status:'paid_manual'}),/eligible/);
});
