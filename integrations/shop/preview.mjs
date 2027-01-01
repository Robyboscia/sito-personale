import {catalog,cartSummary,readSavedCart} from './cart.mjs';
const items=new Map();
const cartKey='docboscia.shop-test.cart.v1';
try {
 for(const {id,quantity} of readSavedCart(localStorage.getItem(cartKey))) items.set(id,quantity);
} catch {
 // Browsers that deny storage can still use the cart in memory.
}
export const checkoutItems=()=>[...items].map(([id,quantity])=>({id,quantity}));
const money=new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'});
const format=cents=>money.format(cents/100);
const node=(tag,text)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el};
const products=document.querySelector('#products'),lines=document.querySelector('#lines'),total=document.querySelector('#total');
function button(text,label,action){const b=node('button',text);b.type='button';b.setAttribute('aria-label',label);b.addEventListener('click',action);return b}
function change(id,delta){
 const q=(items.get(id)||0)+delta;
 if(q>10)return;
 if(q<=0)items.delete(id);else items.set(id,q);
 try { localStorage.setItem(cartKey,JSON.stringify(checkoutItems())); } catch {}
 render(id);
 document.dispatchEvent(new Event('shop-cart-change'));
}
function render(focusId){const summary=cartSummary([...items].map(([id,quantity])=>({id,quantity})));lines.replaceChildren();if(!summary.lines.length)lines.append(node('p','Il carrello è vuoto.'));for(const line of summary.lines){const row=node('div');row.className='line';row.append(node('strong',line.name),node('span',format(line.subtotal)));const minus=button('−','Diminuisci '+line.name,()=>change(line.id,-1));minus.dataset.id=line.id;const plus=button('+','Aumenta '+line.name,()=>change(line.id,1));plus.disabled=line.quantity>=10;row.append(minus,node('span',String(line.quantity)),plus);lines.append(row)}total.textContent='Subtotale indicativo: '+format(summary.subtotal)+' · '+summary.units+' confezioni';for(const b of products.querySelectorAll('button'))b.disabled=(items.get(b.dataset.id)||0)>=10;if(focusId){const target=[...lines.querySelectorAll('button')].find(b=>b.dataset.id===focusId)||[...products.querySelectorAll('button')].find(b=>b.dataset.id===focusId);target?.focus()}}
for(const p of catalog){const card=node('article');const add=button('Aggiungi','Aggiungi '+p.name,()=>change(p.id,1));add.dataset.id=p.id;card.append(node('h3',p.name),node('p',format(p.cents)),node('p',format(p.cents/p.units)+' per confezione'),add);products.append(card)}render();
