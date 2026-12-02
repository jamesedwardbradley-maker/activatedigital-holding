(()=>{
const body=document.body,hub=body.dataset.hub;
let FILEIDS={};const fileUrl=n=>'/partners/files/'+(FILEIDS[n]||'missing');
const $=id=>document.getElementById(id);
const gate={},msg=$('gate-msg')||{};
const KEY='ph-'+hub,RECEIPT='ph-receipt-'+hub;
let current=null;
const folder=async code=>{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+code));return Array.from(new Uint8Array(d)).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);};
const storage=(action,key,value)=>{for(const name of ['localStorage','sessionStorage'])try{const st=window[name];if(action==='get'){const v=st.getItem(key);if(v)return v;}else if(action==='set')st.setItem(key,value);else st.removeItem(key);}catch(e){}return null;};
const post=async(kind,data)=>{
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{const r=await fetch('/api/hub/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,hub}),cache:'no-store',signal:controller.signal});
    const result=await r.json();if(!r.ok){const e=new Error(result.error||'Please try again.');e.status=r.status;throw e;}return result;
  }catch(e){if(e.status)throw e;throw new Error('Could not reach the hub. Check your connection and try again.');}finally{clearTimeout(timer);}
};
addEventListener('hashchange',()=>{const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t&&t.tagName==='DETAILS')t.open=true;});
let tipN=0;
const tipped=(node,text)=>{const w=el('span','ph-tipwrap'),t=el('span','ph-tip',text);t.id='ph-tip-'+(++tipN);t.setAttribute('role','tooltip');node.setAttribute('aria-describedby',t.id);w.append(node,t);
  w.addEventListener('keydown',e=>{if(e.key==='Escape'){w.classList.add('ph-tip-off');}});w.addEventListener('mouseleave',()=>w.classList.remove('ph-tip-off'));node.addEventListener('blur',()=>w.classList.remove('ph-tip-off'));return w;};
const slug=x=>x.toLowerCase().replace(/^\d+\.\s*/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function subscribeButton(){
  const button=el('button','ph-btn','Subscribe');button.type='button';
  button.addEventListener('click',()=>{const dialog=$('subscribe-dialog');$('subscribe-email').value=current?.email||'';dialog.showModal();$('subscribe-name').focus();});
  return tipped(button,'Get industry updates on batteries by email.');
}
const subscribeForm=$('subscribe-form'),subscribeMessage=$('subscribe-msg');
$('subscribe-close').addEventListener('click',()=>$('subscribe-dialog').close());
subscribeForm.addEventListener('submit',async e=>{
  e.preventDefault();if(!subscribeForm.reportValidity())return;
  const send=$('subscribe-send');send.disabled=true;subscribeMessage.hidden=true;
  try{await post('subscribe',{name:$('subscribe-name').value,company:$('subscribe-company').value,email:$('subscribe-email').value,comment:$('subscribe-comment').value,consent:$('subscribe-consent').checked});
    subscribeMessage.textContent='You are subscribed. Every update includes a one-click unsubscribe link.';subscribeMessage.hidden=false;subscribeForm.reset();
  }catch(err){subscribeMessage.textContent=err.message;subscribeMessage.hidden=false;}finally{send.disabled=false;}
});
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const normalise=v=>{const s=v.toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length>2?s.slice(0,2)+'-'+s.slice(2,6)+(s.length>6?'-'+s.slice(6,10):''):s;};
const fail=t=>{msg.textContent=t;msg.hidden=false;};
const link=(label,href,ext)=>{const a=el('a',null,label);a.href=href;if(ext){a.target='_blank';a.rel='noopener';}return a;};
const inline=(parent,text)=>{for(const part of text.split(/(\*\*.+?\*\*|\{\{(?:file|anchor):[^}]+\}\}|\[[^\]]+\]\([^)]+\))/)){if(!part)continue;
  if(part.startsWith('['))parent.append(mdlink(part));
  else if(part.startsWith('**'))parent.append(el('strong',null,part.slice(2,-2)));
  else if(part.startsWith('{{anchor:')){const [k,l]=part.slice(9,-2).split('|');parent.append(link(l,'#'+k));}
  else if(part.startsWith('{{')){const [k,l]=part.slice(7,-2).split('|');parent.append(link(l,'#f-'+k));}
  else parent.append(document.createTextNode(part));}};
