 
(()=>{
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const paths={about:'<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',knowledge:'<path d="M3 5c3-1 6 0 9 2 3-2 6-3 9-2v14c-3-1-6 0-9 2-3-2-6-3-9-2zM12 7v14"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const icon=(name,icons)=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name]||icons[name]||paths.arrow}</svg>`;
const arrow='<span class="ed-arrow" aria-hidden="true">↗</span>';
const go=(ctx,p,r)=>`href="${ctx.url({cat:ctx.cat,page:p,rep:r||null})}" data-go='${JSON.stringify({cat:ctx.cat,page:p,rep:r||null})}'`;
const link=(ctx,p,label,cls='b2',r)=>`<a class="${cls}" ${go(ctx,p,r)}>${label}<span aria-hidden="true"> →</span></a>`;
const title=(k,h,p)=>`<div class="ed-heading"><p class="eyebrow">${k}</p><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>`;
const image=(src,alt)=>`<img src="${esc(src)}" alt="${esc(alt)}" width="960" height="640" loading="lazy">`;
const knowledge={tex:'/knowledge/category/textiles',bat:'/knowledge/category/batteries'};
const copy={
 tex:{label:'Textiles',headline:'Product facts.<br>Ready for the next handover.',intro:'Research, practical examples and evidence for an industry preparing to make product information travel.',focus:'Composition, identity and the evidence behind a garment.',metric:'22',measure:'checks in our textile readiness model',note:'Our preparation model, ahead of the final textile delegated act.',question:'Where does the evidence become useful?',detail:'Follow a product from the information a brand already holds to a record a buyer, repairer or customer can understand.'},
 bat:{label:'Batteries',headline:'A battery passport.<br>A stronger evidence chain.',intro:'Research, practical examples and evidence for the people building the battery passport ecosystem.',focus:'From model documents to an individual battery’s record.',metric:'18 Feb',measure:'2027 · passport requirements begin',note:'For LMT and EV batteries, and industrial batteries above 2 kWh.',question:'What follows the battery through its life?',detail:'Connect model evidence, item identity and the information different partners need at each handover.'}
};
function accessCard(){return `<div class="ed-access"><span class="access-dot" aria-hidden="true"></span><span>Partner access active</span><button type="button" data-signout>Sign out</button></div>`;}
function routes(ctx){const items=[['about','About','Who we are. How we can work together.'],['reports','Reports','Read the findings and explore the supporting research.'],['regulation','Regulation','Understand the dates, duties and decisions ahead.'],['standards','Standards','Connect identifiers, formats and the evidence behind them.'],['examples','Tests','Run the live tests and inspect the passports they produce.'],['evidence','Evidence','See what we measured and what the results mean.']];
 return `<div class="ed-route-grid">${items.map(([p,h,t])=>`<a class="ed-route" ${go(ctx,p)}><span class="ed-icon">${icon(p,ctx.icons)}</span><h3>${h}</h3><p>${t}</p>${arrow}</a>`).join('')}</div>`;
}
function home(ctx){const k=ctx.category,c=copy[ctx.cat],reports=ctx.reports.filter(r=>!r.soon),latest=reports.at(-1)||reports[0];
 return `<div class="mid ed-home">${accessCard()}<section class="ed-hero"><div><p class="eyebrow">${c.label} / Industry partners</p><h1>${c.headline}</h1><p>${c.intro}</p><div class="actions">${link(ctx,'reports','Read the latest report','b1',latest.id)}${link(ctx,'about','Work with us','b2')}</div></div>${image(k.img,ctx.cat==='tex'?'A garment and its digital product information':'A battery module and its digital product information')}</section>
 <div class="ed-feature-grid"><section class="ed-feature">${title('Latest research',esc(latest.t),'')}<p>${esc(latest.s||c.focus)}</p><div class="ed-feature-foot"><span>${esc(latest.d)}</span>${link(ctx,'reports','Open report','ed-text-link',latest.id)}</div>${reports.length>1?`<div class="ed-previous">${reports.filter(r=>r!==latest).map(r=>link(ctx,'reports',esc(r.t),'ed-text-link',r.id)).join('')}</div>`:''}</section>
 <section class="ed-metric"><p class="eyebrow">${ctx.cat==='tex'?'The preparation model':'The next fixed milestone'}</p><strong>${c.metric}</strong><h2>${c.measure}</h2><p>${c.note}</p>${link(ctx,ctx.cat==='tex'?'evidence':'regulation','See the basis','ed-text-link')}</section></div>
 <section class="ed-explore">${title('Explore the hub','A useful route into every part of the work.','Choose the question you want to answer. The evidence and the next step stay close together.')}${routes(ctx)}</section>
 <section class="ed-panel ed-navy ed-home-journey">${title('One connected ecosystem',c.question,c.detail)}<div class="ed-two"><div><h3>See the record</h3><p>Open a published test passport. Inspect its product scope, values and supporting information.</p>${link(ctx,'examples','Open the tests','ed-text-link')}</div><div><h3>Take the work further</h3><p>Read the wider knowledge, or download the files shared with industry partners.</p><div class="ed-inline-links"><a href="${knowledge[ctx.cat]}">${k.name} Knowledge Hub ↗</a>${link(ctx,'library','File Library','ed-text-link')}</div></div></div></section>
 <section class="ed-panel ed-action"><div><p class="eyebrow">Your next conversation</p><h2>Bring a product. Bring a question.</h2><p>Explore a pilot, a member briefing or a practical integration with our team.</p></div><a class="b1" href="/about#contact" data-contact="${k.name} industry partnership">Talk to us →</a></section></div>`;
}
function all(ctx){return `<div class="mid ed-home"><div class="ed-welcome"><p class="eyebrow">ActivateDigital / For industry</p><h1>Industry Partner hub</h1><p>Where product evidence becomes a shared conversation. Explore the research, inspect the records and help shape the next useful handover.</p></div>${accessCard()}<div class="ed-category-grid">${['tex','bat'].map(c=>{const k=ctx.categories[c],d=copy[c];return `<a class="ed-category" ${go({...ctx,cat:c},'home')}>${image(k.img,c==='tex'?'A textile product and its record':'A battery product and its record')}<div><p class="eyebrow">Industry hub</p><h2>${k.name}</h2><p>${d.focus}</p><span class="ed-text-link">Explore the ${k.name.toLowerCase()} hub →</span></div></a>`;}).join('')}</div><section class="ed-panel ed-two"><div><h2>Research you can inspect.</h2><p>Reports bring the findings together. Evidence pages explain what was measured, while examples let you follow the record itself.</p></div><div><h2>A place to contribute.</h2><p>Bring your industry knowledge, a difficult data handover or a representative product. Useful partnerships start with something concrete.</p><a href="/about#contact" data-contact="Industry partnership">Start a conversation →</a></div></section></div>`;}
function section(ctx,page,p){return `<div class="mid ed-section"><header class="ed-page-head"><p class="eyebrow">${ctx.category.name} / ${esc(ctx.labels[p])}</p><h1>${esc(page.title)}</h1><p>${esc(page.intro)}</p></header><div class="section-body ed-body">${page.body}</div></div><aside class="right ed-aside">${page.contents.length?`<div class="card"><p class="eyebrow">On this page</p><nav aria-label="On this page"><ul class="contents">${page.contents.map(([id,h])=>`<li><a href="#${esc(id)}">${esc(h)}</a></li>`).join('')}</ul></nav></div>`:''}<div class="card"><h2>Keep exploring</h2>${link(ctx,'reports','Read a report','b1')}${link(ctx,'library','File Library','b2')}<a class="ed-text-link" href="/about#contact" data-contact="${ctx.category.name} industry partnership">Discuss this with us →</a></div></aside>`;}
function library(ctx,groups){return `<div class="mid ed-library"><header class="ed-page-head"><p class="eyebrow">${ctx.category.name} / File Library</p><h1>The files behind the findings.</h1><p>Reports, data and supporting material shared with industry partners. Download a complete bundle or choose the file you need.</p></header>${groups.map(([name,description,files])=>files.length?`<section class="ed-panel"><div class="ed-library-heading"><span class="ed-icon">${icon('library',ctx.icons)}</span>${title('File Library',name,description)}</div><div class="ed-files">${files.map(f=>`<a href="${esc(f.href)}" download="${esc(f.file.split('/').pop())}" class="ed-file"><span class="ed-file-type">${esc(f.file.split('.').pop().toUpperCase())}</span><span><strong>${esc(f.label||f.file)}</strong>${f.desc?`<small>${esc(f.desc)}</small>`:''}</span><span class="ed-file-download">Download ↓${f.size?`<small>${esc(f.size)}</small>`:''}</span></a>`).join('')}</div></section>`:'').join('')}</div><aside class="right"><div class="card"><h2>Read it in context</h2><p>Reports connect these files to the findings, methods and limits.</p>${link(ctx,'reports','Open the report','b1')}${link(ctx,'evidence','Explore the evidence','b2')}</div></aside>`;}
function shortDate(value){const d=new Date(value);return Number.isNaN(+d)?String(value):[String(d.getUTCDate()).padStart(2,'0'),String(d.getUTCMonth()+1).padStart(2,'0'),String(d.getUTCFullYear()).slice(-2)].join('/');}
const reportImages={
 tex:{src:'/assets/partner-shell/textile-briefing-shirts.webp',alt:'Illustrative folded shirts with product identity tags',width:960,height:536},
 bat:{src:'/assets/partner-shell/battery-briefing-module.webp',alt:'Illustration of an industrial battery module with prismatic cells',width:960,height:960},
 texreport2:{src:'/assets/partner-shell/textile-report2-hero.webp',alt:'Scattered labels and codes resolving into one passport.',width:960,height:640},
 briefing2:{src:'/assets/partner-shell/battery-living-identity.webp',alt:'Illustration of a battery enclosure with a subtle lifecycle arc',width:960,height:960}
};
const PASSPORT='https://dppcode.org/p/08719076064756/21/DEMO-SAMPLE-A-0002';
const realPassport={
 did:{src:'/assets/partner-shell/real-passport-top.webp',alt:'Phone view of the published test battery passport on DPPcode.org: the demonstration notice, identity block, edition v2 and QR code',width:860,height:1934},
 later:{src:'/assets/partner-shell/real-passport-restricted.webp',alt:'Phone view of the same published passport: the Lifecycle and Condition card, where capacity fade reads Restricted, available on request',width:860,height:928}
};
function realPassportFigure(shot){const f=document.createElement('figure');f.className='real-passport';
 f.innerHTML=`<a href="${PASSPORT}" target="_blank" rel="noopener" aria-label="Open the published test passport on DPPcode.org, opens in a new tab"><span class="real-passport-phone"><img src="${shot.src}" alt="${shot.alt}" width="${shot.width}" height="${shot.height}" loading="lazy" decoding="async"></span></a>`;return f;}
const reportSymbols={
 bind:'<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="13" width="7" height="7" rx="1"/><path d="M10 7h7v6M7 11v6h7"/>',
 resolve:'<path d="M4 5h16M4 12h16M4 19h16"/><circle cx="8" cy="5" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="19" r="2"/>',
 history:'<path d="M4 8a8 8 0 1 1-1 7M4 3v5h5M12 7v5l3 2"/>',
 record:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
 reading:'<path d="M3 18h18M4 14l5-5 4 3 6-8"/><circle cx="9" cy="9" r="1"/><circle cx="13" cy="12" r="1"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4M12 17h.01"/>',
 shield:'<path d="M12 3 4 6v5c0 5 5 8 8 10 3-2 8-5 8-10V6zM9 12l2 2 4-4"/>'
};
function reportSymbol(name){const span=document.createElement('span');span.className='report-symbol';span.setAttribute('aria-hidden','true');span.innerHTML=`<svg viewBox="0 0 24 24" focusable="false">${reportSymbols[name]||reportSymbols.record}</svg>`;return span;}
function illustrateHeader(header,key){
 const asset=reportImages[key],copy=document.createElement('div');copy.className='briefing-heading';
 while(header.firstChild)copy.append(header.firstChild);
 const figure=document.createElement('figure');figure.className='briefing-visual';
 figure.innerHTML=`<img src="${asset.src}" alt="${asset.alt}" width="${asset.width}" height="${asset.height}" decoding="async">`;
 header.classList.add('briefing-header-visual');header.dataset.visual=key;header.append(copy,figure);
}
function illustrateReport(root){
 const article=root.querySelector('#briefing-2:not([hidden]) .ph-article');
 if(article){
  for(const section of article.querySelectorAll('.briefing-section')){
   const h=section.querySelector('h2'),t=h?.textContent||'';
   const name=/model works/.test(t)?'resolve':/reading|checking|did/.test(t)?'reading':/previous|past|time|next/.test(t)?'history':/access/.test(t)?'shield':'record';
   if(h)h.prepend(reportSymbol(name));
   const shot=/^What we did/.test(t.trim())?realPassport.did:/later reading/.test(t)?realPassport.later:null;
   if(shot&&!section.querySelector('.real-passport'))section.append(realPassportFigure(shot));
  }
  const model=[...article.querySelectorAll('.ph-nums')].find(n=>n.textContent.includes('01 / Bind'));
  if(model){model.classList.add('report-model-flow');[...model.children].forEach((n,i)=>n.prepend(reportSymbol(['bind','resolve','shield'][i])));}
  const cases=[...article.querySelectorAll('.ph-whatbox')].find(n=>n.textContent.includes('Three conditions, three different outcomes'));
  if(cases){cases.classList.add('report-lifecycle');[...cases.querySelectorAll('li')].forEach((li,i)=>li.prepend(reportSymbol(['record','reading','question'][i])));}
 }
 root.querySelectorAll('#document .ph-learned>div').forEach((card,i)=>card.prepend(reportSymbol(['reading','bind','history','resolve'][i])));
 root.querySelectorAll('#document .ph-steps').forEach(steps=>steps.classList.add('report-action-steps'));
 root.querySelectorAll('.brief-page>.tb-h:not(h1)').forEach((h,i)=>h.prepend(reportSymbol(['bind','resolve','record','shield'][i%4])));
 root.querySelectorAll('.tb-steps ol>li').forEach((step,i)=>step.prepend(reportSymbol(['bind','resolve','shield'][i%3])));
}
function report(ctx,m){const root=document.querySelector('.pa .rv');if(!root)return;
 root.dataset.category=ctx.cat;
 root.querySelectorAll('#float a[href*="/knowledge/category/"]').forEach(a=>(a.closest('.ph-tipwrap')||a).remove());
 root.querySelectorAll('.tb-strip').forEach(n=>n.remove());
 root.querySelectorAll('.paper-body,.brief-page').forEach(host=>{
  const h=host.querySelector(':scope > h1,:scope > .ph-article > h1');if(!h||h.closest('.briefing-header'))return;
  const first=h.parentElement,previous=h.previousElementSibling;
  const article=(m.articles||[]).find(a=>a.key===h.closest('.ph-article')?.id);
  const date=article?.date||(previous?.matches('.page-part,.tb-eyebrow')?previous.textContent:m.dateLine);
  if(previous?.matches('.page-part,.tb-eyebrow'))previous.remove();
  const header=document.createElement('header');header.className='briefing-header';
  header.innerHTML=`<p class="eyebrow">${ctx.cat==='tex'?'Textile':'Battery'} report</p>`;
  first.insertBefore(header,h);header.append(h);
  const meta=document.createElement('p');meta.className='briefing-date';meta.textContent=String(date||'').replace(/^Partner briefing\s*[·|]\s*/i,'');header.append(meta);
  if(article?.research){header.dataset.visual='research';}else if(article?.key==='textile-report2'){header.dataset.visual='textile-report2';}else illustrateHeader(header,article?.key==='briefing2'?'briefing2':ctx.cat);
 });
 
 root.querySelectorAll('.ph-research').forEach(article=>{
  
  article.querySelectorAll('figure').forEach(figure=>{
   const next=figure.nextElementSibling;
   if(next?.tagName==='P'&&/^Figure \d+\./.test(next.textContent.trim())){
    let caption=figure.querySelector('figcaption');
    if(!caption){caption=document.createElement('figcaption');figure.append(caption);}
    
    caption.replaceChildren(next);
   }
  });
  article.querySelectorAll('.ph-tw').forEach(w=>{
   if(w.querySelectorAll('thead tr:first-child th').length>=8)w.classList.add('research-wide-table');
  });
  
  const NUM=/^[\u2212+\-]?[\d.,]+(e[\u2212+\-]?\d+)?%?$/i;
  article.querySelectorAll('td,th').forEach(cell=>{
   if(cell.tagName==='TD'&&NUM.test(cell.textContent.trim())){cell.classList.add('num');return;}
   const walker=document.createTreeWalker(cell,NodeFilter.SHOW_TEXT);const texts=[];for(let n=walker.nextNode();n;n=walker.nextNode())texts.push(n);
   texts.forEach(t=>{
    if(!/[^\s]{13,}/.test(t.data)||!/[_/]/.test(t.data))return;
    const frag=document.createDocumentFragment();
    t.data.split(/(?<=[_/])/).forEach((part,i)=>{if(i)frag.append(document.createElement('wbr'));frag.append(part);});
    t.replaceWith(frag);
   });
  });
  const keepWithNext=()=>article.querySelectorAll('h2,h3,h4,h5,h6').forEach(h=>{
   
   
   const next=h.nextElementSibling;
   if(!next||!next.matches('.ph-tw,figure')||h.parentElement.matches('.research-keep'))return;
   const g=document.createElement('div');g.className='research-keep';
   if(next.classList.contains('research-wide-table')){next.classList.remove('research-wide-table');g.classList.add('research-wide-table');}
   
   h.before(g);g.append(h,next);
  });
  const start=article.querySelector(':scope > [data-report-part="research"]');if(!start){keepWithNext();return;}
  const paper=document.createElement('section');paper.className='ph-report report-reading research-paper';
  start.before(paper);
  const tail=[];for(let n=start;n;n=n.nextElementSibling)tail.push(n);
  const title=document.createElement('div');title.className='ph-rtitle';
  const kicker=document.createElement('p');kicker.className='page-part';kicker.textContent='Research report';
  title.append(kicker,start);paper.append(title);
  for(const node of tail.slice(1)){
   if(/^H[2-5]$/.test(node.tagName)&&!node.dataset.reportPart){const h=document.createElement('h'+(Number(node.tagName[1])+1));h.id=node.id;h.className=node.className;while(node.firstChild)h.append(node.firstChild);node.replaceWith(h);paper.append(h);}
   else paper.append(node);
  }
  keepWithNext();
 });
 root.querySelectorAll('.paper-body').forEach(host=>{
  const ps=[...host.querySelectorAll(':scope > .ph-stand')];if(ps.length>1){const intro=document.createElement('div');intro.className='briefing-intro';ps[0].before(intro);ps.forEach(p=>intro.append(p));}
 });
 const menu=root.querySelector('.presentation-menu');if(menu){
  const base=ctx.cat==='bat'?'26 October 2026':'27 October 2026';
  const publications=[{id:ctx.category.reports[0].id,d:base},...ctx.reports.filter(r=>r.article)];
  menu.innerHTML=`<summary>Reports <span aria-hidden="true">⌄</span></summary><div class="briefing-menu">${publications.map(r=>`<a ${go(ctx,'reports',r.id)}>Report ${esc(shortDate(r.d))}</a>`).join('')}</div>`;
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
 }
 root.querySelectorAll('.ph-fcard > strong').forEach(n=>n.textContent='In this report');
 root.querySelectorAll('.tb-nav > p').forEach(n=>n.textContent='Contents');
 root.querySelectorAll('.ph-fcard .ph-counts').forEach(n=>n.textContent='Report · research · supporting files');
 const article=root.querySelector('#briefing-2:not([hidden]) .ph-article');
 if(article){
  const nav=root.querySelector('.tb-nav'),headings=[...article.querySelectorAll(':scope > h2')];
  headings.forEach((h,i)=>h.id='briefing-section-'+(i+1));
  if(nav){nav.hidden=false;nav.innerHTML='<p>Contents</p><ol>'+headings.map((h,i)=>`<li><a href="#${h.id}"><span>${i+1}</span>${esc(h.textContent)}</a></li>`).join('')+'</ol>';}
  const description=root.querySelector('.ph-fcard > p');if(description)description.textContent='The current report, its worked examples and supporting checks.';
  root.querySelectorAll('.ph-fcard .ph-counts').forEach(n=>n.textContent='Report · worked examples · checks');
  const introduction=article.querySelector(':scope > .briefing-header + p');
  const changes=article.querySelector(':scope > .ph-whatbox');
  if(introduction&&changes&&(!headings[0]||(changes.compareDocumentPosition(headings[0])&Node.DOCUMENT_POSITION_FOLLOWING))){const lead=document.createElement('div');lead.className='briefing-lead-grid';introduction.before(lead);lead.append(introduction,changes);}
  let unit;
  for(const child of [...article.children]){
   if(child.matches('h2')){unit=document.createElement('section');unit.className='briefing-section';child.before(unit);unit.append(child);}
   else if(unit)unit.append(child);
  }
 }
 root.querySelectorAll('.ph-report').forEach(section=>{section.classList.add('report-reading');});
 illustrateReport(root);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),target=document.getElementById(id);if(target){for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;}
});
window.PartnerDesign={home,all,section,library,report,icon,paths};
})();
