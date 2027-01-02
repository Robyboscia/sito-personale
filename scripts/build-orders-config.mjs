import {writeFileSync} from 'node:fs';
const id=process.env.MP_D1_ID;
if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id||''))throw Error('Missing MP_D1_ID');
const config={
 name:'mental-pro-ordini',main:'operations.mjs',compatibility_date:'2026-01-01',
 workers_dev:true,preview_urls:false,
 vars:{ORIGIN:'https://mental-pro-ordini.mentalpro.workers.dev',MODE:'sandbox',REGISTER:'disabled',NOTIFY:'disabled',FULFILL:'disabled'},
 d1_databases:[{binding:'DB',database_name:'mental-pro-ordini',database_id:id}],
 ratelimits:[{name:'LIMITER',namespace_id:'715491',simple:{limit:30,period:60}}]
};
writeFileSync(new URL('../integrations/shop/wrangler.orders.json',import.meta.url),JSON.stringify(config,null,2),{flag:'wx'});
