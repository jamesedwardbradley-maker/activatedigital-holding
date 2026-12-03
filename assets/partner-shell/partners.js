(()=>{
const body=document.body,hub=body.dataset.hub;
let FILEIDS={};const fileUrl=n=>'/partners/files/'+(FILEIDS[n]||'missing');
const $=id=>document.getElementById(id);
const gate={},msg=$('gate-msg')||{};
const KEY='ph-'+hub,RECEIPT='ph-receipt-'+hub;

let current=null;
const storage=(action,key,value)=>{for(const name of ['localStorage','sessionStorage'])try{const st=window[name];if(action==='get'){const v=st.getItem(key);if(v)return v;}else if(action==='set')st.setItem(key,value);else st.removeItem(key);}catch(e){}return null;};
const post=async(kind,data)=>{
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{const r=await fetch('/api/hub/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,hub}),cache:'no-store',signal:controller.signal});
    const result=await r.json();if(!r.ok){const e=new Error(result.error||'Please try again.');e.status=r.status;throw e;}return result;
  }catch(e){if(e.status)throw e;throw new Error('Could not reach the hub. Check your connection and try again.');}finally{clearTimeout(timer);}
};
let tipN=0;
const tipped=(node,text)=>{const w=el('span','ph-tipwrap'),t=el('span','ph-tip',text);t.id='ph-tip-'+(++tipN);t.setAttribute('role','tooltip');node.setAttribute('aria-describedby',t.id);w.append(node,t);
  w.addEventListener('keydown',e=>{if(e.key==='Escape')w.classList.add('ph-tip-off');});w.addEventListener('mouseleave',()=>w.classList.remove('ph-tip-off'));node.addEventListener('blur',()=>w.classList.remove('ph-tip-off'));return w;};
function subscribeButton(){
  const button=el('button','ph-btn','Subscribe');button.type='button';
  button.addEventListener('click',()=>{const dialog=$('subscribe-dialog');dialog.showModal();$('subscribe-name').focus();});
  return tipped(button,'Get industry updates on textiles by email.');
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
const normalise=v=>v.trim().toUpperCase();
const fail=t=>{msg.textContent=t;msg.hidden=false;};
const link=(label,href,ext)=>{const a=el('a',null,label);a.href=href;if(ext && /^https?:/.test(href)){a.target='_blank';a.rel='noopener';}return a;};
const inline=(parent,text)=>{for(const part of text.split(/(\*\*.+?\*\*|\*[^*]+\*|\{\{file:[^}]+\}\}|\[[^\]]+\]\((?:[^()]|\([^()]*\))*\))/)){if(!part)continue;
  if(part.startsWith('**')){const s=el('strong');inline(s,part.slice(2,-2));parent.append(s);}
  else if(part.startsWith('*')&&!part.startsWith('**')){const em=el('em');inline(em,part.slice(1,-1));parent.append(em);}
  else if(part.startsWith('{{')){const [k,l]=part.slice(7,-2).split('|');parent.append(link(l,'#f-'+k));}
  else if(/^\[[^\]]+\]\(/.test(part)){const m=part.match(/^\[([^\]]+)\]\((.+)\)$/);parent.append(link(m[1],m[2],/^https?:/.test(m[2])));}else parent.append(document.createTextNode(part));}};
const para=(text,cls)=>{const p=el('p',cls);inline(p,text);return p;};
const dl=(base,f,label,cls)=>{const a=el('a','ph-btn'+(cls?' '+cls:''),label||'Download');a.href=fileUrl(f.file);a.setAttribute('download',f.file.split('/').pop());a.setAttribute('aria-label','Download '+f.label);return a;};
const fileId=f=>f.key?'f-'+f.key:null;

function reportBlocks(blocks,note){
  const box=el('section','ph-report');let host=box,columns=null;
  for(const b of blocks){
    if(b.t==='research'){box.classList.add('research-page');continue;}
    if(b.t==='kicker'){box.append(el('p','research-kicker',b.x));continue;}
    if(b.t==='anchor'){const a=el('span');a.id=b.x;host.append(a);continue;}
    if(b.t==='columns'){columns=el('div','research-columns');host=el('div','research-column');columns.append(host);box.append(columns);continue;}
    if(b.t==='colbreak'){host=el('div','research-column');columns.append(host);continue;}
    if(b.t==='/columns'){if(columns.children.length===1)columns.classList.add('research-flow');host=box;columns=null;continue;}
    if(b.t==='subh'){host.append(el('h4',null,b.x));continue;}
    if(b.t==='figure'){const f=el('div','research-figure');for(const x of b.items){const c=el('div');c.append(el('strong',null,x.title),para(x.text));f.append(c);}box.append(f);continue;}
    if(b.t==='title'){box.append(el('h2',null,b.x));if(note)box.append(para(note,'ph-note'));continue;}
    if(b.t==='h'){
      if(!box.classList.contains('research-page') && b.x.startsWith('Appendix')){const d=el('details','ph-app');d.append(el('summary',null,b.x));box.append(d);host=d;}
      else{if(!columns)host=box;const h=el('h3',null,b.x);const id={'Method: separate public evidence from controlled testing':'sample','Key finding: useful coverage grows when the source stays visible':'product_facts','Key finding: a short guided exchange can move a prepared product forward':'controlled_test'}[b.x];if(id)h.id=id;if(b.x==='Method: separate public evidence from controlled testing'){const a=el('span');a.id='run_estate';box.append(a);}host.append(h);}
      continue;}
    if(b.t==='p')host.append(para(b.x,/^\*\*(Table|Figure) /.test(b.x)?'research-caption':b.x.startsWith('**Source:**')?'research-source':null));
    else if(b.t==='ul'||b.t==='ol'){const l=el(b.t);for(const it of b.items){const li=el('li');inline(li,it);l.append(li);}host.append(l);}
    else if(b.t==='table'){const w=el('div','ph-tw'),t=el('table'),h=el('thead'),hr=el('tr');for(const c of b.head){const th=el('th',null,c);th.scope='col';hr.append(th);}h.append(hr);const tb=el('tbody');for(const r of b.rows){const tr=el('tr');if(/^TX-\d{2}/.test(r[0]))tr.id=r[0].slice(0,5).toLowerCase().replace('-','_');for(const c of r){const td=el('td');c.split('<br>').forEach((line,i)=>{if(i)td.append(el('br'));td.append(document.createTextNode(line));});tr.append(td);}tb.append(tr);}t.append(h,tb);w.setAttribute('tabindex','0');w.setAttribute('role','region');w.setAttribute('aria-label','Evidence table. Scroll horizontally to read all columns.');w.append(t);host.append(w);}
  }
  return box;
}
function articleBlocks(blocks,id){
  const box=el('section','ph-article');box.id=id||'article';
  for(const b of blocks){
    if(['title','h','h3','h4','h5','h6'].includes(b.t)){const h=el(b.t==='title'?'h1':b.t==='h'?'h2':b.t,null,b.x);if(b.id)h.id=b.id;if(b.part)h.dataset.reportPart=b.part;box.append(h);}
    else if(b.t==='p')box.append(para(b.x));
    else if(b.t==='hr')box.append(el('hr'));
    else if(b.t==='image'){const f=el('figure','textile-report-visual'),im=el('img');im.src=b.file?fileUrl(b.file):b.src;im.alt=b.alt;im.width=b.width;im.height=b.height;im.loading='lazy';im.decoding='async';f.append(im);if(b.caption){const c=el('figcaption');inline(c,b.caption);f.append(c);}box.append(f);}
    else if(b.t==='box'){const d=el('div','ph-whatbox');d.append(el('strong',null,b.title));const l=el('ul');for(const it of b.items){const li=el('li');inline(li,it);l.append(li);}d.append(l);box.append(d);}
    else if(b.t==='cards'){box.append(el('h3','ph-cardhead',b.title));const g=el('div','ph-pcards');for(const it of b.items){const d=el('div','ph-pcard');d.append(el('strong',null,it.title),para(it.text));if(it.href){const a=link('Open',it.href,/^https?:/.test(it.href));a.className='ph-btn ph-sm';d.append(a);}else d.append(el('span','ph-soon','Link added once live'));g.append(d);}box.append(g);}
    else if(b.t==='quote'){const q=el('div','ph-quote');q.append(para(b.x));box.append(q);}
    else if(b.t==='nums'){const g=el('div','ph-nums');for(const x of b.items){const d=el('div');d.append(el('strong',null,x.value),el('span',null,x.label));g.append(d);}box.append(g);}
    else if(b.t==='ul'||b.t==='ol'){const l=el(b.t);for(const it of b.items){const li=el('li');inline(li,it);l.append(li);}box.append(l);}
    else if(b.t==='table'){const w=el('div','ph-tw'),t=el('table'),h=el('thead'),hr=el('tr');for(const c of b.head){const th=el('th');th.scope='col';inline(th,c);hr.append(th);}h.append(hr);const tb=el('tbody');for(const r of b.rows){const tr=el('tr');for(const c of r){const td=el('td');inline(td,c);tr.append(td);}tb.append(tr);}t.append(h,tb);w.append(t);w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label',blocks.find(x=>x.t==='title').x);box.append(w);}
  }
  return box;
}
const section=(label,cls,more)=>{const s=el('section',cls);const h=el('div','power-label');h.append(el('h2',null,label));if(more)h.append(more);s.append(h);return s;};
const briefColumn=md=>{const col=el('div','brief-column');let list=null;
 for(const line of md.split('\n')){if(!line.trim()){list=null;continue;}
 if(line.startsWith('## ')){col.append(el('h3',null,line.slice(3)));list=null;}
 else if(/^(- |\d+\. )/.test(line)){if(!list){list=el(/^\d/.test(line)?'ol':'ul');col.append(list);}const li=el('li');inline(li,line.replace(/^(- |\d+\. )/,''));list.append(li);}
 else {col.append(para(line));list=null;}}
 return col;};
 
const ICONS={
 bag:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
 cart:'<path d="M3 4.5h2.4l2.1 10.5h10.2l2-7.5H6.6"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="16.5" cy="19" r="1.3"/>',
 workspace:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M9 9v10.5"/>',
 qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 20h1M20 14v1"/>',
 pack:'<path d="M12 3.5 4.5 7.2v9.6L12 20.5l7.5-3.7V7.2z"/><path d="m4.5 7.2 7.5 3.7 7.5-3.7M12 10.9v9.6"/>',
 globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5M12 3.5C9.6 6 8.5 8.8 8.5 12s1.1 6 3.5 8.5"/>',
 book:'<path d="M4 5.5c2.7-1 5.3-.8 8 1 2.7-1.8 5.3-2 8-1v13c-2.7-1-5.3-.8-8 1-2.7-1.8-5.3-2-8-1z"/><path d="M12 6.5v13"/>',
 people:'<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5c.6-3.3 2.6-5.2 5.5-5.2s4.9 1.9 5.5 5.2"/><circle cx="16.5" cy="9.3" r="2.3"/><path d="M15.8 14.3c2.5-.1 4.2 1.5 4.7 4.4"/>',
 store:'<path d="M4 9.5 5.6 4.5h12.8L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12.2v7.3h13v-7.3M10 19.5v-4.3h4v4.3"/>',
 badge:'<circle cx="12" cy="9.5" r="5.5"/><path d="m9.6 9.6 1.7 1.7 3.1-3.2"/><path d="m8.6 14 -1.1 6.5 4.5-2.3 4.5 2.3-1.1-6.5"/>',
 recycle:'<path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3"/><path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3"/><path d="M17.6 3.4v3.5h-3.5M6.4 20.6v-3.5h3.5"/>',
 government:'<path d="M3.5 9.3 12 4.5l8.5 4.8z"/><path d="M4.5 20h15M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6"/>',
 scale:'<path d="M12 4.5v15M8.5 19.5h7M5 7.5h14"/><path d="m5 7.5-2.5 6a2.5 2.5 0 0 0 5 0zM19 7.5l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
 shield:'<path d="M12 3.5 5 6v5.5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6z"/><path d="m9 12 2.2 2.2 3.8-4"/>',
 calendar:'<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
 flag:'<path d="M5.5 20.5V4"/><path d="M5.5 4.5h11.5l-2.2 4 2.2 4H5.5"/>'
};
const icon=name=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','24');s.setAttribute('height','24');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');s.setAttribute('class','tb-ic');s.innerHTML=ICONS[name]||'';return s;};
const outward=(l,h)=>link(l,h,/^https?:/.test(h));
 
