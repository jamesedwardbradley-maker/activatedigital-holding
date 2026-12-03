 
(()=>{
const HUBS={tex:{slug:'textile-readiness',salt:'adhub-2ebc1b219af58fc33a0ce2e6d6c55f15',render:'/assets/partner-shell/ph-render-textile.js?v=b38cf3d4',key:'textile'},
            bat:{slug:'battery-feasibility',salt:'adhub-5e0b3a91c7d2f648',render:'/assets/partner-shell/ph-render-battery.js?v=9b87a78c',key:'battery'}};
const STORE='ph-hub-access';
const I={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',reports:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',review:'<path d="M4 5h16v11H8l-4 4z"/>',regulation:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',standards:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9v6M11 9v6M14 9v6M17 9v6"/>',examples:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><path d="M14 14h2v2h-2zM18 18h2v2h-2z"/>',evidence:'<path d="M5 20V10M10 20V5M15 20v-7M20 20v-11"/>',library:'<path d="M4 4h5v16H4zM10 4h5v16h-5zM16 5l4 1-3 14-4-1"/>'};
I.about=window.PartnerDesign.paths.about;I.knowledge=window.PartnerDesign.paths.knowledge;
const L={home:'Home',about:'About',reports:'Reports',regulation:'Regulation',standards:'Standards',examples:'Tests',evidence:'Evidence',knowledge:'Knowledge Hub',library:'File Library'};
const C={
 tex:{name:'Textiles',slug:'textiles',img:'https://activatedigital.ai/assets/editorial/retail-ecommerce/shop-clothing-jacket-tag-scan-01.w960.webp',
  reports:[{id:'readiness',t:'Textile readiness: from product facts to proof',d:'28 Oct 2026',s:'The engine builds the record, brands supply the proof. 22 checks, up to 71% settled before brand input.'}]
 },
 bat:{name:'Batteries',slug:'batteries',img:'https://activatedigital.ai/assets/editorial/documentary/lab-ev-battery-module-technician-scan-01.w960.webp',
  reports:[{id:'feasibility',t:'Battery passports for February 2027: a programmatic approach works',d:'28 Oct 2026',s:'About 2 minutes per passport, 500 in about 8 minutes, every required value has a source.'},
           {id:'new',t:'New battery report (in preparation)',d:'Coming',s:'Our next battery report. It appears here when published.',soon:true}]
 }
};
const PAGES=['about','review','regulation','standards','examples','evidence','library'];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SLUG={textiles:'tex',batteries:'bat'};
let state={cat:'all',page:'home',rep:null};
let access=null,manifests={};
const reportsFor=c=>[...C[c].reports.filter(r=>!r.soon),...(manifests[c]?.articles||[]).filter(a=>a.listed!==false).map(a=>({id:a.key,t:a.title,d:a.date,s:a.description||'',article:true}))];
const designContext=c=>({cat:c,category:C[c],categories:C,icons:I,labels:L,url,reports:c==='all'?[]:reportsFor(c)});
const normalise=v=>{const s=String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length>2?s.slice(0,2)+'-'+s.slice(2,6)+(s.length>6?'-'+s.slice(6,10):''):s;};
const valid=c=>/^AD-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c);
const sha=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))).map(b=>b.toString(16).padStart(2,'0')).join('');



async function folderFor(h,code){
  const other=h==='tex'?'bat':'tex';
  for(const salt of [HUBS[h].salt,HUBS[other].salt]){
    const f=(await sha(salt+code)).slice(0,32);
    try{const r=await fetch('/hub/'+HUBS[h].slug+'/'+f+'/manifest.json',{cache:'no-store'});if(r.ok)return f;}catch(e){}
  }
  return null;}
