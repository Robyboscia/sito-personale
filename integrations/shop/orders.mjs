// Pure offline order model. No network, persistence, customer data or real payment.
import {cartSummary} from './cart.mjs';
const validId = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value);
export function createTestOrder({id,items,shippingCents,currency='EUR'}){
 if(!validId(id)) throw new TypeError('Invalid order ID');
 if(currency!=='EUR') throw new RangeError('Unsupported currency');
 const cart=cartSummary(items);
 if(!cart.lines.length) throw new RangeError('Empty cart');
 // Explicit fixture required: no implicit free shipping or tax assumptions.
 if(!Number.isSafeInteger(shippingCents)||shippingCents<0||shippingCents>1000000) throw new RangeError('Test shipping quote required');
 return Object.freeze({id,mode:'test',status:'awaiting_test_payment',currency,lines:Object.freeze(cart.lines.map(Object.freeze)),subtotal:cart.subtotal,shippingCents,total:cart.subtotal+shippingCents,paymentId:null});
}
export function applyTestPayment(order,event){
 if(order?.mode!=='test'||event?.mode!=='test'||event.orderId!==order.id||!validId(event.paymentId)) throw new Error('Invalid test payment');
 if(event.currency!==order.currency||event.amount!==order.total) throw new Error('Payment mismatch');
 if(event.status!=='succeeded') throw new Error('Payment not successful');
 if(order.status==='test_paid'&&order.paymentId===event.paymentId) return order;
 if(order.status!=='awaiting_test_payment') throw new Error('Invalid order state');
 return Object.freeze({...order,status:'test_paid',paymentId:event.paymentId});
}
