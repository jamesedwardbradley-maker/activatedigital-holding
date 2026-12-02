
 
(function(){
   
  (function(){
    var h=location.hash+location.search;
    function q(k){var r=new RegExp('[?#&]'+k+'=([^&]*)').exec(h);
      return r?decodeURIComponent(r[1].replace(/\+/g,' ')):'';}
    var slug=q('cat'),name=q('catname'),hub=q('cathub'),demo=q('demo');
    if(!slug||!name)return;
    var head=document.getElementById('catHead');
    if(head){head.innerHTML='<span class="n">'+name.replace(/[&<>"]/g,'')+'</span>'+
      '<span class="p">Live beta</span>'; head.hidden=false;}
    if(hub&&/^\/knowledge\//.test(hub)){
      var k=document.getElementById('catHub');
      if(k){k.innerHTML='<a href="'+hub+'" target="_top"><span class="op" aria-hidden="true">&gt;</span>'+
        'See our latest knowledge on the '+name.replace(/[&<>"]/g,'')+' Hub</a>'+
        '<span class="s">Guidance, deadlines and market intelligence for this category, '+
        'published and kept current.</span>'; k.hidden=false;}
    }
    if(demo){
      var ex=document.getElementById('exploreEx');
      if(ex)ex.onclick=function(){
        try{parent.postMessage({type:'signal-upload-showcase',gtin:demo},'*');}catch(e){}
      };
    }
    var cs=document.getElementById('optIntegrate');
    if(cs)cs.onclick=function(){
      try{parent.postMessage({type:'signal-upload-nav',view:'integrations'},'*');}catch(e){}
    };
  })();

   
  (function(){
    var h=location.hash+location.search,
        m=/[?#&]access=(pending|suspended)/.exec(h);
    if(!m)return;
    var WAIT='<span class="lp-wait">Access pending</span>';
    ['uploadNow','optFile','optPhoto','optIntegrate','optCode'].forEach(function(id){
      var b=document.getElementById(id); if(!b)return;
      b.classList.add('is-wait');
      b.setAttribute('aria-disabled','true');
      b.setAttribute('tabindex','-1');
      b.onclick=function(e){e&&e.preventDefault();return false;};
      var lab=document.createElement('span'),n=b.firstChild;
      lab.className='lp-waitlab';
      while(n){var nx=n.nextSibling;
        if(!(n.nodeType===1&&n.tagName.toLowerCase()==='svg'))lab.appendChild(n);
        n=nx;}
      b.appendChild(lab);
      b.insertAdjacentHTML('beforeend',WAIT);
    });
    var card=document.getElementById('drop');
    if(card){
      card.classList.add('open');    
      card.classList.add('is-waiting');
      var note=document.createElement('div');
      note.className='lp-waitnote';
      note.id='lpWait';
      note.textContent='Your access is being set up and we will be in touch shortly. '+
        'You can explore the example and read the Knowledge for this category now.';
      var fold=document.getElementById('lpFold');
      if(fold)fold.appendChild(note); else card.appendChild(note);
    }
    var code=document.getElementById('codeWrap');
    if(code)code.style.display='none';
  })();

  var m=/[?#&]act=(file|photo|scan|code|example)/.exec(location.hash+location.search);
  if(!m)return;
  var ID={file:'optFile',photo:'optPhoto',scan:'optIntegrate',code:'optCode',example:'exploreEx'};
  function go(){
    var card=document.getElementById('drop');
    if(card)card.classList.add('open');
    var b=document.getElementById(ID[m[1]]);
    if(!b)return;
    if(m[1]==='code'||m[1]==='example'){try{b.click();}catch(e){}}
    try{b.focus({preventScroll:true});}catch(e){try{b.focus();}catch(e2){}}
    if(b.scrollIntoView)try{b.scrollIntoView({block:'center'});}catch(e){}
  }
  if(document.readyState==='complete')setTimeout(go,80);
  else window.addEventListener('load',function(){setTimeout(go,80);});
})();