async function admit(code){
  const found={};for(const h of Object.keys(HUBS)){const f=await folderFor(h,code);if(f)found[h]=f;}
  if(!Object.keys(found).length)return false;
  access=found;try{localStorage.setItem(STORE,JSON.stringify(found));}catch(e){}
  
  const hub=found.bat?HUBS.bat.slug:HUBS.tex.slug;
  fetch('/api/hub/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,hub}),cache:'no-store'}).catch(()=>{});
  return true;
}
function loadAccess(){try{const a=JSON.parse(localStorage.getItem(STORE));if(a&&typeof a==='object')access=a;}catch(e){}}
function signOut(){access=null;manifests={};packs={};try{localStorage.removeItem(STORE);}catch(e){}render();}
 


const PACK=/^pack-[a-f0-9]{48}$/;let packs={};
const baseOf=h=>'/hub/'+HUBS[h].slug+'/'+(packs[h]||access[h])+'/';
async function manifest(h){
  if(manifests[h])return manifests[h];
  let r=await fetch('/hub/'+HUBS[h].slug+'/'+access[h]+'/manifest.json',{cache:'no-store'});
  if(!r.ok)throw new Error('manifest');
  let m=await r.json();
  if(m&&!m.slug&&PACK.test(m.pack)){
    packs[h]=m.pack;r=await fetch(baseOf(h)+'manifest.json');
    if(!r.ok){delete packs[h];throw new Error('manifest');}
    m=await r.json();
  }
  return manifests[h]=m;
}
 

function parse(p){const seg=p.replace(/^\/partners\/?/,'').split('/').filter(Boolean);
  if(!seg.length||!SLUG[seg[0]])return {cat:'all',page:'home',rep:null};
  const cat=SLUG[seg[0]];if(!seg[1])return new URLSearchParams(location.search).has('article')&&cat==='bat'?{cat,page:'reports',rep:'feasibility'}:{cat,page:'home',rep:null};
  if(seg[1]==='reports')return {cat,page:'reports',rep:seg[2]||C[cat].reports[0].id};
  return {cat,page:seg[1]==='review'?'about':seg[1]==='tests'?'examples':PAGES.includes(seg[1])?seg[1]:'home',rep:null};}
function url(s){if(s.cat==='all')return '/partners';let u='/partners/'+C[s.cat].slug;if(s.page==='reports'){const article=(manifests[s.cat]?.articles||[]).find(a=>a.key===s.rep);u+='/reports/'+(article?C[s.cat].reports[0].id:(s.rep||C[s.cat].reports[0].id));if(article)u+='?article='+encodeURIComponent(article.key);}else if(s.page!=='home')u+='/'+(s.page==='examples'?'tests':s.page);return u;}
function go(s,push=true){state=s;if(push)history.pushState(null,'',url(s));render();}

const card=(h,p,x='')=>`<div class="card"><h3>${h}</h3>${p?`<p>${p}</p>`:''}${x}</div>`;
const myAccess=()=>card('Your access','Signed in with your partner code. Access is by invitation.','<a class="b2" href="/partners" data-contact="Request access to the Partner Hub">Contact us</a><a class="b2" href="#" data-signout>Sign out</a>');
function railHtml(){return Object.keys(L).map(k=>{
  const off=state.cat==='all'&&k!=='home',on=state.page===k;
  const target={cat:state.cat,page:k,rep:k==='reports'&&state.cat!=='all'?C[state.cat].reports[0].id:null};
  const external=k==='knowledge'&&state.cat!=='all';
  const label=external?C[state.cat].name+' Knowledge Hub':L[k];
  const href=external?'/knowledge/category/'+C[state.cat].slug:off?'/partners':url(target);
  return `<a class="ri ${on?'on':''} ${off?'off':''} ${external?'ri-knowledge':''}" href="${href}" ${external?'':`data-go='${JSON.stringify(target)}'`} ${on?'aria-current="page"':''} ${off?'aria-disabled="true" tabindex="-1"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span>${label}</span>${external?'<small aria-hidden="true">↗</small>':''}</a>`;
}).join('');}
function gateHtml(msg){return `<div class="gate"><section class="pc-card"><p class="eyebrow">ActivateDigital / For industry</p><h1>Industry Partner hub</h1><p class="pc-line">Research, evidence and practical examples for our industry partners. Enter your code to explore both hubs.</p><form class="pc-form" data-partner-code novalidate><input type="text" name="code" placeholder="Partner code" aria-label="Partner code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40"><button type="submit">Enter</button></form><p class="pc-err" role="alert" ${msg?'':'hidden'}>${msg||''}</p><p class="pc-req">No code? <a href="/partners" data-contact="Request access to the Partner Hub">Request access</a></p></section></div>`;}
function homeAll(){return window.PartnerDesign.all(designContext('all'));}
function homeCat(c){return window.PartnerDesign.home(designContext(c));}
function section(c,p){return window.PartnerDesign.section(designContext(c),JSON.parse($('partner-content').textContent)[c][p],p);}
async function libraryHtml(c){const k=C[c];let m;
  try{m=await manifest(c);}catch(e){return `<div class="mid"><h1>${k.name} File Library</h1>${card('Not available','Please try again.')}</div>`;}
  const base=baseOf(c),seen=new Set();
  const take=items=>items.filter(f=>{if(!f?.file||seen.has(f.file))return false;seen.add(f.file);return true;}).map(f=>({...f,href:base+f.file}));
  const reports=take([...(m.reports||[]).flatMap(r=>[r.pdf,r.docx]),...(m.articles||[]).filter(a=>a.listed!==false).flatMap(a=>[a.pdf])]);
  const bundle=take([m.bundle]);const files=take(m.files||[]);
  return window.PartnerDesign.library(designContext(c),[
    ['Complete bundle','The collection in one download.',bundle],
    ['Reports','The published documents, ready to read or share.',reports],
    ['Data and supporting files','Explore the inputs, outputs and notes behind the research.',files]]);
}
const loaded={};
function loadScript(src){return loaded[src]||(loaded[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);}));}
const CSS={tex:{paper:'/assets/partner-shell/paper.css?v=5d9b7687',hub:'/assets/partner-shell/textile-hub.css?v=fb69e4e9'},
           bat:{paper:'/assets/partner-shell/paper.css?v=5d9b7687',hub:'/assets/partner-shell/battery-hub.css?v=0e34fad8'}};
