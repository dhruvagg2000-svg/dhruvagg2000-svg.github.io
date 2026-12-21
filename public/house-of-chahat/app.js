'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const icons = {
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  bag:'<path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  sparkle:'<path d="M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8L12 2Z"/><path d="M5 3v4M3 5h4M19 18v4M17 20h4"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C8 8 5 6 6 3c1-2 5 0 6 5Zm0 0c4 0 7-2 6-5-1-2-5 0-6 5Z"/>',
  truck:'<path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'
};
function icon(name){return '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true">'+ (icons[name]||'') +'</svg></span>'}
function mountIcons(root=document){$$('[data-icon]',root).forEach(el=>{el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[el.dataset.icon]||'')+'</svg>';el.setAttribute('aria-hidden','true')})}
const img = name => 'assets/'+name+'.webp';
const thumb = id => 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
const products = [
 {id:'stack',name:'The Statement Stack',cat:'Rings',pic:'ring-stack',tag:'Statement edit',story:'A bold ring with a clear centre stone and a layered gold-tone band. A statement detail for a special occasion or a little everyday glamour.'},
 {id:'rose',name:'Rose Drop Earrings',cat:'Earrings',pic:'rose-drops',tag:'Everyday edit',story:'Delicate pink-toned drops suspended from a slender hoop. A lovely way to add a soft pop of colour.'},
 {id:'infinity',name:'Forever Infinity Pendant',cat:'Necklaces',pic:'infinity',tag:'Gifting edit',story:'The infinity silhouette is a little symbol of forever. A sweet piece to layer or wear on its own.'},
 {id:'jhumka',name:'Heritage Pearl Jhumkas',cat:'Festive',pic:'jhumka',tag:'Festive edit',story:'Ornate traditional jhumkas with intricate motifs and a pearl-style fringe, designed to complement festive outfits.'},
 {id:'solitaire',name:'Everyday Solitaire Ring',cat:'Rings',pic:'solitaire',story:'A classic clear centre stone set on a delicate beaded band. Wear on its own or pair with a favourite stack.'},
 {id:'flower',name:'Little Bloom Pendant',cat:'Necklaces',pic:'flower-pendant',tag:'Gifting edit',story:'A petite flower-inspired pendant with four sparkling petals, perfect for subtle everyday styling.'},
 {id:'hearts',name:'Tiny Red Hearts',cat:'Earrings',pic:'red-hearts',story:'A playful pair of sculptural red heart earrings that bring a little romance to your look.'},
 {id:'bracelet',name:'Tulip Bracelet',cat:'Bracelets',pic:'bracelet',remote:thumb('1QEEjoa0P74'),story:'A floral-inspired bracelet featured on the brand’s original YouTube Shorts.'},
 {id:'sparkle',name:'Golden Sparkle Stack',cat:'Rings',pic:'sparkle-stack',story:'A collection of gold-tone ring styles with sparkling clear stones, ideal for exploring layered looks.'},
 {id:'hoops',name:'Dainty Charm Hoops',cat:'Earrings',pic:'hoops',story:'Petite hoops with colourful charm details. Explore the pink and green variations seen in the brand’s collection.'},
 {id:'proposal',name:'Forever Statement Ring',cat:'Rings',pic:'proposal',story:'A striking clear centre stone and a stacked band silhouette, featured in the brand’s original reels.'},
 {id:'pearl',name:'Pearl Heart Drops',cat:'Earrings',pic:'pearl-heart',story:'Soft luminous heart-shaped drops on a gold-tone hook, a romantic little detail.'},
 {id:'temple',name:'Royal Temple Pendant',cat:'Festive',pic:'temple-pendant',story:'A traditional circular pendant with red and green details and pearl-style accents.'},
 {id:'choker',name:'Heritage Pearl Choker',cat:'Festive',pic:'pearl-choker',story:'Layered strands of pearl-style beads with a detailed traditional centrepiece.'},
 {id:'emerald',name:'Emerald Heritage Drops',cat:'Festive',pic:'emerald',story:'Intricate statement earrings with green accents and a decorative fringe.'},
 {id:'earcuff',name:'Delicate Ear Cuff',cat:'Earrings',pic:'earcuff',remote:thumb('KiegT0l7e9Q'),story:'A decorative cuff for adding a little detail to your ear styling. See the original video for a closer look.'}
];
const reels=[
 {id:'llSKFlU42W0',title:'Perfect drop earrings',pic:'rose-drops'},
 {id:'iDLMUum5iso',title:'A little symbol of forever',pic:'infinity'},
 {id:'4DFc7afO-kI',title:'Dainty hoop earrings',pic:'hoops'},
 {id:'4RnuMDpz_ck',title:'The iconic statement ring',pic:'ring-stack'},
 {id:'kbIYWK9JseQ',title:'Flower pendant',pic:'flower-pendant'}
];
const categories=['All','Earrings','Rings','Necklaces','Bracelets','Festive'];
const edits=[
 {main:'ring-stack',inset:'rose-drops',caption:'Your very own sparkle.',imageLabel:'THE EVERYDAY EDIT',label:'Delicate details',alt:'Statement ring worn on a hand'},
 {main:'flower-pendant',inset:'infinity',caption:'Little symbols of love.',imageLabel:'THE GIFTING EDIT',label:'Forever pieces',alt:'Sparkling flower pendant'},
 {main:'jhumka',inset:'pearl-choker',caption:'Celebrate beautifully.',imageLabel:'THE FESTIVE EDIT',label:'Pearl perfection',alt:'Traditional ornate jhumka earrings'}
];
function readLocal(key, fallback){try {return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}}
function saveLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const byId=id=>products.find(p=>p.id===id);
const oldWish=readLocal('hoc-wish-v1',[]);
const wishlist=new Set(Array.isArray(oldWish)?oldWish.filter(byId):[]);
const oldBag=readLocal('hoc-bag-v1',{});
let bag=Object.fromEntries(Object.entries(oldBag&&typeof oldBag==='object'?oldBag:{}).filter(([k,v])=>byId(k)&&Number.isInteger(v)&&v>0&&v<=10));
let category='All',query='',sort='featured',expanded=false,heroIndex=0,panelMode='bag',quickId=null,toastTimer=null;
const toast=$('#toast');
function notify(message){toast.textContent=message;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2300)}
function persist(){saveLocal('hoc-wish-v1',[...wishlist]);saveLocal('hoc-bag-v1',bag);$('#wishCount').hidden=wishlist.size===0;$('#wishCount').textContent=wishlist.size;$('#bagCount').textContent=Object.values(bag).reduce((a,b)=>a+b,0)}
function imageTag(p,cls=''){
 return '<img class="'+cls+'" src="'+(p.remote||img(p.pic))+'" alt="'+p.name+'" loading="lazy"'+(p.remote?' onerror="this.onerror=null;this.src=\''+img(p.pic)+'\'"':'')+'>'
}
function renderFilters(){$('#filters').innerHTML=categories.map(c=>'<button class="filter-btn '+(c===category?'active':'')+'" aria-pressed="'+(c===category)+'" data-filter="'+c+'">'+c+'</button>').join('')}
function renderProducts(){
 let filtered=products.filter(p=>(category==='All'||p.cat===category||(category==='Earrings'&&p.cat==='Festive'&&['jhumka','emerald'].includes(p.id)))&&(''+p.name+' '+p.cat+' '+p.story).toLowerCase().includes(query.toLowerCase()));
 if(sort==='az')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==='za')filtered.sort((a,b)=>b.name.localeCompare(a.name));
 const shown=expanded?filtered:filtered.slice(0,8);
 $('#resultsLabel').textContent='Showing '+shown.length+' of '+filtered.length+' pieces';
 $('#products').innerHTML=shown.length?shown.map(p=>'<article class="product"><div class="product-image"><button class="image-button" data-quick="'+p.id+'" aria-label="View '+p.name+'">'+imageTag(p)+'</button>'+(p.tag?'<span class="product-badge">'+p.tag+'</span>':'')+'<button data-wish="'+p.id+'" class="icon-btn heart-btn '+(wishlist.has(p.id)?'saved':'')+'" aria-pressed="'+wishlist.has(p.id)+'" aria-label="'+(wishlist.has(p.id)?'Remove from':'Save to')+' wishlist: '+p.name+'">'+icon('heart')+'</button><button class="quick-button" data-quick="'+p.id+'">Quick view</button></div><div class="product-meta"><p class="product-category">'+p.cat+'</p><h3 class="product-title"><button data-quick="'+p.id+'">'+p.name+'</button></h3><div class="product-actions"><small>Price on request</small><button data-add="'+p.id+'">Save piece <span class="plus">+</span></button></div></div></article>').join(''):'<div class="empty"><h3>No pieces found</h3><p>Try a different search or category.</p><button class="btn btn-outline" data-action="reset">Clear filters</button></div>';
 $('#showMore').hidden=filtered.length<=8;$('#showMore').innerHTML=expanded?'Show fewer pieces <span>↑</span>':'View all pieces <span>↓</span>';
}
function changeCategory(value, jump=false){category=value;expanded=false;if(jump){query='';$('#query').value=''}renderFilters();renderProducts();if(jump)$('#catalogue').scrollIntoView({behavior:'smooth'})}
function renderReels(){$('#reelGrid').innerHTML=reels.map(r=>'<button class="reel-card" data-video="'+r.id+'" aria-label="Play '+r.title+'"><div class="reel-image"><img src="'+img(r.pic)+'" alt="'+r.title+'" loading="lazy"><div class="reel-overlay"><span class="play">▶</span></div></div><h3>'+r.title+'</h3><p>YouTube Shorts</p></button>').join('')}
function updateHero(delta){heroIndex=(heroIndex+delta+edits.length)%edits.length;const e=edits[heroIndex];$('#heroImage').src=img(e.main);$('#heroImage').alt=e.alt;$('#heroInset').src=img(e.inset);$('#heroInset').alt=e.label;$('#heroCaption').textContent=e.caption;$('.hero-image-caption span').textContent=e.imageLabel;$('#insetLabel').textContent=e.label;$('.hero-foot>span').textContent='0'+(heroIndex+1)+' / 0'+edits.length}
function toggleWish(id){if(!byId(id))return;if(wishlist.has(id)){wishlist.delete(id);notify('Removed from wishlist')}else{wishlist.add(id);notify('Saved to wishlist ♡')}persist();renderProducts();if($('#quickView').open)renderQuick(id);if($('#panel').open&&panelMode==='wishlist')renderPanel()}
function addBag(id){if(!byId(id))return;bag[id]=Math.min(10,(bag[id]||0)+1);persist();notify(byId(id).name+' saved to your selection');if($('#panel').open&&panelMode==='bag')renderPanel()}
function qty(id,d){if(!bag[id])return;bag[id]=Math.min(10,bag[id]+d);if(bag[id]<=0)delete bag[id];persist();renderPanel()}
function closeDialog(d){if(d.open)d.close()}
function showDialog(d){if(!d.open){d.showModal();document.body.style.overflow='hidden'}}
for(const d of $$('dialog')){d.addEventListener('close',()=>{if(!$$('dialog').some(x=>x.open))document.body.style.overflow='';if(d.id==='videoDialog')$('#videoContent').innerHTML=''});d.addEventListener('click',e=>{if(e.target===d)closeDialog(d)})}
function renderQuick(id){const p=byId(id);if(!p)return;quickId=id;$('#quickContent').innerHTML='<div class="quick-grid">'+imageTag(p,'quick-image')+'<div class="quick-info"><p class="eyebrow">'+p.cat+' · HOUSE OF CHAHAT</p><h2>'+p.name+'</h2><p>'+p.story+'</p><p><strong>Price and availability:</strong> confirm with the brand. Photographs and names are catalogue preview references.</p><button class="btn btn-dark" data-add="'+p.id+'">Save to selection '+icon('bag')+'</button><button class="btn btn-outline" data-wish="'+p.id+'">'+(wishlist.has(p.id)?'Remove from wishlist':'Save to wishlist')+' '+icon('heart')+'</button><button class="text-link back-btn" data-action="open-bag">View saved selection ↗</button></div></div>'}
function openQuick(id){renderQuick(id);showDialog($('#quickView'))}
function openPanel(mode){panelMode=mode;renderPanel();showDialog($('#panel'))}
function renderPanel(){
 let data=panelMode==='wishlist'?[...wishlist]:Object.keys(bag),isWish=panelMode==='wishlist';
 $('#panelTitle').textContent=isWish?'Your wishlist':'Your selection';
 const content=$('#panelContent');
 if(!data.length){content.innerHTML='<div class="panel-empty">'+icon(isWish?'heart':'bag')+'<h3>Nothing saved yet</h3><p>Explore the collection and keep your favourite pieces here.</p><button class="btn btn-dark" data-action="browse">Explore jewellery ↗</button></div>';return;}
 content.innerHTML=data.map(id=>{const p=byId(id);return '<article class="list-item">'+imageTag(p)+'<div><h3>'+p.name+'</h3><p>'+p.cat+' · Price on request</p>'+ (isWish?'<button class="mini-action" data-add="'+id+'">Save to selection +</button>':'<div class="quantity"><button data-qty="-1" data-id="'+id+'" aria-label="Decrease '+p.name+'">−</button><span>'+bag[id]+'</span><button data-qty="1" data-id="'+id+'" aria-label="Increase '+p.name+'">+</button></div>')+'</div><button class="remove" '+(isWish?'data-wish':'data-remove')+'="'+id+'" aria-label="Remove '+p.name+'">×</button></article>'}).join('')+
 (isWish?'<div class="panel-summary"><button class="btn btn-dark" data-action="switch-bag">View your selection ↗</button></div>':'<div class="panel-summary"><p><strong>'+Object.values(bag).reduce((a,b)=>a+b,0)+' selected pieces</strong></p><p>Design preview only: no order or payment will be submitted. Build a sample enquiry to see the proposed customer journey.</p><button class="btn btn-dark" data-action="enquiry">Preview enquiry ↗</button><button class="btn btn-outline" data-action="browse">Continue exploring</button></div>');
}
function renderEnquiry(){panelMode='enquiry';$('#panelTitle').textContent='Preview enquiry';$('#panelContent').innerHTML='<button class="back-btn" data-action="switch-bag">← Back to selection</button><p style="font-size:13px;color:var(--muted)">Try the enquiry experience. No information is sent or saved by this website.</p><form class="form-area" id="enquiryForm"><label for="sampleName">Sample name (optional)</label><input id="sampleName" placeholder="e.g. Priya" maxlength="60"><label for="sampleNote">Notes (optional)</label><textarea id="sampleNote" placeholder="e.g. Please confirm the price and availability." maxlength="500"></textarea><div class="panel-summary"><button class="btn btn-dark" type="submit">Generate sample enquiry ↗</button></div></form>'}
function enquiryText(name,note){return 'House of Chahat — sample enquiry\n\n'+(name?'Name: '+name+'\n\n':'')+'Selected pieces:\n'+Object.keys(bag).map(id=>'• '+byId(id).name+' × '+bag[id]).join('\n')+'\n\n'+(note||'Please confirm prices, sizes and availability.')+'\n\nThis is a website preview; no order has been submitted.'}
function openVideo(id){const r=reels.find(x=>x.id===id);if(!r)return;$('#videoContent').innerHTML='<iframe class="video-frame" title="'+r.title+'" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="video-meta"><h3>'+r.title+'</h3><a href="https://www.youtube.com/shorts/'+id+'" target="_blank" rel="noopener">Open original Short on YouTube ↗</a></div>';showDialog($('#videoDialog'))}
document.addEventListener('click',async e=>{
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if(d.category){changeCategory(d.category,true);return}
 if(d.filter){changeCategory(d.filter);return}
 if(d.quick){openQuick(d.quick);return}
 if(d.wish){toggleWish(d.wish);return}
 if(d.add){addBag(d.add);return}
 if(d.remove){delete bag[d.remove];persist();renderPanel();return}
 if(d.qty){qty(d.id,Number(d.qty));return}
 if(d.video){openVideo(d.video);return}
 switch(d.action){
  case 'menu':{const n=$('#mobile-nav');n.hidden=!n.hidden;t.setAttribute('aria-expanded',String(!n.hidden));break}
  case 'search':$('#catalogue').scrollIntoView({behavior:'smooth'});$('#query').focus({preventScroll:true});break;
  case 'wishlist':openPanel('wishlist');break;
  case 'bag':openPanel('bag');break;
  case 'close-panel':closeDialog($('#panel'));break;
  case 'close-quick':closeDialog($('#quickView'));break;
  case 'close-video':closeDialog($('#videoDialog'));break;
  case 'open-bag':closeDialog($('#quickView'));openPanel('bag');break;
  case 'switch-bag':panelMode='bag';renderPanel();break;
  case 'browse':closeDialog($('#panel'));$('#catalogue').scrollIntoView({behavior:'smooth'});break;
  case 'enquiry':renderEnquiry();break;
  case 'hero-prev':updateHero(-1);break;
  case 'hero-next':updateHero(1);break;
  case 'reset':category='All';query='';sort='featured';expanded=false;$('#query').value='';$('#sort').value='featured';renderFilters();renderProducts();break;
  case 'copy-enquiry':{const val=$('#sampleSummary').textContent;try{await navigator.clipboard.writeText(val);notify('Sample enquiry copied')}catch{const sel=window.getSelection(),range=document.createRange();range.selectNodeContents($('#sampleSummary'));sel.removeAllRanges();sel.addRange(range);notify('Select and copy the sample enquiry')}}break;
 }
});
document.addEventListener('submit',e=>{if(e.target.id!=='enquiryForm')return;e.preventDefault();const value=enquiryText($('#sampleName').value.trim(),$('#sampleNote').value.trim());$('#panelTitle').textContent='Sample enquiry ready';$('#panelContent').innerHTML='<button class="back-btn" data-action="switch-bag">← Back to selection</button><p style="font-size:13px;color:var(--muted)">Nothing has been sent. You can copy this sample message.</p><div class="summary-box" id="sampleSummary"></div><button class="btn btn-dark" data-action="copy-enquiry">Copy sample enquiry</button>';$('#sampleSummary').textContent=value;});
$('#query').addEventListener('input',e=>{query=e.target.value;expanded=false;renderProducts()});
$('#sort').addEventListener('change',e=>{sort=e.target.value;renderProducts()});
$('#showMore').addEventListener('click',()=>{expanded=!expanded;renderProducts();if(!expanded)$('#catalogue').scrollIntoView({behavior:'smooth'})});
$$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-nav').hidden=true;$('.menu-toggle').setAttribute('aria-expanded','false')}));
mountIcons();persist();renderFilters();renderProducts();renderReels();$('#year').textContent=new Date().getFullYear();
