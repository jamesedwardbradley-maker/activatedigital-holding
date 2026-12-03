 
(function(){
  var ROOT='/textiles';
  var PREFIX='TX-';
  var FRESH_MS=10*60*1000,SIGN_IN_MS=window.AD_SIGN_IN_MS||15000;
  var ADDING='Add textile products';
  var signedAt=0, signing=null, rows={};

  function unavailable(e,what){
    return e&&e.message==='signed out'?'Sign in to '+what:
      'The textile service is not answering right now, so you cannot '+what+' yet. Try again shortly.';
  }

  function isTextile(g){ return typeof g==='string' && g.indexOf(PREFIX)===0; }
  function productId(g){ return decodeURIComponent(g.slice(PREFIX.length)); }

   
  function bearer(token){return token?{Authorization:'Bearer '+token}:{};}
  function signIn(){
    var auth=window.SignalAuth;
    if(Date.now()-signedAt<FRESH_MS)return auth?auth.token():Promise.resolve(null);
    if(signing)return signing;
    signing=(auth?auth.token():Promise.resolve(null)).then(function(token){
      if(!token)throw new Error('signed out');
       
      var stop=window.AbortController?new AbortController():null,late=setTimeout(function(){if(stop)stop.abort();},SIGN_IN_MS);
      return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token),signal:stop?stop.signal:undefined}).then(function(r){
        clearTimeout(late);
         
         
        if(r.status===401)return r.json().catch(function(){return null;}).then(function(b){
          said=(b&&typeof b.says==='string')?b.says:'';throw new Error('signed out');});
        if(!r.ok)throw new Error('textile sign-in refused');
        signedAt=Date.now();
        return auth.token();
      });
    }).then(function(token){signing=null;return token;},function(e){signing=null;throw e;});
    return signing;
  }

   
  function catalogue(query){
    return signIn().then(function(token){
      return fetch(ROOT+'/creator/catalogue'+(query||''),{credentials:'same-origin',
        headers:Object.assign({Accept:'application/json'},bearer(token))});
    }).then(function(r){
      if(r.status===401){signedAt=0;throw new Error('signed out');}
      var json=(r.headers.get('Content-Type')||'').indexOf('application/json')===0;
      if(r.ok&&json&&!r.redirected)return r.json();
      throw new Error('catalogue '+r.status);
    });
  }

   
  var held=null,note=null;
  function building(busy){
    if(!busy){if(note&&note.parentNode)note.parentNode.removeChild(note);note=null;return;}
    if(note||!document.body||!document.createElement)return;
    note=document.createElement('div');note.className='tx-build';note.setAttribute('role','status');
    note.setAttribute('style','position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;display:flex;gap:12px;align-items:center;'+
      'padding:10px 14px;border-radius:10px;background:var(--surface,#fff);border:1px solid var(--line,#d9d9d9);box-shadow:0 4px 16px rgba(0,0,0,.12)');
    var p=document.createElement('span');p.textContent='Some of your products are still updating.';
    var b=document.createElement('button');b.type='button';b.className='btn btn-sm tx-build-refresh';b.textContent='Refresh';
    b.onclick=function(){if(b.disabled)return;b.disabled=true;readChanged().then(function(){b.disabled=false;});};
    note.appendChild(p);note.appendChild(b);document.body.appendChild(note);
  }
  function row(p){
    var g=PREFIX+encodeURIComponent(p.id);
    rows[g]=p;
    return {gtin:g,name:p.name||'',brand:p.brand||'',category:'textile',textile:true,
            identifier:p.sku||'',codes:[p.sku].concat(p.barcodes||p.gtins||[]).filter(Boolean),
            updating:!!p.updating,at:p.updated_at||'',
            published:!!p.published_at,
            barcode:([].concat(p.barcodes||p.gtins||[])).filter(function(c){return /^\d{8,14}$/.test(String(c));})[0]||''};
  }
   
  var listing=null;
   
  var owner=null;
  function whose(){
    var u=window.SignalAuth&&SignalAuth.user,id=(u&&u.uid)||'';
    if(owner!==null&&id!==owner){held=null;rows={};early=null;listing=null;signedAt=0;missing=false;kind='';said='';building(false);}
    owner=id;
  }
  function products(){
    whose();
    if(early){var got=early;early=null;return Promise.resolve(got);}
    if(listing)return listing;
    listing=read();
    listing.then(function(){listing=null;});
    return listing;
  }
  function read(){
    return catalogue().then(took).catch(function(e){
      missing=!held;kind=e&&e.message==='signed out'?'signed out':'unavailable';return held||[];});
  }
  function took(d){
    rows={};
    var list=((d&&d.products)||[]).map(row);
    held=list;missing=false;kind='';
    building(list.some(function(p){return p.updating;})||((d&&d.working)||[]).length>0);
    return list;
  }
   
  var early=null;
   
  function paged(d){
    missing=false;kind='';said='';early=null;
    building((d.rows||[]).some(function(p){return p.updating;})||((d.working)||[]).length>0);
    return {rows:d.rows.map(row),counts:d.counts,total:d.total,more:d.next_offset!=null,
            next:d.next_offset==null?null:d.next_offset};
  }
  function page(offset,limit,q){
    whose();
    var ask='?offset='+Math.max(0,offset|0)+'&limit='+Math.max(1,limit|0)+(q?'&q='+encodeURIComponent(q):'');
    return catalogue(ask).then(function(d){
      if(d&&Array.isArray(d.rows)&&d.counts)return paged(d);
       
      early=took(d);
      return {rows:early,counts:null,full:true,more:false,next:null};
    });
  }
  function firstPage(limit){
    whose();
    return page(0,limit).catch(function(e){
       
      early=held||[];missing=true;kind=e&&e.message==='signed out'?'signed out':'unavailable';
      return null;
    });
  }
   
  var missing=false;
  function failed(){return missing;}
  var kind='',said='';
  function problem(){return missing?{kind:kind||'unavailable',says:kind==='signed out'?said:''}:null;}

   
  function record(g){
    var p=rows[g]||{},live=!!p.published_at;
    var percent=typeof p.percent_ready==='number'?p.percent_ready:null;
     
     
    return Promise.resolve({products:[{id:'passport',readiness:{percent:percent,open:p.open,
      complete:live||p.state==='READY_TO_PUBLISH',published:live,published_at:p.published_at||'',
      outside:p.outside||'',of:p.of,established:p.established,
      approvable:p.approvable,needs_you:p.needs_you}}]});
  }

   
  var watchers=[],settling=null;
  function onChange(fn){watchers.push(fn);}
   
  var CHANGED_PAGE=25;
  function readChanged(){
    return page(0,CHANGED_PAGE).then(function(pg){
      watchers.forEach(function(fn){try{fn(pg.rows,pg);}catch(e){}});
    },function(){});
  }
  function changed(){
    clearTimeout(settling);
    settling=setTimeout(readChanged,600);   
  }

  function creatorAddress(view,tab,g){
    var q=new URLSearchParams({embed:'1',view:view,tab:tab});
    if(g)q.set('product',productId(g));
    return ROOT+'/creator?'+q.toString();
  }

   
  var FAILED='<b>Your textile workspace did not open</b>Nothing is lost. Try again in a moment.';
  var WAITING='<div class="rp-wait">'+
    '<span class="ad-spinner" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">Loading</span></span>'+
    '<p class="rp-say" role="status" aria-live="polite"><b>Opening your textile workspace</b>Bringing your products together.</p></div>';
   
  function refused(doc){return !doc.body.classList.contains('embedded')&&!!doc.querySelector('.ds-panel .ds-heading');}
   
  function busy(doc){
    try{return /^(LANE_FULL|ALONE_WAITED)$/.test(JSON.parse(doc.body.textContent).reason);}catch(e){return false;}
  }
  function frame(host,src,title,height){
    if(!host)return;
    host.innerHTML=WAITING;
    signIn().then(function(){
      var wait=host.querySelector('.rp-wait'),say=wait.querySelector('.rp-say');
      var f=document.createElement('iframe');
      f.className='rp-frame';f.title=title;f.src=src;
      if(height)f.style.minHeight=height;
      host.classList.add('rp-holding');host.setAttribute('aria-busy','true');
      host.insertBefore(f,wait);
      var settled=false,slow,gone,resent=0;
      function ready(){
        if(settled)return;settled=true;
        clearTimeout(slow);clearTimeout(gone);
        window.removeEventListener('message',listen);
        host.classList.remove('rp-holding');host.removeAttribute('aria-busy');f.hidden=false;
        if(wait.parentNode)wait.parentNode.removeChild(wait);
      }
      function listen(e){
        if(e.origin===location.origin&&e.data&&e.data.type==='textiles:height')ready();
      }
      window.addEventListener('message',listen);
       
       
      function stuck(words,late){
        if(settled)return;
        if(!late){settled=true;window.removeEventListener('message',listen);}
        clearTimeout(slow);clearTimeout(gone);
        wait.classList.add('is-stuck');f.hidden=true;
        say.innerHTML=words;
        if(wait.querySelector('.rp-again'))return;
        var again=document.createElement('button');
        again.type='button';again.className='btn rp-again';again.textContent='Try again';
        again.onclick=function(){signedAt=0;frame(host,src,title,height)};
        wait.appendChild(again);
      }
      
      
      f.addEventListener('load',function(){
        var doc=null;try{doc=f.contentDocument;}catch(e){}
        if(doc&&busy(doc)&&resent<2){resent++;return setTimeout(function(){f.src=src;},2000*resent);}
        if(doc&&(!doc.querySelector('main#main')||refused(doc)))return stuck(FAILED);
        setTimeout(ready,600);
      });
      slow=setTimeout(function(){
        if(!settled)say.innerHTML='<b>Still working</b>A large catalogue takes a moment. Nothing is lost.';
      },7000);
      gone=setTimeout(function(){
        stuck('<b>This is taking longer than it should</b>The workspace has not answered yet.',true);
      },30000);
    }).catch(function(e){
      host.classList.remove('rp-holding');host.removeAttribute('aria-busy');
      host.innerHTML=title===ADDING?'<div class="upl-gate"><h2>'+unavailable(e,'add textile products')+'</h2></div>':
        '<div class="pm-note">'+unavailable(e,'open your textile passports')+'</div>';
    });
  }

   
  var TABS={product:'review',passport:'passport'};
  function detail(kind,g,host){
    if(!TABS[kind]){
      if(host)host.innerHTML='<div class="pm-note">This view is not available for textile passports yet. Open the passport for everything the textile engine holds.</div>';
      return;
    }
    frame(host,creatorAddress('creator',TABS[kind],g),kind==='passport'?'Textile passport':'Textile product');
  }

   
  function chrome(){return window.ADTopChrome?window.ADTopChrome():72;}
   
  function pane(f){return f.closest?f.closest('.axm-sc'):null;}
  function opened(f){try{return !!f.contentDocument.querySelector('dialog[open]');}catch(e){return false;}}
  function tellViewport(){
    [].forEach.call(document.querySelectorAll('.rp-frame'),function(f){
      var p=pane(f),b=p?p.getBoundingClientRect():null,head=b?b.top:chrome(),foot=b?b.bottom:innerHeight;
      var r=f.getBoundingClientRect(),top=Math.max(0,head-r.top);
       
      if(p&&opened(f))foot=Math.max(foot,innerHeight-34);else foot=Math.min(foot,r.bottom);
      var height=Math.max(200,foot-Math.max(head,r.top));
       
      try{var root=f.contentDocument.documentElement;
        root.style.setProperty('--vis-top',top+'px');root.style.setProperty('--vis-h',height+'px');}catch(e){}
      try{f.contentWindow.postMessage({type:'textiles:viewport',top:top,height:height},location.origin);}catch(e){}
    });
  }
   
  function bringIntoView(f,top){
    var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,p=pane(f);
    if(p){p.scrollTo({top:Math.max(0,f.getBoundingClientRect().top-p.getBoundingClientRect().top+p.scrollTop+Number(top||0)-16),behavior:still?'auto':'smooth'});return;}
    var y=f.getBoundingClientRect().top+window.scrollY+Number(top||0)-chrome()-16;
    window.scrollTo({top:Math.max(0,y),behavior:still?'auto':'smooth'});
  }
  var ticking=false;
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;tellViewport();});}
  document.addEventListener('scroll',tellViewport,{passive:true,capture:true});
  window.addEventListener('resize',onScroll);
  var onAdded=null;
   
  window.addEventListener('message',function(e){
    if(e.origin!==location.origin||!e.data)return;
    if(e.data.type==='textiles:products'&&onAdded)onAdded();
    if(e.data.type==='textiles:changed')changed();
    if(e.data.type==='textiles:scroll'){
      [].forEach.call(document.querySelectorAll('.rp-frame'),function(f){
        if(f.contentWindow===e.source)bringIntoView(f,e.data.top);
      });
    }
    if(e.data.type==='textiles:journey'){
      [].forEach.call(document.querySelectorAll('.rp-frame'),function(f){
        if(f.contentWindow===e.source)journeyShow(f,String(e.data.html||''));
      });
    }
     
    if(e.data.type==='batteries:journey'){
      [].forEach.call(document.querySelectorAll('.rp-frame'),function(f){
        if(f.contentWindow===e.source)journeyShow(f,journeyHtml(e.data.state),'batteries');
      });
    }
    if(e.data.type==='textiles:height'){
      [].forEach.call(document.querySelectorAll('.rp-frame'),function(f){
        if(f.contentWindow!==e.source)return;
        f.setAttribute('scrolling','no');f.style.minHeight='0';f.style.height=(window.ADFrameFit?ADFrameFit(f,e.data.height):Math.ceil(e.data.height))+'px';tellViewport();
      });
    }
  });
   
  var JOURNEY_ID='wsJourney',JOURNEY_WIDE='(min-width: 1100px)',journey={frame:null,html:'',shown:'',kind:'textiles'};
  function jEsc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function jNum(v){var n=Math.floor(Number(v));return isFinite(n)&&n>0?n:0;}
   
  function journeyHtml(st){
    if(!st||typeof st!=='object')return '';
    var bar=st.bar||{},keys=['a','r','q','o'],total=keys.reduce(function(t,k){return t+jNum(bar[k]);},0);
    var acts=(Array.isArray(st.actions)?st.actions:[]).slice(0,4).map(function(a){
      a=a||{};return '<button type="button" class="btn'+(a.primary?' jb-go':'')+'"'+(a.disabled?' disabled':'')+'>'+jEsc(a.label)+'</button>';}).join('');
    var legend=(Array.isArray(st.legend)?st.legend:[]).slice(0,4).filter(function(l){return l&&keys.indexOf(l.k)>=0;}).map(function(l){
      return '<span class="jb-l jb-l-'+l.k+'"><b>'+jNum(l.n)+'</b> '+jEsc(l.label)+'</span>';}).join('');
    var bars=total?keys.map(function(k){var n=jNum(bar[k]);return n?'<i class="'+k+'" style="width:'+(n*100/total).toFixed(2)+'%"></i>':'';}).join(''):'';
    return '<div class="jb'+(st.live?' is-live':'')+'"><div class="jb-top"><div>'+(st.kicker?'<p class="jb-k">'+jEsc(st.kicker)+'</p>':'')+
      '<p class="jb-t">'+jEsc(st.headline)+'</p></div>'+(acts?'<div class="jb-acts">'+acts+'</div>':'')+'</div>'+
      (bars?'<div class="jb-bar">'+bars+'</div>':'')+
      (legend||st.time?'<p class="jb-leg">'+legend+(st.time?'<span class="jb-served"><span class="jb-time">'+jEsc(st.time)+'</span></span>':'')+'</p>':'')+'</div>';
  }
  function journeyCss(){
    if(document.getElementById('wsJourneyCss'))return;
    var st=document.createElement('style');st.id='wsJourneyCss';
     
    st.textContent='.osx:has(#'+JOURNEY_ID+'){overflow:clip}#'+JOURNEY_ID+'{position:sticky;z-index:9;margin:12px 0 18px}'+
      '#'+JOURNEY_ID+' .jb{margin:0;padding:14px;border-radius:16px;background:var(--navy,#0A1A30);color:#fff;box-shadow:0 18px 36px -24px rgba(10,26,48,.6)}'+
      '#'+JOURNEY_ID+' .jb-top{display:grid;gap:12px}#'+JOURNEY_ID+' .jb-k{margin:0 0 2px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8ab8f6}'+
      '#'+JOURNEY_ID+' .jb.is-live .jb-k{color:#7fe0a9}#'+JOURNEY_ID+' .jb-t{margin:0;font-size:14px;line-height:1.4;font-weight:600;color:#fff;overflow-wrap:anywhere}'+
      '#'+JOURNEY_ID+' .jb-acts{display:flex;flex-direction:column;gap:8px}'+
      '#'+JOURNEY_ID+' .btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;padding:8px 12px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:.8125rem;font-weight:600;text-align:center;white-space:normal;text-decoration:none;cursor:pointer}'+
      '#'+JOURNEY_ID+' .btn:hover{background:rgba(255,255,255,.16)}#'+JOURNEY_ID+' .btn:disabled{opacity:.55;cursor:default}'+
      '#'+JOURNEY_ID+' .jb-go{background:#fff;color:var(--navy,#0A1A30);border-color:#fff;font-weight:700}#'+JOURNEY_ID+' .jb-go:hover{background:#ebf4fd}'+
      '#'+JOURNEY_ID+' .jb-bar{display:flex;height:8px;margin:14px 0 8px;border-radius:5px;overflow:hidden;background:rgba(255,255,255,.14)}#'+JOURNEY_ID+' .jb-bar i{display:block;height:100%}'+
      '#'+JOURNEY_ID+' .jb-bar .a,#'+JOURNEY_ID+' .jb-l-a::before{background:#4fd18b}#'+JOURNEY_ID+' .jb-bar .r,#'+JOURNEY_ID+' .jb-l-r::before{background:#5aa1f0}'+
      '#'+JOURNEY_ID+' .jb-bar .q,#'+JOURNEY_ID+' .jb-l-q::before{background:#e39a2d}#'+JOURNEY_ID+' .jb-bar .o,#'+JOURNEY_ID+' .jb-l-o::before{background:rgba(255,255,255,.3)}'+
      '#'+JOURNEY_ID+' .jb-leg{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0;font-size:12px;line-height:1.5;color:rgba(255,255,255,.78)}#'+JOURNEY_ID+' .jb-leg b{color:#fff}'+
      '#'+JOURNEY_ID+' .jb-l{white-space:nowrap}#'+JOURNEY_ID+' .jb-l::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}'+
      '#'+JOURNEY_ID+' .jb-time{color:#fff;font-weight:600}#'+JOURNEY_ID+' .jb-served{flex-basis:100%;color:rgba(255,255,255,.7)}';
    document.head.appendChild(st);
  }
  function journeyPlace(){
    var side=document.querySelector('.osx-side'),top=side&&side.querySelector('.side-top');
    var wide=!!(top&&side.offsetParent&&window.matchMedia&&matchMedia(JOURNEY_WIDE).matches);
    var box=document.getElementById(JOURNEY_ID);
    if(!wide)return null;
    if(!box){box=document.createElement('div');box.id=JOURNEY_ID;top.parentNode.insertBefore(box,top.nextSibling);
      box.addEventListener('click',function(e){
        var b=e.target.closest('button');if(!b||!journey.frame)return;e.preventDefault();
        var all=[].slice.call(box.querySelectorAll('.jb-acts button'));
        try{journey.frame.contentWindow.postMessage({type:journey.kind+':journey-press',index:all.indexOf(b)},location.origin);}catch(err){}
      });}
    box.style.top=(chrome()+12)+'px';
    return box;
  }
  function journeyDrop(){var box=document.getElementById(JOURNEY_ID);if(box)box.parentNode.removeChild(box);journey.shown='';}
  function journeyShow(f,html,kind){
    if(!(f.closest&&f.closest('#roomProd')))return;
    journey.frame=f;journey.html=html;journey.kind=kind||'textiles';
    var box=html?journeyPlace():null;
    if(!box)journeyDrop();
    else if(html!==journey.shown){journeyCss();box.innerHTML=html;journey.shown=html;}
    try{f.contentWindow.postMessage({type:journey.kind+':journey-placed',side:!!box},location.origin);}catch(err){}
  }
   
  new MutationObserver(function(){
    if(journey.frame&&!journey.frame.isConnected){journeyDrop();journey.frame=null;journey.html='';}
  }).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('resize',function(){if(journey.frame&&journey.frame.isConnected)journeyShow(journey.frame,journey.html,journey.kind);});

  function upload(host,refresh){
    onAdded=refresh||null;
    frame(host,creatorAddress('add','review'),ADDING,'720px');
  }

   
  var shopRead=null;
  function shopChanges(say){
    if(shopRead)return shopRead;
    function ask(token,form){
      return fetch(ROOT+'/creator/shop-changes',{method:form?'POST':'GET',credentials:'same-origin',
        headers:Object.assign({Accept:'application/json'},form?{'Content-Type':'application/x-www-form-urlencoded'}:{},bearer(token)),
        body:form||undefined}).then(function(r){if(!r.ok)throw new Error('shop '+r.status);return r.json();});
    }
    shopRead=signIn().then(function(token){
      return ask(token).then(function(said){
        if(!said.reading)return false;
        say(said.says);
        return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token)}).then(function(r){return r.json();}).then(function(held){
          var form=new URLSearchParams({csrf_token:held.csrf||''}).toString(),tries=0;
          function step(){return ask(token,form).then(function(d){
            if(d.reading&&++tries<40){say(d.says);return step();}
            say('');changed();return true;});}
          return step();
        });
      });
    }).catch(function(){say('');return false;});
    return shopRead;
  }

   
  function connections(){
    return signIn().then(function(token){
      return fetch(ROOT+'/creator/connections',{credentials:'same-origin',headers:Object.assign({Accept:'application/json'},bearer(token))})
        .then(function(r){if(!r.ok)throw new Error('connections '+r.status);return r.json();});
    });
  }
   
  function measurement(){
    return signIn().then(function(token){
      return fetch(ROOT+'/measurement',{credentials:'same-origin',headers:Object.assign({Accept:'application/json'},bearer(token))})
        .then(function(r){if(!r.ok)throw new Error('measurement '+r.status);return r.json();});
    });
  }
  function disconnect(platform){
    return signIn().then(function(token){
      return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token)}).then(function(r){return r.json();}).then(function(held){
        return fetch(ROOT+'/creator/connections/disconnect',{method:'POST',credentials:'same-origin',
          headers:Object.assign({Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},bearer(token)),
          body:new URLSearchParams({csrf_token:held.csrf||'',platform:platform}).toString()})
          .then(function(r){if(!r.ok)throw new Error('disconnect '+r.status);return r.json();});
      });
    });
  }

   
  function approveProducts(gs){
    var ids=gs.filter(isTextile).map(function(g){return decodeURIComponent(g.slice(PREFIX.length));});
    return signIn().then(function(token){
      return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token)}).then(function(r){return r.json();}).then(function(held){
        if(!held.csrf)throw new Error('Could not prepare approval. Try again.');
        var done=0,left=0,chain=Promise.resolve();
        ids.forEach(function(id){chain=chain.then(function(){
          return fetch(ROOT+'/creator/approve',{method:'POST',credentials:'same-origin',
            headers:Object.assign({Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},bearer(token)),
            body:new URLSearchParams({csrf_token:held.csrf||'',product_id:id}).toString()})
            .then(function(r){if(!r.ok)throw new Error('Could not finish approval. Reload to see what was saved, then try again.');return r.json();})
            .then(function(j){var s=j.snapshot,p=s&&s.progress,d=s&&s.approvedNow;
              if(!d||!p||!Number.isInteger(d.count)||!Number.isInteger(p.asked)||!Number.isInteger(p.disputed))
                throw new Error('The approval result could not be read. Reload to check your products.');
              done+=d.count;left+=p.asked+p.disputed;});});});
        return chain.then(function(){changed();return {approved:done,left:left};});
      });
    });
  }

  function approvalCount(gs){
    var count=0;
    for(var i=0;i<gs.length;i++){
      var p=rows[gs[i]];
      if(!p||p.updating||!Number.isInteger(p.approvable))return null;
      count+=p.approvable;
    }
    return count;
  }


   
  function packsRead(action,query){
    return signIn().then(function(token){
      return fetch(ROOT+'/packs/'+(action||'list')+(query?'?'+new URLSearchParams(query).toString():''),{credentials:'same-origin',headers:Object.assign({Accept:'application/json'},bearer(token))})
        .then(function(r){if(!r.ok)throw new Error('packs '+r.status);return r.json();});
    });
  }
  function packsSend(action,fields){
    return signIn().then(function(token){
      return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token)}).then(function(r){return r.json();}).then(function(held){
        var form=new URLSearchParams(Object.assign({csrf_token:held.csrf||''},fields||{})).toString();
        return fetch(ROOT+'/packs/'+action,{method:'POST',credentials:'same-origin',
          headers:Object.assign({Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},bearer(token)),body:form})
          .then(function(r){return r.json().catch(function(){return {};}).then(function(j){
            if(!r.ok){var e=new Error(j.says||'pack '+r.status);e.says=j.says||'';throw e;}
            return j;});});
      });
    });
  }
  var packs={list:function(){return packsRead();},
    products:function(q){return packsRead('products',q);},codes:function(q){return packsRead('codes',q);},
    create:function(f){return packsSend('create',f);},
    update:function(f){return packsSend('update',f);},
    add:function(f){return packsSend('add',f);},
    stop:function(id){return packsSend('stop',{id:id});},
    duplicate:function(id){return packsSend('duplicate',{id:id});}};

   
  var VRM=ROOT+'/connections/victron-vrm';
  function vrmSend(action,fields){
    return signIn().then(function(token){
      return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token)}).then(function(r){return r.json();}).then(function(held){
        return fetch(VRM+'/'+action,{method:'POST',credentials:'same-origin',
          headers:Object.assign({Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},bearer(token)),
          body:new URLSearchParams(Object.assign({csrf_token:held.csrf||''},fields||{})).toString()})
          .then(function(r){return r.json().catch(function(){return {};}).then(function(j){j.ok=r.ok;return j;});});
      });
    });
  }
  var vrm={status:function(){return signIn().then(function(token){
      return fetch(VRM,{credentials:'same-origin',headers:Object.assign({Accept:'application/json'},bearer(token))})
        .then(function(r){if(!r.ok)throw new Error('vrm '+r.status);return r.json();});});},
    connect:function(t){return vrmSend('connect',{token:t});},
    read:function(id){return vrmSend('read',{installation:id});},
    disconnect:function(){return vrmSend('disconnect');}};

   
  var DRIVE=ROOT+'/connections/google-drive';
  function driveCall(path,post){
    return signIn().then(function(token){
      function go(csrf){
        return fetch(DRIVE+path,{method:post?'POST':'GET',credentials:'same-origin',cache:'no-store',
          headers:Object.assign({Accept:'application/json'},post?{'Content-Type':'application/x-www-form-urlencoded'}:{},bearer(token)),
          body:post?new URLSearchParams({csrf_token:csrf||''}).toString():undefined})
          .then(function(r){return r.json().catch(function(){return {};}).then(function(j){j.__status=r.status;return j;});});
      }
      if(!post)return go('');
      return fetch(ROOT+'/session',{credentials:'same-origin',headers:bearer(token)}).then(function(r){return r.json();}).then(function(h){return go(h.csrf);});
    });
  }
  var drive={status:function(){return driveCall('',false);},start:function(){return driveCall('/start',true);},
    disconnect:function(){return driveCall('/disconnect',true);}};
  window.SignalTextiles={packs:packs,vrm:vrm,isTextile:isTextile,products:products,record:record,detail:detail,upload:upload,
    onChange:onChange,shopChanges:shopChanges,approveProducts:approveProducts,approvalCount:approvalCount,
    connections:connections,measurement:measurement,disconnect:disconnect,drive:drive,failed:failed,problem:problem,firstPage:firstPage,page:page};
})();
