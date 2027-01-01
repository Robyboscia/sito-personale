// Local staging only. No real payment instructions or customer data.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {timingSafeEqual} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {openManualPaymentStore} from './manual-payment-store.mjs';

const files = new Map([
 ['/negozio-test/',['preview.html','text/html']],
 ['/negozio-test/preview.css',['preview.css','text/css']],
 ...['preview','cart','manual-staging-ui'].map(n=>['/negozio-test/'+n+'.mjs',[n+'.mjs','text/javascript']])
]);
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const equal = (a,b) => typeof a==='string' && Buffer.byteLength(a)===Buffer.byteLength(b) && timingSafeEqual(Buffer.from(a),Buffer.from(b));
async function json(req) {
 let size=0; const chunks=[];
 for await(const chunk of req){size+=chunk.length;if(size>16384) throw new RangeError('Body too large');chunks.push(chunk);}
 return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export function manualStagingServer({store,origin,operatorToken,shippingCents}) {
 const site=new URL(origin);
 if(site.protocol!=='http:' || site.hostname!=='127.0.0.1' || !site.port ||
    typeof operatorToken!=='string' || operatorToken.length<32 ||
    !Number.isSafeInteger(shippingCents) || shippingCents<0) throw new Error('Local staging configuration required');
 return createServer(async(req,res)=>{
  const send=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
  if(req.socket.remoteAddress!=='127.0.0.1' || req.headers.host!==site.host) return send(403,{error:'Accesso non autorizzato'});
  const path=req.url.split('?')[0];
  try{
   if(req.method==='GET' && files.has(path)){
    const [file,type]=files.get(path);
    let bytes=await readFile(new URL(file,import.meta.url));
    if(file==='preview.html') bytes=bytes.toString().replace('checkout-ui.mjs','manual-staging-ui.mjs');
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex,nofollow','Referrer-Policy':'no-referrer'});return res.end(bytes);
   }
   if(req.method==='GET' && path==='/api/manual-test/status') return send(200,{enabled:true,mode:'test'});
   if(req.method!=='POST' || !['/api/manual-test/checkout','/api/manual-test/order-status','/api/manual-test/confirm','/api/manual-test/ship','/api/manual-test/deliver'].includes(path)) return send(404,{error:'Risorsa non trovata'});
   if(req.headers.origin!==site.origin) return send(403,{error:'Origine non autorizzata'});
   if(!['/api/manual-test/checkout','/api/manual-test/order-status'].includes(path) && !equal(req.headers.authorization,'Bearer '+operatorToken)) return send(403,{error:'Operatore non autorizzato'});
   if(req.headers['content-type']?.split(';')[0]!=='application/json') return send(415,{error:'Formato non supportato'});
   let input;try{input=await json(req);}catch{return send(400,{error:'Richiesta non valida'});}
   if(!uuid.test(input?.id??'')) return send(400,{error:'Ordine non valido'});
   if(path.endsWith('/order-status')){const status=store.status(input.id);return status?send(200,status):send(404,{error:'Ordine non trovato'});}
   if(path.endsWith('/ship') || path.endsWith('/deliver')){
    const operator={operatorAuthenticated:true};
    const parcel=path.endsWith('/ship')
      ?store.ship(input.id,{carrier:input.carrier,tracking:input.tracking},operator)
      :store.confirmDelivery(input.id,input.tracking,operator);
    return send(200,{orderId:input.id,shipment:parcel.delivered_at===null?'shipped':'delivered'});
   }
   if(path.endsWith('/confirm')){
    const next=store.confirm(input.id,input.evidence,{operatorAuthenticated:true});
    return send(200,{orderId:next.id,status:next.status,paymentConfirmed:true});
   }
   if(!Array.isArray(input.items) || input.items.length>30) return send(400,{error:'Carrello non valido'});
   const handoff=await store.reserve({id:input.id,items:input.items,shippingCents});
   // Never expose the configured recipient in staging or initiate an actual PayPal payment.
   return send(200,{orderId:handoff.orderId,status:handoff.status,paymentConfirmed:handoff.paymentConfirmed,amountCents:handoff.amountCents,currency:handoff.currency});
  }catch{return send(409,{error:'Operazione di test non completata'});}
 });
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const port=Number(process.env.SHOP_TEST_PORT||8790);
 const {SHOP_TEST_DB,SHOP_TEST_SHIPPING_CENTS,SHOP_TEST_OPERATOR_TOKEN}=process.env;
 if(!SHOP_TEST_DB || !/^\d+$/.test(SHOP_TEST_SHIPPING_CENTS??'') || !SHOP_TEST_OPERATOR_TOKEN) throw new Error('Configure local test DB, shipping fixture and operator token');
 const origin='http://127.0.0.1:'+port;
 const store=openManualPaymentStore(SHOP_TEST_DB,{recipient:'payments@example.test'});
 manualStagingServer({store,origin,operatorToken:SHOP_TEST_OPERATOR_TOKEN,shippingCents:Number(SHOP_TEST_SHIPPING_CENTS)}).listen(port,'127.0.0.1',()=>console.log(origin+'/negozio-test/'));
}
