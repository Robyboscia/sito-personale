import assert from 'node:assert/strict';
import test from 'node:test';
import {randomUUID} from 'node:crypto';
import {createServer} from 'node:net';
import {once} from 'node:events';
import {manualStagingServer} from '../integrations/shop/manual-staging-server.mjs';
import {openManualPaymentStore} from '../integrations/shop/manual-payment-store.mjs';
test('local checkout and operator confirmation end to end',async()=>{
 const socket=createServer();
 socket.listen(0,'127.0.0.1');await once(socket,'listening');
 const port=socket.address().port;await new Promise(r=>socket.close(r));
 const origin='http://127.0.0.1:'+port,operatorToken=randomUUID();
 const store=openManualPaymentStore(':memory:',{recipient:'payments@example.test'});
 const server=manualStagingServer({store,origin,operatorToken,shippingCents:500});
 server.listen(port,'127.0.0.1');await once(server,'listening');
 const id=randomUUID();
 const post=(path,input,extra={})=>fetch(origin+'/api/manual-test/'+path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...extra},body:JSON.stringify(input)});
 try{
  const page=await fetch(origin+'/negozio-test/');assert.equal(page.status,200);assert.match(await page.text(),/manual-staging-ui/);
  const started=await post('checkout',{id,items:[{id:'mp-1',quantity:1,cents:1}],shippingCents:0});
  assert.equal(started.status,200);const order=await started.json();
  assert.equal(order.amountCents,5200);assert.equal(order.paymentConfirmed,false);assert.equal(order.recipient,undefined);
  const evidence={provider:'paypal',orderId:id,transactionId:'PAYPAL_TEST_123',currency:'EUR',amountCents:5200};
  assert.equal((await post('confirm',{id,evidence,operatorAuthenticated:true})).status,403);
  const auth={Authorization:'Bearer '+operatorToken};
  assert.equal((await post('confirm',{id,evidence},{...auth,Origin:'https://example.test'})).status,403);
  assert.equal((await post('confirm',{id,evidence:{...evidence,amountCents:1}},auth)).status,409);
  assert.equal((await (await post('order-status',{id})).json()).paymentConfirmed,false);
  assert.equal((await post('confirm',{id,evidence},auth)).status,200);
  assert.equal((await post('confirm',{id,evidence},auth)).status,200);
  assert.equal((await (await post('order-status',{id})).json()).paymentConfirmed,true);
  assert.equal(store.eventsAfter().length,1);
 }finally{server.closeAllConnections();await new Promise(r=>server.close(r));store.close();}
});
