import fs from 'node:fs';
const B='https://tireless-moccasin-emu-73.hostingersite.com/wp-json/wp/v2';
const strip=s=>(s||'').replace(/<[^>]+>/g,' ').replace(/&#038;/g,'&').replace(/&#8217;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const props=JSON.parse(fs.readFileSync('export/properties.json','utf8'));
const m=(p,k)=>(p.property_meta?.[k]||[])[0];
const ids=new Set();
props.forEach(p=>{if(p.featured_media)ids.add(p.featured_media);(m(p,'fave_property_images')?[]:[]);(p.property_meta?.fave_property_images||[]).forEach(i=>ids.add(+i))});
const media={};const arr=[...ids];
for(let i=0;i<arr.length;i+=50){const r=await fetch(`${B}/media?per_page=50&include=${arr.slice(i,i+50).join(',')}`);for(const x of await r.json())media[x.id]=x.source_url}
const terms={};for(const t of ['property_city','property_type','property_status']){terms[t]={};for(const x of await (await fetch(`${B}/${t}?per_page=100`)).json())terms[t][x.id]=x.name.replace(/&amp;/g,'&')}
const out=props.map(p=>({
 id:p.id,slug:p.slug,title:strip(p.title.rendered),
 price:m(p,'fave_property_price')||null,priceSuffix:m(p,'fave_property_price_postfix')||'',
 beds:m(p,'fave_property_bedrooms')||null,baths:m(p,'fave_property_bathrooms')||null,
 size:m(p,'fave_property_size')||null,address:m(p,'fave_property_map_address')||m(p,'fave_property_address')||'',
 city:(p.property_city||[]).map(i=>terms.property_city[i])[0]||'',
 type:(p.property_type||[]).map(i=>terms.property_type[i])[0]||'',
 status:(p.property_status||[]).map(i=>terms.property_status[i])[0]||'',
 description:strip(p.content.rendered).slice(0,1200),
 image:media[p.featured_media]||null,
 gallery:(p.property_meta?.fave_property_images||[]).map(i=>media[+i]).filter(Boolean)
}));
fs.mkdirSync('data',{recursive:true});
fs.writeFileSync('data/listings.json',JSON.stringify(out,null,1));
console.log(out.length,'listings; with image:',out.filter(o=>o.image).length);
console.log(out.slice(0,3).map(o=>[o.title,o.price,o.beds,o.baths,o.size,o.city,o.status,o.type,o.gallery.length].join(' | ')).join('\n'));
