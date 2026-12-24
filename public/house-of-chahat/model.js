'use strict';
/* Pure catalogue and enquiry helpers. Works in the browser and Node tests. */
(function(root,factory){
  const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.HOCModel=api;
})(typeof window==='object'?window:globalThis,()=>{
 const PAGE_SIZE=24, MAX_QTY=99, MAX_URL_LENGTH=1800;
 const norm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const index=p=>[p.name,p.sku,p.category,p.subcategory,p.description,p.material,p.tag].map(norm).join(' ');
 function select(products,{category='All',query='',sort='featured'}={}){
   const words=norm(query).split(/\s+/).filter(Boolean);
   let rows=products.filter(p=>(category==='All'||category==='New Arrivals'&&p.newArrival||category==='Featured'&&p.featured||p.category===category||p.subcategory===category)&&words.every(w=>index(p).includes(w)));
   if(sort==='az'||sort==='za')rows.sort((a,b)=>a.name.localeCompare(b.name)*(sort==='az'?1:-1));
   if(sort==='featured')rows.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
   if(sort==='new')rows.sort((a,b)=>Number(!!b.newArrival)-Number(!!a.newArrival));
   return rows;
 }
 function sanitiseCart(raw,map){return Object.fromEntries(Object.entries(raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}).filter(([id,q])=>map.has(id)&&Number.isInteger(q)&&q>0&&q<=MAX_QTY));}
 function productUrl(p,base){return new URL('products/'+encodeURIComponent(p.slug)+'/',base).href}
 function message(cart,map,base,note=''){
   return 'Hello House of Chahat!\n\nI am interested in the following jewellery products:\n\n'+Object.entries(cart).filter(([id])=>map.has(id)).map(([id,q],i)=>{
      const p=map.get(id);return (i+1)+'. '+p.name+'\n   Product Code: '+p.sku+'\n   Quantity: '+q+'\n   Product Link: '+productUrl(p,base);
   }).join('\n\n')+'\n\nPlease share the pricing and availability of these products.'+(note.trim()?'\n\nAdditional note: '+note.trim():'')+'\n\nThank you!';
 }
 function enquireUrl(phone,text){if(!/^\d{10,15}$/.test(phone))throw Error('Invalid WhatsApp number');return 'https://wa.me/'+phone+'?text='+encodeURIComponent(text)}
 function isLong(url){return url.length>MAX_URL_LENGTH}
 return {PAGE_SIZE,MAX_QTY,MAX_URL_LENGTH,norm,esc,index,select,sanitiseCart,productUrl,message,enquireUrl,isLong};
});
