 
(function(){
  window.ADRoi={render:function(main){
    
    
    var previous=main.querySelector('iframe[title="Activate&Measure"]');
    var previousStep=previous?new URL(previous.src,location.href).searchParams.get('step')||'':'';
    var step='';
    try{step=sessionStorage.getItem('ad-measure-step')||'';if(!document.documentElement.classList.contains('ws-gated'))sessionStorage.removeItem('ad-measure-step');}catch(e){}
    if(!step&&previousStep==='shopify')step='shopify';
    if(new URLSearchParams(location.search).get('step')==='shopify')step='shopify';
    var google=new URLSearchParams(location.search).get('google');
    var returned=google==='connected'||google==='refused';
    
    
    
    
    var auth=(window.SignalAuth&&window.SignalAuth.user)?'in':'out';
    if(previous&&previous.parentNode===main&&!returned&&previous.getAttribute('data-auth')===auth&&previousStep===(step==='shopify'?'shopify':''))return;
    main.innerHTML='<div class="ad-wait" data-measure-loading><span class="ad-spinner ad-spinner--said" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">Loading your measurement workspace…</span></span></div>';
    var wait=main.querySelector('[data-measure-loading]');
    var frame=document.createElement('iframe');
    frame.title='Activate&Measure';
    frame.setAttribute('data-auth',auth);
    frame.src='/assets/activate-measurement/index.html?embedded=1'+(step==='shopify'?'&step=shopify':'')+(returned?'&google='+google:'');
    if(returned){var clean=new URL(location.href);clean.searchParams.delete('google');history.replaceState(null,'',clean.pathname+clean.search+clean.hash);}
    frame.style.cssText='width:100%;height:calc(100vh - 110px);min-height:720px;border:0;display:block;background:#f5f7fa';
    frame.style.visibility='hidden';frame.style.height='0';frame.style.minHeight='0';
    frame.addEventListener('load',function(){
      if(frame.parentNode!==main)return;
      if(wait&&wait.parentNode===main)wait.remove();
      frame.style.visibility='';frame.style.height='calc(100vh - 110px)';frame.style.minHeight='720px';
    },{once:true});
    main.appendChild(frame);
  }};
})();
