import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {openOrderStore} from './order-store.mjs';
import {testCheckout} from './stripe-test.mjs';

const assets = new Map([
 ['/negozio-test/', ['preview.html', 'text/html']],
 ['/negozio-test/preview.css', ['preview.css', 'text/css']],
 ...['preview', 'cart', 'checkout-ui'].map(name =>
   ['/negozio-test/' + name + '.mjs', [name + '.mjs', 'text/javascript']])
]);

async function body(req) {
 const chunks = [];
 let size = 0;
 for await (const chunk of req) {
   size += chunk.length;
   if (size > 65536) throw new RangeError('Body too large');
   chunks.push(chunk);
 }
 return Buffer.concat(chunks);
}

export function shopServer({checkout, origin}) {
 const site = new URL(origin);
 return createServer(async (req, res) => {
   const send = (status, data) => {
     res.writeHead(status, {'Content-Type':'application/json', 'Cache-Control':'no-store'});
     res.end(JSON.stringify(data));
   };
   if (req.headers.host !== site.host) return send(421, {error:'Host non autorizzato'});
   const path = req.url.split('?')[0];
   try {
     if (req.method === 'GET' && assets.has(path)) {
       const [file, type] = assets.get(path);
       const bytes = await readFile(new URL(file, import.meta.url));
       res.writeHead(200, {'Content-Type':type, 'X-Content-Type-Options':'nosniff',
         'X-Robots-Tag':'noindex, nofollow', 'Referrer-Policy':'no-referrer'});
       return res.end(bytes);
     }
     if (req.method === 'GET' && path === '/api/shop-test/status') return send(200, {enabled:true});
     if (req.method === 'POST' && ['/api/shop-test/checkout', '/api/shop-test/order-status'].includes(path)) {
       if (req.headers.origin !== site.origin) return send(403, {error:'Origine non autorizzata'});
       if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
         return send(415, {error:'Formato non supportato'});
       }
       let input;
       try { input = JSON.parse(await body(req)); }
       catch { return send(400, {error:'Richiesta non valida'}); }
       if (!input || typeof input.id !== 'string' ||
           !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(input.id)) {
         return send(400, {error:'Ordine non valido'});
       }
       if (path === '/api/shop-test/order-status') {
         const status = await checkout.status(input.id);
         return status ? send(200, {status}) : send(404, {error:'Ordine non trovato'});
       }
       if (!Array.isArray(input.items) || input.items.length > 30) return send(400, {error:'Carrello non valido'});
       return send(200, await checkout.start(input));
     }
     if (req.method === 'POST' && path === '/api/shop-test/webhook') {
       const sig = req.headers['stripe-signature'];
       if (typeof sig !== 'string') return send(400, {error:'Firma mancante'});
       await checkout.receive(await body(req), sig);
       return send(200, {received:true});
     }
     return send(404, {error:'Risorsa non trovata'});
   } catch {
     return send(503, {error:'Operazione di test non completata'});
   }
 });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
 const {default: Stripe} = await import('stripe');
 const port = Number(process.env.SHOP_TEST_PORT || 8789);
 const origin = 'http://127.0.0.1:' + port;
 const {SHOP_TEST_DB, SHOP_TEST_SHIPPING_CENTS, STRIPE_TEST_KEY, STRIPE_TEST_WEBHOOK_SECRET} = process.env;
 if (!SHOP_TEST_DB || !/^\d+$/.test(SHOP_TEST_SHIPPING_CENTS ?? '')) {
   throw new Error('Specify a test database and an explicit fixture shipping amount');
 }
 const store = openOrderStore(SHOP_TEST_DB);
 const checkout = testCheckout({Stripe, store, origin, apiKey:STRIPE_TEST_KEY,
   webhookSecret:STRIPE_TEST_WEBHOOK_SECRET, shippingCents:Number(SHOP_TEST_SHIPPING_CENTS)});
 shopServer({checkout, origin}).listen(port, '127.0.0.1', () => {
   console.log('Negozio test disponibile su ' + origin + '/negozio-test/');
 });
}
