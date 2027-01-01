import {catalog,cartSummary,readSavedCart} from './cart.js';
const el=id=>document.getElementById(id);
const money=n=>(n/100).toLocaleString('it-IT',{style:'currency',currency:'EUR'});
const key='mp-cart-v1';
let saved=[];
try{saved=readSavedCart(sessionStorage.getItem(key))}catch{}
const items=catalog.map(p=>({id:p.id,quantity:saved.find(l=>l.id===p.id)?.quantity||0}));
const choice=items.find(l=>l.id===location.hash.slice(1));
if(choice){
 if(!saved.length)choice.quantity=1;
 else if(!choice.quantity){
  const button=document.createElement('button');button.id='incoming';
  button.textContent='Aggiungi alla selezione esistente · '+catalog.find(p=>p.id===choice.id).name;
  button.onclick=()=>{if(!choice.quantity)choice.quantity=1;button.remove();render()};
  el('products').prepend(button);
 }
 history.replaceState(null,'',location.pathname+location.search);
}
const rows=catalog.map((p,i)=>{
 const row=document.createElement('article');
 row.innerHTML='<div><strong>'+p.units+(p.units===1?' confezione':' confezioni')+'</strong><small>'+money(p.cents)+' · '+money(p.cents/p.units)+' cad.</small><small>'+(p.units===1?'Spedizione da confermare':'Spedizione gratuita inclusa')+'</small></div><div class="line"><button>−</button><output>0</output><button>+</button></div>';
 const [minus,plus]=row.querySelectorAll('button');
 for(const [b,d] of [[minus,-1],[plus,1]]){
 b.setAttribute('aria-label',(d===1?'Aggiungi ':'Rimuovi ')+p.name);
 b.onclick=()=>{items[i].quantity=Math.min(10,Math.max(0,items[i].quantity+d));render()};
 }
 el('products').append(row);
 return {minus,plus,count:row.querySelector('output')};
});
function render(){
 const chosen=items.filter(l=>l.quantity);
 const {lines,units,subtotal}=cartSummary(chosen);
 try{if(units)sessionStorage.setItem(key,JSON.stringify(chosen));else sessionStorage.removeItem(key)}catch{}
 rows.forEach(({minus,plus,count},i)=>{const q=items[i].quantity;minus.disabled=!q;plus.disabled=q===10;count.value=q});
 const summary=el('summary');
 summary.replaceChildren();
 const add=(a,b)=>{const div=document.createElement('div');div.className='line';const value=document.createElement('b');value.textContent=b;div.append(a,value);summary.append(div)};
 for(const line of lines)add(line.quantity+' × '+line.units+(line.units===1?' confezione':' confezioni'),money(line.subtotal));
 const shipping=lines.some(l=>l.units===1)?'Da confermare':'Inclusa';
 if(units){summary.append(document.createElement('hr'));add('Confezioni',units);add('Subtotale prodotti',money(subtotal));add('Spedizione',shipping)}
 else summary.textContent='Il carrello è vuoto.';
 for(const id of ['clear','print','request'])el(id).hidden=!units;
 if(units){
 const body=['Buongiorno, vorrei conferma di disponibilità e costo finale, inclusa la spedizione, per:',...lines.map(l=>l.quantity+' × '+l.name),'Subtotale prodotti '+money(subtotal),'Questa è una richiesta di informazioni senza impegno.'].join('\r\n');
 el('request').href='mailto:info@drrobertoboscia.com?subject=Mental%20Pro%20-%20disponibilit%C3%A0&body='+encodeURIComponent(body);
 }else el('request').removeAttribute('href');
}
el('clear').onclick=()=>{el('incoming')?.remove();items.forEach(l=>l.quantity=0);render()};
el('print').onclick=()=>window.print();
render();