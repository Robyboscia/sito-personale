export function panel(nonce){return `<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mental Pro · Ordini</title>
<style nonce="${nonce}">*{box-sizing:border-box}body{font:16px/1.5 system-ui;background:#f2f4ef;color:#143040;max-width:980px;margin:auto;padding:20px}h1{font:2.5rem Georgia}section,article,details{background:white;border-radius:16px;margin:12px 0;padding:20px;overflow-wrap:anywhere}button,input,select{font:inherit;padding:10px;border:1px solid #789;border-radius:8px;max-width:100%;margin:5px}button{background:#123343;color:white;cursor:pointer}label{display:block}input{width:min(95%,420px)}summary{cursor:pointer;font-weight:bold}#status{font-weight:bold}small{color:#486358}</style>
<h1>Mental Pro · Ordini</h1>
<section id="login"><label>Chiave operatore <input type="password" id="key" autocomplete="off"></label><button id="enter">Accedi</button></section>
<p role="status" id="status"></p><main hidden>
<button id="reload">Aggiorna</button><button id="exit">Esci</button>
<details><summary>Registra ordine già concordato</summary>
<p>Usa il riferimento originale dell’ordine. Il salvataggio non incassa denaro e non invia email.</p>
<label>Riferimento univoco<input id="ref" maxlength="34"></label>
<label>Destinatario<input id="recipient" autocomplete="off"></label><label>Indirizzo completo<input id="address" autocomplete="off"></label><label>Email<input id="email" type="email" autocomplete="off"></label>
<label>Confezioni per pacchetto <select id="pack"><option value="mp-1">1 · 47 €</option><option value="mp-3">3 · 117 €</option><option value="mp-6">6 · 222 €</option></select></label>
<label>Numero pacchetti<input id="qty" type="number" min="1" max="10" value="1"></label>
<label>Spedizione concordata in euro<input id="shipping" type="number" step=".01" min="0"></label>
<button id="save">Registra in attesa di pagamento</button></details>
<div id="orders"></div><button id="next" hidden>Pagina successiva</button></main>
<script nonce="${nonce}">
const el=id=>document.getElementById(id), main=document.querySelector('main');
let key='',cursor,timer;
function logout(){clearTimeout(timer);key='';location.replace('/')}
el('exit').onclick=logout;
async function api(data){
 clearTimeout(timer);timer=setTimeout(logout,600000);
 const res=await fetch('/operations',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(data),redirect:'error'});
 const obj=await res.json();if(!res.ok)throw Error(obj.error||'Errore');return obj;
}
function button(parent,label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b)}
const names={awaiting_payment:'In attesa di pagamento',paid:'Pagato',shipped:'Spedito',delivered:'Consegnato'};
async function show(before){
 try{
 const {rows,mode}=await api({action:'list',before});
 el('login').hidden=true;main.hidden=false;
 el('status').textContent=(mode==='live'?'Produzione':'Prova')+' · '+rows.length+' ordini nella pagina';
 el('orders').replaceChildren();el('next').hidden=rows.length<50;cursor=rows.at(-1)?.cursor;
 for(const r of rows){
 const a=document.createElement('article');
 function line(text){const p=document.createElement('p');p.textContent=text;a.append(p)}
 line(r.id+' · '+names[r.status]+' · '+(r.total/100).toFixed(2)+' €');
 line(JSON.parse(r.items).map(i=>i.quantity+' × '+i.name).join(', '));
 line([r.recipient,r.address,r.email,r.carrier,r.tracking].filter(Boolean).join(' · '));
 if(r.notices)line('Email · '+r.notices);
 if(r.status==='paid')button(a,'Registra spedizione',()=>{const carrier=prompt('Corriere');if(!carrier)return;const tracking=prompt('Tracking');if(tracking)save({action:'ship',id:r.id,carrier,tracking})});
 if(r.status==='shipped')button(a,'Conferma consegna',()=>{const tracking=prompt('Conferma il codice di tracciamento dopo la consegna');if(tracking)save({action:'deliver',id:r.id,tracking})});
 if(r.email&&r.status!=='awaiting_payment'&&mode==='live')button(a,'Invia aggiornamento',()=>{if(confirm('Inviare lo stato '+names[r.status]+' a '+r.email+'?'))save({action:'notify',id:r.id,status:r.status})});
 el('orders').append(a);
 }
 }catch(e){el('status').textContent=e.message}
}
async function save(data){try{await api(data);if(data.action==='register'){for(const k of ['ref','recipient','address','email','shipping'])el(k).value='';document.querySelector('details').open=false}await show()}catch(e){el('status').textContent=e.message;window.scrollTo(0,0)}}
el('enter').onclick=()=>{key=el('key').value;el('key').value='';show()};
el('reload').onclick=()=>show();el('next').onclick=()=>show(cursor);
el('save').onclick=()=>{if(!el('shipping').value){el('status').textContent='Inserisci la spedizione concordata';return}
save({action:'register',id:el('ref').value.trim(),recipient:el('recipient').value,address:el('address').value,email:el('email').value,shipping:Math.round(Number(el('shipping').value)*100),items:[{id:el('pack').value,quantity:Number(el('qty').value)}]})};
</script></html>`}