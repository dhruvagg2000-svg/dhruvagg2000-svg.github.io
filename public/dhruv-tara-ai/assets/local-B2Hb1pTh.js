function e(e,t,n=``){let r=n.split(/(?<=[.!?])\s+/),i=t.toLowerCase().match(/\w{4,}/g)||[];return[`Here’s a starting plan for “`+t+`”

1. Choose one specific outcome.
2. Build a small example you can show in two minutes.
3. Test it with a classmate and record one improvement.`,`Abstract study · `+t,t+`

The best way to understand `+t+` is to start with a real problem. Think of a task you repeat every week. Measure the time it takes today, try one change, and compare the results. A simple comparison makes your findings easy to share.`,`// Example JavaScript task tracker
const tasks = new Set();
function addTask(title) {
  if (title.trim()) tasks.add(title.trim());
  return [...tasks];
}
addTask(`+JSON.stringify(t)+`);`,t.split(`
`).map((e,t)=>([`PROFILE`,`EDUCATION`,`EXPERIENCE`,`SKILLS`][t]||`ADDITIONAL DETAILS`)+`
`+e).join(`

`),r.slice(0,4).join(`

`),r.find(e=>i.some(t=>e.toLowerCase().includes(t)))||`No matching passage. Try a keyword from the PDF.`,t[0].toUpperCase()+t.slice(1).replace(/\bi\b/g,`I`).replace(/\bteh\b/gi,`the`).replace(/\bis are\b/g,`is`).replace(/\s+/g,` `).replace(/([a-z])$/i,`$1.`),/french/i.test(t)?`Sample in French — Bonjour, comment allez-vous ?`:/hindi/i.test(t)?`Sample in Hindi — नमस्ते, आप कैसे हैं?`:`Sample in Spanish — Hola, ¿cómo estás?`,t,t,`Subject: `+t+`

Hello,

I’m writing about `+t+`. Could you share your availability for a quick discussion this week? I can send a short agenda in advance.

Best regards`][e]}var t=location.pathname+`:workspace`;async function n(n,r={}){let i=JSON.parse(localStorage.getItem(t)||`null`)||{live:!1,user:null,history:[]};if(n===`me`)return i;if(n===`start`&&(i.user={name:`Creator`,favs:[]}),n===`logout`)return localStorage.removeItem(t),{};if(n===`profile`&&(i.user.name=r.name.trim()||`Creator`),n===`favorites`&&(i.user.favs=r.favs),n===`generate`){let n=e(r.tool,r.prompt,r.document);if(i.user){let e=Date.now();if(i.history.filter(t=>e-t.time<864e5).length>=100)throw Error(`Daily demo limit reached.`);i.history.unshift({id:e,time:e,tool:r.tool,prompt:r.prompt,result:n,thread:r.thread}),i.history=i.history.slice(0,100),localStorage.setItem(t,JSON.stringify(i))}return{result:n}}return localStorage.setItem(t,JSON.stringify(i)),{}}export{n as local};