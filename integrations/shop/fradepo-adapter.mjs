/**
 * Offline Fradepo fulfillment boundary.
 * No network calls, credentials, contract assumptions, or customer data persistence.
 * The email quote is indicative and the supplier was later put on stand-by.
 */
const text = (value, max = 200) => typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
const idPattern = /^[A-Za-z0-9_-]{1,80}$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export function prepareFradepoHandoff(order) {
  if (!order || !idPattern.test(order.id || '') || order.status !== 'paid_manual' && order.status !== 'test_paid') {
    throw new Error('Only a paid order with a valid ID can be handed to fulfillment');
  }
  if (!Array.isArray(order.lines) || order.lines.length === 0) throw new Error('Order lines required');
  if (!order.shippingAddress || !text(order.shippingAddress.name) || !text(order.shippingAddress.address1) ||
      !text(order.shippingAddress.city) || !text(order.shippingAddress.postalCode) || !text(order.shippingAddress.country, 2)) {
    throw new Error('Complete shipping address required');
  }
  const lines = order.lines.map(line => {
    if (!text(line.sku, 80) || !Number.isSafeInteger(line.quantity) || line.quantity < 1 || line.quantity > 999) {
      throw new Error('Invalid fulfillment line');
    }
    return Object.freeze({sku: line.sku.trim(), quantity: line.quantity});
  });
  return Object.freeze({
    provider: 'fradepo',
    mode: 'simulated_handoff',
    externalReference: `MENTALPRO-${order.id}`,
    orderId: order.id,
    lines: Object.freeze(lines),
    shippingAddress: Object.freeze({
      name: order.shippingAddress.name.trim(),
      address1: order.shippingAddress.address1.trim(),
      address2: text(order.shippingAddress.address2 || '') ? order.shippingAddress.address2.trim() : '',
      city: order.shippingAddress.city.trim(),
      postalCode: order.shippingAddress.postalCode.trim(),
      country: order.shippingAddress.country.trim().toUpperCase()
    }),
    transmissionStatus: 'not_sent',
    note: 'Simulation only. Contract, order channel, packaging, carrier tariff and health-notification evidence require confirmation.'
  });
}

export function recordFradepoTracking(handoff, update) {
  if (handoff?.provider !== 'fradepo' || handoff.mode !== 'simulated_handoff') throw new Error('Invalid Fradepo handoff');
  if (!update || !text(update.trackingNumber, 100) || !text(update.carrier, 80) || !datePattern.test(update.shippedAt || '')) {
    throw new Error('Valid simulated carrier, tracking number and date required');
  }
  return Object.freeze({...handoff, tracking: Object.freeze({
    carrier: update.carrier.trim(), trackingNumber: update.trackingNumber.trim(), shippedAt: update.shippedAt
  }), fulfillmentStatus: 'shipped'});
}
