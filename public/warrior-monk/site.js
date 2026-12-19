(() => {
  const root = document.documentElement;
  const key = 'warrior-monk.theme';
  let light = false;
  try { light = localStorage.getItem(key) === 'light'; } catch {}
  function apply() {
    root.toggleAttribute('data-light',light);
    const button = document.querySelector('#theme-switch');
    if (button) {
      button.title = 'Switch to ' + (light ? 'dark' : 'light') + ' mode';
      button.setAttribute('aria-label',button.title);
      const shape = light ? '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>' :
        '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
      button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7">'+shape+'</svg>';
    }
    document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=light?'#fffdf8':'#0a0a0a');
  }
  apply();
  const policies = {
    Privacy:'Details are processed locally and cleared on closing the preview. A downloaded receipt includes the name, service and sample slot. The theme preference is saved in this browser. GitHub Pages serves these pages and Google Fonts provides typefaces. Those services may process request information such as your IP address.',
    Terms:'This is a demonstration. Prices, testimonials and time slots are illustrative. Astrology offers a traditional perspective for reflection. It cannot guarantee outcomes or replace qualified medical, legal or financial advice.',
    'Refund Policy':'No payments are accepted and no appointments are confirmed on this demo. There are no transactions to refund.'
  };
  function policy(title) {
    const d=document.createElement('dialog');
    d.setAttribute('aria-labelledby','policy-heading');
    d.innerHTML='<h2 id="policy-heading"></h2><p></p><button class="btn-gold">Close</button>';
    d.querySelector('h2').textContent=title;
    d.querySelector('p').textContent=policies[title];
    d.querySelector('button').onclick=()=>d.close();
    d.onclose=()=>d.remove();
    document.body.append(d);
    d.showModal();
  }
  function enhance() {
    const nav=document.querySelector('header nav');
    if(nav && !nav.querySelector('#theme-switch')) {
      const btn=document.createElement('button');
      btn.id='theme-switch';
      btn.onclick=()=>{
        light=!light;
        apply();
        try { localStorage.setItem(key,light?'light':'dark'); } catch {}
      };
      nav.insertBefore(btn,nav.querySelector('button'));
      apply();
    }
    document.querySelectorAll('header a[href^="#"]').forEach(a=>a.href='/warrior-monk/'+a.getAttribute('href'));
    document.querySelectorAll('footer a[href="#"]').forEach(a=>{
      const title=a.textContent.trim();
      if(Object.hasOwn(policies,title)) {
        a.href='#policy-'+title.toLowerCase().replaceAll(' ','-');
        a.onclick=e=>{e.preventDefault();policy(title)};
      }
    });
    document.querySelectorAll('footer li').forEach(li=>{
      if(/WhatsApp:|Email:/.test(li.textContent)) li.hidden=true;
    });
    const box=document.querySelector('#contact .grid > div:first-child');
    if(box && !box.querySelector('.prep')) {
      const card=document.createElement('div');
      card.className='glass prep';
      card.innerHTML='<h3>Before a Vedic reading</h3><ul><li>Check your birth date and local birth time against a reliable record. If the time is uncertain, note the range.</li><li>Have your birth city and country ready. A street address is unnecessary.</li><li>Choose one or two questions you want to explore.</li></ul><p>Keep these details private. Astrology is a tool for reflection and cannot guarantee outcomes or replace medical, legal or financial advice.</p>';
      box.append(card);
    }
    const modal=document.querySelector('[role=dialog][aria-modal=true]');
    if(modal && !modal.dataset.ready) {
      modal.dataset.ready='true';
      const previous=document.activeElement;
      const close=modal.querySelector('button');
      close.focus();
      modal.onkeydown=e=>{
        if(e.key==='Escape') close.click();
        if(e.key==='Tab'){
          const items=modal.querySelectorAll('button:not(:disabled)');
          const last=items[items.length-1];
          if(e.shiftKey && e.target===close){e.preventDefault();last.focus()}
          else if(!e.shiftKey && e.target===last){e.preventDefault();close.focus()}
        }
      };
      const restore=new MutationObserver(()=>{if(!modal.isConnected){restore.disconnect();previous?.focus()}});
      restore.observe(modal.parentNode,{childList:true});
    }
    document.querySelectorAll('link[rel=canonical]').forEach(a=>a.href=location.origin+location.pathname.replace(/\/?$/,'/'));
  }
  window.addEventListener('load',()=>setTimeout(()=>window.dispatchEvent(new Event('wm-ready')),1200));
  window.addEventListener('wm-ready',()=>{
    enhance();
    new MutationObserver(enhance).observe(document.body,{subtree:true,childList:true});
  },{once:true});
})();
// Each journal entry has its own static document on Pages.
document.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');
  if(!a || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || a.origin!==location.origin)return;
  if(/^\/warrior-monk\/blog(?:\/[^/]+)?\/?$/.test(a.pathname)){
    event.preventDefault();
    event.stopPropagation();
    location.assign(a.pathname.replace(/\/?$/,'/')+a.search+a.hash);
  }
},true);

// Load the published snapshot after React has hydrated the static page.
window.addEventListener('wm-ready',async()=>{
  try{
    const response=await fetch('/warrior-monk/content.json',{cache:'no-cache'});
    if(!response.ok) return;
    const data=await response.json();
    window.wmPublished=data;
    window.dispatchEvent(new Event('wma:cms-updated'));
    function enrich(){
      const target=document.querySelector('.prep');
      if(target&&!target.dataset.contacts){
        target.dataset.contacts='1';
        const {email,whatsapp}=data.settings;
        for(const [label,url] of [['Email',email?'mailto:'+email:''],['WhatsApp',whatsapp?'https://wa.me/'+whatsapp.replace(/\D/g,''):'']]){
          if(!url)continue;
          const a=document.createElement('a');
          a.textContent=label;a.href=url;a.className='btn-outline-gold rounded-full px-5 py-2 inline-flex mt-4 mr-3';target.append(a);
        }
      }
      const img=document.querySelector('#about img');
      if(img&&data.homepage.portrait?.startsWith('https://')&&img.src!==data.homepage.portrait)img.src=data.homepage.portrait;
      const article=data.blog.find(x=>location.pathname.endsWith('/'+x.slug+'/'));
      const meta=article||(location.pathname==='/warrior-monk/'?data.homepage:null);
      if(meta){
        const title=article?(article.seoTitle||article.title):meta.seoTitle;
        if(title&&document.title!==title)document.title=title;
        const desc=document.querySelector('meta[name="description"]');
        if(desc)desc.content=meta.seoDescription||meta.excerpt||'';
      }
    }
    enrich();new MutationObserver(enrich).observe(document.body,{subtree:true,childList:true});
  }catch{console.warn('Using bundled website content.')}
},{once:true});
