
(function(){
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

   
   
  var CLS_LABEL={reg:'Regulation',dir:'Directive',std:'Standard',meth:'Methodology',ver:'Verification source',fw:'Framework context'};
  var REG_SOURCES={
    gs1:         {title:'GS1 General Specifications', code:'GS1 standard',                 cls:'std', url:'https://ref.gs1.org/standards/genspecs/'},
    espr:        {title:'ESPR',                         code:'Regulation (EU) 2024/1781',       cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2024/1781/oj'},
    textile:     {title:'EU Textile Regulation',        code:'Regulation (EU) No 1007/2011',    cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2011/1007/oj'},
    reach:       {title:'REACH, Article 33',            code:'Regulation (EC) No 1907/2006',    cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2006/1907/oj'},
    echa_cand:   {title:'ECHA Candidate List',          code:'Substances of very high concern', cls:'ver', url:'https://echa.europa.eu/candidate-list-table'},
    echa_scip:   {title:'ECHA SCIP',                     code:'Article notifications',           cls:'ver', url:'https://echa.europa.eu/scip'},
    gpsr:        {title:'GPSR',                          code:'Regulation (EU) 2023/988',        cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2023/988/oj'},
    wfd:         {title:'Waste Framework Directive',     code:'Directive 2008/98/EC, Art. 9(1)(i)',cls:'dir',url:'https://eur-lex.europa.eu/eli/dir/2008/98/oj'},
    textile_epr: {title:'Textile EPR',                  code:'Directive (EU) 2025/1892',        cls:'dir', url:'https://eur-lex.europa.eu/eli/dir/2025/1892/oj'},
    cn_taric:    {title:'Combined Nomenclature and TARIC',code:'European Commission',            cls:'meth',url:'https://taxation-customs.ec.europa.eu/customs-4/calculation-customs-duties/customs-tariff/combined-nomenclature_en'},
    ucc:         {title:'Union Customs Code',            code:'Regulation (EU) No 952/2013',     cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2013/952/oj'},
    eori:        {title:'EORI (European Commission)',    code:'Economic operator registration',  cls:'fw',  url:'https://taxation-customs.ec.europa.eu/customs-4/customs-procedures-import-and-export/customs-procedures/economic-operators-registration-and-identification-number-eori_en'},
    iso3758:     {title:'ISO 3758:2023',                 code:'Textile care labelling',          cls:'std', url:'https://www.iso.org/standard/74401.html'},
    fr_env:      {title:'French environmental display',  code:'Décret n° 2025-957',              cls:'meth',url:'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052212871'},
    ecolabel:    {title:'EU Ecolabel for textiles',      code:'Decision 2014/350/EU',            cls:'meth',url:'https://eur-lex.europa.eu/eli/dec/2014/350/oj'},
    ppe:         {title:'PPE Regulation',                code:'Regulation (EU) 2016/425',        cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2016/425/oj'},
    toys_dir:    {title:'Toy Safety Directive',          code:'Directive 2009/48/EC, current',   cls:'dir', url:'https://eur-lex.europa.eu/eli/dir/2009/48/oj'},
    toys_reg:    {title:'Toy Safety Regulation',         code:'Regulation (EU) 2025/2509, from 1 Aug 2030',cls:'reg',url:'https://eur-lex.europa.eu/eli/reg/2025/2509/oj'},
    mdr:         {title:'Medical Devices Regulation',    code:'Regulation (EU) 2017/745',        cls:'reg', url:'https://eur-lex.europa.eu/eli/reg/2017/745/oj'},
    emc:         {title:'EMC Directive',                 code:'Directive 2014/30/EU',            cls:'dir', url:'https://eur-lex.europa.eu/eli/dir/2014/30/oj'},
    red:         {title:'Radio Equipment Directive',     code:'Directive 2014/53/EU',            cls:'dir', url:'https://eur-lex.europa.eu/eli/dir/2014/53/oj'},
    rohs:        {title:'RoHS Directive',                code:'Directive 2011/65/EU',            cls:'dir', url:'https://eur-lex.europa.eu/eli/dir/2011/65/oj'},
    oekotex:     {title:'OEKO-TEX Label Check',          code:'Voluntary certification register',cls:'ver', url:'https://www.oeko-tex.com/en/label-check/'}
  };
  var CTX_CLS={'DPP framework context':'fw','Framework context':'fw','Methodology context':'meth'};
  function srcLink(ref){
    var id=(typeof ref==='string')?ref:ref.id, s=REG_SOURCES[id]; if(!s)return '';
    var ctx=(typeof ref==='object'&&ref.ctx)?ref.ctx:null;
    var clsKey=ctx?(CTX_CLS[ctx]||s.cls):s.cls;
    var label=ctx?ctx:CLS_LABEL[s.cls];
    return '<a class="ab-src" href="'+s.url+'" target="_blank" rel="noopener noreferrer"><span class="cls cls-'+clsKey+'">'+esc(label)+'</span><span>'+esc(s.title)+' <span class="code">'+esc(s.code)+'</span></span><span class="xa" aria-hidden="true">'+
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17L17 7M9 7h8v8"/></svg></span></a>';
  }


   
  var ATTRS=[
    {n:1,name:'Product identifier (GTIN)',m:['read','verified'],mean:'The product global trade number. Read from your store barcode field and checked for a valid GS1 structure.',ev:'Structured fact',reg:'ESPR unique product identifier',sources:[{id:'espr',ctx:'Framework context'}],assume:'Nothing. It is read and checked.',unc:'We never invent one. If it is missing, malformed, or actually a SKU, the record says so rather than guess.'},
    {n:2,name:'Product name and model',m:['read'],mean:'Read from your own product title.',ev:'Structured fact',reg:'',sources:[],assume:'The title is the name.',unc:'Refuses only if absent.'},
    {n:3,name:'Brand and manufacturer',m:['declared','verified'],mean:'The legal entity behind the product, confirmed against public company and VAT registers.',ev:'Declared, corroborated',reg:'GPSR, Regulation (EU) 2023/988',sources:['gpsr',{id:'espr',ctx:'DPP framework context'}],assume:'You know your own legal entity. A trading name is not a legal entity, and the record says so.',unc:'The store shop name is used to show you your own company to confirm, never as the answer itself.'},
    {n:4,name:'Economic operator (EORI)',m:['declared','verified'],mean:'The customs identity, attested and bound to a real entity.',ev:'Declared, verified',reg:'Union Customs Code; EORI (European Commission). A customs identity, distinct from general product identity.',sources:['ucc','eori',{id:'espr',ctx:'Framework context'}],assume:'Nothing about its shape.',unc:'Never constructed from a VAT or company number. The formats look alike and are not.'},
    {n:5,name:'Commodity code (HS and TARIC)',m:['verified'],mean:'A tariff classification offered from the official nomenclature and checked. The declaration stays yours.',ev:'Offered and checked',reg:'Combined Nomenclature and TARIC',sources:['cn_taric'],assume:'Nothing. Getting this wrong is a customs matter, so it is offered, not concluded.',unc:'The classification is checked against the fetched nomenclature. The final declaration remains the merchant’s own.'},
    {n:6,name:'Fibre composition',m:['read'],dep:'keystone',mean:'What the product is made of, read from your own data and label. Nine other attributes stand on this one.',ev:'Read and parsed',reg:'EU Textile Regulation (EU) No 1007/2011',sources:['textile'],assume:'A composition is a percentage of fibre mass. Trims and interlinings are not in it.',unc:'When two direct sources materially disagree, the state is conflicted and neither source is discarded.'},
    {n:7,name:'Recycled content',m:['declared'],mean:'Recycled share by fibre mass, from your declaration and any recycled qualifiers already on the composition.',ev:'Declared',reg:'No universal statutory basis. An input to the French environmental display method where it applies.',sources:[{id:'fr_env',ctx:'Methodology context'}],assume:'The denominator is fibre mass.',unc:'Silence is never read as zero. No recycled claim is not a finding of nought.'},
    {n:8,name:'Country of origin',m:['read','declared'],mean:'Where it was made, from your store origin field or a making verb statement in your own description.',ev:'Structured or declared',reg:'',sources:[],assume:'A country counts only when a making verb introduces it. Inspired by a place is not an origin.',unc:'The record notes which route established it, because they are different kinds of evidence. This is a read value, not a legal customs-origin determination.'},
    {n:9,name:'Product weight',m:['read'],mean:'Read from your store and normalised to consistent units.',ev:'Structured fact',reg:'No universal statutory basis. An input to the French environmental display method where it applies.',sources:[{id:'fr_env',ctx:'Methodology context'}],assume:'Nothing.',unc:'Zero is not a weight, and no weight recorded does not mean the product weighs nothing. They are different facts.'},
    {n:10,name:'Conformity status',m:['derived'],mean:'Which conformity regime applies, decided from product character before any document is requested.',ev:'Decided from rules',reg:'PPE, Toy Safety, Medical Devices, EMC, Radio Equipment and RoHS, each when it applies.',sources:['ppe','toys_dir','toys_reg','mdr','emc','red','rohs'],assume:'Nothing from the product type alone.',unc:'A regime is proposed from character. Only you confirm it. Getting this wrong could tell someone their PPE needs no declaration.'},
    {n:11,name:'Carbon footprint',m:['modelled'],mean:'A governed regulatory calculator output over your declared inputs. Modelled, never measured.',ev:'Modelled result',reg:'French environmental display (governed method). Mandatory only where the French scheme applies, otherwise modelled for information.',sources:['fr_env'],assume:'The model is theirs. We send the query and record the reply as given.',unc:'A stored figure is withheld once its inputs change. Their model is theirs to re-run.'},
    {n:12,name:'Water impact',m:['modelled'],mean:'The same governed calculator water result over your declared inputs.',ev:'Modelled result',reg:'French environmental display (governed method). Modelled, not metered.',sources:['fr_env'],assume:'Modelled over declared inputs, not metered.',unc:'Where a product type has no governed mapping, we say the calculator does not cover it.'},
    {n:13,name:'Durability',m:['modelled'],mean:'A regulatory durability coefficient, alongside a clearly labelled physical construct. The two are kept separate.',ev:'Modelled result',reg:'French environmental display; EU Ecolabel Decision 2014/350/EU for the physical construct.',sources:['fr_env','ecolabel',{id:'espr',ctx:'Framework context'}],assume:'The two constructs measure different things and are shown as two.',unc:'The physical construct rests on a published surface area proxy that is open to disagreement.'},
    {n:14,name:'Microfibre shedding',m:['modelled'],mean:'A semi-quantitative impact score, expressed in impact points. It is not milligrams or measured emissions.',ev:'Modelled result',reg:'French environmental display; Décret n° 2025-957.',sources:['fr_env'],assume:'It is an index, and the record states what it is not equivalent to.',unc:'Reported per wear, so it depends on the durability figure as well as composition and weight.'},
    {n:15,name:'Production facilities',m:['declared'],mean:'Named by you, then matched where possible against a public supply hub register.',ev:'Declared and looked up',reg:'ESPR Annex III provides DPP framework context. The public supply hub lookup is a verification source, not a legal basis, and there is no universal facility-ID obligation absent the relevant delegated act.',sources:[{id:'espr',ctx:'DPP framework context'}],assume:'A factory name is not an identifier. Two factories can share a name.',unc:'We cannot verify a match is the facility you meant, so completeness stays partial rather than rising on a well formed answer.'},
    {n:16,name:'Substances of concern',m:['declared'],mean:'Your supplier’s own statement, kept verbatim, because the wording of a declaration is the evidence.',ev:'Supplier declared',reg:'REACH Art. 33, Regulation (EC) No 1907/2006',sources:['reach','echa_cand'],assume:'A declaration is a declaration. It is never presented as a test report.',unc:'ActivateDigital can draft the statutory request as a document, a projection that touches no network.'},
    {n:17,name:'Recyclability route',m:['derived'],mean:'An indicative end of life route, labelled provisional.',ev:'Derived, provisional',reg:'',sources:[],noTag:'No basis',noSrc:'No specific regulatory basis for ActivateDigital’s provisional route. It is provisional by design, with no jurisdiction and no citation, and the record says so on the row.',assume:'The thresholds behind it carry no jurisdiction and no citation, and the record says so on the row.',unc:'Small changes in input can swing the route. That is a property of the rule, and the reason it is provisional.'},
    {n:18,name:'SCIP reference',m:['declared'],mean:'The ECHA reference for a substance of concern notification, checked for shape only.',ev:'Declared',reg:'Waste Framework Directive 2008/98/EC, Art. 9(1)(i)',sources:['wfd','echa_scip'],assume:'A valid shape proves shape. It says nothing about whether a dossier exists or covers this article.',unc:'If what is in the garment is unknown, the obligation cannot be decided. Calling it not applicable to be tidy would be the most dangerous shortcut here.'},
    {n:19,name:'Repair and care routes',m:['declared'],mean:'The routes you offer: repair, spares, warranty, take-back, care. Each URL is fetched and recorded as it actually was.',ev:'Declared and checked',reg:'ESPR provides future product-information framework context. No current statutory basis makes each repair route mandatory.',sources:[{id:'espr',ctx:'Framework context'}],assume:'Declared is not the same as checked, and the row says which.',unc:'We never publish a URL that was not reachable when we looked, and never synthesise one.'},
    {n:20,name:'Care instructions',m:['read'],mean:'From your care field, or a care label written out in your own description.',ev:'Read',reg:'ISO 3758:2023, a standard, not a regulation.',sources:['iso3758'],assume:'A description is a label only when it covers enough of the care dimensions.',unc:'The symbols are a licensed standard, so the instruction is established and the symbol is not.'},
    {n:21,name:'Safety certificates',m:['declared','verified'],mean:'Certificate numbers checked against the scheme’s own register, read exactly as written.',ev:'Verified against scheme',reg:'Voluntary certification, for example OEKO-TEX. Not legislation.',sources:['oekotex'],assume:'There is no legal requirement to hold one.',unc:'No voluntary certificate is not a compliance failure. ActivateDigital keeps voluntary schemes separate from applicable mandatory conformity duties.'},
    {n:22,name:'EPR registration',m:['declared','verified'],mean:'The producer responsibility registration for a market. There is no EU wide number, and textiles and packaging are different schemes.',ev:'Declared and register lookup',reg:'Textile EPR, Directive (EU) 2025/1892, plus the national producer register where a market is established.',sources:['textile_epr'],assume:'Attaching one scheme number to another is the classic error, and ActivateDigital refuses it.',unc:'We never infer markets. A market not established resolves to unknown, never a guessed duty that could cost a real fine.'}
  ];
  var METHOD_LABELS={read:'Read',verified:'Verified',declared:'Declared',derived:'Derived',modelled:'Modelled'};
  (function(){
    var list=document.getElementById('abAttrs'),filtersEl=document.getElementById('abAttrFilters'),jump=document.getElementById('abAttrJump'),countEl=document.getElementById('abAttrCount');
    if(!list)return; var activeMethod='all',term='';
    var METHODS=['all','read','verified','derived','modelled','declared'];
    filtersEl.innerHTML=METHODS.map(function(m){return '<button class="ab-fchip'+(m==='all'?' on':'')+'" data-m="'+m+'">'+(m==='all'?'All':METHOD_LABELS[m])+'</button>';}).join('');
    function srcHay(a){return (a.sources||[]).map(function(ref){var s=REG_SOURCES[(typeof ref==='string')?ref:ref.id];return s?(s.title+' '+s.code):'';}).join(' ');}
    function matches(a){if(activeMethod!=='all'&&a.m.indexOf(activeMethod)<0)return false;if(term){var hay=(a.n+' '+a.name+' '+a.mean+' '+a.reg+' '+a.ev+' '+a.m.join(' ')+' '+srcHay(a)).toLowerCase();if(hay.indexOf(term)<0)return false;}return true;}
    function methodTags(a){return '<span class="ab-methods">'+a.m.map(function(k){return '<span class="ab-mtag badge-'+k+'">'+METHOD_LABELS[k]+'</span>';}).join('')+'</span>';}
    function sourcesBlock(a){
      if(a.sources&&a.sources.length){
        return '<div class="ab-srcs"><div class="sl">'+(a.sources.length>1?'Official sources':'Official source')+'</div><div class="ab-srclist">'+a.sources.map(srcLink).join('')+'</div></div>';
      }
      var tag=a.noTag||'No specific instrument';
      var msg=a.noSrc||'No specific legal instrument governs this field. ActivateDigital says so rather than inventing one.';
      return '<div class="ab-nosrc"><span class="ns">'+esc(tag)+'</span><span>'+esc(msg)+'</span></div>';
    }
    function row(a){var dep=a.dep?' <span class="dep">keystone</span>':'';var regHtml=!a.reg?'<span style="color:var(--ab-ink-faint)">No specific instrument</span>':esc(a.reg);
      return '<div class="ab-attr" id="attr-'+a.n+'"><button class="ab-attr-btn" id="ab-btn-'+a.n+'" aria-expanded="false" aria-controls="ap-'+a.n+'"><span class="num">'+(a.n<10?'0':'')+a.n+'</span><span class="nm">'+esc(a.name)+dep+'</span><span class="rt">'+methodTags(a)+'<span class="chev"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></span></span></button><div class="ab-attr-panel" id="ap-'+a.n+'" role="region" aria-labelledby="ab-btn-'+a.n+'"><div class="ab-attr-inner"><div class="ab-attr-mean">'+a.mean+'</div><div class="ab-attr-rows"><div class="ab-attr-row"><div class="rk">Evidence</div><div class="rv">'+esc(a.ev)+'</div></div><div class="ab-attr-row"><div class="rk">Regulatory basis</div><div class="rv">'+regHtml+'</div></div><div class="ab-attr-row"><div class="rk">What we assume</div><div class="rv">'+a.assume+'</div></div><div class="ab-attr-row"><div class="rk">How uncertainty is handled</div><div class="rv">'+a.unc+'</div></div>'+sourcesBlock(a)+'</div></div></div></div>';}
    function draw(){var rows=ATTRS.filter(matches);list.innerHTML=rows.length?rows.map(row).join(''):'<div class="ab-attr-empty">No attribute matches. Try a fibre, a regulation, or a number.</div>';countEl.textContent=rows.length===22?'Showing all 22 attributes':('Showing '+rows.length+' of 22');
      list.querySelectorAll('.ab-attr-btn').forEach(function(btn){btn.addEventListener('click',function(){var open=btn.getAttribute('aria-expanded')==='true',panel=document.getElementById(btn.getAttribute('aria-controls'));btn.setAttribute('aria-expanded',open?'false':'true');if(panel)panel.style.maxHeight=open?'0px':(panel.scrollHeight+40)+'px';});});}
    filtersEl.querySelectorAll('.ab-fchip').forEach(function(c){c.addEventListener('click',function(){filtersEl.querySelectorAll('.ab-fchip').forEach(function(x){x.classList.remove('on');});c.classList.add('on');activeMethod=c.getAttribute('data-m');draw();});});
    if(jump)jump.addEventListener('input',function(){term=jump.value.trim().toLowerCase();draw();});
    document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==jump&&!/input|textarea/i.test((document.activeElement||{}).tagName||'')){e.preventDefault();jump&&jump.focus();}});
    draw();
  })();

   
  (function(){
    var SERVER_API=(window.SERVER_API||(window.AD_API_BASE || ""));
    var CONTACT_EMAIL=['hi','activatedigital.ai'].join('@');
    var form=document.getElementById('abFormEl'), wrap=document.getElementById('abForm'); if(!form||!wrap)return;
    var INTEREST='Just saying hi', sending=false;
    document.querySelectorAll('#abChips .ab-chip').forEach(function(c){c.addEventListener('click',function(){document.querySelectorAll('#abChips .ab-chip').forEach(function(x){x.classList.remove('on');});c.classList.add('on');INTEREST=c.getAttribute('data-v');});});
    document.querySelectorAll('[data-reason]').forEach(function(a){a.addEventListener('click',function(){var want=a.getAttribute('data-reason');document.querySelectorAll('#abChips .ab-chip').forEach(function(x){var on=x.getAttribute('data-v')===want;x.classList.toggle('on',on);if(on)INTEREST=want;});});});
    function bad(fid,iid,on){var el=document.getElementById(fid);if(el)el.classList.toggle('bad',on);var inp=document.getElementById(iid);if(inp)inp.setAttribute('aria-invalid',on?'true':'false');}
    var fb=document.getElementById('abFallback');
    function mailtoHref(name,email,msg){
      var subj='ActivateDigital enquiry: '+INTEREST;
      var body=['Interest: '+INTEREST,'Name: '+name,'Email: '+email,'','Message:',msg].join('\n');
      return 'mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    }
    function showFallback(name,email,msg){
      if(!fb)return;
      fb.innerHTML='We could not send your message just now, so nothing was sent. Send it to us directly: <a href="'+mailtoHref(name,email,msg)+'">email '+CONTACT_EMAIL+'</a>.';
      fb.hidden=false;
    }
    function submit(){
      if(sending)return;
      var name=(document.getElementById('abIn-name').value||'').trim(),
          email=(document.getElementById('abIn-email').value||'').trim(),
          msg=(document.getElementById('abIn-msg').value||'').trim(),
          okE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      bad('abF-name','abIn-name',!name);bad('abF-email','abIn-email',!okE);bad('abF-msg','abIn-msg',!msg);
      if(!name||!okE||!msg){var first=document.querySelector('#abFormEl .ab-fld.bad input,#abFormEl .ab-fld.bad textarea');if(first)first.focus();return;}
      if(fb){fb.hidden=true;fb.textContent='';}
      sending=true; wrap.classList.add('sending');
      var payload=JSON.stringify({email:email,name:name,interest:INTEREST,message:msg,src:'about_contact',ua:navigator.userAgent});
      var done=function(ok){
        sending=false; wrap.classList.remove('sending');
        if(ok){wrap.classList.add('sent');var t=document.getElementById('abThanks');if(t&&t.focus){t.setAttribute('tabindex','-1');t.focus();}}
        else{showFallback(name,email,msg);}
      };
      var ctl, to; try{ctl=new AbortController(); to=setTimeout(function(){try{ctl.abort();}catch(e){}},12000);}catch(e){}
      done(false);
    }
    form.addEventListener('submit',function(e){e.preventDefault();submit();});
  })();

   
  (function(){
    var hero=document.getElementById('abHeroVis'); if(!hero)return;
    var st=hero.querySelector('.st-c'), outs=[].slice.call(hero.querySelectorAll('.ab2-outs li'));
    function run(){
      hero.classList.add('play');
      if(RM){if(st){st.textContent=st.getAttribute('data-res');st.classList.add('done');}outs.forEach(function(o){o.classList.add('lit');});return;}
      setTimeout(function(){if(st){st.textContent=st.getAttribute('data-res');st.classList.add('done');}},2200);
      var i=0;setTimeout(function tick(){outs.forEach(function(o,k){o.classList.toggle('lit',k===i);});i=(i+1)%outs.length;setTimeout(tick,1400);},2600);
    }
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();io.disconnect();}},{threshold:.2});io.observe(hero);}else{run();}
  })();

   
  (function(){
    var els=[].slice.call(document.querySelectorAll('.ab2 [data-count]')); if(!els.length||RM||!('IntersectionObserver' in window))return;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
      var el=e.target,to=+el.getAttribute('data-count'),t0=null;
      function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}
      el.textContent='0';requestAnimationFrame(step);});},{threshold:.6});
    els.forEach(function(el){io.observe(el);});
  })();

   
  (function(){
    var tl=document.getElementById('abTimeline'); if(!tl)return;
    function fill(){tl.style.setProperty('--tl','100%');}
    if(RM||!('IntersectionObserver' in window)){fill();return;}
    var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){fill();io.disconnect();}},{threshold:.3});io.observe(tl);
  })();

   
  (function(){
    var box=document.getElementById('abSteps'); if(!box)return;
    var li=[].slice.call(box.children), i=0, timer=null;
    function on(k){li.forEach(function(x,j){x.classList.toggle('on',j===k);});i=k;}
    function play(){if(RM)return;stop();timer=setInterval(function(){on((i+1)%li.length);},2600);}
    function stop(){if(timer){clearInterval(timer);timer=null;}}
    li.forEach(function(x,k){x.tabIndex=0;x.addEventListener('mouseenter',function(){stop();on(k);});x.addEventListener('focus',function(){stop();on(k);});});
    box.addEventListener('mouseleave',play);
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){es[0].isIntersecting?play():stop();},{threshold:.3}).observe(box);}
  })();

   
  (function(){
    var orbit=document.getElementById('abOrbit'), out=document.getElementById('abOutDetail'); if(!orbit||!out)return;
    var nodes=[].slice.call(orbit.querySelectorAll('.ab2-node'));
    nodes.forEach(function(n){n.setAttribute('aria-pressed',n.classList.contains('on')?'true':'false');n.addEventListener('click',function(){
      nodes.forEach(function(x){x.classList.toggle('on',x===n);x.setAttribute('aria-pressed',x===n?'true':'false');});
      out.innerHTML='<b>'+esc(n.getAttribute('data-t'))+'</b><span>'+esc(n.getAttribute('data-d'))+'</span>';});});
  })();

   
  (function(){
    var box=document.getElementById('abValue'); if(!box)return;
    var v=document.getElementById('abValueV'), verdict=document.getElementById('abVerdict');
    var S={found:{v:'80% wool · 20% nylon',h:'<b class="st st-c">Conflicted · both kept</b> The two sources disagree, so nothing is silently picked and nothing is published until it resolves.'},
           resolved:{v:'78% recycled wool · 22% polyamide',h:'<b class="st st-r">Resolved</b> The supplier declaration is dated and backed by a certificate, so it is the basis. The store label is kept as evidence of what was on sale.'}};
    [].slice.call(box.querySelectorAll('.ab2-toggle button')).forEach(function(b,_,all){b.addEventListener('click',function(){
      var k=b.getAttribute('data-v');all.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
      box.classList.toggle('resolved',k==='resolved');v.textContent=S[k].v;verdict.innerHTML=S[k].h;});});
  })();

   
  (function(){
    var revs=[].slice.call(document.querySelectorAll('.ab-rev'));
    if(RM||!('IntersectionObserver' in window)){revs.forEach(function(el){el.classList.add('in');});}
    else{var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.05});revs.forEach(function(el){io.observe(el);});}
    var bar=document.getElementById('abProgress');
    if(bar&&!RM){var ticking=false;window.addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';ticking=false;});},{passive:true});}
  })();
})();
