import {catalog,cartSummary} from './cart.mjs';
const quantities = new Map();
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
render();
