'use strict';
const assert=require('node:assert/strict');
const {chromium,webkit,devices}=require('playwright');
const BASE=process.env.QA_BASE_URL||'http://127.0.0.1:9876';
const ORIGIN=new URL(BASE).origin;
const BREVO='https://509774ab.sibforms.com';
const paths=['/','/laboratorio-del-sonno/','/autovalutazione/','/risorse/guida-sette-giorni-sonno/','/contatti/'];
async function exercise(engine,profile){
 const browser=await engine.launch({headless:true});
 try {
  const context=await browser.newContext({... (profile==='desktop'?{viewport:{width:1440,height:900}}:devices[profile]),locale:'it-IT',serviceWorkers:'block'});
  const calls=[];
  await context.route('**/*',async route=>{
   const request=route.request(), url=new URL(request.url());
   if(url.origin===ORIGIN)return route.continue();
   if(url.origin===BREVO){
    calls.push({url:request.url(),method:request.method(),headers:await request.allHeaders()});
    // Intercept navigation locally; do not contact Brevo or submit the real form.
    return route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>Brevo QA stub</title><p>Offline test</p>'});
   }
   return route.abort();
  });
  const results=[];
  let expected;
  for(const path of paths){
   const page=await context.newPage();
   const prior=calls.length;
   const response=await page.goto(BASE+path,{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200,path);
   const link=page.locator('[data-brevo-newsletter-link]');
   assert.equal(await link.count(),1,path+' one newsletter link');
   await link.waitFor({state:'visible'});
   const href=await link.getAttribute('href');
   const url=new URL(href);
   assert.equal(url.origin,BREVO);
   assert.ok(url.pathname.startsWith('/serve/'));
   assert.equal(url.search,''); assert.equal(url.hash,'');
   if(expected)assert.equal(href,expected);else expected=href;
   assert.equal(await link.getAttribute('target'),'_blank');
   assert.equal(await link.getAttribute('referrerpolicy'),'no-referrer');
   const rel=(await link.getAttribute('rel')).split(/\s+/);
   assert.ok(rel.includes('noopener')&&rel.includes('noreferrer'));
   assert.equal(await link.locator('xpath=ancestor::section[1]').locator('input,form,iframe').count(),0,'no CRM collection or embed');
   await link.scrollIntoViewIfNeeded();
   const bounds=await link.boundingBox(), viewport=page.viewportSize();
   assert.ok(bounds&&bounds.x>=-2&&bounds.x+bounds.width<=viewport.width+2,path+' CTA fits viewport');
   assert.equal(calls.length,prior,path+' no Brevo call before deliberate click');
   if(path==='/laboratorio-del-sonno/'||path==='/autovalutazione/'){
    assert.ok(await page.locator('a[href="/risorse/guida-sette-giorni-sonno/"]').count()>0,'direct guide still available');
   }
   if(path==='/autovalutazione/')assert.ok(await page.locator('a[href="./strumento-digitalizzato/"]').count()>0,'direct questionnaire still available');
   if(path==='/risorse/guida-sette-giorni-sonno/'){
    assert.equal(await page.locator('#giorni article.day').count(),7,'guide retained');
    await page.emulateMedia({media:'print'});
    assert.equal(await link.isVisible(),false,'newsletter omitted from print');
    await page.emulateMedia({media:'screen'});
   }
   if(path==='/contatti/')assert.ok(await page.locator('a[href^="mailto:info@drrobertoboscia.com"]').count()>0,'independent contact channel');
   const popupPromise=context.waitForEvent('page');
   await link.click();
   const popup=await popupPromise;
   await popup.waitForLoadState('domcontentloaded');
   assert.equal(calls.length,prior+1,'only deliberate navigation');
   assert.equal(calls[prior].url,expected);
   assert.equal(calls[prior].method,'GET');
   assert.ok(!calls[prior].headers.referer,'no referrer forwarded');
   assert.ok(!calls[prior].headers['x-user-data'],'no custom personal data header');
   await popup.close();
   results.push({path,pass:true});
   await page.close();
  }
  await context.close();
  return {profile,results};
 }finally{await browser.close()}
}
(async()=>{
 const results=[];
 for(const [engine,profile] of [[chromium,'desktop'],[chromium,'iPhone SE'],[webkit,'iPhone 13']])results.push(await exercise(engine,profile));
 console.log(JSON.stringify({ok:true,results,brevo:'all navigation intercepted; no live submission'},null,2));
})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
