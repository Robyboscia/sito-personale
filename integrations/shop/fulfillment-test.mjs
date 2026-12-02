// Offline fulfillment state; no carrier, CRM or customer data.
const validId = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value);
export function recordTestShipment(order,event){
 if(order?.mode!=='test'||order.status!=='test_paid'||event?.mode!=='test'||event.orderId!==order.id||!validId(event.shipmentId)) throw new Error('Invalid test shipment');
 if(order.fulfillmentStatus==='test_shipped'){
  if(order.shipmentId===event.shipmentId) return order;
  throw new Error('Conflicting shipment');
 }
 return Object.freeze({...order,fulfillmentStatus:'test_shipped',shipmentId:event.shipmentId});
}
export function testOrderMessage(order,kind){
 if(order?.mode!=='test'||order.status!=='test_paid'||!validId(order.id)) throw new Error('Unpaid test order');
 if(kind==='payment') return Object.freeze({subject:'[TEST] Pagamento confermato',text:'Ordine '+order.id+': pagamento simulato confermato. Nessun addebito reale.'});
 if(kind==='shipment'&&order.fulfillmentStatus==='test_shipped'&&validId(order.shipmentId)) return Object.freeze({subject:'[TEST] Spedizione registrata',text:'Ordine '+order.id+': spedizione simulata registrata. Nessun invio reale.'});
 throw new Error('Unsupported or premature message');
}
