import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import test from 'node:test';
import {shopServer} from '../integrations/shop/test-server.mjs';

const require = createRequire(import.meta.url);
const {chromium, devices} = require(process.env.SHOP_PLAYWRIGHT_MODULE || 'playwright');

test('checkout survives reload and retries on desktop and mobile', async t => {
 const origin = 'http://127.0.0.1:49183';
 const destination = 'https://checkout.stripe.com/test-fixture';
 const calls = [];
 let orderStatus = 'awaiting_test_payment';
 const server = shopServer({origin, checkout:{
   start(input) {
     calls.push(input);
     if (calls.length % 2 === 1) throw new Error('Simulated upstream failure');
     return {url:destination};
   },
   status(id) { assert.equal(id,calls.at(-1).id); return {status:orderStatus,shipped:orderStatus === 'test_paid'}; }
 }}).listen(49183, '127.0.0.1');
 t.after(() => new Promise(resolve => server.close(resolve)));
 await once(server, 'listening');
 const browser = await chromium.launch({executablePath:process.env.SHOP_CHROMIUM_PATH});
 try {
   for (const profile of [{viewport:{width:1366,height:768}}, devices['Pixel 7']]) {
     orderStatus = 'awaiting_test_payment';
     const context = await browser.newContext(profile);
     await context.route('**/*', route => {
       const url = route.request().url();
       if (url === destination) return route.fulfill({body:'Checkout simulato'});
       return new URL(url).origin === origin ? route.continue() : route.abort();
     });
     const page = await context.newPage();
     await page.goto(origin + '/negozio-test/');
     const checkout = page.getByRole('button',{name:'Apri checkout Stripe di test'});
     await checkout.waitFor();
     assert.equal(await checkout.isEnabled(), false);
     const add = page.getByRole('button',{name:/^Aggiungi Mental Pro — 1 confezione$/});
     await add.focus();
     await page.keyboard.press('Enter');
     await page.reload();
     await checkout.waitFor();
     assert.equal(await checkout.isEnabled(), true);
     assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
     await checkout.click();
     await page.getByText('Checkout di test non disponibile. Riprova tra poco.').waitFor();
     await page.reload();
     await checkout.waitFor();
     await checkout.click();
     await page.waitForURL(destination);
     assert.deepEqual(calls.at(-1), calls.at(-2));
     assert.deepEqual(calls.at(-1).items, [{id:'mp-1',quantity:1}]);
     await page.goto(origin + '/negozio-test/?esito=ritorno');
     await page.getByText(/Pagamento di test in attesa di conferma/).waitFor();
     orderStatus = 'test_paid';
     await page.reload();
     await page.getByText('Pagamento di test confermato. Spedizione di test registrata.',{exact:true}).waitFor();
     await context.close();
   }
 } finally {
   await browser.close();
 }
});
