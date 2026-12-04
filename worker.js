// Cloudflare Worker: يضيف Referer المطلوب لقنوات easybroadcast ويفعّل CORS
export default{async fetch(req){
const me=new URL(req.url),t=me.searchParams.get('u');
if(!t)return new Response('missing u',{status:400});
const tu=new URL(t);if(!tu.hostname.endsWith('easybroadcast.io'))return new Response('forbidden',{status:403});
const r=await fetch(t,{headers:{Referer:'https://snrt.player.easybroadcast.io/',Origin:'https://snrt.player.easybroadcast.io','User-Agent':'Mozilla/5.0'}});
const h=new Headers(r.headers);h.set('Access-Control-Allow-Origin','*');
if(/mpegurl/i.test(h.get('content-type')||'')||/\.m3u8/i.test(tu.pathname)){
const wrap=u=>me.origin+'/?u='+encodeURIComponent(new URL(u,tu).href);
const x=(await r.text()).split('\n').map(l=>{l=l.trim();if(!l)return l;
if(l[0]==='#')return l.replace(/URI="([^"]+)"/g,(m,u)=>'URI="'+wrap(u)+'"');return wrap(l)}).join('\n');
h.delete('content-length');return new Response(x,{status:r.status,headers:h})}
return new Response(r.body,{status:r.status,headers:h})}}
