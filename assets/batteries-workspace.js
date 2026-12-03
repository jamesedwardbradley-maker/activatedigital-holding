 
(function(){
  var ROOT='/batteries';
  var PREFIX='BT-';
  var FRESH_MS=10*60*1000;
  var ADDING='Add battery products';
  var signedAt=0, signing=null, rows={};

  
  var historyReturnPath = location.hash === '#history' ? location.pathname.replace(/\/$/, '') : '';

  function unavailable(e,what){
    return e&&e.message==='signed out'?'Sign in to '+what:
      'The battery service is not answering right now, so you cannot '+what+' yet. Try again shortly.';
  }

  function isBattery(g){ return typeof g==='string' && g.indexOf(PREFIX)===0; }
  function sessionId(g){ return decodeURIComponent(g.slice(PREFIX.length)); }

   
  function bearer(token){return token?{Authorization:'Bearer '+token}:{};}
  function signIn(){
    var auth=window.SignalAuth;
    return (auth?auth.token():Promise.resolve(null)).then(function(token){
      if(!token)throw new Error('signed out');
      signedAt=Date.now();
      return token;
    });
  }

   
  var PAGE=200, MOST_PAGES=500;
  function page(offset,retried){
    return signIn().then(function(token){
      return fetch(ROOT+'/api/catalogue?limit='+PAGE+'&offset='+offset,{credentials:'same-origin',
        headers:Object.assign({Accept:'application/json'},bearer(token))});
    }).then(function(r){
      if(r.status===401&&!retried){signedAt=0;return page(offset,true);}
      if(r.status===401)throw new Error('signed out');
      if(!r.ok)throw new Error('unavailable');
      return r.json();
    });
  }
  function catalogue(){
    var all=[],pages=0;
    function more(offset){
      return page(offset,false).then(function(d){
        all=all.concat((d&&d.products)||[],(d&&d.lifecycle_products)||[]);
        var next=d&&d.next_offset;
        if(typeof next==='number'&&next>offset&&++pages<MOST_PAGES)return more(next);
        return all;
      });
    }
    return more(0);
  }

   
  var good=[], trouble=null, listeners=[];
  function setTrouble(next){
    var was=trouble&&trouble.kind;
    trouble=next;
    if((next&&next.kind)!==was)listeners.forEach(function(fn){try{fn(trouble);}catch(e){}});
  }
  function problem(){return trouble;}
  function onProblem(fn){listeners.push(fn);}

  function products(){
    return catalogue().then(function(all){
      rows={};
      good=all.map(function(p){
        var g=PREFIX+encodeURIComponent(p.id);
        rows[g]=p;
         
        return {gtin:g,name:p.name||'',brand:p.brand||'',serial:p.serial||'',battery_status:p.battery_status||'',category:'battery',battery:true,
                batteryGtin:p.gtin||'',batteryUid:p.uid||'',address:p.address||'',at:p.updated_at||''};
      });
      setTrouble(null);
      return good;
    },function(e){
      setTrouble(e&&e.message==='signed out'?
        {kind:'signed out',says:'Your sign-in has run out, so your batteries cannot load. Sign in again to see them.'}:
        {kind:'unavailable',says:'Your batteries could not be loaded just now. '+(good.length?'The list below is the last one that loaded. ':'')+'Nothing has been lost.'});
      return good;
    });
  }

   
  function record(g){
    var p=rows[g]||{},live=!!p.published_at;
    var percent=typeof p.percent_ready==='number'?p.percent_ready:null;
    var num=function(n){return typeof n==='number'?n:null;};
     
    var r={percent:percent,open:p.open,established:num(p.established),of:num(p.of),
      complete:live,published:live,published_at:p.published_at||''};
    if(p.counted_by==='creator'&&typeof p.open==='number')r.needs_you=p.open;
     
    if(num(p.progress_of)!==null&&num(p.progress_done)!==null){
      r.established=p.progress_done;r.of=p.progress_of;
      r.needs_you=(num(p.progress_asked)||0)+(num(p.progress_disputed)||0);
      r.open=r.needs_you;r.approvable=num(p.progress_approve)||0;
    }
    return Promise.resolve({products:[{id:'passport',readiness:r}]});
  }

   
  var watchers=[];
  function onChange(fn){watchers.push(fn);}
  function changed(){
    return products().then(function(list){watchers.forEach(function(fn){try{fn(list);}catch(e){}});});
  }

  function address(tab,g){
    var q=new URLSearchParams({embed:'1'});
    if(g){q.set('product',sessionId(g));q.set('tab',tab);}
    return ROOT+'/?'+q.toString();
  }

   
  var WAITING='<div class="rp-wait">'+
    '<span class="ad-spinner" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">Loading</span></span>'+
    '<p class="rp-say" role="status" aria-live="polite"><b>Opening your battery workspace</b>Bringing your batteries together.</p></div>';
  function syncFrameSelection(f){
    if(!f.__batterySelection||!f.isConnected)return;
    try{
      var u=new URL(f.contentWindow.location.href);
      if(u.origin!==location.origin||!/^\/batteries\/(?:creator)?$/.test(u.pathname))return;
      var id=u.searchParams.get('product'),g=id&&PREFIX+encodeURIComponent(id);
      if(g&&rows[g])f.__batterySelection(g);
    }catch(e){}
  }
  function frame(host,src,title,height,onSelection){
    if(!host)return;
    host.innerHTML=WAITING;
    signIn().then(function(){
      var wait=host.querySelector('.rp-wait'),say=wait.querySelector('.rp-say');
      var f=document.createElement('iframe');
      f.className='rp-frame';f.dataset.engine='batteries';f.title=title;f.src=src;f.__batterySelection=onSelection;
      if(height)f.style.minHeight=height;
      host.classList.add('rp-holding');host.setAttribute('aria-busy','true');
      host.insertBefore(f,wait);
      var settled=false,slow,gone;
      function ready(){
        if(settled)return;settled=true;
        clearTimeout(slow);clearTimeout(gone);
        window.removeEventListener('message',listen);
        host.classList.remove('rp-holding');host.removeAttribute('aria-busy');
        if(wait.parentNode)wait.parentNode.removeChild(wait);
        
        if(title!==ADDING&&!host.querySelector('.rp-refresh')){
          var again=document.createElement('button');
          again.type='button';again.className='btn rp-refresh';again.textContent='Refresh';
          again.onclick=refresh;host.insertBefore(again,f);
        }
      }
      function listen(e){
        if(e.origin===location.origin&&e.data&&e.data.type==='batteries:height')ready();
      }
      window.addEventListener('message',listen);
      
      f.addEventListener('load',function(){syncFrameSelection(f);setTimeout(ready,600)});
      slow=setTimeout(function(){
        if(!settled)say.innerHTML='<b>Still working</b>A large catalogue takes a moment. Nothing is lost.';
      },7000);
      gone=setTimeout(function(){
        
        if(settled)return;settled=true;
        window.removeEventListener('message',listen);
        wait.classList.add('is-stuck');
        say.innerHTML='<b>This is taking longer than it should</b>The workspace has not answered yet.';
        var again=document.createElement('button');
        again.type='button';again.className='btn rp-again';again.textContent='Try again';
        again.onclick=function(){frame(host,src,title,height,onSelection)};
        wait.appendChild(again);
      },30000);
    }).catch(function(e){
      host.classList.remove('rp-holding');host.removeAttribute('aria-busy');
      host.innerHTML=title===ADDING?'<div class="upl-gate"><h2>'+unavailable(e,'add battery products')+'</h2></div>':
        '<div class="pm-note">'+unavailable(e,'open your battery passports')+'</div>';
    });
  }

   
  var job=null, finishedJob=null, note=null;
  function progressOf(token){
    return signIn().then(function(t){
      return fetch(ROOT+'/api/progress/'+encodeURIComponent(token),{credentials:'same-origin',
        headers:Object.assign({Accept:'application/json'},bearer(t))});
    }).then(function(r){
      if(!r.ok)throw new Error('unavailable');
      return r.json();
    });
  }
  function say(words,offer){
    if(!note)return;
    var p=note.querySelector('.rp-build-say'),b=note.querySelector('.rp-build-check');
    if(p)p.textContent=words;
    if(b&&!offer&&b.parentNode)b.parentNode.removeChild(b);
  }
  function checkResult(token,btn){
    if(btn.disabled)return;
    btn.disabled=true;
    if(!token){btn.disabled=false;refresh();return;}   
    progressOf(token).then(function(p){
      btn.disabled=false;
      if(job!==token)return;
      if(p&&p.done){buildFinished(token);return;}
      say('Still building. Check again in a minute, or reload the page later.',true);
    },function(){
      btn.disabled=false;
      if(job===token)say('The result could not be read just now. Try again shortly.',true);
    });
  }
  function buildStarted(token,source){
    job=typeof token==='string'&&/^[A-Za-z0-9_-]{8,128}$/.test(token)?token:null;
    var f=null;
    [].forEach.call(frames(),function(x){if(!f||x.contentWindow===source)f=x;});
    if(note&&note.parentNode)note.parentNode.removeChild(note);
    note=null;
    if(!f||!f.parentNode)return;
    note=document.createElement('div');note.className='rp-build';note.setAttribute('role','status');
    var p=document.createElement('p');p.className='rp-build-say';p.textContent='Build started';
    var b=document.createElement('button');b.type='button';b.className='btn rp-build-check';b.textContent='Refresh';
    var token_=job;b.onclick=function(){checkResult(token_,b);};
    note.appendChild(p);note.appendChild(b);
    f.parentNode.insertBefore(note,f);
  }
   
  function buildFinished(token){
    if(token&&token===finishedJob)return;
    if(token)finishedJob=token;
    if(!token||token===job){say('Build finished',false);job=null;}
    changed();
  }
  function refresh(){changed();}

  var TABS={product:'review',passport:'passport'};
  function detail(kind,g,host){
    if(!TABS[kind]){
      if(host)host.innerHTML='<div class="pm-note">This view is not available for battery passports yet. Open the passport for everything the battery engine holds.</div>';
      return;
    }
    if(/^HO-[a-f0-9]{32}$/.test(sessionId(g)) && host){
      frame(host, ROOT+'/api/operator-handover/'+sessionId(g)+'/screen', 'Battery passport');
      return;
    }
    if(/^LC-[0-9a-f-]{36}$/.test(sessionId(g)) && host){
      var panel=document.createElement('iframe');
      panel.title='Battery lifecycle';
      panel.src=ROOT+'/api/lifecycle/'+encodeURIComponent(sessionId(g).slice(3))+(kind==='passport'?'/public':'/screen');
      panel.style.cssText='display:block;width:100%;height:78vh;border:0';
      host.replaceChildren(panel);
      return;
    }
    changed();
    if(kind==='product'){
      if(!host)return;
      frame(host,address(TABS[kind],g),'Battery product',null,function(next){
        if(next===g)return;
        g=next;
        if(window.SignalHub&&SignalHub.batteryContext)SignalHub.batteryContext(g,'product');
      });
      return;
    }
    frame(host,address(TABS[kind],g),kind==='passport'?'Battery passport':'Battery product');
  }

  function frames(){ return document.querySelectorAll('.rp-frame[data-engine="batteries"]'); }
   
  function pane(f){return f.closest?f.closest('.axm-sc'):null;}
  function opened(f){try{return !!f.contentDocument.querySelector('dialog[open]');}catch(e){return false;}}
  function tellViewport(){
    [].forEach.call(frames(),function(f){
      var p=pane(f),b=p?p.getBoundingClientRect():null,head=b?b.top:72,foot=b?b.bottom:innerHeight;
      var r=f.getBoundingClientRect(),top=Math.max(0,head-r.top);
       
      if(p&&opened(f))foot=Math.max(foot,innerHeight-34);else foot=Math.min(foot,r.bottom);
      try{f.contentWindow.postMessage({type:'batteries:viewport',top:top,
        height:Math.max(200,foot-Math.max(head,r.top))},location.origin);}catch(e){}
    });
  }
  var ticking=false;
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;tellViewport();});}
  document.addEventListener('scroll',onScroll,{passive:true,capture:true});
  window.addEventListener('resize',onScroll);

  var onAdded=null;
  window.addEventListener('message',function(e){
    if(e.origin!==location.origin||!e.data)return;
    if(e.data.type==='batteries:products'&&onAdded)onAdded();
    if(e.data.type==='batteries:changed')changed();
    if(e.data.type==='batteries:build-started')buildStarted(e.data.token,e.source);
    
    if((e.data.type==='batteries:integrations'||e.data.type==='batteries:upgrade')&&window.SignalHub)
      SignalHub.go(e.data.type==='batteries:upgrade'?'upgrade':'integrations');
    if(e.data.type==='batteries:top'){
      [].forEach.call(frames(),function(f){
        if(f.contentWindow!==e.source)return;
        var p=pane(f);
        if(p){p.scrollTo({top:Math.max(0,f.getBoundingClientRect().top-p.getBoundingClientRect().top+p.scrollTop-16),behavior:'smooth'});return;}
        window.scrollTo({top:Math.max(0,f.getBoundingClientRect().top+window.scrollY-96),behavior:'smooth'});
      });
    }
     
    if(e.data.type==='batteries:scroll'){
      [].forEach.call(frames(),function(f){
        if(f.contentWindow!==e.source)return;
        var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,p=pane(f),top=Number(e.data.top||0);
        if(p){p.scrollTo({top:Math.max(0,f.getBoundingClientRect().top-p.getBoundingClientRect().top+p.scrollTop+top-16),behavior:still?'auto':'smooth'});return;}
        var head=window.ADTopChrome?window.ADTopChrome():72;
        window.scrollTo({top:Math.max(0,f.getBoundingClientRect().top+window.scrollY+top-head-16),behavior:still?'auto':'smooth'});
      });
    }
    if(e.data.type==='batteries:height'){
      [].forEach.call(frames(),function(f){
        if(f.contentWindow!==e.source)return;
        syncFrameSelection(f);
        f.setAttribute('scrolling','no');f.style.minHeight='0';f.style.height=(window.ADFrameFit?ADFrameFit(f,e.data.height):Math.ceil(e.data.height))+'px';tellViewport();
      });
    }
  });

  function upload(host,refresh){
    onAdded=refresh||null;
    frame(host,address('review'),ADDING,'720px');
  }

   
  function binCall(method,path){
    return signIn().then(function(token){
      return fetch(ROOT+'/api'+path,{method:method,credentials:'same-origin',
        headers:Object.assign({Accept:'application/json'},bearer(token))});
    }).then(function(r){
      if(r.status===401)throw new Error('signed out');
      return r.json().catch(function(){return {};}).then(function(j){
        if(!r.ok){var e=new Error((j&&(j.reason||j.reason_code))||'unavailable');e.status=r.status;e.code=e.message;throw e;}
        return j;});
    });
  }
  function settle(j){changed();return j;}
  var bin={
    list:function(){return binCall('GET','/bin');},
    put:function(g){return binCall('POST','/catalogue/'+encodeURIComponent(sessionId(g))+'/bin').then(settle);},
    restore:function(id){return binCall('POST','/bin/'+encodeURIComponent(id)+'/restore').then(settle);},
    purge:function(id){return binCall('DELETE','/bin/'+encodeURIComponent(id)+'?confirm=1').then(settle);},
    empty:function(){return binCall('DELETE','/bin?confirm=1').then(settle);}
  };
  function isPublished(g){var p=rows[g];return !!(p&&p.published_at);}

  function partsAddress(product) {
    return window.ADComponents && location.pathname.replace(/\/$/, '') === '/workspace/product/' + encodeURIComponent(PREFIX + product)
      ? '/workspace/components?battery=' + encodeURIComponent(product) : '';
  }
  function takeHistoryReturn(product) {
    if (historyReturnPath !== '/workspace/product/' + encodeURIComponent(PREFIX + product)) return false;
    historyReturnPath = '';
    return true;
  }
  window.SignalBatteries={takeHistoryReturn:takeHistoryReturn,partsAddress:partsAddress,isBattery:isBattery,row:function(g){return rows[g];},products:products,record:record,detail:detail,upload:upload,
    onChange:onChange,problem:problem,onProblem:onProblem,bin:bin,isPublished:isPublished,refresh:refresh};
})();
