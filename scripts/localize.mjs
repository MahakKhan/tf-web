import fs from 'node:fs';import path from 'node:path';
const L=JSON.parse(fs.readFileSync('data/listings.json','utf8'));
const jobs=[];const dl=async(url,dest)=>{if(fs.existsSync('public'+dest))return dest;try{const r=await fetch(url);if(!r.ok)return url;fs.mkdirSync(path.dirname('public'+dest),{recursive:true});fs.writeFileSync('public'+dest,Buffer.from(await r.arrayBuffer()));return dest}catch{return url}};
for(const l of L){
 const ext=u=>path.extname(new URL(u).pathname)||'.jpg';
 jobs.push((async()=>{
  if(l.image)l.image=await dl(l.image,`/listings/${l.slug}/main${ext(l.image)}`);
  const g=[];for(const [i,u] of l.gallery.slice(0,8).entries())g.push(await dl(u,`/listings/${l.slug}/g${i}${ext(u)}`));
  l.gallery=g;
 })());
 if(jobs.length%4===0)await Promise.all(jobs.splice(0));
}
await Promise.all(jobs);
fs.writeFileSync('data/listings.json',JSON.stringify(L,null,1));
console.log('done',L.filter(l=>l.image.startsWith('/')).length);
