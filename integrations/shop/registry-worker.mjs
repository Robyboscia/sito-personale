// Offline prototype only. Prices are illustrative, not an offer.
const catalog = Object.freeze([
  Object.freeze({id:'mp-1',name:'Mental Pro — 1 confezione',units:1,cents:4700}),
  Object.freeze({id:'mp-3',name:'Mental Pro — 3 confezioni',units:3,cents:11700}),
  Object.freeze({id:'mp-6',name:'Mental Pro — 6 confezioni',units:6,cents:22200})
]);
function readSavedCart(raw) {
 try {
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.length > catalog.length) return [];
  return cartSummary(parsed).lines.map(({id, quantity}) => ({id, quantity}));
 } catch {
  return [];
 }
}
function cartSummary(items) {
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

export function panel(nonce){return `<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mental Pro · Ordini</title>
<style nonce="${nonce}">*{box-sizing:border-box}body{font:16px/1.5 system-ui;background:#f2f4ef;color:#143040;max-width:980px;margin:auto;padding:20px}h1{font:2.5rem Georgia}section,article,details{background:white;border-radius:16px;margin:12px 0;padding:20px;overflow-wrap:anywhere}button,input,select{font:inherit;padding:10px;border:1px solid #789;border-radius:8px;max-width:100%;margin:5px}button{background:#123343;color:white;cursor:pointer}label{display:block}input{width:min(95%,420px)}summary{cursor:pointer;font-weight:bold}#status{font-weight:bold}small{color:#486358}</style>
<h1>Mental Pro · Ordini</h1>
<section id="login"><label>Chiave operatore <input type="password" id="key" autocomplete="off"></label><button id="enter">Accedi</button></section>
<p role="status" id="status"></p><main hidden>
<button id="reload">Aggiorna</button><button id="exit">Esci</button>
<details><summary>Registra ordine già concordato · incassi sospesi</summary>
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
 el('status').textContent=(mode==='live'?'Registro manuale · incassi sospesi':'Prova')+' · '+rows.length+' ordini nella pagina';
 el('orders').replaceChildren();el('next').hidden=rows.length<50;cursor=rows.at(-1)?.cursor;
 for(const r of rows){
 const a=document.createElement('article');
 function line(text){const p=document.createElement('p');p.textContent=text;a.append(p)}
 line(r.id+' · '+names[r.status]+' · '+(r.total/100).toFixed(2)+' €');
 line(JSON.parse(r.items).map(i=>i.quantity+' × '+i.name).join(', '));
 line([r.recipient,r.address,r.email,r.carrier,r.tracking].filter(Boolean).join(' · '));
 if(r.notices)line('Email · '+r.notices);
 if(r.email)button(a,'Prepara email di aggiornamento',()=>{
  const text={awaiting_payment:'Abbiamo registrato la tua richiesta. Il pagamento risulta in attesa. Nessuna spedizione è stata avviata.',paid:'Pagamento verificato. Il tuo ordine è in preparazione.',shipped:'Spedizione affidata a '+r.carrier+'. Codice di tracciamento '+r.tracking+'.',delivered:'La consegna risulta registrata. Se non hai ricevuto il pacco, rispondi a questa email.'}[r.status];
  if(!text)return;
  const message=['Buongiorno,',text,'Riferimento '+r.id,...JSON.parse(r.items).map(i=>i.quantity+' × '+i.name),'Spedizione EUR '+(r.shipping/100).toFixed(2).replace('.',','),'Totale EUR '+(r.total/100).toFixed(2).replace('.',','),'Roberto Boscia'].join('\\r\\n');
  location.href='mailto:'+encodeURIComponent(r.email).replace('%40','@')+'?subject='+encodeURIComponent('Aggiornamento ordine '+r.id)+'&body='+encodeURIComponent(message);
 });
 if(r.status==='paid')button(a,'Registra spedizione',()=>{
  const carrier=prompt('Corriere');if(!carrier)return;
  const tracking=prompt('Codice di tracciamento');
  if(tracking&&confirm('Registrare la spedizione '+tracking+' per '+r.id+'?'))save({action:'ship',id:r.id,carrier,tracking});
 });
 if(r.status==='shipped')button(a,'Registra consegna',()=>{
  const tracking=prompt('Inserisci il codice di tracciamento dopo la verifica della consegna');
  if(tracking)save({action:'deliver',id:r.id,tracking});
 });
 el('orders').append(a);
 }
 }catch(e){el('status').textContent=e.message}
}
async function save(data){try{await api(data);if(data.action==='register'){for(const k of ['ref','recipient','address','email','shipping'])el(k).value='';document.querySelector('details').open=false}await show()}catch(e){el('status').textContent=e.message;window.scrollTo(0,0)}}
el('enter').onclick=()=>{key=el('key').value;el('key').value='';show()};
el('reload').onclick=()=>show();el('next').onclick=()=>show(cursor);
el('save').onclick=()=>{if(!el('shipping').value||!el('shipping').checkValidity()){el('status').textContent='Inserisci la spedizione concordata';return}
save({action:'register',id:el('ref').value.trim(),recipient:el('recipient').value,address:el('address').value,email:el('email').value,shipping:Math.round(Number(el('shipping').value)*100),items:[{id:el('pack').value,quantity:Number(el('qty').value)}]})};
</script></html>`}



const clean=(value,max)=>typeof value==='string' && value.trim().length>0 && value.length<=max && !/[\x00-\x1f\x7f]/.test(value);
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
function reply(status,data){return Response.json(data,{status,headers})}
export async function operate(env,body,transport=fetch){
 const db=env.DB;
 const q=(sql,...args)=>db.prepare(sql).bind(...args);
 const mode=env.MODE, merchant=env.MERCHANT;
 if(!['live','sandbox'].includes(mode)||!clean(merchant,64)) return reply(503,{error:'Ambiente non configurato'});
 const select=`SELECT o.id,o.items,o.total,o.shipping,o.created_at,v.status,f.recipient,f.address,f.email,s.carrier,s.tracking,
 (SELECT group_concat(kind||' '||state) FROM mp_notifications n WHERE n.order_id=o.id) AS notices
 FROM mp_orders o JOIN mp_order_status v ON v.id=o.id LEFT JOIN mp_fulfillment f ON f.order_id=o.id
 LEFT JOIN mp_shipments s ON s.order_id=o.id WHERE o.mode=? AND o.merchant=?`;
 if(body.action==='list'){
  const before=body.before??Number.MAX_SAFE_INTEGER;
  if(!Number.isSafeInteger(before)) return reply(400,{error:'Pagina non valida'});
  const rows=await q(select.replace('SELECT o.id','SELECT o.rowid AS cursor,o.id')+' AND o.rowid<? ORDER BY o.rowid DESC LIMIT 50',mode,merchant,before).all();
  return reply(200,{mode,rows:rows.results});
 }
 const id=body.id;
 if(typeof id!=='string'||!/^[a-zA-Z0-9_-]{1,34}$/.test(id))return reply(400,{error:'Codice non valido'});
 if(body.action==='register'){
  if(env.REGISTER!=='enabled')return reply(403,{error:'Registrazione sospesa'});
  const {recipient,address,email,shipping}=body;
  if(!clean(recipient,120)||!clean(address,350)||!clean(email,254)||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email)||
   !Number.isSafeInteger(shipping)||shipping<0||shipping>99999)return reply(400,{error:'Dati di consegna non validi'});
  const cart=cartSummary(body.items);
  if(!cart.units||(!cart.lines.some(x=>x.units===1)&&shipping!==0))return reply(400,{error:'Articoli o spedizione non validi'});
  await db.batch([
   q('INSERT INTO mp_orders(id,mode,merchant,items,total,shipping) VALUES(?,?,?,?,?,?)',id,mode,merchant,JSON.stringify(cart.lines),cart.subtotal+shipping,shipping),
   q('INSERT INTO mp_fulfillment(order_id,recipient,address,email) VALUES(?,?,?,?)',id,recipient.trim(),address.trim(),email.trim())
  ]);
  return reply(201,{status:'awaiting_payment'});
 }
 const order=await q(select+' AND o.id=?',mode,merchant,id).first();
 if(!order||!order.email)return reply(404,{error:'Ordine o recapito assente'});
 if(body.action==='ship'){
  const {carrier,tracking}=body;
  if(order.status!=='paid')return reply(409,{error:'Serve una ricevuta verificata'});
  if(typeof carrier!=='string'||typeof tracking!=='string'||!/^[a-z0-9][a-z0-9 .-]{0,49}$/i.test(carrier)||!/^[a-z0-9_-]{4,80}$/i.test(tracking))return reply(400,{error:'Verifica corriere e codice'});
  const row=await q("INSERT INTO mp_shipments(order_id,carrier,tracking) SELECT order_id,?,? FROM mp_receipts WHERE order_id=? AND merchant=? AND mode=? AND total=? AND currency='EUR' ON CONFLICT DO NOTHING RETURNING order_id",carrier.trim().toUpperCase(),tracking,id,merchant,mode,order.total).first();
  return row?reply(200,{status:'shipped'}):reply(409,{error:'Verificare ricevuta o spedizione duplicata'});
 }
 if(body.action==='deliver'){
  if(order.status!=='shipped'||body.tracking!==order.tracking)return reply(409,{error:'Consegna non verificata'});
  const row=await q('UPDATE mp_shipments SET delivered_at=unixepoch() WHERE order_id=? AND tracking=? AND delivered_at IS NULL RETURNING order_id',id,body.tracking).first();
  return row?reply(200,{status:'delivered'}):reply(409,{error:'Consegna già registrata'});
 }
 return reply(403,{error:'Incassi e invii automatici sospesi'});
}
export default {async fetch(req,bindings){
 const env={DB:bindings.DB,LIMITER:bindings.LIMITER,OPERATOR_KEY:bindings.OPERATOR_KEY,ORIGIN:'https://mental-pro-ordini.mentalpro.workers.dev',MERCHANT:'mental-pro',MODE:'live',REGISTER:'enabled',FULFILL:'manual',NOTIFY:'disabled'};
 const url=new URL(req.url);
 if(url.protocol!=='https:'||url.search||url.origin!==env.ORIGIN)return reply(403,{error:'Origine non abilitata'});
 if(req.method==='GET'&&url.pathname==='/health'){
  try{await env.DB.prepare('SELECT v.id FROM mp_order_status v LEFT JOIN mp_fulfillment f ON v.id=f.order_id LEFT JOIN mp_notifications n ON v.id=n.order_id LIMIT 0').all();return reply(env.LIMITER?200:503,{ok:!!env.LIMITER})}catch{return reply(503,{ok:false})}
 }
 if(req.method==='GET'&&url.pathname==='/'){
  const nonce=crypto.randomUUID().replaceAll('-','');
  return new Response(panel(nonce),{headers:{...headers,'Content-Type':'text/html;charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}});
 }
 if(req.method!=='POST'||url.pathname!=='/operations'||req.headers.get('Origin')!==env.ORIGIN||
  req.headers.get('Content-Type')!=='application/json')return reply(403,{error:'Accesso negato'});
 const key=env.OPERATOR_KEY;
 if(!env.LIMITER)return reply(503,{error:'Limitatore non disponibile'});
 if(typeof key!=='string'||!key.length)return reply(503,{error:'Chiave operatore non configurata'});
 if(key.length<40)return reply(503,{error:'La chiave configurata richiede almeno 40 caratteri'});
 if(!(await env.LIMITER.limit({key:req.headers.get('CF-Connecting-IP')||'unknown'})).success)return reply(429,{error:'Attendi e riprova'});
 const a=new TextEncoder().encode(req.headers.get('Authorization')||''),b=new TextEncoder().encode('Bearer '+key);
 if(a.length!==b.length||!crypto.subtle.timingSafeEqual(a,b))return reply(401,{error:'Accesso negato'});
 try{
  const raw=await req.text();
  if(raw.length>4096)return reply(413,{error:'Dati eccessivi'});
  return await operate(env,JSON.parse(raw));
 }catch{return reply(409,{error:'Operazione non confermata. Aggiorna il registro prima di riprovare.'})}
}};