const tb={
 strip(b){const d=el('div','tb-strip');const logo=el('img','tb-strip-logo');logo.src='/assets/activatedigital-lockup.svg';logo.alt='ActivateDigital';logo.width=148;logo.height=28;const p=para(b.text);const s=el('span','tb-strip-links');for(const [l,h] of b.links)s.append(link(l,h));p.append(s);d.append(logo,p);return d;},
 title(b){const f=document.createDocumentFragment();if(b.eyebrow)f.append(el('p','tb-eyebrow',b.eyebrow));const h=el(b.level===1?'h1':'h2','tb-h',b.h+(b.em?' ':''));if(b.em)h.append(el('em',null,b.em));f.append(h);if(b.intro)f.append(para(b.intro,'tb-intro'));return f;},
 explain(b){const p=el('p','tb-explain');p.append(el('strong',null,b.lead),document.createTextNode(' '));inline(p,b.text);p.append(document.createTextNode(' '),link(b.link[0],b.link[1],true));return p;},
 hero(b){const c=el('section','tb-hero');c.setAttribute('aria-label','Headline results');
  const main=el('div','tb-hero-main'),big=el('p','tb-big');big.append(el('small',null,b.pre),b.article?link(b.num,b.article,true):document.createTextNode(b.num));main.append(big,para(b.mean,'tb-mean'));
  const side=el('div','tb-hero-side');for(const [n,t] of b.side.items){const d=el('div','tb-mini');const num=el('strong');num.append(b.article&&n==='5-6'?link(n,b.article,true):document.createTextNode(n));d.append(num,para(t));side.append(d);}
  if(b.proofLink)main.append(para(`[${b.proofLink[0]}](${b.proofLink[1]})`,'tb-hero-proof'));c.append(main,side);return c;},
 lead(b){return para(b.text,'tb-lead');},
 under(b){const p=para(b.text,'tb-under'+(b.icon?' tb-under-ic':''));if(b.icon)p.prepend(icon(b.icon));return p;},
 steps(b){const c=el('section','tb-steps');c.append(el('h3',null,b.h));const ol=el('ol');b.items.forEach((t,i)=>{const li=el('li');li.append(el('span','tb-num',String(i+1)),para(t));ol.append(li);});c.append(ol);return c;},
 chart(b,chart){const c=el('section','tb-chart');c.append(el('h3',null,b.h));
  const keys=['stated','engine','default','brand','na'];const lg=el('ul','tb-legend');for(const k of keys){const li=el('li');li.append(el('i','k-'+k),document.createTextNode(b.legend[k]));lg.append(li);}
  const ol=el('ol','tb-bars');
  for(const r of chart){const li=el('li');li.append(el('b',null,r.label));const bar=el('span','tb-bar');const said=[];
   for(const k of keys){const v=r[k];if(!(v>0))continue;const s=el('span','s-'+k);s.style.width=v+'%';s.title=b.legend[k]+': '+Math.round(v)+'%';if(v>=9)s.textContent=Math.round(v)+'%';bar.append(s);said.push(b.legend[k]+' '+Math.round(v)+'%');}
   bar.setAttribute('role','img');bar.setAttribute('aria-label',r.label+': '+said.join(', '));li.append(bar);ol.append(li);}
  c.append(lg,ol,para(b.caption,'tb-cap'));return c;},
 findings(b){const ol=el('ol','tb-findings');
  for(const it of b.items){const li=el('li');const head=el('div','tb-f-head');const num=link(it.num,it.link);num.className='tb-f-num';head.append(el('small',null,it.title),num,el('span',null,it.what));
   const why=el('div','tb-f-part');why.append(el('small',null,b.labels.why),para(it.why));const act=el('div','tb-f-part tb-f-do');act.append(el('small',null,b.labels.do),para(it.do));
   li.append(head,why,act);ol.append(li);}
  if(b.h){const c=el('section');c.append(el('h3',null,b.h));if(b.intro)c.append(para(b.intro,'tb-five-intro'));c.append(ol);return c;}return ol;},
 callouts(b){const g=el('section','tb-callouts');for(const x of b.items){const c=el('article','tb-proof-card');if(x.kicker)c.append(el('p','tb-proof-kicker',x.kicker));c.append(el('h3',null,x.h),para(x.text));if(x.proof)c.append(para(x.proof,'tb-proof-line'));const links=el('p','tb-proof-links');for(const [a,u] of x.links)links.append(link(a,u,/^https?:/.test(u)));c.append(links);g.append(c);}return g;},
 passport(b){const c=el('section','tb-live-passport'),text=el('div');text.append(el('p','tb-live-kicker',b.kicker),el('h3',null,b.h),para(b.text),para(b.prompt));const p=el('p','tb-live-address');p.append(link(b.url,b.url,true));text.append(p,para(b.note,'tb-live-note'));const a=link('',b.url,true),qr=el('img');qr.src=b.qr;qr.alt='QR code for the live Organic Cotton Crew Tee passport';qr.width=132;qr.height=132;a.append(qr);c.append(text,a);return c;},
 brandline(b){return para(b.text,'tb-brandline'+(b.dark?' tb-brandline-dark':''));},
 dates(b){const c=el('section','tb-time');c.append(el('h3',null,b.h));const ol=el('ol');b.items.forEach((t,i)=>{const li=el('li');if(/planned/.test(t))li.className='planned';li.append(para(t));ol.append(li);});const lk=el('p','tb-after');const a=link(b.link[0],b.link[1],true);a.className='tb-more';lk.append(a);c.append(ol,lk);return c;},
 work(b){const c=el('section','tb-work');c.append(el('h3',null,b.h));const g=el('div','tb-work-grid');for(const [l,t] of b.items){const d=el('div');const h=el('h4');inline(h,l);d.append(h,para(t));g.append(d);}c.append(g);return c;},
 orgs(b){const c=el('section','tb-orgs');c.append(el('h3',null,b.h));const g=el('div','tb-org-grid');for(const it of b.items){const a=el('article');a.append(el('h4',null,it.who),para(it.text));g.append(a);}c.append(g);return c;},
 stats(b){const g=el('div','tb-stats');
  for(const c of b.cards){const a=el('article','tb-statcard'+(c.wide?' wide':'')+(c.dark?' dark':''));if(c.lead)a.append(para(c.lead,'tb-sc-lead'));
   const units=el('div','tb-sc-units');for(const x of c.units){const d=el('p','tb-sc-unit');if(x.pre)d.append(el('small',null,x.pre),document.createTextNode(' '));
    const n=el('strong');n.append(x.href?link(x.num,x.href,true):document.createTextNode(x.num));const t=el('span');inline(t,x.text);d.append(n,document.createTextNode(' '),t);units.append(d);}
   a.append(units);if(c.note)a.append(para(c.note,'tb-sc-note'));if(c.link){const p=el('p','tb-sc-link');p.append(outward(c.link[0],c.link[1]));a.append(p);}g.append(a);}
  return g;},
 tested(b){const c=el('div','tb-tested');const p=el('p');p.append(el('strong',null,b.h),document.createTextNode(' '));inline(p,b.text);c.append(icon(b.icon),p);return c;},
 statuses(b){const p=el('p','tb-statuses');let i=0;
  for(const part of b.text.split(/(\*\*.+?\*\*)/)){if(!part)continue;if(part.startsWith('**')){const s=el('span','tb-chip c-'+b.keys[i++]);s.append(el('i'),document.createTextNode(part.slice(2,-2)));p.append(s);}else inline(p,part);}
  return p;},
 linkrow(b){const p=el('p','tb-linkrow');for(const [l,h] of b.links)p.append(outward(l,h));return p;},
 offers(b){const g=el('div','tb-offers');
  for(const it of b.items){const a=el('article','tb-offer');const top=el('div','tb-card-top');top.append(icon(it.icon),el('h3',null,it.h));
   const f=el('p','tb-offer-links');for(const [l,h] of it.links){const x=outward(l,h);x.className=it.start?'tb-start ad-passport-start':'tb-go';f.append(x);}
   a.append(top,para(it.text),f);g.append(a);}
  return g;},
 context(b){const c=el('div','tb-context');c.append(icon(b.icon),para(b.text));return c;},
 partners(b){const g=el('div','tb-partners');
  for(const it of b.items){const a=el('article','tb-partner');const top=el('div','tb-card-top');top.append(icon(it.icon),el('h3',null,it.who));
   const found=el('div','tb-found'),fp=el('p');const m=it.found.match(/^\[([^\]]+)\]\(([^)]+)\)([\s\S]*)$/);
   if(m){const n=link(m[1],m[2]);n.className='tb-fig';fp.append(n);inline(fp,m[3]);}else inline(fp,it.found);
   found.append(el('p','tb-k',b.labels.found),fp);const ask=el('div','tb-ask');ask.append(el('p','tb-k',b.labels.ask),para(it.ask));
   const body=el('div','tb-partner-body');body.append(found,ask);const l=el('p','tb-partner-links');for(const [x,h] of it.links)l.append(outward(x,h));
   a.append(top,body,l);g.append(a);}
  return g;},
 pilot(b){const c=el('section','tb-pilot');c.id='pilot';const main=el('div','tb-pilot-main');const mail=link(b.email,'mailto:'+b.email);mail.className='tb-mail';
  main.append(el('h3',null,b.h),mail);const see=el('div','tb-see');for(const [l,h] of b.links){const a=link(l,h,true);a.className='tb-more';see.append(a);}c.append(main,see);return c;}
};
let briefPages=0;
const briefingPages=s=>{const wrap=el('section','ph-brief tb-brief');wrap.id='front-briefing';briefPages=s.pages.length;
 s.pages.forEach((page,i)=>{const sec=el('section','brief-page document-sheet tb-page');sec.id='bp-'+page.id;sec.dataset.page=String(i+1);
  if(page.blocks[0].t!=='strip'){const logo=el('img','sheet-logo');logo.src='/assets/activatedigital-lockup.svg';logo.alt='ActivateDigital';sec.append(logo);}
  for(const b of page.blocks)sec.append(tb[b.t](b,s.chart));
  sec.append(para('ActivateDigital · activatedigital.ai · '+(i+1),'sheet-footer'));wrap.append(sec);});
 return wrap;};
