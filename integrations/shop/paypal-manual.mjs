/**
 * Manual PayPal handoff for a consumer account. This module does not create
 * PayPal orders and never treats a browser return or customer assertion as a
 * payment confirmation. A trusted operator must verify the transaction in
 * PayPal and submit its transaction ID and exact amount to the server-side
 * order store.
 */
const validOrderId = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value);
const validTransactionId = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{5,128}$/.test(value);

export function paypalManualProvider({recipient}) {
  if (typeof recipient !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
    throw new Error('Configured PayPal recipient required');
  }

  return Object.freeze({
    name: 'paypal-manual',
    async start(order) {
      if (!validOrderId(order?.id) || order?.currency !== 'EUR' ||
          !Number.isSafeInteger(order?.total) || order.total <= 0 ||
          order?.status !== 'awaiting_manual_payment') {
        throw new Error('Order is not eligible for manual payment');
      }
      return Object.freeze({
        provider: 'paypal-manual',
        orderId: order.id,
        recipient,
        amountCents: order.total,
        currency: order.currency,
        status: 'awaiting_manual_payment',
        paymentConfirmed: false,
        instructions: 'Completa il pagamento con PayPal e conserva la ricevuta. L’ordine resterà in attesa finché il pagamento non sarà verificato manualmente.'
      });
    },
    confirm(order, evidence, authContext) {
      if (!validOrderId(order?.id) || order?.status !== 'awaiting_manual_payment') {
        throw new Error('Order is not awaiting manual payment');
      }
      if (authContext?.operatorAuthenticated !== true) {
        throw new Error('Payment requires trusted operator verification');
      }
      if (evidence?.provider !== 'paypal' || !validTransactionId(evidence?.transactionId)) {
        throw new Error('Verified PayPal transaction ID required');
      }
      if (evidence.orderId !== order.id || evidence.currency !== order.currency ||
          evidence.amountCents !== order.total) {
        throw new Error('Verified payment does not match order');
      }
      return Object.freeze({
        ...order,
        status: 'paid_manual',
        paymentProvider: 'paypal-manual',
        paymentReference: evidence.transactionId
      });
    }
  });
}
