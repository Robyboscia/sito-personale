import {checkoutItems} from './preview.mjs';
const button=document.querySelector('#checkout'), status=document.querySelector('#checkout-status');
let attempt=null,busy=false,enabled=false;
const refresh=()=>{button.disabled=!enabled||busy||!checkoutItems().length;};
document.addEventListener('shop-cart-change',refresh);
async function post(path,data){
 const r=await fetch('/api/manual-test/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 if(!r.ok)throw new Error('Test request failed');
 return r.json();
}
button.addEventListener('click',async()=>{
 if(!enabled||busy)return;
 const items=checkoutItems(),snapshot=JSON.stringify(items);
 if(attempt?.snapshot!==snapshot)attempt={id:crypto.randomUUID(),snapshot};
 busy=true;refresh();
 try{
  const result=await post('checkout',{id:attempt.id,items});
  status.textContent=result.paymentConfirmed?'Pagamento simulato confermato.':
   'Ordine di test '+result.orderId+' · '+new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(result.amountCents/100)+' · In attesa di verifica simulata. Nessun pagamento reale.';
 }catch{status.textContent='Operazione di test non riuscita.';}
 finally{busy=false;refresh();}
});
try{const r=await fetch('/api/manual-test/status');enabled=r.ok&&(await r.json()).mode==='test';}catch{}
if(enabled)button.textContent='Crea ordine PayPal di prova';
refresh();
