import fs from 'node:fs';
const routes=['/','/about','/contact','/faq','/services','/home-valuation','/financing','/international-buyers','/luxury-home-collection','/developments','/developments/w-pompano-beach-residences-2','/neighborhoods','/neighborhoods/brickell','/listings','/saved','/news','/listings/3961-nighthawk-dr-weston'];
const dec=s=>s.replace(/&#x27;|&#39;|&rsquo;/g,'’').replace(/&amp;/g,'&').replace(/&quot;|&ldquo;|&rdquo;/g,'"').replace(/&mdash;/g,'—').replace(/&bull;/g,'•').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n));
const seen=new Map();
for(const r of routes){
 const h=await (await fetch('http://localhost:3100'+r)).text();
 const body=h.split('<body')[1]||h;
 const t=body.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<iframe[\s\S]*?<\/iframe>/g,'');
 const attrs=[...t.matchAll(/(?:placeholder|aria-label)="([^"]+)"/g)].map(m=>dec(m[1]));
 const texts=t.replace(/<!--[\s\S]*?-->/g,'').replace(/<[^>]+>/g,'\n').split('\n').map(x=>dec(x).replace(/\s+/g,' ').trim());
 for(const x of [...texts,...attrs]){ if(x.length>1&&/[A-Za-z]{2}/.test(x)&&!seen.has(x))seen.set(x,r)}
}
fs.writeFileSync('scripts/all-strings.json',JSON.stringify([...seen.keys()],null,0));
console.log(seen.size);
