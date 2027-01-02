import {chromium} from 'playwright';
import test from 'node:test';
import assert from 'node:assert/strict';
test('public cart on desktop and phone, without sending mail',async()=>{
 const browser=await chromium.launch();
 try {
  for(const width of [390,1280]){
   const page=await browser.newPage({viewport:{width,height:844}});
   await page.route('**/*',route=>route.request().method()==='GET'?route.continue():route.abort());
   const home=await page.goto('https://drrobertoboscia.com/mental-pro/');
   assert.equal(home.status(),200);
   const link=page.getByRole('link',{name:/Apri il carrello/});
   assert.equal(await link.getAttribute('href'),'./carrello/');
   const response=await page.goto(new URL('./carrello/',page.url()).href);
   assert.equal(response.status(),200);
   const add=page.getByRole('button',{name:/Aggiungi Mental Pro/});
   await add.first().waitFor({state:'visible'});
   assert.equal(await add.count(),3);
   await add.nth(1).click();
   const summary=page.locator('#summary');
   assert.match(await summary.innerText(),/117,00/);
   assert.match(await summary.innerText(),/Inclusa/);
   await add.first().click();
   await page.reload();
   await page.locator('#request').waitFor({state:'visible'});
   assert.match(await summary.innerText(),/164,00/);
   assert.match(await summary.innerText(),/Da confermare/);
   assert.match(await page.locator('#request').getAttribute('href'),/^mailto:info@drrobertoboscia\.com\?/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.locator('#clear').click();
   assert.ok(await page.locator('#request').isHidden());
   await page.close();
  }
 } finally {await browser.close()}
});
