
 
window.__sigGate = (function(){
  if(!document.body || document.body.className.indexOf('embed')<0) return null;
  var gate=null, poll=null, done=false, watching=false, pmPatched=false;
  var inflight=0, lastSettle=Date.now(), t0=0, didFetch=false;
  var LOAD_H=460, MINSHOW=1000, IDLE=1000, TIMEOUT=45000;

  try{ var _f=window.fetch; window.fetch=function(){
    var url=''; try{url=(arguments[0]&&arguments[0].url)||String(arguments[0]||'');}catch(e){}
    var track=/run\.app|\/api\/|openfoodfacts/i.test(url);
    if(track){inflight++; didFetch=true;}
    var p=_f.apply(this,arguments);
    if(track){var d=function(){inflight=Math.max(0,inflight-1); lastSettle=Date.now();}; p.then(d,d);}
    return p;
  };}catch(e){}

  function patchPM(){ if(pmPatched)return; try{
    var orig=parent.postMessage; if(typeof orig!=='function')return; parent.__sigOrigPM=orig;
    parent.postMessage=function(m,o){ try{ if(m&&m.type==='signal-upload-height'){ return orig.call(parent,{type:'signal-upload-height',height:LOAD_H},o||'*'); } }catch(e){} return orig.call(parent,m,o); };
    pmPatched=true; }catch(e){} }
  function unpatchPM(){ try{ if(pmPatched&&parent.__sigOrigPM){ parent.postMessage=parent.__sigOrigPM; try{delete parent.__sigOrigPM;}catch(e){} pmPatched=false; } }catch(e){} }
  function postReal(){ try{ if(window.__embedPostHeight)window.__embedPostHeight(); }catch(e){} }

  function css(){ if(document.getElementById('sig-gate-css'))return; var s=document.createElement('style'); s.id='sig-gate-css'; s.textContent=
    '#sig-gate-ov{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:radial-gradient(80% 70% at 50% 0%,#fff,#F5F8FC 72%);font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;transition:opacity .45s ease;text-align:center;padding:24px}'
    +'#sig-gate-ov .g-t{font-size:15px;font-weight:400;color:#475467;letter-spacing:-.01em}'
    +'#sig-gate-ov .g-s{font-size:13.5px;color:#5B6575;max-width:360px;line-height:1.5;margin-top:-6px}'
    +'#sig-gate-ov.g-hide{opacity:0;pointer-events:none}'
    +'#sig-gate-ov .g-actions{display:none;gap:10px;margin-top:4px}'
    +'#sig-gate-ov.g-error .ad-spinner{display:none}#sig-gate-ov.g-error .g-actions{display:flex}'
    +'#sig-gate-ov .g-btn{height:42px;padding:0 18px;border-radius:11px;border:1px solid #0B67D0;background:#0B67D0;color:#fff;font-weight:700;font-size:14px;cursor:pointer}'
    +'#sig-gate-ov .g-btn.sec{background:#fff;color:#0E1420;border-color:#D7DDE6}';
    document.head.appendChild(s); }
  function showGate(){ if(gate)return; css();
    gate=document.createElement('div'); gate.id='sig-gate-ov';
    gate.innerHTML='<span class="ad-spinner" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">Loading</span></span><div class="g-t" id="g-t">Analysing your product…</div>'
      +'<div class="g-s" id="g-s">Reading your upload, checking trusted sources and preparing everything. This can take a few moments.</div>'
      +'<div class="g-actions"><button class="g-btn" id="g-retry">Try again</button><button class="g-btn sec" id="g-close">Close</button></div>';
    (document.body||document.documentElement).appendChild(gate);
    try{document.documentElement.style.overflow='hidden';}catch(e){}
    patchPM();
    try{parent.postMessage({type:'signal-upload-height',height:LOAD_H},'*');}catch(e){}
    var rb=gate.querySelector('#g-retry'); if(rb)rb.onclick=function(){location.reload();};
    var cb=gate.querySelector('#g-close'); if(cb)cb.onclick=function(){try{parent.postMessage({type:'signal-upload-close'},'*');}catch(e){}};
  }
  function building(){ try{return !!document.querySelector('.building');}catch(e){return false;} }
  function lookingUp(){ try{var r=document.getElementById('results'); return /looking up/i.test((r&&r.textContent)||'');}catch(e){return false;} }
  function finalReady(){
    try{
      var ov=document.getElementById('ov');
      if(ov&&ov.classList.contains('on')){
        if(building())return false;                                  
        var sh=document.getElementById('sheet'); var txt=(sh&&sh.textContent)||'';
        if((sh&&sh.querySelector('.sigpass'))||txt.replace(/\s+/g,' ').trim().length>40) return true; 
      }
      var r=document.getElementById('results');
      if(r&&getComputedStyle(r).display!=='none'){
        var ws=document.getElementById('ws-host'),gr=document.getElementById('grid'),sw=document.getElementById('swrap');
        if((ws&&ws.childElementCount>0)||(gr&&gr.childElementCount>0)
           ||(sw&&getComputedStyle(sw).display!=='none'&&(sw.textContent||'').trim().length>30)
           ||(r.textContent||'').trim().length>40) return true;
      }
    }catch(e){}
    return false;
  }
  function reveal(){ if(done||!gate)return; done=true; if(poll)clearInterval(poll);
    unpatchPM();
    gate.classList.add('g-hide'); try{document.documentElement.style.overflow='';}catch(e){}
    setTimeout(function(){ if(gate&&gate.parentNode)gate.parentNode.removeChild(gate); gate=null; },520);
    postReal(); var n=0,ph=setInterval(function(){ postReal(); if(++n>=3)clearInterval(ph); },300);
  }
  function fail(){ if(done||!gate)return; done=true; if(poll)clearInterval(poll); unpatchPM(); gate.classList.add('g-error');
    var t=gate.querySelector('#g-t'),s=gate.querySelector('#g-s');
    if(t)t.textContent="This is taking longer than expected";
    if(s)s.textContent="We couldn’t finish preparing your product just now. Try again, or close and retry the upload.";
    try{parent.postMessage({type:'signal-upload-height',height:430},'*');}catch(e){}
  }
  function startWatch(){ if(watching)return; watching=true; t0=Date.now();
    poll=setInterval(function(){
      var el=Date.now()-t0;
      if(el>TIMEOUT){ fail(); return; }
      if(el>=MINSHOW && !building() && !lookingUp() && inflight===0 && (Date.now()-lastSettle)>=IDLE && (finalReady()||didFetch)) reveal();
    },160);
  }
  var api={ begin:function(){ showGate(); startWatch(); },
    hookRunList:function(){ try{ var o=window.runList; if(typeof o==='function' && !o.__sigWrapped){
      var w=function(list,meta){ try{ if(list&&list.length){ showGate(); startWatch(); } }catch(e){} return o.apply(this,arguments); };
      w.__sigWrapped=true; window.runList=w; } }catch(e){} } };
  try{ if(sessionStorage.getItem('signal_pending_upload')) api.begin(); }catch(e){}
  return api;
})();
