// Offline only: no customer fields, network, Stripe or production credentials.
import {createTestOrder,applyTestPayment} from './orders.mjs';
export function simulateCheckout({id,items,shippingCents,outcome}){
 if(!['succeeded','failed','cancelled'].includes(outcome)) throw new RangeError('Invalid simulation outcome');
 const order=createTestOrder({id,items,shippingCents});
 if(outcome!=='succeeded') return Object.freeze({order,outcome});
 const paid=applyTestPayment(order,{mode:'test',orderId:id,paymentId:'sim_'+id.slice(0,76),currency:order.currency,amount:order.total,status:'succeeded'});
 return Object.freeze({order:paid,outcome});
}
