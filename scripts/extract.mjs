import fs from 'node:fs';import path from 'node:path';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(['node_modules','.next'].includes(e.name)?[]:walk(path.join(d,e.name))):[path.join(d,e.name)]);
const set=new Map();
for(const f of [...walk('app'),...walk('components')].filter(f=>f.endsWith('.tsx'))){
 const s=fs.readFileSync(f,'utf8');
 for(const m of s.matchAll(/<(?:T|Opt)[^>]*>([^<]+)<\/(?:T|Opt)>/g)){const k=m[1].replace(/&rsquo;/g,'’').replace(/&mdash;/g,'—').replace(/&amp;/g,'&').replace(/&ldquo;/g,'“').replace(/&rdquo;/g,'”').replace(/&bull;/g,'•').replace(/\s+/g,' ').trim();set.set(k,(set.get(k)||[]).concat(path.basename(f)));}
}
fs.writeFileSync('scripts/strings.json',JSON.stringify([...set.keys()],null,1));
console.log(set.size);
