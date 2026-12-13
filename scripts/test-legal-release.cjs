'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,webkit,devices}=require('playwright');
const BASE=process.env.QA_BASE_URL||'http://127.0.0.1:9876', ORIGIN=new URL(BASE).origin;
const cmpPath='/assets/vendor/cookieconsent-3.3.1/';
const axe=path.resolve('node_modules/axe-core/axe.min.js');
const profiles=[[chromium,'desktop'],[chromium,'iPhone SE'],[webkit,'iPhone 13']];
const tools=['/laboratorio-del-sonno/diario/','/laboratorio-del-sonno/strumenti/check-up/','/laboratorio-del-sonno/strumenti/caffeina/','/laboratorio-del-sonno/strumenti/diario-pro/','/laboratorio-del-sonno/strumenti/turnisti/'];
const pages=['/','/chi-sono/','/assetto-biologico/','/laboratorio-del-sonno/','/autovalutazione/','/autovalutazione/strumento-digitalizzato/','/risorse/guida-sette-giorni-sonno/','/contatti/','/privacy/','/cookie/','/condizioni-uso/','/mental-pro/','/libro/','/accademia/','/accademia/diario-del-sonno/','/accademia/luce-e-ritmo-circadiano/','/accademia/wearable-e-sonno/','/shop/',...tools];
const tracker=/google-analytics\.com|googletagmanager\.com|doubleclick\.net|googleadservices\.com|connect\.facebook\.net|facebook\.com\/tr|analytics\.tiktok\.com|business-api\.tiktok\.com/i;
async function settleConsentModal(page){
 await page.locator('#cc-main .cm').evaluate(async modal=>{
  await Promise.allSettled(modal.getAnimations({subtree:true}).map(animation=>animation.finished));
 });
}
async function setup(context,requests){
 await context.route('**/*',async r=>{
  const u=new URL(r.request().url());requests.push({origin:u.origin,path:u.pathname,method:r.request().method(),tracker:tracker.test(u.href),probe:u.searchParams.has('qa_sentinel')});
  if(u.searchParams.has('qa_sentinel'))return r.abort();
  if(u.origin===ORIGIN)return r.continue();
  return r.abort();
 });
}
async function consent(engine,profile){
 const browser=await engine.launch({headless:true});
 try {
  const ctx=await browser.newContext({... (profile==='desktop'?{viewport:{width:1440,height:900},userAgent:devices['Desktop Chrome'].userAgent}:devices[profile]),locale:'it-IT',serviceWorkers:'block'});
  // Emulate a normal visitor: CookieConsent hides its UI from crawler/automation UAs by default.
  await ctx.addInitScript(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false,configurable:true}));
  const requests=[];await setup(ctx,requests);const p=await ctx.newPage();
  p.on('pageerror',e=>console.error('CMP page error',profile,e.message));
  const response=await p.goto(BASE+'/',{waitUntil:'domcontentloaded'});assert.equal(response.status(),200);
  await p.waitForFunction(()=>window.siteCookieConsent&&window.gtag&&window.dataLayer);
  const deny=()=>p.evaluate(()=>{const a=window.dataLayer.filter(x=>x[0]==='consent').at(-1)?.[2];return !!a&&['analytics_storage','ad_storage','ad_user_data','ad_personalization'].every(k=>a[k]==='denied')});
  assert.equal(await deny(),true,'default denied');
  await p.getByRole('button',{name:'Rifiuta non necessari',exact:true}).waitFor({state:'visible'});
  await settleConsentModal(p);
  await p.evaluate(source=>(0,eval)(source),fs.readFileSync(axe,'utf8'));
  const bannerContrast=await p.evaluate(async()=>{
   const result=await window.axe.run('#cc-main .cm',{runOnly:['color-contrast']});
   return result.violations.flatMap(rule=>rule.nodes.map(node=>node.target));
  });
  assert.deepEqual(bannerContrast,[],'visible consent banner contrast');
  try{await p.getByRole('button',{name:'Rifiuta non necessari',exact:true}).click({timeout:10000})}catch(e){console.error('CMP UI',profile,await p.locator('button').allTextContents(),await p.evaluate(()=>({ua:navigator.userAgent,webdriver:navigator.webdriver,cc:!!window.siteCookieConsent})));throw e}
  assert.equal(await deny(),true,'reject denied');
  await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.siteCookieConsent&&window.gtag);
  assert.equal(await deny(),true,'reload denied');
  await p.locator('[data-cookie-preferences]').first().click();
  await p.getByRole('button',{name:'Accetta tutti',exact:true}).click();
  assert.equal(await deny(),true,'no future tracker authorized even by old preferences');
  await p.locator('[data-cookie-preferences]').first().click();
  await p.getByRole('button',{name:'Rifiuta non necessari',exact:true}).click();
  assert.equal(await deny(),true,'revocation denied');
  if(profile!=='desktop'){
   await p.getByRole('link',{name:'Vai al contenuto'}).press('Enter');
   assert.equal(await p.evaluate(()=>document.activeElement.id),'inizio','skip link moves focus');
   const toggle=p.locator('#menu-button');
   await toggle.press('Enter');
   assert.equal(await toggle.getAttribute('aria-expanded'),'true','menu opens via keyboard');
   const firstLink=p.locator('#nav-items a').first();
   await firstLink.press('Escape');
   assert.equal(await toggle.getAttribute('aria-expanded'),'false','menu closes via Escape');
   assert.equal(await p.evaluate(()=>document.activeElement.id),'menu-button','menu restores focus');
   assert.equal(await firstLink.isVisible(),false,'closed menu hides links');
  }
  assert.equal(requests.filter(x=>x.tracker).length,0,'no known tracker requests');
  const cookies=(await ctx.cookies()).map(c=>({name:c.name,domain:c.domain,path:c.path,expires:c.expires,secure:c.secure,sameSite:c.sameSite}));
  for(const name of ['cookieconsent.esm.js','cookieconsent.css']){
   assert.ok(requests.some(r=>r.origin===ORIGIN && r.path===cmpPath+name),name+' served from the site');
   assert.equal(requests.some(r=>r.origin!==ORIGIN && r.path.endsWith('/'+name)),false,name+' never requested from a third party');
  }
  await ctx.close();return {profile,pass:true,cookies,cmp:'same origin'};
 }finally{await browser.close()}
}
async function nativeSubmit(){
 const browser=await chromium.launch({headless:true});
 try {
  const ctx=await browser.newContext({javaScriptEnabled:false,serviceWorkers:'block'});
  const requests=[];await setup(ctx,requests);const results=[];
  for(const url of tools){
   const initial=await ctx.newPage();await initial.goto(BASE+url,{waitUntil:'load'});
   const n=await initial.locator('form').count();assert.ok(n>0,url+' forms exist');
   const csp=await initial.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
   assert.ok(csp.includes("form-action 'none'")&&csp.includes("connect-src 'none'"),url+' CSP');
   await initial.close();
   for(let i=0;i<n;i++){
    const p=await ctx.newPage();await p.goto(BASE+url,{waitUntil:'load'});
    const before=requests.filter(r=>r.probe).length;
    // Use page.evaluate and schedule the native attempt after returning, not a
    // locator action that waits on the blocked navigation. Fresh page per form.
    await p.evaluate(index=>{
     const f=document.forms[index];if(!f)throw Error('missing form');
     const input=document.createElement('input');input.name='qa_sentinel';input.value='TEST_ONLY';f.append(input);
     // Force a local GET probe even if the form has a different default method.
     f.method='get';f.action=location.origin+location.pathname;
     setTimeout(()=>HTMLFormElement.prototype.submit.call(f),30);
    },i);
    await p.waitForTimeout(350);
    assert.equal(requests.filter(r=>r.probe).length,before,url+' no submission requests');
    assert.equal(p.url(),BASE+url,url+' no native navigation');
    results.push({url,form:i+1,pass:true});await p.close();
   }
  }
  await ctx.close();return results;
 }finally{await browser.close()}
}
async function access(){
 const browser=await chromium.launch({headless:true});const findings=[];
 try {
 const context=await browser.newContext({viewport:{width:1440,height:900},userAgent:devices['Desktop Chrome'].userAgent,locale:'it-IT',serviceWorkers:'block'});await context.addInitScript(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false,configurable:true}));const requests=[];await setup(context,requests);
 for(const url of pages){
  const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e.message).slice(0,200)));
  const response=await p.goto(BASE+url,{waitUntil:'load'});
  assert.equal(response.status(),200,url+' reachable');
  if(url==='/shop/') await p.waitForURL(BASE+'/mental-pro/',{waitUntil:'load'});
  if(await p.locator('script[src$="/cookie-consent.js"]').count()){
   await p.waitForFunction(()=>window.siteCookieConsent?.validConsent() ||
    document.documentElement.classList.contains('show--consent'));
  }
  if(await p.locator('html.show--consent').count()){
   await p.getByRole('button',{name:'Rifiuta non necessari',exact:true}).click();
   await settleConsentModal(p);
   await p.locator('#cc-main .cm').waitFor({state:'hidden'});
  }
  const missingAlt=await p.locator('img:not([alt])').count();
  // Inject the test library, not a production dependency. Strict-CSP pages may
  // block injection; report that explicitly rather than calling them compliant.
  let violations=[],incomplete=[],axeError=null;
  try {
   // Evaluate the source from Playwright in the page execution context, without adding an external script request.
   await p.evaluate(source=>(0,eval)(source),fs.readFileSync(axe,'utf8'));
   const r=await p.evaluate(async()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
   violations=r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target).slice(0,12),count:v.nodes.length}));
   incomplete=r.incomplete.map(v=>({id:v.id,count:v.nodes.length}));
  }catch(e){axeError=String(e.message).slice(0,250)}
  findings.push({url,missingAlt,violations,incomplete,axeError,pageErrors:errors});
  await p.close();
 }
 await context.close();
 return {findings,trackerRequests:requests.filter(x=>x.tracker),externalOrigins:[...new Set(requests.filter(x=>x.origin!==ORIGIN).map(x=>x.origin))]};
 }finally{await browser.close()}
}
(async()=>{
 const consentResults=[],errors=[];
 for(const [e,p] of profiles)try{const result=await consent(e,p);consentResults.push(result);console.error('CMP PASS',p)}catch(err){errors.push({stage:'CMP',profile:p,error:String(err.message)});console.error(err.stack||err)}
 let blocked=[],accessibility=null;
 try{blocked=await nativeSubmit();console.error('CSP native submit PASS',blocked.length)}catch(err){errors.push({stage:'CSP',error:String(err.message)});console.error(err.stack||err)}
 try {
  accessibility=await access();
  assert.equal(accessibility.trackerRequests.length,0,'no known tracker requests across audited pages');
  for (const page of accessibility.findings) {
   if (page.axeError || page.missingAlt || page.violations.length) {
    errors.push({
     stage:'accessibility', url:page.url, axeError:page.axeError,
     missingAlt:page.missingAlt, violations:page.violations.map(({id})=>id)
    });
   }
  }
 } catch(err) {
  errors.push({stage:'accessibility',error:String(err.message)});
  console.error(err.stack||err);
 }
 console.log(JSON.stringify({consentResults,blocked,accessibility,errors},null,2));
 if(errors.length)process.exitCode=1;
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
