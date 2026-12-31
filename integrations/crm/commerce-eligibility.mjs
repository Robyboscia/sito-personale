// Pure eligibility gate: no scheduling, network, real recipients or sends.
// Supply current authoritative order/consent state at dispatch time, not cached entry state.
const marketingKinds = new Set(['cart.abandoned','customer.reorder','customer.reactivate','customer.feedback','customer.cross_sell']);
const serviceKinds = new Set(['order.received','payment.paid','order.shipped','digital.delivery']);
const paid = order => order?.mode !== 'test' && ['paid_manual','paid'].includes(order?.status);
export function commerceEligibility({kind,contact,order,cart,now,dueAt,alreadySent=false}) {
  const deny = reason => ({eligible:false,reason});
  if (!Number.isSafeInteger(now) || !Number.isSafeInteger(dueAt) || now < dueAt) return deny('not_due');
  if (alreadySent) return deny('already_sent');
  if (!contact?.id || contact.emailValid !== true || contact.hardBounce === true) return deny('invalid_recipient');
  if (marketingKinds.has(kind)) {
    if (contact.marketingConsent !== true || contact.marketingConfirmed !== true ||
        contact.marketingRevoked !== false || contact.marketingBlocked !== false) return deny('marketing_not_authorized');
    if (kind === 'cart.abandoned') {
      if (!cart?.id || cart.contactId !== contact.id || cart.state !== 'abandoned' ||
          cart.hasSubsequentOrder !== false || cart.hasPendingPayment !== false) return deny('cart_not_eligible');
    } else {
      if (!paid(order) || order.contactId !== contact.id ||
          order.refunded !== false || order.cancelled !== false) return deny('order_not_eligible');
      if (['customer.reorder','customer.reactivate'].includes(kind) &&
          (order.hasSubsequentOrder !== false || order.hasPendingPayment !== false)) return deny('customer_already_ordering');
    }
    return {eligible:true,channel:'marketing'};
  }
  if (serviceKinds.has(kind)) {
    if (!order?.id || order.mode === 'test' || order.contactId !== contact.id || order.cancelled !== false) return deny('order_not_eligible');
    if (kind !== 'order.received' && (!paid(order) || order.refunded !== false)) return deny('payment_not_confirmed');
    if (kind === 'order.shipped' && order.fulfillment !== 'shipped') return deny('not_shipped');
    if (kind === 'digital.delivery' && order.hasDigital !== true) return deny('no_digital_product');
    return {eligible:true,channel:'transactional'};
  }
  return deny('unknown_kind');
}
