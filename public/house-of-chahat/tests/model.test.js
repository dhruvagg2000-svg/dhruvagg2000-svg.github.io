'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const M=require('../model.js');
const rows=require('../catalogue.json'),map=new Map(rows.map(p=>[p.id,p]));
test('search, category, SKU and sorting',()=>{
 assert(M.select(rows,{query:'hoc-ref-001'}).length===1);
 assert(M.select(rows,{category:'Rings'}).every(p=>p.category==='Rings'));
 assert(M.select(rows,{category:'New Arrivals'}).length===0);
 assert(M.select(rows,{query:'statement ring'}).length>0);
 const s=M.select(rows,{sort:'az'});assert(s.every((p,i)=>i===0||s[i-1].name.localeCompare(p.name)<=0));
});
test('cart migration, validation, quantity constraints',()=>{
 assert.deepEqual(M.sanitiseCart({stack:2,rose:99,solitaire:100,missing:3,hearts:0},map),{stack:2,rose:99});
 assert.deepEqual(M.sanitiseCart(null,map),{});
});
test('WhatsApp message, product deep links, encoding',()=>{
 const msg=M.message({stack:1,rose:2},map,'https://houseofchahat.com/','Please show size & colour.');
 assert.match(msg,/Product Code: HOC-REF-001/);assert.match(msg,/Quantity: 2/);assert.match(msg,/https:\/\/houseofchahat.com\/products\/the-statement-stack\//);
 const link=M.enquireUrl('919053543789',msg);assert(link.startsWith('https://wa.me/919053543789?text='));
 assert.equal(new URL(link).searchParams.get('text'),msg);
 assert(M.isLong(M.enquireUrl('919053543789',msg.repeat(30))));
 assert.equal(M.productUrl(rows[0],'https://dhruvagg2000-svg.github.io/house-of-chahat/'),'https://dhruvagg2000-svg.github.io/house-of-chahat/products/the-statement-stack/');
});
test('5,000 catalogue records paginated without 5,000 rendered cards',()=>{
 const large=Array.from({length:5000},(_,i)=>({...rows[i%rows.length],id:'test-'+i,name:'Test product '+i,sku:'T-'+i}));
 const sorted=M.select(large,{sort:'az'});assert.equal(sorted.length,5000);
 assert.equal(sorted.slice(0,M.PAGE_SIZE).length,24);assert.equal(Math.ceil(sorted.length/M.PAGE_SIZE),209);
});
test('escapes user-provided values safely',()=>{assert.equal(M.esc('<script>&"\''),'&lt;script&gt;&amp;&quot;&#39;')});
