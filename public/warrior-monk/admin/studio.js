const $=s=>document.querySelector(s)
if(window.top!==window.self){document.body.replaceChildren();throw Error("Open the studio directly.")}
const owner=268995721
const repo='/repos/dhruvagg2000-svg/dhruvagg2000-svg.github.io'
const file=repo+'/contents/public/warrior-monk/content.json'
let token='',sha='',data,dirty=false,busy=false,tab='Overview',timer
const sections={Overview:'',Homepage:'homepage',Services:'services',Journal:'blog',Testimonials:'testimonials',FAQs:'faqs',Availability:'schedule',Contact:'settings'}
const fields={
 homepage:['heroTitle','heroSubtitle','primaryCta','secondaryCta','aboutTitle','aboutDescription','portrait','footerText','seoTitle','seoDescription'],
 services:['name','shortDescription','price','priceLabel','durationLabel','featured','active'],
 blog:['title','author','category','excerpt','content','featured','seoTitle','seoDescription'],
 faqs:['question','answer','active'],testimonials:['name','location','service','text','rating','active'],
 settings:['email','whatsapp','hours','address'],schedule:['slots','blocked']
}
const labels={primaryCta:'Booking button',secondaryCta:'Services button',portrait:'Portrait URL (HTTPS, optional)',price:'Price in INR',priceLabel:'Displayed price',durationLabel:'Duration',slots:'Times in IST · comma separated, 24-hour HH:MM',blocked:'Blocked dates · YYYY-MM-DD, comma separated',whatsapp:'WhatsApp with country code (optional)',email:'Public email (optional)',content:'Article · separate paragraphs with a blank line'}
const screen=$('#screen'),status=$('#state'),publish=$('#publish')
function node(parent,tag,text,cls){
 const el=document.createElement(tag)
 if(text!=null)el.textContent=text
 if(cls)el.className=cls
 parent.append(el)
 return el
}
function button(parent,title,fn,cls){
 const b=node(parent,'button',title,cls)
 b.onclick=fn
 return b
}
function change(){dirty=true;status.textContent='Unpublished changes';publish.disabled=false}
function logout(){token='';dirty=false;location.reload()}
function touch(){clearTimeout(timer);timer=setTimeout(logout,30*60*1000)}
for(const event of ['pointerdown','keydown'])document.addEventListener(event,()=>{if(token)touch()})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
$('#exit').onclick=()=>{if(!dirty||confirm('Discard changes and sign out?'))logout()}
async function api(path,body){
 const res=await fetch('https://api.github.com'+path,{
  method:body?'PUT':'GET',cache:'no-store',redirect:'error',credentials:'omit',
  headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json',...(body?{'Content-Type':'application/json'}:{})},
  body:body?JSON.stringify(body):undefined
 })
 if(!res.ok)throw Error(res.status===409?'The file changed on GitHub. Back up your edits and reload before retrying.':'GitHub access failed ('+res.status+'). Check token expiry and repository permissions.')
 return res.json()
}
$('#auth').onsubmit=async e=>{
 e.preventDefault()
 const b=$('#auth button')
 b.disabled=true;$('#error').textContent='Checking owner…'
 token=$('#key').value.trim();$('#key').value=''
 try{
  if(!token.startsWith('github_pat_'))throw Error('Use a fine-grained repository token.')
  const user=await api('/user')
  if(user.id!==owner)throw Error('This account is not the site owner.')
  const project=await api(repo)
  if(project.owner.id!==owner||!project.permissions?.push)throw Error('Owner write access required.')
  const item=await api(file+'?ref=main')
  sha=item.sha
  data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(item.content),c=>c.charCodeAt(0))))
  touch();$('#login').hidden=true;$('#app').hidden=false
  status.textContent='Owner · @'+user.login
  for(const key of Object.keys(sections))button($('nav'),key,()=>show(key))
  const menu=node($('aside'),'select')
  menu.id='sections'
  menu.setAttribute('aria-label','Studio section')
  for(const name of Object.keys(sections))node(menu,'option',name)
  menu.onchange=()=>show(menu.value)
  show('Overview')
 }catch(err){token='';$('#error').textContent=err.message}
 finally{b.disabled=false}
}
function field(parent,obj,key){
 const lab=node(parent,'label')
 const text=labels[key]||key.replace(/[A-Z]/g,m=>' '+m)
 if(typeof obj[key]==='boolean'){
  const input=node(lab,'input');input.type='checkbox';input.checked=obj[key]
  lab.append(text);input.onchange=()=>{obj[key]=input.checked;change()};return
 }
 lab.append(text)
 const multi=/description|subtitle|excerpt|content|answer|text|blocked/i.test(key)
 const input=node(lab,multi?'textarea':'input')
 if(multi)input.rows=key==='content'?14:3
 if(['price','rating'].includes(key)){input.type='number';input.min=key==='rating'?1:0;if(key==='rating')input.max=5}
 input.value=obj[key]??''
 input.oninput=()=>{
  obj[key]=input.type==='number'?input.valueAsNumber:input.value
  if(key==='price'){
   obj.priceLabel='₹'+obj.price.toLocaleString('en-IN')+(obj.priceLabel.endsWith('+')?'+':'')
   lab.nextElementSibling.querySelector('input').value=obj.priceLabel
  }
  change()
 }
}
function show(key,open=-1){
 tab=key
 $('#sections').value=key
 for(const b of $('nav').children)b.classList.toggle('active',b.textContent===key)
 screen.replaceChildren()
 window.scrollTo(0,0)
 const prop=sections[key],list=data[prop]
 if(!prop){
  const banner=node(screen,'div',null,'banner')
  node(banner,'small','Warrior Monk · Astrology')
  node(banner,'h2','Your practice')
  node(banner,'p','Manage the website, consultation menu and journal in one place.')
  const grid=node(screen,'div',null,'grid')
  for(const [title,id] of Object.entries(sections)){
   if(!Array.isArray(data[id]))continue
   const b=button(grid,'',()=>show(title),'card')
   node(b,'b',data[id].length);node(b,'small',title+' ↗')
  }
  node(screen,'h3','Website controls')
  const row=node(screen,'div',null,'row')
  for(const t of ['Homepage','Availability','Contact'])button(row,'Edit '+t,()=>show(t))
  button(row,'Download backup',()=>{
   const a=document.createElement('a');a.download='warrior-monk.json'
   a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  })
  node(screen,'p','Public content only. Demo bookings and birth details are never uploaded. Changes stay in this tab until published. Session ends after 30 minutes of inactivity.','note')
  return
 }
 node(screen,'small','Site editor')
 node(screen,'h2',key)
 if(!Array.isArray(list)){
  const box=node(screen,'div',null,'card')
  fields[prop].forEach(k=>field(box,list,k))
  if(prop==='homepage')for(const [group,title] of [['whyPoints','Why us'],['howSteps','Consultation steps']]){
   node(box,'h3',title)
   for(const o of list[group]){field(box,o,'title');field(box,o,'description')}
  }
  return
 }
 node(screen,'p','Keep private data out of these fields. Published content and revision history are public.','note')
 button(screen,'+ Add '+({blog:'article',services:'service',testimonials:'testimonial',faqs:'question'})[prop],()=>{
  const id=crypto.randomUUID(),now=new Date().toISOString()
  const obj={...list[0],id,order:list.length+1,active:true,featured:false}
  for(const k of fields[prop])if(typeof obj[k]==='string')obj[k]=''
  if(prop==='blog')Object.assign(obj,{slug:'entry-'+id.slice(0,10),status:'published',createdAt:now,updatedAt:now,category:'Vedic Astrology',author:'Warrior Monk',tags:[],cover:''})
  if(prop==='services')Object.assign(obj,{price:0,priceLabel:'₹0',features:[],longDescription:'',durationLabel:'30 Minutes',durationMin:30})
  if(prop==='testimonials')obj.rating=5
  list.push(obj);change();show(key,list.length-1)
 })
 list.forEach((obj,i)=>{
  const box=node(screen,'details',null,'record')
  node(box,'summary',(i+1)+'. '+(obj.name||obj.title||obj.question||'New entry'))
  fields[prop].forEach(k=>field(box,obj,k))
  const row=node(box,'div',null,'row')
  function move(j){[list[i],list[j]]=[list[j],list[i]];list.forEach((x,n)=>x.order=n+1);change();show(key,j)}
  if(i)button(row,'↑ Move up',()=>move(i-1))
  if(i<list.length-1)button(row,'↓ Move down',()=>move(i+1))
  if(list.length>1)button(row,'Remove',()=>{if(confirm('Remove this entry from the next publication?')){list.splice(i,1);change();show(key)}})
  if(i===open){box.open=true;requestAnimationFrame(()=>box.scrollIntoView({block:'center'}))}
 })
}
function validate(){
 for(const [key,id] of Object.entries(sections)){
  const a=data[id]
  if(!Array.isArray(a))continue
  if(!a.some(x=>x.active!==false))throw Error(key+': keep one active entry.')
  for(const [i,x] of a.entries()){
   if(fields[id].some(k=>!k.startsWith('seo')&&typeof x[k]==='string'&&!x[k].trim())||
    id==='services'&&(!Number.isInteger(x.price)||x.price<0)||
    id==='testimonials'&&(!Number.isInteger(x.rating)||x.rating<1||x.rating>5))throw Error(key+': check entry '+(i+1))
  }
 }
 const {email,whatsapp}=data.settings
 if(email&&!/^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(email)||whatsapp&&!/^\+?\d{8,15}$/.test(whatsapp))throw Error('Check contact email and international phone digits.')
 const {portrait,heroTitle}=data.homepage
 if(!heroTitle.trim()||portrait&&!/^https:\/\/\S+$/.test(portrait))throw Error('Check homepage title and portrait URL.')
 const {slots,blocked}=data.schedule
 if(slots.split(',').some(x=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(x.trim()))||blocked&&blocked.split(',').some(x=>!/^\d{4}-\d\d-\d\d$/.test(x.trim())||isNaN(Date.parse(x.trim()))))throw Error('Check availability times and dates.')
}
publish.onclick=async()=>{
 if(busy||!dirty)return
 try{
  validate()
  if(!confirm('Publish these edits to the public website?'))return
  busy=true;publish.disabled=true;screen.inert=true;$('nav').inert=true;status.textContent='Publishing…'
  const bytes=new TextEncoder().encode(JSON.stringify(data,null,2)+'\n')
  if(bytes.length>900000)throw Error('Content too large. Shorten articles before publishing.')
  let binary=''
  for(const b of bytes)binary+=String.fromCharCode(b)
  const saved=await api(file,{message:'Update Warrior Monk website content',branch:'main',sha,content:btoa(binary)})
  sha=saved.content.sha;dirty=false;status.textContent='Saved · GitHub Pages is deploying'
 }catch(err){status.textContent=err.message}
 finally{screen.inert=false;$('nav').inert=false;busy=false;publish.disabled=!dirty}
}
