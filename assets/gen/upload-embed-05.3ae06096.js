
(function(){
  if(!document.body.classList.contains('embed'))return;
  var SB=(window.AD_API_BASE || "");
  var bar=document.createElement('div'); bar.id='embed-bar';
  bar.innerHTML='<span>Upload</span><span id="eb-right">'
    +'<button id="eb-download" type="button" title="Download the prepared pack">↓ Download</button>'
    +'<button id="eb-nudge" type="button"><span id="eb-free">Free</span><span id="eb-nlabel">Sign in to save</span></button>'
    +'<button class="eb-x" type="button" title="Close" aria-label="Close">✕</button></span>';
  document.body.insertBefore(bar,document.body.firstChild);

  var x=bar.querySelector('.eb-x');
  if(x)x.onclick=function(){try{parent.postMessage({type:'signal-upload-close'},'*');}catch(e){}};

  var nudge=document.getElementById('eb-nudge');
  if(nudge)nudge.onclick=function(){
    if(nudge.classList.contains('saved'))return;
     
    if(nudge.classList.contains('failed')){ try{window.syncActiveToAccount&&window.syncActiveToAccount();}catch(e){} return; }
    try{window.signIn&&window.signIn();}catch(e){}
  };

  function activeGtin(){ try{ var a=(typeof ACTIVE!=='undefined'&&ACTIVE&&ACTIVE[0])?ACTIVE[0]:null; if(!a||!a.gtin)return null;
    return (typeof digits==='function')?digits(a.gtin):String(a.gtin).replace(/\D/g,''); }catch(e){return null;} }

  var dl=document.getElementById('eb-download');
  if(dl)dl.onclick=function(){
    var g=activeGtin();
    if(!g){ try{window._toast&&window._toast('Upload a product first');}catch(e){} return; }
    var base=(typeof SERVER_API!=='undefined'&&SERVER_API)?SERVER_API:SB;
    try{ window.open(base+'/api/package/download?gtin='+encodeURIComponent(g)+'&dest=general&format=pdf','_blank'); }catch(e){}
  };

  var _ebUser=null;
  function updateNudge(u){
    if(u!==undefined)_ebUser=u||null;
    if(!nudge)return;
    var lab=document.getElementById('eb-nlabel'), free=document.getElementById('eb-free');
    nudge.classList.remove('saved','pending','failed');
     
    if(!_ebUser){ if(lab)lab.textContent='Sign in to save'; if(free)free.style.display=''; return; }
    if(free)free.style.display='none';
    var st=(window.SignalSave&&window.SignalSave.state)||'idle';
    if(st==='saved'){ nudge.classList.add('saved'); if(lab)lab.textContent='Saved to your account'; }
    else if(st==='saving'){ nudge.classList.add('pending'); if(lab)lab.textContent='Saving\u2026'; }
    else if(st==='failed'){ nudge.classList.add('failed'); if(lab)lab.textContent='Not saved. Tap to retry.'; }
    else { if(lab)lab.textContent='Signed in'; }
  }

  var _cfg=window.SignalAuthConfig||{}; var _prev=_cfg.onChange;
  _cfg.onChange=function(u){ try{if(_prev)_prev(u);}catch(e){} try{updateNudge(u);}catch(e){} };
  window.SignalAuthConfig=_cfg;
   
  try{ window.SignalSave && window.SignalSave.on(function(state){
    try{updateNudge();}catch(e){}
    if(state==='saved'){ try{parent.postMessage({type:'signal-upload-saved'},'*');}catch(e){} }
  }); }catch(e){}
  updateNudge(null);

   
  function contentHeight(){
    try{
      var ov=document.getElementById('ov');
      if(ov && ov.classList.contains('on')) return 100000;  
      var bar=document.getElementById('embed-bar'); var barH=bar?Math.ceil(bar.getBoundingClientRect().height):44;
      var res=document.getElementById('results');
      var main=(res && getComputedStyle(res).display!=='none') ? res : (document.querySelector('.sl-cardhost')||document.querySelector('.slwrap'));
      var mh=main?Math.ceil(main.getBoundingClientRect().height):200;
      return barH+mh+48;
    }catch(e){ return 0; }
  }
  function postHeight(){ var h=contentHeight(); if(h) parent.postMessage({type:'signal-upload-height',height:h},'*'); }
  try{window.__embedPostHeight=postHeight;}catch(e){}
  try{ if(window.ResizeObserver){ var _ro=new ResizeObserver(function(){postHeight();}); var _rt=document.querySelector('.sl-cardhost'); if(_rt)_ro.observe(_rt); var _rr=document.getElementById('results'); if(_rr)_ro.observe(_rr); } }catch(e){}
  document.addEventListener('click',function(){ setTimeout(postHeight,80); },true);
  setTimeout(postHeight,140); setTimeout(postHeight,600);

  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest?e.target.closest('#eb-download,#dlClean,#dlAudit,[download],a[href*="/api/package/download"],a[href*="/api/barcode_kit"]'):null;
    if(!t)return;
    var signedIn=nudge&&nudge.classList.contains('saved');
    if(!signedIn&&nudge){nudge.classList.remove('pulse');void nudge.offsetWidth;nudge.classList.add('pulse');}
  },true);

   
  function hydrate(){
    try{
      var raw=sessionStorage.getItem('signal_pending_upload');
      if(!raw)return false;
      sessionStorage.removeItem('signal_pending_upload');
      var payload=JSON.parse(raw);
      if(payload&&payload.list&&payload.list.length&&typeof runList==='function'){
        runList(payload.list, payload.meta||null);
        return true;
      }
    }catch(e){}
    return false;
  }
  if(!hydrate()){
    
    try{var _d=document.getElementById('drop'); if(_d)_d.classList.add('open'); setTimeout(postHeight,80);}catch(e){}
    
    try{var pg=new URLSearchParams(location.search).get('gtin');
        if(pg){var g=document.getElementById('gtin'); if(g)g.value=pg;
               var go=document.getElementById('go'); if(go){setTimeout(function(){go.click();},60);} }}catch(e){}
  }
})();
