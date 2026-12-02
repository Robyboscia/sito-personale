import {catalog,cartSummary} from './cart.mjs';
import {simulateCheckout} from './checkout-test.mjs';
import {recordTestShipment,testOrderMessage} from './fulfillment-test.mjs';
const quantities = new Map();
const paidOrders=new Map();
let paidOrder=null;
let attempt=0;
const money = new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'});
const fmt = cents => money.format(cents/100);
const el = (tag,text) => {const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node};
const button = (text,action) => {const node=el('button',text);node.type='button';node.addEventListener('click',action);return node};
const status = document.querySelector('#status');
const catalogNode = document.querySelector('#catalog');
const cartNode = document.querySelector('#cart');
function change(id,delta){
 const next=(quantities.get(id)||0)+delta;
 if(next>10){status.textContent='Limite dimostrativo raggiunto.';return}
 if(next<=0)quantities.delete(id);else quantities.set(id,next);
 render();
 status.textContent='Carrello aggiornato.';
}
for(const p of catalog){
 const article=el('article');
 article.append(el('h3',p.name),el('p',fmt(p.cents)),el('p',fmt(p.cents/p.units)+' per confezione'));
 const add=button('Aggiungi',()=>change(p.id,1));
 add.setAttribute('aria-label','Aggiungi '+p.name);
 article.append(add);catalogNode.append(article);
}
function render(){
 checkout.disabled=quantities.size===0;
 result.textContent='';
 const active=document.activeElement?.dataset?.control;
 const summary=cartSummary([...quantities].map(([id,quantity])=>({id,quantity})));
 cartNode.replaceChildren();
 if(!summary.lines.length)cartNode.append(el('p','Il carrello è vuoto.'));
 for(const line of summary.lines){
  const row=el('article');row.className='line';
  row.append(el('h3',line.name),el('p','Quantità pacchetti: '+line.quantity),el('p',fmt(line.subtotal)));
  for(const [label,delta] of [['−',-1],['+',1]]){
   const b=button(label,()=>change(line.id,delta));
   b.dataset.control=line.id+':'+delta;
   b.setAttribute('aria-label',(delta<0?'Riduci ':'Aumenta ')+line.name);
   row.append(b);
  }
  cartNode.append(row);
 }
 cartNode.append(el('p','Subtotale prodotti: '+fmt(summary.subtotal)),el('p','Confezioni totali: '+summary.units));
 if(active){const replacement=[...cartNode.querySelectorAll('button')].find(b=>b.dataset.control===active);(replacement||document.querySelector('#clear')).focus();}
}
document.querySelector('#clear').addEventListener('click',()=>{quantities.clear();render();status.textContent='Carrello svuotato.'});
const checkout=document.querySelector('button[disabled]');
checkout.textContent='Simula checkout';
const panel=el('section');
panel.append(el('h2','Checkout offline'));
const label=el('label','Esito simulato ');
const select=el('select');
for(const [value,title] of [['succeeded','Riuscito'],['failed','Fallito'],['cancelled','Annullato']]){
 const option=el('option',title);option.value=value;select.append(option);
}
label.append(select);
const result=el('p');result.setAttribute('role','status');
panel.append(el('p','Spedizione di prova: 0 € (solo fixture tecnica, non tariffa commerciale).'),label,result);
const fulfillment=el('section');
fulfillment.append(el('h2','Ordini pagati (test)'));
const orderLabel=el('label','Seleziona ordine ');
const orderSelect=el('select');
orderLabel.append(orderSelect);
orderSelect.addEventListener('change',()=>{paidOrder=paidOrders.get(orderSelect.value)||null;renderFulfillment();});
fulfillment.append(orderLabel);
const orderStatus=el('p');orderStatus.setAttribute('role','status');
const messages=el('div');
const ship=button('Registra spedizione simulata',()=>{
 if(!paidOrder)return;
 paidOrder=recordTestShipment(paidOrder,{mode:'test',orderId:paidOrder.id,shipmentId:'ship_'+paidOrder.id});
 paidOrders.set(paidOrder.id,paidOrder);
 renderFulfillment();
});
function renderFulfillment(){
 orderSelect.replaceChildren();
 for(const order of paidOrders.values()){
  const option=el('option',order.id);option.value=order.id;orderSelect.append(option);
 }
 orderSelect.disabled=paidOrders.size===0;
 if(paidOrder)orderSelect.value=paidOrder.id;
 ship.disabled=!paidOrder||paidOrder.fulfillmentStatus==='test_shipped';
 messages.replaceChildren();
 orderStatus.textContent=paidOrder?paidOrder.id+' — pagamento confermato; '+(ship.disabled?'spedizione registrata':'in attesa di spedizione'):'Nessun ordine pagato.';
 if(!paidOrder)return;
 for(const kind of (ship.disabled?['payment','shipment']:['payment'])){
  const message=testOrderMessage(paidOrder,kind);
  messages.append(el('h3',message.subject),el('p',message.text));
 }
}
fulfillment.append(orderStatus,ship,el('p','Anteprima messaggi in testo semplice: nessun invio.'),messages);
panel.append(fulfillment);
checkout.parentElement.append(panel);
renderFulfillment();
checkout.addEventListener('click',()=>{
 try{
  const {order,outcome}=simulateCheckout({id:'demo_'+(++attempt),items:[...quantities].map(([id,quantity])=>({id,quantity})),shippingCents:0,outcome:select.value});
  if(outcome==='succeeded'){paidOrder=order;paidOrders.set(order.id,order);quantities.clear();render();renderFulfillment();}
  result.textContent='Simulazione '+outcome+' — '+order.id+' — '+fmt(order.total)+' — '+order.status+'. Nessun pagamento reale.';
 }catch{result.textContent='Simulazione non riuscita. Controlla il carrello.';}
});

render();
