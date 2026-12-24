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
  whatsapp:'<g stroke="none"><path fill="#fff" d="M0 24l1.63-6.2A11.94 11.94 0 1 1 6.35 22.4Z"/><path fill="#39be4a" d="M2.86 21.16l1.02-3.63A9.88 9.88 0 1 1 6.6 20.2Z"/><path fill="#fff" d="M7.7 6.45h.72c.35 0 .5.14.7.6l.88 2.13c.17.44-.2.85-.83 1.58-.22.24-.16.44-.02.67a8.62 8.62 0 0 0 4.1 3.44c.36.14.51.05.73-.2l.8-1.02c.2-.3.42-.34.78-.2l2.25 1.07c.24.12.28.24.21.8-.16 1.57-1.66 2.3-2.93 2.3-1.6 0-4.83-1.48-7.15-4.63C5.5 9.95 5.47 8.25 7.01 6.75c.21-.2.4-.3.69-.3Z"/></g>',
  zoom:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/>',
  mail:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.2 8.5-6.2"/><path d="m3.5 17.5 5.5-5M20.5 17.5l-5.5-5"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'
};
function icon(name){return '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true">'+ (icons[name]||'') +'</svg></span>'}
function mountIcons(root=document){$$('[data-icon]',root).forEach(el=>{el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[el.dataset.icon]||'')+'</svg>';el.setAttribute('aria-hidden','true')})}
const img = name => 'assets/'+name+'.webp';
const reels=[
 {id:'llSKFlU42W0',title:'Perfect drop earrings',pic:'rose-drops'},
 {id:'iDLMUum5iso',title:'A little symbol of forever',pic:'infinity'},
 {id:'4DFc7afO-kI',title:'Dainty hoop earrings',pic:'hoops'},
 {id:'4RnuMDpz_ck',title:'The iconic statement ring',pic:'ring-stack'},
 {id:'kbIYWK9JseQ',title:'Flower pendant',pic:'flower-pendant'}
];
const edits=[
 {main:'ring-stack',inset:'rose-drops',caption:'Your very own sparkle.',imageLabel:'THE EVERYDAY EDIT',label:'Delicate details',alt:'Statement ring worn on a hand'},
 {main:'flower-pendant',inset:'infinity',caption:'Little symbols of love.',imageLabel:'THE GIFTING EDIT',label:'Forever pieces',alt:'Sparkling flower pendant'},
 {main:'jhumka',inset:'pearl-choker',caption:'Celebrate beautifully.',imageLabel:'THE FESTIVE EDIT',label:'Pearl perfection',alt:'Traditional ornate jhumka earrings'}
];
const M=window.HOCModel,C=window.HOC_CONFIG;
const e=M.esc,base=new URL('./',document.baseURI).href;
const isHome=!!$('#products');
const isPreview=C.mode==='preview', live=C.mode==='production'&&C.catalogueApproved;
const productBase=isPreview?C.previewUrl:C.productionUrl;
let products=[],byId=new Map(),categories=[],bag={},wishlist=new Set(),category='All',query='',sort='featured',page=1,heroIndex=0,panelMode='bag',quickId=null,toastTimer=null,searchTimer=null,currentMessage='';
let ready=false;
const toast=$('#toast');
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function saveLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2600)}
const count=()=>Object.values(bag).reduce((a,b)=>a+b,0);
function persist(){saveLocal('hoc-wish-v1',[...wishlist]);saveLocal('hoc-bag-v1',bag);$('#wishCount').hidden=!wishlist.size;$('#wishCount').textContent=wishlist.size;$('#bagCount').textContent=count();if($('#floatingCount'))$('#floatingCount').textContent=count()||''}
function url(path){return new URL(path,base).href}
function productLink(p){return M.productUrl(p,base)}
function media(p,large=false,cls=''){const a=p.images[0];return '<img class="'+e(cls)+'" src="'+e(url(large?a.src:a.thumbnail||a.src))+'" alt="'+e(a.alt||p.name)+'" loading="lazy" decoding="async"'+(a.width&&a.height?' width="'+a.width+'" height="'+a.height+'"':'')+'>'}
function filterBtn(c){return '<button class="filter-btn '+(c===category?'active':'')+'" aria-pressed="'+(c===category)+'" data-filter="'+e(c)+'">'+e(c)+'</button>'}
function renderFilters(){if(isHome)$('#filters').innerHTML=categories.map(filterBtn).join('')}
function productCard(p){return '<article class="product"><div class="product-image"><a class="image-button" href="'+e(productLink(p))+'" aria-label="View '+e(p.name)+'">'+media(p)+'</a>'+(p.newArrival?'<span class="product-badge">New arrival</span>':p.tag?'<span class="product-badge">'+e(p.tag)+'</span>':'')+'<button data-wish="'+e(p.id)+'" class="icon-btn heart-btn '+(wishlist.has(p.id)?'saved':'')+'" aria-pressed="'+wishlist.has(p.id)+'" aria-label="'+(wishlist.has(p.id)?'Remove from':'Save to')+' wishlist: '+e(p.name)+'">'+icon('heart')+'</button><button class="quick-button" data-quick="'+e(p.id)+'">Quick view</button></div><div class="product-meta"><p class="product-category">'+e(p.category)+' · '+e(p.sku)+'</p><h3 class="product-title"><a href="'+e(productLink(p))+'">'+e(p.name)+'</a></h3><div class="product-actions"><small>Enquire for Price</small><button data-add="'+e(p.id)+'" aria-label="Add '+e(p.name)+' to enquiry cart">Enquire <span class="plus">+</span></button></div></div></article>'}
function renderProducts(){if(!isHome)return;const filtered=M.select(products,{category,query,sort});const pages=Math.max(1,Math.ceil(filtered.length/M.PAGE_SIZE));page=Math.min(page,pages);const start=(page-1)*M.PAGE_SIZE,shown=filtered.slice(start,start+M.PAGE_SIZE);
 $('#resultsLabel').textContent=filtered.length?'Showing '+(start+1)+'–'+(start+shown.length)+' of '+filtered.length+' pieces':'No matching pieces';
 $('#products').innerHTML=shown.length?shown.map(productCard).join(''):'<div class="empty"><h3>No pieces found</h3><p>Try a different search or category.</p><button class="btn btn-outline" data-action="reset">Clear filters</button></div>';
 $('#pagination').hidden=pages<=1;$('#pageText').textContent='Page '+page+' of '+pages;$('#prevPage').disabled=page===1;$('#nextPage').disabled=page===pages;
}
function renderHighlights(){if(!isHome)return;const feature=products.filter(p=>p.featured).slice(0,4),newest=products.filter(p=>p.newArrival).slice(0,4);$('#featuredSection').hidden=!feature.length;$('#featuredProducts').innerHTML=feature.map(productCard).join('');$('#newArrivalsSection').hidden=!newest.length;$('#newProducts').innerHTML=newest.map(productCard).join('')}
function renderAll(){renderProducts();renderHighlights();updateDetailWish()}
function jumpCatalogue(){if(isHome)$('#catalogue').scrollIntoView({behavior:'smooth'});else location.assign(url('./#catalogue'))}
function changeCategory(value,jump=false){if(!isHome){location.assign(url('./?category='+encodeURIComponent(value)+'#catalogue'));return}category=categories.includes(value)?value:'All';page=1;if(jump){query='';$('#query').value=''}renderFilters();renderProducts();if(jump)jumpCatalogue()}
function renderReels(){if(!isHome)return;$('#reelGrid').innerHTML=reels.map(r=>'<button class="reel-card" data-video="'+r.id+'" aria-label="Play '+e(r.title)+'"><div class="reel-image"><img src="'+e(url(img(r.pic)))+'" alt="'+e(r.title)+'" loading="lazy" decoding="async"><div class="reel-overlay"><span class="play">▶</span></div></div><h3>'+e(r.title)+'</h3><p>YouTube Shorts</p></button>').join('')}
function updateHero(delta){if(!isHome)return;heroIndex=(heroIndex+delta+edits.length)%edits.length;const r=edits[heroIndex];$('#heroImage').src=url(img(r.main));$('#heroImage').alt=r.alt;$('#heroInset').src=url(img(r.inset));$('#heroInset').alt=r.label;$('#heroCaption').textContent=r.caption;$('.hero-image-caption span').textContent=r.imageLabel;$('#insetLabel').textContent=r.label;$('.hero-foot>span').textContent='0'+(heroIndex+1)+' / 0'+edits.length}
function toggleWish(id){if(!byId.has(id))return;if(wishlist.has(id)){wishlist.delete(id);notify('Removed from wishlist')}else{wishlist.add(id);notify('Saved to wishlist ♡')}persist();renderAll();if($('#quickView').open&&quickId===id)renderQuick(id);if($('#panel').open&&panelMode==='wishlist')renderPanel()}
function addBag(id,open=false){const p=byId.get(id);if(!p)return;bag[id]=Math.min(M.MAX_QTY,(bag[id]||0)+1);persist();notify(p.name+' added to your enquiry cart');track('add_to_enquiry_cart',{product_id:id,quantity:bag[id]});if(open){closeDialog($('#quickView'));openPanel('bag')}else if($('#panel').open&&panelMode==='bag')renderPanel()}
function qty(id,d){if(!bag[id])return;bag[id]=Math.min(M.MAX_QTY,bag[id]+d);if(bag[id]<=0)delete bag[id];persist();renderPanel()}
function closeDialog(d){if(d?.open)d.close()}
function showDialog(d){if(!d.open){d.showModal();document.body.style.overflow='hidden'}}
for(const d of $$('dialog')){d.addEventListener('close',()=>{if(!$$('dialog').some(x=>x.open))document.body.style.overflow='';if(d.id==='videoDialog')$('#videoContent').innerHTML='';if(d.id==='zoomDialog')$('#zoomContent').innerHTML=''});d.addEventListener('click',ev=>{if(ev.target===d)closeDialog(d)})}
function productMeta(p){return '<p class="eyebrow">'+e(p.category)+' · '+e(p.sku)+'</p><h2>'+e(p.name)+'</h2><p>'+e(p.description||'Contact House of Chahat for product details.')+'</p><p class="price-text">Enquire for Price</p>'+ (p.material?'<p><strong>Material: </strong>'+e(p.material)+'</p>':'')+(p.availability?'<p><strong>Availability: </strong>'+e(p.availability)+'</p>':'<p>Confirm availability with our team.</p>')}
function gallery(p,detail=false){const a=p.images[0];return '<div class="gallery"><button class="gallery-main" data-zoom="'+e(p.id)+'" data-image-index="0" aria-label="Zoom '+e(p.name)+'"><img src="'+e(url(a.src))+'" alt="'+e(a.alt||p.name)+'" decoding="async"><span class="gallery-zoom">'+icon('zoom')+'</span></button>'+(p.images.length>1?'<div class="gallery-thumbs" aria-label="Product photos">'+p.images.map((a,i)=>'<button data-gallery="'+e(p.id)+'" data-image-index="'+i+'" aria-label="View photo '+(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+e(url(a.thumbnail||a.src))+'" alt="'+e(a.alt||p.name)+'" loading="lazy" decoding="async"></button>').join('')+'</div>':'')+'</div>'}
function renderQuick(id){const p=byId.get(id);if(!p)return;quickId=id;$('#quickContent').innerHTML='<div class="quick-grid">'+gallery(p)+'<div class="quick-info">'+productMeta(p)+'<button class="btn btn-dark" data-get-price="'+e(p.id)+'">Get Price on WhatsApp '+icon('whatsapp')+'</button><button class="btn btn-outline" data-wish="'+e(p.id)+'">'+(wishlist.has(p.id)?'Remove from wishlist':'Save to wishlist')+' '+icon('heart')+'</button><a class="text-link" href="'+e(productLink(p))+'">Full product details ↗</a></div></div>'}
function openQuick(id){renderQuick(id);showDialog($('#quickView'));track('product_view',{product_id:id,view:'quick'})}
function updateDetailWish(){const b=$('#detailWish');if(b){const active=wishlist.has(b.dataset.wish);b.innerHTML=(active?'Remove from wishlist':'Save to wishlist')+' '+icon('heart');b.setAttribute('aria-pressed',String(active))}}
function initDetail(){const m=$('#productDetail');if(!m)return;const p=byId.get(m.dataset.productId);if(!p)return;$('#detailGallery').innerHTML=gallery(p,true);updateDetailWish();track('product_view',{product_id:p.id,view:'detail'})}
function openZoom(id,index){const p=byId.get(id),a=p?.images[index];if(!a)return;$('#zoomContent').innerHTML='<img src="'+e(url(a.src))+'" alt="'+e(a.alt||p.name)+'" decoding="async"><p>'+e(p.name)+' · '+(index+1)+' / '+p.images.length+'</p>';showDialog($('#zoomDialog'))}
function switchImage(btn,id,index){const p=byId.get(id),a=p?.images[index];if(!a)return;const g=btn.closest('.gallery');const main=$('.gallery-main',g);$('img',main).src=url(a.src);$('img',main).alt=a.alt||p.name;main.dataset.imageIndex=index;$$('.gallery-thumbs button',g).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))}
function openPanel(mode){if(!ready){notify('Catalogue is loading. Please try again.');return}panelMode=mode;renderPanel();showDialog($('#panel'))}
function renderPanel(){
 const data=panelMode==='wishlist'?[...wishlist]:Object.keys(bag),isWish=panelMode==='wishlist';$('#panelTitle').textContent=isWish?'Your wishlist':'Enquiry cart';const content=$('#panelContent');
 if(!data.length){content.innerHTML='<div class="panel-empty">'+icon(isWish?'heart':'bag')+'<h3>Nothing saved yet</h3><p>Explore the collection and add your favourite pieces.</p><button class="btn btn-dark" data-action="browse">Explore jewellery ↗</button>'+(!isWish&&live?'<a class="btn btn-outline" href="https://wa.me/'+e(C.whatsappNumber)+'" data-brand-link="whatsapp" target="_blank" rel="noopener noreferrer">Contact on WhatsApp</a>':'')+'</div>';return}
 content.innerHTML=data.map(id=>{const p=byId.get(id);return '<article class="list-item">'+media(p)+'<div><h3><a href="'+e(productLink(p))+'">'+e(p.name)+'</a></h3><p>'+e(p.sku)+' · Enquire for Price</p>'+(isWish?'<button class="mini-action" data-add="'+e(id)+'">Add to enquiry cart +</button>':'<div class="quantity"><button data-qty="-1" data-id="'+e(id)+'" aria-label="Decrease '+e(p.name)+'">−</button><span>'+bag[id]+'</span><button data-qty="1" data-id="'+e(id)+'" aria-label="Increase '+e(p.name)+'">+</button></div>')+'</div><button class="remove" '+(isWish?'data-wish':'data-remove')+'="'+e(id)+'" aria-label="Remove '+e(p.name)+'">×</button></article>'}).join('')+
 (isWish?'<div class="panel-summary"><button class="btn btn-dark" data-action="switch-bag">Open enquiry cart ↗</button></div>':'<div class="panel-summary"><div class="summary-line"><strong>'+count()+' selected pieces</strong><button class="back-btn" data-action="clear-cart">Clear cart</button></div><p>Review your selection and send an enquiry to confirm pricing and availability. No online checkout or payment.</p><button class="btn btn-dark" data-action="enquiry">Get Price on WhatsApp '+icon('whatsapp')+'</button><button class="btn btn-outline" data-action="browse">Continue exploring</button></div>');
}
function renderEnquiry(){if(!count()){panelMode='bag';renderPanel();return}panelMode='enquiry';$('#panelTitle').textContent='Review your enquiry';currentMessage=M.message(bag,byId,productBase);const wa=M.enquireUrl(C.whatsappNumber,currentMessage),long=M.isLong(wa);
 $('#panelContent').innerHTML='<button class="back-btn" data-action="switch-bag">← Back to cart</button><p class="muted">Review the message before opening WhatsApp. You can add a short note.</p><textarea id="enquiryMessage" class="enquiry-message" aria-label="Enquiry message" rows="12"></textarea><p id="enquiryNotice" class="muted"></p><div class="panel-summary"><button class="btn btn-dark" id="sendWhatsApp" data-action="send-whatsapp">Open WhatsApp '+icon('whatsapp')+'</button><button class="btn btn-outline" data-action="copy-enquiry">Copy enquiry message</button></div>';$('#enquiryMessage').value=currentMessage;updateEnquiryState();$('#enquiryMessage').addEventListener('input',updateEnquiryState)
}
function updateEnquiryState(){currentMessage=$('#enquiryMessage').value;const long=M.isLong(M.enquireUrl(C.whatsappNumber,currentMessage)),allowed=live&&Object.keys(bag).every(id=>byId.get(id)?.approved===true);$('#enquiryNotice').textContent=!allowed?'Catalogue review mode. Copy the enquiry to test the message; sending is enabled after the catalogue is approved on production.':long?'This message is long. Copy it, then open WhatsApp and paste the message.':'The message opens WhatsApp; you decide whether to send it.';$('#sendWhatsApp').hidden=!allowed;$('#sendWhatsApp').innerHTML=(long?'Open WhatsApp chat':'Open WhatsApp with enquiry')+' '+icon('whatsapp');$('#sendWhatsApp').disabled=!currentMessage.trim()}
async function copyMessage(){try{await navigator.clipboard.writeText(currentMessage);notify('Enquiry copied')}catch{$('#enquiryMessage').select();notify('Copy the selected enquiry using your device')}}
function sendWhatsApp(){if(!live||!Object.keys(bag).every(id=>byId.get(id)?.approved===true)||!currentMessage.trim())return;const wa=M.enquireUrl(C.whatsappNumber,currentMessage);track('whatsapp_enquiry_click',{item_count:count(),long_message:M.isLong(wa)});window.open(M.isLong(wa)?'https://wa.me/'+C.whatsappNumber:wa,'_blank','noopener,noreferrer')}
function openVideo(id){const r=reels.find(x=>x.id===id);if(!r)return;$('#videoContent').innerHTML='<iframe class="video-frame" title="'+e(r.title)+'" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="video-meta"><h3>'+e(r.title)+'</h3><a href="https://www.youtube.com/shorts/'+id+'" target="_blank" rel="noopener">Open original Short on YouTube ↗</a></div>';showDialog($('#videoDialog'))}
function safeHref(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null}catch{return null}}
function applyBrand(){const links={instagram:C.instagram,facebook:C.facebook,youtube:C.youtube,channel:C.whatsappChannel,whatsapp:'https://wa.me/'+C.whatsappNumber,email:'mailto:'+C.email};
 $$('[data-brand-link]').forEach(a=>{const target=a.dataset.brandLink;a.href=links[target]||'#';if(target==='email'&&a.dataset.preserveLabel!=='true')a.textContent=C.email;if(a.dataset.showNumber==='true')a.textContent=C.whatsappDisplay});
 $$('[data-brand-phone]').forEach(x=>x.textContent=C.whatsappDisplay);$$('[data-brand-email]').forEach(x=>x.textContent=C.email);$$('[data-brand-copy]').forEach(x=>{if(C[x.dataset.brandCopy])x.textContent=C[x.dataset.brandCopy]});
 const markets=Object.entries(C.marketplaces||{}).filter(([,v])=>safeHref(v));const m=$('#marketplaces');if(m){m.hidden=!markets.length;$('#marketplaceLinks').innerHTML=markets.map(([k,v])=>'<a class="btn btn-outline" href="'+e(safeHref(v))+'" data-marketplace="'+e(k)+'" target="_blank" rel="noopener noreferrer">'+(k==='amazon'?'Amazon':'Meesho')+' ↗</a>').join('')}
}
let analyticsActive=false;
function hasTracking(){return live&&(/^G-[A-Z0-9]+$/.test(C.tracking.ga4||'')||/^\d{6,25}$/.test(C.tracking.metaPixel||''))}
function enableTracking(){if(!hasTracking()||analyticsActive||readLocal('hoc-analytics-consent','none')!=='yes')return;analyticsActive=true;
 if(/^G-[A-Z0-9]+$/.test(C.tracking.ga4||'')){const sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.tracking.ga4);document.head.append(sc);window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',C.tracking.ga4,{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false})}
 if(/^\d{6,25}$/.test(C.tracking.metaPixel||'')){window.fbq=function(){window.fbq.callMethod?window.fbq.callMethod.apply(window.fbq,arguments):window.fbq.queue.push(arguments)};window.fbq.queue=[];window.fbq.loaded=true;window.fbq.version='2.0';const sc=document.createElement('script');sc.async=true;sc.src='https://connect.facebook.net/en_US/fbevents.js';document.head.append(sc);window.fbq('init',C.tracking.metaPixel);window.fbq('track','PageView')}
}
function track(name,params={}){if(!analyticsActive||readLocal('hoc-analytics-consent','none')!=='yes')return;window.gtag?.('event',name,params);window.fbq?.('trackCustom',name,params)}
function trackingUI(){const box=$('#privacyControls');if(!box)return;box.hidden=!hasTracking();if(hasTracking()){enableTracking();$('#analyticsStatus').textContent=readLocal('hoc-analytics-consent','none')==='yes'?'Analytics enabled':'Analytics off'}}
document.addEventListener('click',async ev=>{
 const link=ev.target.closest('a');if(link?.dataset.brandLink==='channel')track('whatsapp_channel_click');if(link?.dataset.brandLink==='whatsapp')track('whatsapp_contact_click');if(link?.dataset.marketplace)track('marketplace_outbound_click',{marketplace:link.dataset.marketplace});
 const t=ev.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.category){changeCategory(d.category,true);return}if(d.filter){changeCategory(d.filter);return}
 if(d.quick){openQuick(d.quick);return}if(d.wish){toggleWish(d.wish);return}if(d.add){addBag(d.add);return}if(d.getPrice){addBag(d.getPrice,true);return}
 if(d.remove){delete bag[d.remove];persist();renderPanel();return}if(d.qty){qty(d.id,Number(d.qty));return}
 if(d.video){openVideo(d.video);return}if(d.zoom){openZoom(d.zoom,Number(d.imageIndex));return}if(d.gallery){switchImage(t,d.gallery,Number(d.imageIndex));return}
 switch(d.action){
  case 'menu':{const n=$('#mobile-nav');n.hidden=!n.hidden;t.setAttribute('aria-expanded',String(!n.hidden));break}
  case 'search':if(isHome){jumpCatalogue();$('#query').focus({preventScroll:true})}else location.assign(url('./#catalogue'));break;
  case 'wishlist':openPanel('wishlist');break;case 'bag':openPanel('bag');break;
  case 'close-panel':closeDialog($('#panel'));break;case 'close-quick':closeDialog($('#quickView'));break;case 'close-video':closeDialog($('#videoDialog'));break;case 'close-zoom':closeDialog($('#zoomDialog'));break;
  case 'switch-bag':panelMode='bag';renderPanel();break;case 'browse':closeDialog($('#panel'));jumpCatalogue();break;
  case 'clear-cart':bag={};persist();renderPanel();notify('Enquiry cart cleared');break;case 'enquiry':renderEnquiry();break;
  case 'copy-enquiry':await copyMessage();break;case 'send-whatsapp':sendWhatsApp();break;
  case 'hero-prev':updateHero(-1);break;case 'hero-next':updateHero(1);break;
  case 'page-prev':page--;renderProducts();jumpCatalogue();break;case 'page-next':page++;renderProducts();jumpCatalogue();break;
  case 'reset':category='All';query='';sort='featured';page=1;$('#query').value='';$('#sort').value='featured';renderFilters();renderProducts();break;
  case 'analytics-allow':saveLocal('hoc-analytics-consent','yes');trackingUI();notify('Analytics preference saved');break;
  case 'analytics-deny':saveLocal('hoc-analytics-consent','no');if(analyticsActive){if(C.tracking.ga4)window['ga-disable-'+C.tracking.ga4]=true;window.fbq?.('consent','revoke');location.reload()}else trackingUI();break;
 }
});
if(isHome){$('#query').addEventListener('input',ev=>{query=ev.target.value;page=1;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{renderProducts();track('product_search',{query_length:query.length,result_count:M.select(products,{category,query,sort}).length})},140)});$('#sort').addEventListener('change',ev=>{sort=ev.target.value;page=1;renderProducts()})}
$$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-nav').hidden=true;$('.menu-toggle').setAttribute('aria-expanded','false')}));
async function boot(){mountIcons();applyBrand();renderReels();trackingUI();$('#year').textContent=new Date().getFullYear();if(isHome)$('#resultsLabel').textContent='Loading collection…';
 try{const res=await fetch(url('catalogue.json'));if(!res.ok)throw Error('Catalogue unavailable');products=await res.json();if(!Array.isArray(products))throw Error('Invalid catalogue');byId=new Map(products.map(p=>[p.id,p]));bag=M.sanitiseCart(readLocal('hoc-bag-v1',{}),byId);const raw=readLocal('hoc-wish-v1',[]);wishlist=new Set(Array.isArray(raw)?raw.filter(id=>byId.has(id)):[]);categories=['All',...new Set(products.map(p=>p.category)),...(products.some(p=>p.newArrival)?['New Arrivals']:[])];const param=new URLSearchParams(location.search).get('category');if(param&&categories.includes(param))category=param;ready=true;persist();renderFilters();renderAll();initDetail();}
 catch(err){if(isHome)$('#resultsLabel').textContent='The catalogue could not load. Please refresh or contact our team.';console.error(err)}
}
boot();
