import fs from 'node:fs';
const props=JSON.parse(fs.readFileSync('../tf-site/export/properties.json','utf8'));
const L=JSON.parse(fs.readFileSync('data/listings.json','utf8'));
const dec=s=>s.replace(/&#8217;|&rsquo;/g,"'").replace(/&#8211;|&ndash;/g,'-').replace(/&#8212;|&mdash;/g,'—').replace(/&middot;/g,'·').replace(/&amp;|&#038;/g,'&').replace(/&#8220;|&#8221;/g,'"').replace(/&nbsp;/g,' ');
for(const l of L){
 const p=props.find(x=>x.id===l.id);if(!p)continue;
 const m=p.property_meta||{};
 const af=m.additional_features?.[0]||'';
 const details=[...af.matchAll(/fave_additional_feature_title";s:\d+:"([^"]*)";s:\d+:"fave_additional_feature_value";s:\d+:"([^"]*)"/g)].map(x=>[dec(x[1]),dec(x[2])]);
 const paras=[...p.content.rendered.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(x=>dec(x[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim())).filter(Boolean);
 const head=paras[0]||'';
 const price=head.match(/\$([\d,]+)/)?.[1]?.replace(/,/g,'');
 const beds=head.match(/(\d+)\s*BED/i)?.[1], baths=head.match(/(\d+)\s*BATH/i)?.[1], size=head.match(/([\d,]+)\s*SF/i)?.[1]?.replace(/,/g,'');
 const mls=head.match(/MLS\s*#\s*([A-Z0-9]+)/i)?.[1];
 if(price&&!l.price)l.price=price; if(beds&&!l.beds)l.beds=beds; if(baths&&!l.baths)l.baths=baths; if(size&&!l.size)l.size=size;
 l.mls=mls||null; l.land=m.fave_property_land?.[0]||null; l.details=details;
 l.headline=head; l.paragraphs=paras.slice(/MLS/.test(head)?1:0);
 l.description=l.paragraphs.join(' ').slice(0,400);
}
fs.writeFileSync('data/listings.json',JSON.stringify(L,null,1));
console.log(L.filter(l=>l.price).length,'priced');
const w=L.find(l=>l.id===19099);console.log(w.price,w.beds,w.baths,w.size,w.mls,w.land,JSON.stringify(w.details),w.paragraphs.length);
for(const l of L.filter(x=>[19101,19100].includes(x.id)))console.log(l.title,l.price,l.beds,l.baths,l.size,l.mls,l.details.length,l.paragraphs.length)
