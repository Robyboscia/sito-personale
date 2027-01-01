import assert from 'node:assert/strict';
import {once} from 'node:events';
import test from 'node:test';
import {shopServer} from '../integrations/shop/test-server.mjs';

test('test storefront serves the cart and scopes checkout and webhook requests', async t => {
 const origin = 'http://127.0.0.1:49182';
 const input = {id:'12345678-1234-1234-1234-123456789012', items:[{id:'mp-1', quantity:1}]};
 const url = 'https://checkout.stripe.com/test';
 let starts = 0;
 const checkout = {
   start(value) { starts++; assert.deepEqual(value,input); return {url}; },
   status(id) { return id === input.id ? {status:'test_paid',shipped:true} : null; },
   receive(raw, sig) { assert.equal(raw.toString(),'{"fixture":true}'); assert.equal(sig,'fixture'); }
 };
 const server = shopServer({checkout, origin}).listen(49182,'127.0.0.1');
 t.after(() => new Promise(resolve => server.close(resolve)));
 await once(server,'listening');
 const get = path => fetch(origin + path);
 const post = (path, body, headers) => fetch(origin + path,{method:'POST', body, headers});
 assert.match(await (await get('/negozio-test/')).text(), /checkout-ui\.mjs/);
 assert.equal((await get('/negozio-test/order-store.mjs')).status,404);
 const endpoint = '/api/shop-test/checkout';
 assert.equal((await post(endpoint, JSON.stringify(input), {'Content-Type':'application/json'})).status,403);
 assert.deepEqual(await (await post(endpoint, JSON.stringify(input),
   {'Content-Type':'application/json', origin})).json(),{url});
 assert.equal(starts,1);
 const lookup = '/api/shop-test/order-status';
 const headers = {'Content-Type':'application/json', origin};
 assert.deepEqual(await (await post(lookup, JSON.stringify({id:input.id}),headers)).json(),
   {status:'test_paid',shipped:true});
 assert.equal((await post(lookup, JSON.stringify({id:'00000000-0000-0000-0000-000000000000'}),headers)).status,404);
 const webhook = '/api/shop-test/webhook';
 assert.equal((await post(webhook,'{"fixture":true}',{})).status,400);
 assert.equal((await post(webhook,'{"fixture":true}',{'stripe-signature':'fixture'})).status,200);
});
