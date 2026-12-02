// Pure delivery classification; no prices, customer data, downloads or network.
// Existing catalog lines are physical until explicitly classified.
export function deliveryPlan(lines) {
  if (!Array.isArray(lines) || !lines.length) throw new RangeError('Empty delivery plan');
  const physical = [], digital = [];
  for (const line of lines) {
    if (!line || typeof line.id !== 'string' || !Number.isSafeInteger(line.quantity) || line.quantity < 1) throw new TypeError('Invalid delivery line');
    const kind = line.kind === undefined ? 'physical' : line.kind;
    if (kind !== 'physical' && kind !== 'digital') throw new RangeError('Unknown delivery kind');
    (kind === 'physical' ? physical : digital).push(Object.freeze({id:line.id,quantity:line.quantity}));
  }
  return Object.freeze({physical:Object.freeze(physical),digital:Object.freeze(digital),requiresShipping:physical.length>0,requiresDigitalDelivery:digital.length>0});
}
