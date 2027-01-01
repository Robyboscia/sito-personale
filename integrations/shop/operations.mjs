import {orderLedger} from './order-ledger.mjs';
import {cartSummary} from './cart.mjs';
import {panel} from './operations-panel.mjs';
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
 if(body.action==='notify'){
  if(mode!=='live'||env.NOTIFY!=='enabled'||!env.BREVO_API_KEY)return reply(403,{error:'Invii disattivati'});
  const kind=order.status;
  const message={paid:'Pagamento verificato. Ordine in preparazione.',shipped:'Spedizione affidata a '+order.carrier+'. Codice di tracciamento '+order.tracking+'.',delivered:'La consegna risulta registrata. Se non hai ricevuto il pacco, rispondi a questa email.'}[kind];
  if(!message||body.status!==kind)return reply(409,{error:'Stato non confermato'});
  const claim=await q("INSERT INTO mp_notifications(order_id,kind,state) SELECT ?,?,'sending' FROM mp_order_status WHERE id=? AND status=? ON CONFLICT DO NOTHING RETURNING order_id",id,kind,id,kind).first();
  if(!claim)return reply(409,{error:'Invio già registrato o stato cambiato'});
  let messageId=null;
  try{
   const r=await transport('https://api.brevo.com/v3/smtp/email',{method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
    headers:{'api-key':env.BREVO_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({sender:{email:'info@drrobertoboscia.com',name:'Dr. Roberto Boscia'},to:[{email:order.email}],
    subject:'Aggiornamento ordine '+id,textContent:'Ordine '+id+'\n'+message+'\nTotale EUR '+(order.total/100).toFixed(2).replace('.',',')+'\nRoberto Boscia'})});
   if(r.status===201){const result=await r.json();if(clean(result.messageId,512))messageId=result.messageId}
  }catch{}
  await q('UPDATE mp_notifications SET state=?,message_id=? WHERE order_id=? AND kind=?',messageId?'accepted':'review',messageId,id,kind).run();
  return messageId?reply(202,{status:'accepted'}):reply(502,{error:'Verificare il registro Brevo prima di ritentare'});
 }
 if(!['ship','deliver'].includes(body.action)||env.FULFILL!=='enabled')return reply(403,{error:'Operazione disattivata'});
 const ledger=orderLedger(db,{mode,merchantId:merchant,clientId:env.PAYPAL_CLIENT_ID,secret:env.PAYPAL_SECRET},transport);
 const auth={operatorAuthenticated:true};
 if(body.action==='ship'&&order.status==='paid')await ledger.ship(id,body.carrier,body.tracking,auth);
 else if(body.action==='deliver'&&order.status==='shipped')await ledger.deliver(id,body.tracking,auth);
 else return reply(409,{error:'Stato incompatibile'});
 return reply(200,{ok:true});
}
export default {async fetch(req,env){
 const url=new URL(req.url);
 if(url.protocol!=='https:'||url.search||url.origin!==env.ORIGIN)return reply(403,{error:'Origine non abilitata'});
 if(req.method==='GET'&&url.pathname==='/'){
  const nonce=crypto.randomUUID().replaceAll('-','');
  return new Response(panel(nonce),{headers:{...headers,'Content-Type':'text/html;charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}});
 }
 if(req.method!=='POST'||url.pathname!=='/operations'||req.headers.get('Origin')!==env.ORIGIN||
  req.headers.get('Content-Type')!=='application/json')return reply(403,{error:'Accesso negato'});
 const key=env.OPERATOR_KEY;
 if(typeof key!=='string'||key.length<40||!env.LIMITER)return reply(503,{error:'Accesso non configurato'});
 if(!(await env.LIMITER.limit({key:req.headers.get('CF-Connecting-IP')||'unknown'})).success)return reply(429,{error:'Attendi e riprova'});
 const a=new TextEncoder().encode(req.headers.get('Authorization')||''),b=new TextEncoder().encode('Bearer '+key);
 if(a.length!==b.length||!crypto.subtle.timingSafeEqual(a,b))return reply(401,{error:'Accesso negato'});
 try{
  const raw=await req.text();
  if(raw.length>4096)return reply(413,{error:'Dati eccessivi'});
  return await operate(env,JSON.parse(raw));
 }catch{return reply(409,{error:'Operazione non confermata. Aggiorna il registro prima di riprovare.'})}
}};