const sections={
 briefing:briefingPages,
 brief(s){const wrap=el('section','ph-brief');wrap.id='front-briefing';s.pages.forEach((page,i)=>{const sec=el('section','brief-page document-sheet');sec.dataset.page=String(i+1);const logo=el('img','sheet-logo');logo.src='/assets/activatedigital-lockup.svg';logo.alt='ActivateDigital';sec.append(logo,el(i?'h2':'h1',null,page.title),para(page.intro,'brief-intro'));const grid=el('div','brief-grid');for(const md of page.columns)grid.append(briefColumn(md));sec.append(grid,para('ActivateDigital · activatedigital.ai · '+(i+1),'sheet-footer'));wrap.append(sec);});return wrap;},
  hero(s){const f=document.createDocumentFragment();f.append(el('p','page-part',s.part));const h=el(s.level===2?'h2':'h1',null,s.h1+' ');if(s.id)h.id=s.id;h.append(el('em',null,s.em));f.append(h);for(const t of s.lead)f.append(para(t,'overview-lead'));return f;},
  callout(s){const c=el('section','overview-problem'),l=el('div','power-label');l.append(el('h2',null,s.label));c.append(l);for(const t of s.text)c.append(para(t));if(s.id)c.id=s.id;return c;},
  steps(s){const c=section(s.label,'power-engine'+(s.items.length%3?' ph-two':''));const ol=el('ol','power-steps');
    for(const it of s.items){const li=el('li');li.append(el('span','power-number',it.n));const d=el('div');const h=el('h3',null,it.title+' ');h.append(el('span',null,it.sub));d.append(h,para(it.text));li.append(d);ol.append(li);}
    c.append(ol);return c;},
  solution(s){const c=el('section','power-solution');c.append(el('p','power-eyebrow',s.eyebrow),el('h2',null,s.title),para(s.text));
    if(s.stats){const g=el('div','overview-stats ph-stats'+s.stats.length);for(const x of s.stats){const d=el('div');d.append(el('strong',null,x.value));const sp=el('span',null,x.label);d.append(sp);g.append(d);}c.append(g);}
    return c;},
  numbers(s){const c=section(s.label,'ph-numbers');const g=el('div','ph-nums');for(const x of s.items){const d=el('div');d.append(el('strong',null,x.value),el('span',null,x.label));g.append(d);}c.append(g,para(s.note,'ph-note'));return c;},
  statement(s){const c=el('section','ph-live');c.append(el('p','power-eyebrow',s.eyebrow),para(s.lead,'ph-statement'));const ul=el('ul','ph-fillist');for(const i of s.items)ul.append(el('li',null,i));c.append(ul,para(s.closing,'ph-statement'),para(s.note,'ph-note'));return c;},
  live(s){const c=el('section','ph-live');c.append(el('p','power-eyebrow',s.eyebrow),el('h3',null,s.title),para(s.text));const lp=el('p');lp.append(link(s.link.label,s.link.href,true));c.append(lp);return c;},
  findings(s){const c=section(s.label,'power-engine ph-two');const ol=el('ol','power-steps');
    s.items.forEach((it,i)=>{const li=el('li');li.append(el('span','power-number','0'+(i+1)));const d=el('div');d.append(el('h3',null,it.title),para(it.text));if(it.mean)d.append(para(it.mean,'ph-mean'));li.append(d);ol.append(li);});
    c.append(ol);if(s.note){const note=para(s.note,'ph-note');if(s.sampleId)note.id=s.sampleId;c.append(note);}if(s.id)c.id=s.id;return c;},
  changed(s){const c=el('section','overview-problem'),l=el('div','power-label');l.append(el('h2',null,s.title));c.append(l);const ul=el('ul');for(const i of s.items){const li=el('li',null,i);ul.append(li);}c.append(ul);return c;},
  contact(s){const c=el('section','power-next');c.append(el('strong',null,'Contact'));const p=el('p');p.append(el('strong',null,s.name),document.createTextNode(', '+s.company+', '));p.append(link(s.email,'mailto:'+s.email));c.append(p,para(s.offer));return c;}
};
function render(m,base){
  const pick=(m.articles||[]).find(a=>a.key===new URLSearchParams(location.search).get('article'));
  document.title=(pick?.title||m.title)+' | ActivateDigital';
  const tools=$('tools');tools.replaceChildren();
  const lead=el('div');lead.append(el('strong',null,pick?.title||m.pageTitle),el('span',null,pick?.date||m.dateLine));
  const acts=el('div','reader-actions');
  const pdfFile=pick?pick.pdf:m.reports[0]?.pdf;
  const pdf=pdfFile?el('a','download','Download PDF ↓'):null;if(pdf){pdf.href=fileUrl(pdfFile.file);pdf.setAttribute('download',pdfFile.file.split('/').pop());}
  const menu=el('details','presentation-menu');menu.append(el('summary',null,'Reports and downloads ▾'));
  const md=el('div');for(const r of m.reports)md.append(link(r.label+' ↓',fileUrl(r.pdf.file)));md.append(link('All downloads ↓',pick?'/partners/textiles/library':'#downloads'));menu.append(md);
  if(pdf)acts.append(pdf);acts.append(menu);tools.append(lead,acts);tools.hidden=false;
  const doc=$('document');doc.replaceChildren();
  const bodyEl=el('div','paper-body');
  if(pick){const a=articleBlocks(pick.blocks,pick.key);if(pick.research)a.classList.add('ph-research');bodyEl.append(a);}
  for(const s of pick?[]:m.doc){
    if(s.t==='reportPages'){const pages=el('section','technical-pages');pages.id='report';m.reportPages.forEach((blocks,i)=>{const sheet=reportBlocks(blocks);sheet.classList.add('document-sheet','technical-page');const n=(briefPages||2)+i+1;sheet.dataset.page=String(n);if(sheet.classList.contains('research-page'))sheet.prepend(el('p','research-running','Textile readiness: research report'));else if(i===0){const logo=el('img','sheet-logo');logo.src='/assets/activatedigital-lockup.svg';logo.alt='ActivateDigital';sheet.prepend(logo);}sheet.append(para('ActivateDigital · activatedigital.ai · '+n,'sheet-footer'));pages.append(sheet);});bodyEl.append(pages);}
    else bodyEl.append(s.t==='report'?reportBlocks(m.report,s.note):sections[s.t](s));
  }
  const head=el('header','paper-header');const logo=el('img');logo.src='/assets/activatedigital-lockup.svg';logo.alt='ActivateDigital';logo.width=148;logo.height=28;head.append(logo,el('span',null,m.pageTitle));
  const foot=el('footer','paper-footer');foot.append(el('span',null,'ActivateDigital'),el('span',null,m.dateLine));
  doc.classList.toggle('page-stack',!pick);doc.append(bodyEl);
  const json=m.files.filter(f=>f.file.endsWith('.json')).length,notes=m.files.length-json;
  const fl=$('float');fl.replaceChildren();
  const fc=el('div','ph-fcard');fc.append(el('strong',null,'Reports and downloads'),el('p',null,'The textile readiness report, its data and the complete download bundle.'),el('p','ph-counts',m.reports.length+(m.reports.length===1?' report':' reports')+' · data CSV · 1 bundle'),link('Go to reports and downloads','#downloads'));
  fc.lastChild.className='ph-btn main';const go=fc.lastChild;fc.append(tipped(go,'The full report, its data and the download bundle.'));
  const brief=!pick&&m.doc.find(s=>s.t==='briefing');
  if(brief){const nav=el('nav','tb-nav');nav.setAttribute('aria-label','In this report');nav.append(el('p',null,'In this report'));const ol=el('ol');
   brief.pages.forEach((p,i)=>{const li=el('li');const a=link(p.nav,'#bp-'+p.id);a.prepend(el('span',null,String(i+1)));li.append(a);ol.append(li);});
   for(const [l,h] of [['Research report','#report'],['Downloads','#downloads']]){const li=el('li');const a=link(l,h);a.prepend(el('span',null,'·'));li.append(a);ol.append(li);}
   nav.append(ol);fc.insertBefore(nav,fc.lastChild);}
  if(pick){fc.replaceChildren(el('strong',null,'In this report'));const nav=el('nav','tb-nav'),ol=el('ol');bodyEl.querySelectorAll('h2').forEach((h,i)=>{if(!h.id)h.id='textile-report-section-'+(i+1);const li=el('li');li.append(link(h.textContent,'#'+h.id));ol.append(li);});nav.append(ol);if(pick.research){const contents=el('details','research-contents');contents.open=matchMedia('(min-width:901px)').matches;contents.append(el('summary',null,'Contents'),nav);fc.append(contents);}else fc.append(nav);fc.prepend(menu);}
  fc.append(subscribeButton());
  const kh=link('Textiles Knowledge Hub','https://activatedigital.ai/knowledge/category/textiles');kh.className='ph-btn';fc.append(tipped(kh,'See our latest articles and knowledge on textiles.'));fl.append(fc);
  const dls=$('downloads');dls.replaceChildren();
  const wrap=el('div','ph-dwrap');wrap.append(el('h2',null,'Reports and downloads'));
  wrap.append(el('h3','ph-group','Reports'));
  m.reports.forEach((r,i)=>{const row=el('div','ph-row'+(i?'':' main'));if(r.key)row.id='f-'+r.key;const p=el('p');p.append(el('b',null,(i?'':'Latest report: ')+r.label),document.createTextNode(r.title+'. '+r.desc));const b=el('div','ph-btns');b.append(dl(base,r.pdf,'PDF'+(r.pdf.size?' ('+r.pdf.size+')':''),i?'':'main'));if(r.docx)b.append(dl(base,r.docx,'Word'+(r.docx.size?' ('+r.docx.size+')':'')));const rd=link('View the field evidence','#report');rd.className='ph-btn';b.append(rd);row.append(p,b);wrap.append(row);});
  wrap.append(el('h3','ph-group','Downloads'));
  const row=(f,cls)=>{const r=el('div','ph-row'+(cls?' '+cls:''));const fid=fileId(f);if(fid)r.id=fid;const p=el('p');p.append(el('b',null,f.label),document.createTextNode(f.desc+(f.size?' ('+f.size+')':'')));r.append(p,dl(base,f,'Download',cls&&'main'));return r;};
  wrap.append(row(m.bundle,'main'));
  let last='';for(const f of m.files){if(f.group!==last){last=f.group;const g=el('p','ph-sub-group',f.group);g.id='f-g-'+({'Passports built from public documents':'public','Passports built from maker test packs':'packs'}[f.group]||'x'+m.files.indexOf(f));wrap.append(g);}wrap.append(row(f));}
  dls.append(wrap);dls.hidden=!!pick;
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
