// Public landing only. No storage, payments, collection or credentials.
export default {
 async fetch(request) {
  const url = new URL(request.url);
  if (!['mentalpro.it','www.mentalpro.it'].includes(url.hostname)) return new Response('Not found',{status:404});
  if(request.method!=='GET'||!['/','/index.html'].includes(url.pathname))return fetch(request);
  const headers=new Headers(request.headers);
  for(const name of ['if-none-match','if-modified-since'])headers.delete(name);
  const response=await fetch(new Request(request,{headers}));
  if(response.status!==200||!response.headers.get('content-type')?.includes('text/html'))return response;
  const rewriter=new HTMLRewriter();
  for(const [selector,units] of [['.price-card > a.btn-ghost',1],['.price-featured > a.btn-primary',3],['.price-card > a.btn-primary',6]]){
   rewriter.on('#pricing '+selector+'[href="#"]',{element(a){
    a.setAttribute('href','https://drrobertoboscia.com/mental-pro/carrello/#mp-'+units);
    a.setAttribute('referrerpolicy','no-referrer');
    a.setInnerContent('Verifica disponibilità →');
   }});
  }
  rewriter.on('footer a[href="#"]',{element(a){a.setAttribute('href','https://drrobertoboscia.com/contatti/')}});
  const result=rewriter.transform(response);
  result.headers.delete('etag');
  result.headers.delete('last-modified');
  return result;
 }
};