function reportCss(c){
  for(const n of ['paper','hub']){let l=document.getElementById('phcss-'+n);
    if(!c){if(l)l.remove();continue;}
    if(!l){l=document.createElement('link');l.rel='stylesheet';l.id='phcss-'+n;document.head.appendChild(l);}
    const href=CSS[c][n];if(l.getAttribute('href')!==href)l.setAttribute('href',href);}
  document.body.classList.toggle('ph-page',!!c);}
async function reportView(c,r){
  const k=C[c];const main=$('main');
  if(r.soon){main.innerHTML=`<div class="mid"><div class="crumb">${k.name} / Reports</div><h1>${r.t}</h1>${card('Coming soon','This report is being prepared. It will appear here and in What\'s new when published.')}</div><div class="right"></div>`;return;}
  const battery=c==='bat';
  main.innerHTML=`<div class="rv"><div class="crumb">${k.name} / Reports</div><p class="ph-msg" id="hub-error" role="alert" hidden></p><div class="preread-tools" id="tools" hidden></div><div class="ph-layout" id="hub" hidden><div class="ph-col">${battery?'<article class="paper overview" id="briefing-2" aria-label="Partner report" hidden></article><article class="paper overview" id="document" aria-label="Partner report"></article><article class="paper overview" id="report-doc" aria-label="Report"></article><div class="overview ph-after" id="after"></div>':'<article class="paper overview" id="document" aria-label="Partner hub document"></article>'}</div><aside class="ph-float" id="float" aria-label="Reports and downloads"></aside></div><section class="ph-dls" id="downloads" hidden></section></div>`;
  try{const m=await manifest(c);await loadScript(HUBS[c].render);
    window.PHR[HUBS[c].key].setBase(baseOf(c));window.PHR[HUBS[c].key].render(m);
    main.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='/about#contact';a.setAttribute('data-contact','Partner Hub');if(/@/.test(a.textContent))a.textContent='Contact us';});
    const headings=main.querySelectorAll('h1');headings.forEach((h,i)=>{if(i){const title=document.createElement('h2');title.innerHTML=h.innerHTML;title.className=h.className;title.id=h.id;h.replaceWith(title);}});window.PartnerDesign.report(designContext(c),m);
    if(battery)main.querySelector('.rv').insertAdjacentHTML('afterbegin',JSON.parse($('partner-content').textContent).bat.lifecycle_examples);}
  catch(e){const p=$('hub-error');if(p){p.textContent='Could not load the report. Please try again.';p.hidden=false;}}
}
async function render(){
  if(access&&state.cat!=='all'){try{await manifest(state.cat);}catch(e){}}
  reportCss(state.cat!=='all'&&state.page==='reports'&&access?state.cat:null);
  const main=$('main');main.dataset.view=state.page;
  document.querySelectorAll('[data-partner-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.partnerCategory===state.cat)));
  $('rail').innerHTML=railHtml();
  document.title=(state.cat==='all'?'Industry Partner hub':C[state.cat].name+' | Partner Hub')+' | ActivateDigital';
  if(!access){main.innerHTML=gateHtml();$('rail').innerHTML=railHtml();return;}
  let html='';
  if(state.cat==='all')html=homeAll();
  else if(state.page==='home')html=homeCat(state.cat);
  else if(state.page==='reports'){const r=reportsFor(state.cat).find(x=>x.id===state.rep)||C[state.cat].reports[0];await reportView(state.cat,r);window.scrollTo(0,0);return;}
  else if(state.page==='library')html=await libraryHtml(state.cat);
  else html=section(state.cat,state.page);
  main.innerHTML=html;window.scrollTo(0,0);
}



const ZIPJS='/assets/partner-shell/hub-zip.js?v=085cc3eb';
function bundleOf(a){const at=new URL(a.getAttribute('href'),location.href).pathname;
  for(const h of Object.keys(manifests)){const m=manifests[h];if(m&&m.bundle&&m.bundle.file&&access&&access[h]&&at===baseOf(h)+m.bundle.file)return {h,m};}
  return null;}
async function zipAll(a,h,m){
  if(a.getAttribute('aria-busy')==='true')return;
  a.setAttribute('aria-busy','true');
  const old=a.parentNode&&a.parentNode.querySelector('.ph-zip-msg');if(old)old.remove();
  try{await loadScript(ZIPJS);
    const r=await window.HubZip.collect(fetch.bind(window),baseOf(h),window.HubZip.files(m));
    const url=URL.createObjectURL(new Blob([window.HubZip.zip(r.entries)],{type:'application/zip'}));
    const t=document.createElement('a');t.href=url;t.download=m.bundle.file;document.body.appendChild(t);t.click();t.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);}
  catch(e){const p=document.createElement('p');p.className='ph-msg ph-zip-msg';p.setAttribute('role','alert');
    p.textContent=e&&e.name==='TooBig'?e.message:'The ZIP could not be made. Please try again, or download the files one at a time.';
    a.insertAdjacentElement('afterend',p);}
  finally{a.removeAttribute('aria-busy');}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  const hit=bundleOf(a);if(!hit)return;e.preventDefault();e.stopPropagation();zipAll(a,hit.h,hit.m);},true);