const mdlink=part=>{const m=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);return link(m[1],m[2],!/^(mailto:|https:\/\/activatedigital\.ai)/.test(m[2]));};
const para=(text,cls)=>{const p=el('p',cls);inline(p,text);return p;};
const dl=(base,f,label,cls)=>{const a=el('a','ph-btn'+(cls?' '+cls:''),label||'Download');a.href=fileUrl(f.file);a.setAttribute('download',f.file.split('/').pop());a.setAttribute('aria-label','Download '+f.label);return a;};
const fileId=f=>f.key?'f-'+f.key:null;

function reportBlocks(blocks,note){
  const box=el('section','ph-report');box.id='report';let host=box;
  for(const b of blocks){
    if(b.t==='title'){box.append(el('h2',null,b.x));if(note)box.append(para(note,'ph-note'));continue;}
    if(b.t==='h'){
      if(b.x.startsWith('Appendix')){const d=el('details','ph-app');d.id='r-'+slug(b.x);d.append(el('summary',null,b.x));box.append(d);host=d;}
      else{host=box;const h3=el('h3',null,b.x);h3.id='r-'+slug(b.x);box.append(h3);}
      continue;}
    if(b.t==='p')host.append(para(b.x));
    else if(b.t==='ul'||b.t==='ol'){const l=el(b.t);for(const it of b.items){const li=el('li');inline(li,it);l.append(li);}host.append(l);}
    else if(b.t==='table'){const w=el('div','ph-tw'),t=el('table'),h=el('thead'),hr=el('tr');for(const c of b.head)hr.append(el('th',null,c));h.append(hr);const tb=el('tbody');for(const r of b.rows){const tr=el('tr');for(const c of r)tr.append(el('td',null,c));tb.append(tr);}t.append(h,tb);w.append(t);host.append(el('p','ph-swipe','Swipe sideways to see every column.'),w);}
  }
  return box;
}
function articleBlocks(blocks,id){
  const box=el('section','ph-article');box.id=id||'article';
  for(const b of blocks){
    if(b.t==='title')box.append(el('h1',null,b.x));
    else if(b.t==='h')box.append(el('h2',null,b.x));
    else if(b.t==='h3')box.append(el('h3',null,b.x));
    else if(b.t==='p')box.append(para(b.x));
    else if(b.t==='box'){const d=el('div','ph-whatbox');d.append(el('strong',null,b.title));const l=el('ul');for(const it of b.items){const li=el('li');inline(li,it);l.append(li);}d.append(l);box.append(d);}
    else if(b.t==='cards'){box.append(el('h3','ph-cardhead',b.title));const g=el('div','ph-pcards');for(const it of b.items){const d=el('div','ph-pcard');d.append(el('strong',null,it.title),para(it.text));if(it.href){const a=link('Open',it.href,/^https?:/.test(it.href));a.className='ph-btn ph-sm';d.append(a);}else d.append(el('span','ph-soon','Link added once live'));g.append(d);}box.append(g);}
    else if(b.t==='quote'){const q=el('div','ph-quote');q.append(para(b.x));box.append(q);}
    else if(b.t==='nums'){const g=el('div','ph-nums');for(const x of b.items){const d=el('div');d.append(el('strong',null,x.value),el('span',null,x.label));g.append(d);}box.append(g);}
    else if(b.t==='ul'||b.t==='ol'){const l=el(b.t);for(const it of b.items){const li=el('li');inline(li,it);l.append(li);}box.append(l);}
    else if(b.t==='table'){const w=el('div','ph-tw'),t=el('table'),h=el('thead'),hr=el('tr');for(const c of b.head)hr.append(el('th',null,c));h.append(hr);const tb=el('tbody');for(const r of b.rows){const tr=el('tr');for(const c of r){const td=el('td');inline(td,c);tr.append(td);}tb.append(tr);}t.append(h,tb);w.append(t);box.append(el('p','ph-swipe','Swipe sideways to see every column.'),w);}
  }
  return box;
}
const section=(label,cls,more)=>{const s=el('section',cls);const h=el('div','power-label');h.append(el('h2',null,label));if(more)h.append(more);s.append(h);return s;};
const sections={
  hero(s){const f=document.createDocumentFragment();f.append(el('p','page-part',s.part));const h=el('h1',null,s.h1+' ');h.append(el('em',null,s.em));f.append(h);for(const t of s.lead)f.append(para(t,'overview-lead'));return f;},
  briefing(s){const f=document.createDocumentFragment();
    f.append(el('p','page-part',s.kicker),el('h1',null,s.h1),...(Array.isArray(s.standfirst)?s.standfirst:[s.standfirst]).map(x=>para(x,'ph-stand')));
    if(s.speed){const sg=el('div','ph-nums ph-speed');for(const x of s.speed){const d=el('div');d.append(el('strong',null,x.value),el('span',null,x.label));sg.append(d);}f.append(sg);}
    const g=el('div','ph-nums ph-big');for(const x of s.nums){const d=el('div');d.append(el('strong',null,x.value),el('span',null,x.label));g.append(d);}f.append(g,para(s.note,'ph-note'));
    f.append(el('h2',null,s.learnedTitle));const lg=el('div','ph-learned'+(s.learned.length===4?' ph-four':''));for(const x of s.learned){const d=el('div');d.append(el('b',null,x.n),el('h3',null,x.title),para(x.text));lg.append(d);}f.append(lg,para(s.learnedNote,'ph-learnednote'));
    f.append(el('h2',null,s.stepsTitle));const ol=el('ol','ph-steps');for(const x of s.steps)ol.append(el('li',null,x));f.append(ol);
    const fb=el('div','ph-free');fb.append(el('h2',null,s.freeTitle),para(s.freeText));f.append(fb);
    const b=link(s.button.label,'#'+s.button.anchor);b.className='ph-btn main ph-go';f.append(b);return f;},
  callout(s){const c=el('section','overview-problem'),l=el('div','power-label');l.append(el('h2',null,s.label));c.append(l);for(const t of s.text)c.append(para(t));return c;},
  steps(s){const c=section(s.label,'power-engine'+(s.items.length%3?' ph-two':''));const ol=el('ol','power-steps');
    for(const it of s.items){const li=el('li');li.append(el('span','power-number',it.n));const d=el('div');const h=el('h3',null,it.title+' ');h.append(el('span',null,it.sub));d.append(h,para(it.text));li.append(d);ol.append(li);}
    c.append(ol);return c;},
  solution(s){const c=el('section','power-solution');c.append(el('p','power-eyebrow',s.eyebrow),el('h2',null,s.title),para(s.text));
    if(s.stats){const g=el('div','overview-stats ph-stats'+s.stats.length+(s.small?' ph-small':''));for(const x of s.stats){const d=el('div');d.append(el('strong',null,x.value));const sp=el('span',null,x.label);d.append(sp);g.append(d);}c.append(g);}
    return c;},
  numbers(s){const c=section(s.label,'ph-numbers');const g=el('div','ph-nums');for(const x of s.items){const d=el('div');d.append(el('strong',null,x.value),el('span',null,x.label));g.append(d);}c.append(g,para(s.note,'ph-note'));return c;},
  statement(s){const c=el('section','ph-live');if(s.title)c.append(el('h2',null,s.title));c.append(para(s.lead,'ph-statement'));const ul=el('ul','ph-fillist');for(const i of s.items)ul.append(el('li',null,i));c.append(ul,para(s.closing,'ph-statement'),para(s.note,'ph-note'));return c;},
  live(s){const c=el('section','ph-live');c.append(el('p','power-eyebrow',s.eyebrow),el('h3',null,s.title),para(s.text));const lp=el('p');lp.append(link(s.link.label,s.link.href,true));c.append(lp);return c;},
  findings(s){const c=section(s.label,'power-engine ph-two');c.id='f-findings';const ol=el('ol','power-steps');
    s.items.forEach((it,i)=>{const li=el('li');li.append(el('span','power-number','0'+(i+1)));const d=el('div');d.append(el('h3',null,it.title),para(it.text));if(it.mean)d.append(para(it.mean,'ph-mean'));li.append(d);ol.append(li);});
    c.append(ol);if(s.note)c.append(para(s.note,'ph-note'));return c;},
  about(s){const c=el('section','overview-problem');c.id='about';const l=el('div','power-label');l.append(el('h2',null,s.title));c.append(l,para(s.text));const row=el('div','ph-btnrow');for(const b of s.buttons){const a=link(b.label,b.href);a.className='ph-btn ph-sm';row.append(a);}c.append(row);return c;},
  next(s){const c=el('section','overview-problem'),l=el('div','power-label');l.append(el('h2',null,s.title));c.append(l);const ul=el('ul');for(const i of s.items)ul.append(el('li',null,i));c.append(ul,para(s.closing));return c;},
  changed(s){const c=el('section','overview-problem'),l=el('div','power-label');l.append(el('h2',null,s.title));c.append(l);const ul=el('ul');for(const i of s.items){const li=el('li',null,i);ul.append(li);}c.append(ul);return c;},
  cards(s){const c=el('section','overview-problem ph-cardsec'),l=el('div','power-label');l.append(el('h2',null,s.title));c.append(l);if(s.text)c.append(para(s.text));const g=el('div','ph-pcards');for(const it of s.items){const d=el('div','ph-pcard');d.append(el('strong',null,it.title),para(it.text));if(it.href){const a=link(it.linkLabel||'Open the passport',it.href,true);a.className='ph-btn ph-sm';d.append(a);}else d.append(el('span','ph-soon','Link added once live'));g.append(d);}c.append(g);return c;},
  contact(s){const c=el('section','power-next');c.id='contact';c.append(el('strong',null,'Contact'));const p=el('p');p.append(el('strong',null,s.name),document.createTextNode(', '+s.company+', '));p.append(link(s.email,'mailto:'+s.email));c.append(p,para(s.offer));return c;}
};
function render(m,base){
  document.title=m.title+' | ActivateDigital';
  const tools=$('tools');tools.replaceChildren();
  const lead=el('div');lead.append(el('strong',null,m.pageTitle),el('span',null,m.dateLine));
  const acts=el('div','reader-actions');
  const icon=d=>{const n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('viewBox','0 0 20 20');n.setAttribute('width','16');n.setAttribute('height','16');n.setAttribute('aria-hidden','true');n.setAttribute('class','ph-ico');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','2');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');n.append(p);return n;};
  const pdf=el('a','download');pdf.append(document.createTextNode('Download PDF'),icon('M10 3v10M6 9l4 4 4-4M4 17h12'));const rp=m.reports.find(r=>r.pdf);pdf.firstChild.data='Download '+rp.date+' report PDF';pdf.href=fileUrl(rp.pdf.file);pdf.setAttribute('download',rp.pdf.file.split('/').pop());
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const when=r=>{const p=String(r.date).split(' ');return new Date(+p[2],MONTHS.indexOf(p[1]),+p[0]);};
  const short=r=>{const d=when(r),t=n=>String(n).padStart(2,'0');return t(d.getDate())+'/'+t(d.getMonth()+1)+'/'+t(d.getFullYear()%100);};
  const menu=el('details','presentation-menu');const sm=el('summary');sm.append(document.createTextNode('Reports'),icon('M5 8l5 5 5-5'));menu.append(sm);
  const md=el('div');md.setAttribute('role','list');[...m.reports,...(m.articles||[]).filter(a=>a.listed!==false)].sort((x,y)=>when(y)-when(x)).forEach(r=>{const a=link((r.kind==='briefing'?'Briefing ':'Report ')+short(r),r.blocks?'?article='+r.key:r.kind==='briefing'?'#document':'#report-doc');a.setAttribute('role','listitem');md.append(a);});menu.append(md);
  menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});
  document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;sm.focus();}});
  acts.append(pdf,menu);tools.append(lead,acts);tools.hidden=false;
  const sheet=(node,headText,bodyEl,footText)=>{node.replaceChildren();const head=el('header','paper-header');const logo=el('img');logo.src='/assets/activatedigital-lockup.svg';logo.alt='ActivateDigital';logo.width=148;logo.height=28;head.append(logo,el('span',null,headText));const foot=el('footer','paper-footer');foot.append(el('span',null,'ActivateDigital'),el('span',null,footText));node.append(head,bodyEl,foot);};
  const briefBody=el('div','paper-body'),repBody=el('div','paper-body'),after=$('after');after.replaceChildren();
  const rm=m.reportMeta,rt=el('div','ph-rtitle');rt.append(el('p','page-part',rm.kicker),el('h1',null,rm.title),el('p','ph-byline',rm.byline));repBody.append(rt);
  for(const s of m.doc){const n=s.t==='report'?reportBlocks(m.report,s.note):sections[s.t](s);(s.into==='briefing'?briefBody:s.into==='report'?repBody:after).append(n);}
  sheet($('document'),m.pageTitle,briefBody,m.dateLine);
  sheet($('report-doc'),rm.kicker,repBody,rm.kicker);
  const json=m.files.filter(f=>f.file.endsWith('.json')).length,notes=m.files.length-json;
  const fl=$('float');fl.replaceChildren();
  const fc=el('div','ph-fcard');fc.append(el('strong',null,'Reports and downloads'),el('p',null,'The latest report, the passport export files, validation notes and the whole bundle.'),el('p','ph-counts',m.reports.filter(r=>r.pdf).length+(m.reports.filter(r=>r.pdf).length===1?' report':' reports')+' · passport files · notes · 1 bundle'),link('Go to reports and downloads','#downloads'));
  fc.lastChild.className='ph-btn main';const go=fc.lastChild;fc.append(tipped(go,'The full report, its data and the download bundle.'));
  const secs=m.report.filter(b=>b.t==='h'&&/^\d+\./.test(b.x)),intro=m.report.find(b=>b.t==='h'&&!/^\d+\./.test(b.x)&&!b.x.startsWith('Appendix')),apps=m.report.filter(b=>b.t==='h'&&b.x.startsWith('Appendix'));
  const nav=el('nav','tb-nav');nav.setAttribute('aria-label','In this report');nav.append(el('p',null,'In this report'));const ol=el('ol');
  secs.forEach((h,i)=>{const li=el('li');const a=link(h.x.replace(/^\d+\.\s*/,''),'#r-'+slug(h.x));a.prepend(el('span',null,h.x.match(/^\d+/)[0]));li.append(a);ol.append(li);});
  for(const [l,h] of [intro&&[intro.x,'#r-'+slug(intro.x)],apps.length&&['Appendices','#r-'+slug(apps[0].x)],['Downloads','#downloads']].filter(Boolean)){const li=el('li');const a=link(l,h);a.prepend(el('span',null,'·'));li.append(a);ol.append(li);}
  nav.append(ol);fc.insertBefore(nav,fc.lastChild);
  const want=new URLSearchParams(location.search).get('article'),pick=(m.articles||[]).find(a=>a.key===want);
  if(pick){const body=el('div','paper-body'),back=link('Back to the partner briefing',location.pathname);back.className='ph-back';body.append(back,articleBlocks(pick.blocks,pick.key));
    $('briefing-2').hidden=false;sheet($('briefing-2'),'Partner briefing',body,pick.date);$('document').hidden=true;$('report-doc').hidden=true;after.hidden=true;lead.replaceChildren(el('strong',null,pick.title),el('span',null,'Partner hub · '+pick.date));nav.hidden=true;document.title=pick.title+' | ActivateDigital';}
  fc.append(subscribeButton());
  const kh=link('Battery Knowledge Hub','https://activatedigital.ai/knowledge/category/batteries');kh.className='ph-btn';fc.append(tipped(kh,'See our latest articles and knowledge on batteries.'));fl.append(fc);
  const navLinks=[...nav.querySelectorAll('a')];
  const spyTargets=navLinks.map(a=>({a,t:document.getElementById(a.getAttribute('href').slice(1))})).filter(x=>x.t).sort((p,q)=>p.t.compareDocumentPosition(q.t)&4?-1:1);
  const setCurrent=()=>{let cur=null;const line=130;for(const x of spyTargets)if(x.t.getBoundingClientRect().top<=line)cur=x;if(!cur&&spyTargets.length&&spyTargets[0].t.getBoundingClientRect().top>window.innerHeight)cur=null;navLinks.forEach(a=>{if(cur&&a===cur.a)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});};
  if(!window.__phSpy){window.__phSpy=true;let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;setCurrent();const t=$('ph-top');if(t)t.classList.toggle('show',scrollY>700);});},{passive:true});}
  setCurrent();
  if(!$('ph-top')){const up=el('button','ph-top','Back to top');up.id='ph-top';up.type='button';up.setAttribute('aria-label','Back to top');up.append(icon('M10 16V4M5 9l5-5 5 5'));up.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));document.body.append(up);}
  {const fl=document.querySelector('.ph-float');if(fl&&window.ResizeObserver&&!window.__phPanelRO){window.__phPanelRO=new ResizeObserver(()=>document.documentElement.style.setProperty('--ph-panel',(getComputedStyle(fl).position==='fixed'?Math.ceil(fl.getBoundingClientRect().height):8)+'px'));window.__phPanelRO.observe(fl);}}
  const dls=$('downloads');dls.replaceChildren();
  const wrap=el('div','ph-dwrap');wrap.append(el('h2',null,'Reports and downloads'));
  wrap.append(el('h3','ph-group','Reports'));
  m.reports.forEach((r,i)=>{const row=el('div','ph-row'+(i?'':' main'));if(r.key)row.id='f-'+r.key;const p=el('p');p.append(el('b',null,(r.kind==='briefing'?'Briefing':'Report')+', '+r.date),document.createTextNode(r.desc));const b=el('div','ph-btns');
    if(r.kind==='briefing'){const a=link('Read the briefing','#document');a.className='ph-btn'+(i?'':' main');b.append(a);}
    else{b.append(dl(base,r.pdf,'PDF'+(r.pdf.size?' ('+r.pdf.size+')':''),i?'':'main'));if(r.docx)b.append(dl(base,r.docx,'Word'+(r.docx.size?' ('+r.docx.size+')':'')));const rd=link('Read on this page','#report-doc');rd.className='ph-btn';b.append(rd);}
    row.append(p,b);wrap.append(row);});
  wrap.append(el('h3','ph-group','Downloads'));
  const row=(f,cls)=>{const r=el('div','ph-row'+(cls?' '+cls:''));const fid=fileId(f);if(fid)r.id=fid;const p=el('p');p.append(el('b',null,f.label),document.createTextNode(f.desc+(f.size?' ('+f.size+')':'')));r.append(p,dl(base,f,/\.docx$/.test(f.file)?'Download Word':'Download',cls&&'main'));return r;};
  wrap.append(row(m.bundle,'main'));
  let last='';for(const f of m.files){if(f.group!==last){last=f.group;const g=el('p','ph-sub-group',f.group);g.id='f-g-'+({'Passports built from public documents':'public','Passports built from maker test packs':'packs'}[f.group]||'x'+m.files.indexOf(f));wrap.append(g);}wrap.append(row(f));}
  dls.append(wrap);dls.hidden=false;
  if(pick)for(const a of document.querySelectorAll('a[href="#document"],a[href="#report-doc"]'))a.href=location.pathname+a.getAttribute('href');
  $('hub').hidden=false;gate.hidden=true;body.classList.remove('ph-locked');
}

const toDoor=()=>location.replace('/partners/hub?next='+encodeURIComponent(location.pathname));
const bootFail=t=>{const p=document.getElementById('hub-error');if(p){p.textContent=t;p.hidden=false;}};
(async()=>{
  let me;try{me=await fetch('/partners/_api/me',{cache:'no-store',credentials:'same-origin'});}catch(e){bootFail('Could not reach the hub. Check your connection and try again.');return;}
  if(me.status===401||me.status===403){toDoor();return;}
  if(!me.ok){bootFail('Please try again.');return;}
  let r;try{r=await fetch('/partners/files/'+body.dataset.manifest,{cache:'no-store',credentials:'same-origin'});}catch(e){bootFail('Could not load the hub files. Please try again.');return;}
  if(r.status===401){toDoor();return;}
  if(!r.ok){bootFail('Could not load the hub files. Please try again.');return;}
  const m=await r.json();FILEIDS=m.fileIds||{};render(m,'/partners/files/');
})();
const so=document.getElementById('ph-signout');if(so)so.addEventListener('click',async()=>{try{await fetch('/partners/_api/logout',{method:'POST',credentials:'same-origin'});}catch(e){}location.replace('/partners/hub');});
})();
