// Prezzi esposti su mentalpro.it. Il carrello non autorizza ordini.
export const catalog = Object.freeze([
  Object.freeze({id:'mp-1',name:'Mental Pro — 1 confezione',units:1,cents:4700}),
  Object.freeze({id:'mp-3',name:'Mental Pro — 3 confezioni',units:3,cents:11700}),
  Object.freeze({id:'mp-6',name:'Mental Pro — 6 confezioni',units:6,cents:22200})
]);
export function readSavedCart(raw) {
 try {
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.length > catalog.length) return [];
  return cartSummary(parsed).lines.map(({id, quantity}) => ({id, quantity}));
 } catch {
  return [];
 }
}
export function cartSummary(items) {
  if (!Array.isArray(items)) throw new TypeError('Carrello non valido');
  const quantities = new Map();
  for (const item of items) {
    const product = catalog.find(p => p.id === item?.id);
    if (!product || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) throw new RangeError('Articolo non valido');
    const quantity = (quantities.get(product.id) || 0) + item.quantity;
    if (quantity > 10) throw new RangeError('Quantità massima superata');
    quantities.set(product.id, quantity);
  }
  const lines = catalog.filter(p => quantities.has(p.id)).map(p => ({
    ...p, quantity: quantities.get(p.id), subtotal: p.cents * quantities.get(p.id)
  }));
  return {lines, subtotal:lines.reduce((sum,p)=>sum+p.subtotal,0), units:lines.reduce((sum,p)=>sum+p.units*p.quantity,0), currency:'EUR', checkoutEnabled:false};
}