document.addEventListener('click',e=>{
  const so=e.target.closest('[data-signout]');if(so){e.preventDefault();signOut();return;}
  const g=e.target.closest('[data-go]');if(g&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){const s=JSON.parse(g.getAttribute('data-go'));if(g.classList.contains('off')){e.preventDefault();return;}e.preventDefault();e.stopPropagation();if(s.cat!==state.cat)dismissCategoryHint();go(s);}
});
document.addEventListener('submit',async e=>{
  const f=e.target.closest('[data-partner-code]');if(!f)return;e.preventDefault();
  const err=f.parentNode.querySelector('.pc-err'),btn=f.querySelector('button');
  const code=normalise(f.elements.code.value);
  const say=t=>{err.textContent=t;err.hidden=!t;};say('');
  if(!valid(code)){say('That code was not recognised.');return;}
  btn.disabled=true;const ok=await admit(code);btn.disabled=false;
  if(!ok){say('That code was not recognised.');return;}
  render();
});
document.addEventListener('input',e=>{if(e.target.name==='code'&&e.target.closest('[data-partner-code]')){const v=normalise(e.target.value);if(e.target.value!==v)e.target.value=v;}});
const chooser=document.querySelector('[data-partner-chooser]');
function dismissCategoryHint(){if(chooser)chooser.dataset.chosen='true';try{sessionStorage.setItem('activate-partner-category-chosen','1');}catch(e){}}
try{if(sessionStorage.getItem('activate-partner-category-chosen'))dismissCategoryHint();}catch(e){}
document.querySelectorAll('[data-partner-category]').forEach(button=>button.addEventListener('click',()=>{
  const c=button.dataset.partnerCategory;dismissCategoryHint();
  if(c==='all')return go({cat:'all',page:'home',rep:null});
  const keep=state.page;go({cat:c,page:keep==='home'||state.cat==='all'?'home':keep,rep:keep==='reports'?C[c].reports[0].id:null});
}));
window.addEventListener('popstate',()=>{state=parse(location.pathname);render();});
async function consumeCode(){
  const q=new URLSearchParams(location.search);let raw=q.get('code')||location.hash.slice(1);try{raw=decodeURIComponent(raw);}catch(e){}
  const fromUrl=normalise(String(raw).replace(/^code=/i,''));
  if(!q.has('code')&&!valid(fromUrl))return null;
  q.delete('code');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:''));
  return valid(fromUrl)&&await admit(fromUrl);
}
window.addEventListener('hashchange',async()=>{
  const admitted=await consumeCode();if(admitted===null)return;
  await render();if(!admitted&&!access){$('main').innerHTML=gateHtml('That code was not recognised.');}
});
(async()=>{
  state=parse(location.pathname);loadAccess();
  if(/^\/partners\/[a-z]+\/examples\/?$/.test(location.pathname))history.replaceState(null,'',url(state)+location.search+location.hash);
  const admitted=await consumeCode();
  if(admitted===null&&access){try{await manifest(access.bat?'bat':'tex');}catch(e){access=null;try{localStorage.removeItem(STORE);}catch(x){}}}
  await render();
  if(admitted===false&&!access){$('main').innerHTML=gateHtml('That code was not recognised.');}
  if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView();}
})();
})();
