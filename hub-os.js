 

(function(){
   
  function spin(words,shown){return '<span class="ad-spinner'+(shown?' ad-spinner--said':'')+'" role="status">'+
    '<span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">'+esc(words||'Loading')+'</span></span>';}
  var SPIN=spin();
  "use strict";
  var SERVER_API=(window.AD_API_BASE || "");

  
  var OUTPUTS=[
    {k:"consumer", label:"Consumer pack", kind:"view",     url:function(g){return SERVER_API+"/api/consumer_pack?gtin="+g;}},
    {k:"benchmark",label:"Benchmark",     kind:"view",     url:function(g){return SERVER_API+"/api/benchmark?gtin="+g;}},
    {k:"barcode",  label:"Barcode kit",   kind:"download", url:function(g){return SERVER_API+"/api/barcode_kit?gtin="+g;}}
  ];

  var ICON={
    packs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.2 12 4l8.5 4.2v7.6L12 20l-8.5-4.2z"/><path d="M3.5 8.2 12 12.4l8.5-4.2M12 12.4V20"/></svg>',
    user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 19.6c1.3-3.3 4-5 7.2-5s5.9 1.7 7.2 5"/></svg>',
    prefs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
    out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>',
    portfolio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 7.5 12 12l9-4.5zM4 12l8 4 8-4M4 16.5l8 4 8-4"/></svg>',
    tick:'<svg viewBox="0 0 24 24"><path d="M20 6.5 9.2 17.3 4 12.1"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 8l4-4 4 4M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"/></svg>',
    view:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 11l5 4 5-4M5 21h14"/></svg>',
    dash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5M5 10v9h14v-9"/></svg>',
    pass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="2.2"/><circle cx="12" cy="9" r="2.3"/><path d="M8.4 16.2c.6-1.8 2-2.7 3.6-2.7s3 .9 3.6 2.7"/></svg>',
    radar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6 19.2 5.2v5.6c0 4.4-3.1 7-7.2 8.2-4.1-1.2-7.2-3.8-7.2-8.2V5.2z"/><path d="M8.6 12l2.3 2.3 4.4-4.6"/></svg>',
    retail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5 5.1 5h13.8L20 8.5M5.2 10.4V20h13.6v-9.6"/></svg>',
    consumer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 8h11l-1 11.2a1.5 1.5 0 0 1-1.5 1.3H9a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M9 8V6.2a3 3 0 0 1 6 0V8"/></svg>',
    label:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h8l6 6v10H6z"/><path d="M9 10h3M9 14h7M9 17h7"/></svg>',
    key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="3.2"/><path d="M10.2 12.8 20 3M16 7l2 2"/></svg>',
    hook:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><path d="M6 12a6 6 0 0 1 6 6M6 6a12 12 0 0 1 12 12"/></svg>',
    docs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 4h5v16H6a2 2 0 0 1-2-1.5zM20 5.5A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 0 2-1.5z"/></svg>',
    team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3 2.8-4.5 5.5-4.5s5 1.5 5.5 4.5M16 6.5a3 3 0 0 1 0 5.5M15.5 14.6c2.3.4 3.8 1.8 4.2 4.4"/></svg>',
    brand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    integ:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/></svg>',
    bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0"/></svg>',
    card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3 9.5h18"/></svg>',
    gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>',
    all:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    activity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12h4l2 6 4.5-15 2 9h4.5"/></svg>',
    cells:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3M8 7v10M13 7v10"/></svg>',
    protect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 5 6v5.6c0 4 2.8 7.2 7 8.9 4.2-1.7 7-4.9 7-8.9V6z"/><path d="m9.3 12.2 1.9 1.9 3.5-3.6"/></svg>',
    folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5a2 2 0 0 1 2-2h3.2l2 2.4h7.8a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2z"/></svg>',
    folderOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.3a2 2 0 0 1 2-2h3l2 2.3h7.9a2 2 0 0 1 2 2v.9H6.6a2 2 0 0 0-1.9 1.4L3.5 16z"/><path d="M3.5 16l1.6-5.1A2 2 0 0 1 7 9.5h13.8a1 1 0 0 1 .95 1.3l-1.5 5.2a2 2 0 0 1-1.9 1.5H5.5a2 2 0 0 1-2-2z"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/></svg>',
    list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
    ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-8.5 8.5M18 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5.5"/></svg>',
    trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M6 7l1 12.5A1.5 1.5 0 0 0 8.5 21h7A1.5 1.5 0 0 0 17 19.5L18 7"/></svg>'
  };

  
  var UID=null, NAME='', PRODUCTS=[], LOADED=false;
  var STATE={folders:[],assign:{}};
  var VIEW={type:'dashboard',id:null}, Q='', MODE='list';
  var WS2={dashboard:'Passports',portfolio:'Readiness',packs:'Partner Packs',integrations:'Integrations'};
  function W2(k,d){return window.__WS_NAMES&&WS2[k]?WS2[k]:d;}
  var KSEARCH={rows:null,suggestions:null,loading:null,shown:[],active:-1};
  function skey(){return 'signal_hub_'+(UID||'anon');}
  function loadState(){try{STATE=JSON.parse(localStorage.getItem(skey()))||{};}catch(e){STATE={};}STATE.folders=STATE.folders||[];STATE.assign=STATE.assign||{};STATE.collapsed=STATE.collapsed||{};}
  function saveState(){try{localStorage.setItem(skey(),JSON.stringify(STATE));}catch(e){}foldersPush();}
   
  var FSYNC={read:false,timer:0,sent:''};
  function foldersBody(){return JSON.stringify({folders:STATE.folders||[],assign:STATE.assign||{}});}
  function foldersPull(){
    FSYNC.read=false;
    if(!UID||!window.ADFetch)return;
    window.ADFetch(SERVER_API+'/api/workspace/folders',{cache:'no-store'})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){
        if(!d)return;
        var mine=(STATE.folders||[]).length;
        FSYNC.read=true;
        if(!(d.folders||[]).length&&mine){foldersPush(true);return;}
        STATE.folders=d.folders||[];STATE.assign=d.assign||{};FSYNC.sent=foldersBody();
        try{localStorage.setItem(skey(),JSON.stringify(STATE));}catch(e){}
        renderSide();if(VIEW.type==='dashboard'&&!DETAIL.g)renderMain();
      }).catch(function(){});
  }
  function foldersPush(now){
    if(!UID||!FSYNC.read||!window.ADFetch)return;
    clearTimeout(FSYNC.timer);
    FSYNC.timer=setTimeout(function(){
      var body=foldersBody();if(body===FSYNC.sent)return;
      window.ADFetch(SERVER_API+'/api/workspace/folders',{method:'POST',
        headers:{'Content-Type':'application/json'},body:body})
        .then(function(r){if(r.ok)FSYNC.sent=body;else toast('Folders could not be saved just now');})
        .catch(function(){toast('Folders could not be saved just now');});
    },now?0:350);
  }
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function uid(){return 'f'+Math.abs(Date.now()%1e9).toString(36)+Math.floor(Math.random()*1e4).toString(36);}
  function el(id){return document.getElementById(id);}
  function toast(m){var t=el('hubToast');t.textContent=m;t.className='on';clearTimeout(t._h);t._h=setTimeout(function(){t.className='';},2600);}

  
  
  function knowledgeContext(){
    var map={passports:'passport digital product passport',retail:'retail marketplace market access',radar:'regulation compliance what applies',consumer:'consumer claims evidence',portfolio:'product data evidence readiness',branding:'product identity implementation',integrations:'integration product data architecture'};
    var words=map[VIEW.type]||'product guidance';
    if(VIEW.type==='product'){
      var p=PRODUCTS.filter(function(x){return x.gtin===VIEW.id;})[0]||{}; words+=' '+(p.category||'')+' '+(p.name||'');
    }
    if(VIEW.type==='upload'&&VIEW.id&&VIEW.id.indexOf('cat:')===0)words+=' '+VIEW.id.slice(4).replace(/-/g,' ');
    return words.toLowerCase();
  }
  function knowledgePlaceholder(){
    return {passports:'Search passport guidance',retail:'Search retail and market-access guidance',radar:'Search regulation and compliance guidance',consumer:'Search claims and evidence guidance',portfolio:'Search product-data guidance'}[VIEW.type]||'Search product guidance';
  }
  function knowledgeLoad(){
    if(KSEARCH.rows&&KSEARCH.suggestions)return Promise.resolve(KSEARCH.rows);
    if(KSEARCH.loading)return KSEARCH.loading;
    KSEARCH.loading=Promise.all([
      fetch('/assets/knowledge-search.json').then(function(r){if(!r.ok)throw new Error('Knowledge search unavailable');return r.json();}),
      fetch('/assets/knowledge-suggestions.json').then(function(r){if(!r.ok)throw new Error('Knowledge suggestions unavailable');return r.json();})
    ]).then(function(d){KSEARCH.rows=(d[0]&&d[0].resources)||[];KSEARCH.suggestions=(d[1]&&d[1].suggestions)||[];return KSEARCH.rows;}).catch(function(){KSEARCH.rows=[];KSEARCH.suggestions=[];return KSEARCH.rows;});
    return KSEARCH.loading;
  }
  function knowledgeSuggestionScope(){
    return 'workspace_'+({passports:'passports',retail:'retail',radar:'radar',consumer:'consumer',portfolio:'portfolio',integrations:'integrations'}[VIEW.type]||'default');
  }
  function knowledgeSuggestions(){
    var scope=knowledgeSuggestionScope(), rows=(KSEARCH.suggestions||[]).filter(function(r){return (r.scopes||[]).indexOf(scope)>=0;});
    if(!rows.length&&scope!=='workspace_default')rows=(KSEARCH.suggestions||[]).filter(function(r){return (r.scopes||[]).indexOf('workspace_default')>=0;});
    return rows.slice(0,4);
  }
  function knowledgeWords(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);}
  function knowledgeRank(q){
    var query=knowledgeWords(q), context=knowledgeWords(knowledgeContext());
    if(!query.length)return [];
    return (KSEARCH.rows||[]).map(function(r){
      var title=((r.t||'')+' '+(r.q||'')).toLowerCase(), all=(title+' '+(r.s||'')+' '+(r.k||[]).join(' ')+' '+(r.c||[]).join(' ')+' '+(r.terr||'')+' '+(r.u||'')).toLowerCase();
      var score=0,matched=0;
      query.forEach(function(w){if(title.indexOf(w)>=0){score+=8;matched++;}else if(all.indexOf(w)>=0){score+=3;matched++;}});
      context.forEach(function(w){if(w.length>3&&all.indexOf(w)>=0)score+=.45;});
      if(title.indexOf(query.join(' '))>=0)score+=12;
      return {r:r,score:score,matched:matched};
    }).filter(function(x){return x.matched===query.length;}).sort(function(a,b){return b.score-a.score||(a.r.t||'').length-(b.r.t||'').length;}).slice(0,6);
  }
  function knowledgeClose(){var out=el('wsKnowledgeResults'),q=el('wsKnowledgeQ');if(out)out.hidden=true;if(q){q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant');}KSEARCH.active=-1;}
  function knowledgePaint(){
    var q=el('wsKnowledgeQ'),out=el('wsKnowledgeResults');if(!q||!out)return;
    var text=q.value.trim();
    if(text.length<2){
      var suggestions=knowledgeSuggestions();
      if(!suggestions.length){knowledgeClose();return;}
      KSEARCH.shown=[];KSEARCH.active=-1;
      out.innerHTML='<li class="ws-ksearch-scope" role="presentation">Relevant to this view · editor selected</li>'+suggestions.map(function(r,i){return '<li class="ws-ksearch-result ws-ksearch-suggestion" data-ad-m="workspace-search-result" data-result-position="'+(i+1)+'" data-result-signal="'+esc(r.signal)+'" data-workspace-context="'+esc(VIEW.type)+'" role="presentation"><a href="'+esc(r.route)+'"><b>'+esc(r.label)+'</b><small>Contextually relevant · '+esc(r.reason)+'</small></a></li>';}).join('');
      out.hidden=false;q.setAttribute('aria-expanded','true');return;
    }
    KSEARCH.shown=knowledgeRank(text);KSEARCH.active=Math.min(KSEARCH.active,KSEARCH.shown.length-1);
    out.innerHTML=KSEARCH.shown.length?'<li class="ws-ksearch-scope" role="presentation">Prioritised for this view · searches all Knowledge</li>'+KSEARCH.shown.map(function(x,i){var r=x.r;return '<li class="ws-ksearch-result'+(i===KSEARCH.active?' is-active':'')+'" id="wsKr'+i+'" data-ad-m="workspace-search-result" data-result-position="'+(i+1)+'" data-result-signal="ranked" data-workspace-context="'+esc(VIEW.type)+'" role="option" aria-selected="'+(i===KSEARCH.active?'true':'false')+'"><a href="'+esc(r.u)+'"><b>'+esc(r.t||r.q)+'</b><small>'+esc(r.terr||'Knowledge')+'</small></a></li>';}).join(''):'<li class="ws-ksearch-empty">No close match. Try a product, regulation or data question.</li>';
    out.hidden=false;q.setAttribute('aria-expanded','true');if(KSEARCH.active>=0)q.setAttribute('aria-activedescendant','wsKr'+KSEARCH.active);else q.removeAttribute('aria-activedescendant');
  }
  function knowledgeSync(){var q=el('wsKnowledgeQ');if(q)q.placeholder=knowledgePlaceholder();knowledgeClose();}
  function knowledgeGo(i){var out=el('wsKnowledgeResults'),a=out&&out.querySelectorAll('.ws-ksearch-result a')[i];if(a)a.click();}
  function knowledgeInit(){
    var form=el('wsKnowledgeSearch'),q=el('wsKnowledgeQ'),out=el('wsKnowledgeResults');if(!form||!q||!out)return;
    if(form.getAttribute('data-wired')==='1'){knowledgeSync();return;}form.setAttribute('data-wired','1');
    form.addEventListener('submit',function(e){e.preventDefault();if(KSEARCH.shown.length)knowledgeGo(KSEARCH.active>=0?KSEARCH.active:0);});
    q.addEventListener('input',function(){KSEARCH.active=-1;knowledgeLoad().then(knowledgePaint);});
    q.addEventListener('focus',function(){knowledgeLoad().then(knowledgePaint);});
    q.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var d=e.key==='ArrowDown'?1:-1;KSEARCH.active=Math.max(0,Math.min(KSEARCH.shown.length-1,KSEARCH.active+d));knowledgePaint();}else if(e.key==='Enter'&&KSEARCH.shown.length){e.preventDefault();knowledgeGo(KSEARCH.active>=0?KSEARCH.active:0);}else if(e.key==='Escape')knowledgeClose();});
    document.addEventListener('click',function(e){if(!form.contains(e.target))knowledgeClose();});
    knowledgeSync();
  }

  
   
   
  function adb(s){return String(s).replace(/(Activate)(Measurement|Protect|Physical|&amp;Measure|&amp;Track|&Measure|&Track)/g,
    function(_,a,b){return '<span class="adb">'+a+'<i>'+(b.charAt(0)==='&'&&b.indexOf('&amp;')!==0?'&amp;'+b.slice(1):b)+'</i></span>';});}
  function pini(p){var s=(p.brand||p.name||'S').trim();
    var w=s.split(/\s+/).filter(function(x){return x&&/[A-Za-z0-9]/.test(x[0]);});
    var f=w[0]||'S';var a=f[0]||'';var b=(w[1]&&w[1][0])||(f[1]||'');
    return (a+b).toUpperCase()||'S';}
  function assignOf(g){return STATE.assign[g]||[];}
  function folderById(id){for(var i=0;i<STATE.folders.length;i++)if(STATE.folders[i].id===id)return STATE.folders[i];return null;}
  function folderCount(id){var n=0;PRODUCTS.forEach(function(p){if(assignOf(p.gtin).indexOf(id)>=0)n++;});return n;}
  function viewProducts(){
    var list=PRODUCTS.slice();
    if(VIEW.type==='folder')list=list.filter(function(p){return assignOf(p.gtin).indexOf(VIEW.id)>=0;});
    if(Q){var q=Q.toLowerCase();list=list.filter(function(p){return ((p.name||'')+' '+(p.brand||'')+' '+(p.gtin||'')).toLowerCase().indexOf(q)>=0;});}
    return ADLists.order('all',list,sortValues('passports'));
  }

  
  var CHEV='<svg class="grp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  function grpOpen(id){return !(STATE.collapsed&&STATE.collapsed[id]);}
  function grp(id,label,items,extra){var o=grpOpen(id);return '<div class="side-grp'+(o?'':' closed')+'" data-grp="'+id+'"><span class="gl">'+label+'</span>'+(extra||'')+CHEV+'</div><div class="grp-items"'+(o?'':' style="display:none"')+' data-items="'+id+'">'+items+'</div>';}
   
  var ACCESS={signed_in:false,access_status:'public',capabilities:[],loaded:false};
   
  var CREDIT_SEEN=null,CREDIT_AT=0;
  function creditsWatch(n){
    var acct=window.SignalAuth&&SignalAuth.account;
    if(!acct||typeof n!=='number')return;
    var wanted=/[?&]topup=1\b/.test(location.search);
    if(wanted){try{history.replaceState(null,'',location.pathname+location.search.replace(/[?&]topup=1\b/,'').replace(/^&/,'?')+location.hash);}catch(e){}}
    var shown=false;try{shown=!!sessionStorage.getItem('ad-credits-zero');}catch(e){}
    if(wanted)acct.open(n<=0?'depleted':null,'email');
    else if(n<=0&&!shown&&CREDIT_SEEN!==0){try{sessionStorage.setItem('ad-credits-zero','1');}catch(e){}acct.open('depleted','workspace');}
    CREDIT_SEEN=n;CREDIT_AT=Date.now();
  }
  window.addEventListener('focus',function(){
    var acct=window.SignalAuth&&SignalAuth.account;
    if(!acct||CREDIT_SEEN===null||Date.now()-CREDIT_AT<30000)return;
    CREDIT_AT=Date.now();
    acct.load().then(function(a){if(!a||a._status!==200)return;SignalAuth.setCredits(a.balance);
      if(a.balance<=0&&CREDIT_SEEN>0){CREDIT_SEEN=0;acct.open('depleted','workspace');}else CREDIT_SEEN=a.balance;});
  });
   
  function watchLink(t){
    var m=/[?&](un)?watch=([^&#]+)/.exec(location.search);
    if(!m||!t)return;
    var route=decodeURIComponent(m[2]).replace(/\/$/,''),on=!m[1];
    try{history.replaceState(null,'',location.pathname+location.search.replace(m[0],'').replace(/^&/,'?')+location.hash);}catch(e){}
    if(!/^\/knowledge\/[a-z0-9\/-]{1,180}$/.test(route))return;
    (window.ADFetch||window.fetch)(SERVER_API+'/api/my/watch',{method:'POST',
      headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({route:route,on:on})})
      .then(function(r){toast(r.ok?(on?"Done. We'll email you when that page moves.":"Done. No more emails about that page."):"That didn't save. Try the link again in a moment.");})
      .catch(function(){toast("That didn't save. Try the link again in a moment.");});
  }
  function loadAccess(){
    if(!window.SignalAuth||!SignalAuth.token)return Promise.resolve(ACCESS);
    return SignalAuth.token().then(function(t){
      if(!t){ACCESS.loaded=true;return ACCESS;}
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/access/me',
        {headers:{Authorization:'Bearer '+t}})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(d){
          if(d&&d.access_status){
            ACCESS={signed_in:!!d.signed_in,access_status:d.access_status,
              capabilities:d.capabilities||[],credit_balance:d.credit_balance,
              credits_topped_up:!!d.credits_topped_up,loaded:true};
            if(window.SignalAuth&&typeof window.SignalAuth.setCredits==='function')
              window.SignalAuth.setCredits(d.credit_balance,d.credits_topped_up);
            creditsWatch(d.credit_balance);
            if(d.signed_in)watchLink(t);
          }
          else ACCESS.loaded=true;
          return ACCESS;
        });
    }).catch(function(){
       
      ACCESS.loaded=true; return ACCESS;
    });
  }
  function accessState(){ return (ACCESS&&ACCESS.access_status)||'public'; }
   
  function applyAccess(){
    document.documentElement.classList.toggle('ws-gated-build',!mayFinish());
  }
   
  function mayBuild(){ return accessState()!=='suspended'; }
  function mayFinish(){ var s=accessState(); return s==='approved'||s==='public'; }
  function waiting(){ return accessState()==='pending'; }
  function withdrawn(){ return accessState()==='suspended'; }
  var GATE_TIP={
    pending:'Your account is being set up. We will be in touch shortly.',
    suspended:'This account\'s access has been withdrawn. Talk to us and we will sort it out.'};
  function gateTip(){ return GATE_TIP[accessState()]||''; }


  function catPill(c){
    var cls=c.tier==='live'?'is-live':(c.tier==='research'?'is-research':'is-closed');
    return '<span class="addp-p '+cls+'">'+
      esc(c.tier_label)+'</span>';
  }
   
  var CAT_SHOWCASE={batteries:'battery',detergents:'detergent',textiles:'textile',
                    toys:'toy'};
  function showcaseFor(slug){
    var k=CAT_SHOWCASE[slug]; if(!k)return '';
    var a=(SHOWCASE&&SHOWCASE.products)||[];
    for(var i=0;i<a.length;i++)if(a[i].category===k)return a[i].id;
    return '';
  }
  function categoryOf(slug){
    var cs=(CATS&&CATS.categories)||[];
    for(var i=0;i<cs.length;i++)if(cs[i].slug===slug)return cs[i];
    return null;
  }
  function renderSide(){
    var s=el('side');var h='';
    var kf=el('wsKnowledgeSearch');if(kf&&kf.parentNode)kf.parentNode.removeChild(kf);
    h+='<div class="addp-w"><a class="addp'+(mayBuild()?'':' is-gated')+'" id="navUpload" role="button" tabindex="0" '+
      'aria-haspopup="dialog"'+(mayBuild()?'':' data-tip="'+esc(gateTip())+'"')+'>'+ICON.plus+'{Activate} Passport</a></div>';
    h+='<button class="cmdk-open" id="navCmdk" title="Search or jump to…">'+ICON.search+'<span>Search or jump to…</span><kbd>⌘K</kbd></button>';
    if(window.ADComponents&&ADComponents.words())h+='<button type="button" class="cs-nav-scan" id="navScan">'+ICON.search+'<span>'+esc(ADComponents.words().service_scan)+'</span></button>';
    if(window.__WS_HOME)h+='<div class="grp-items side-home">'+navItem('home',null,'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M15.5 8.5l-2 5-5 2 2-5z"></path></svg>','Home','')+'</div>';
    h+='<div class="grp-items side-top">'+navItem('dashboard',null,ICON.dash,W2('dashboard','Products'),LOADED?accountTotal():'')+'</div>'
      
      +'<div class="grp-items side-bin">'+navItem('bin',null,ICON.trash,BIN_WORDS.rail,BIN.count==null?'':BIN.count)+'</div>';
    h+=grp('share','Share',navItem('packs',null,ICON.packs,W2('packs','Product Packs'),''));
    h+=grp('insights','Intelligence',
        navItem('portfolio',null,ICON.portfolio,W2('portfolio','Passport Readiness'),'')
       +(batteryOnlyAccount()?'':navItem('activity',null,ICON.activity,'Measurement',''))
       +navItem('protect',null,ICON.protect,'Tracking',''));
    h+=grp('tools','Tools',
        navItem('imports',null,ICON.upload,'Imports','')
       +navItem('labels',null,ICON.label,'Label Printer','')
       +navItem('branding',null,ICON.brand,'Branding','')
       +navMaybe('integrations',null,ICON.integ,W2('integrations','Connections'),''));
    h+=grp('developer','Developer',navMaybe('apikeys',null,ICON.key,'API Keys','')+navMaybe('webhooks',null,ICON.hook,'Webhooks','')+navItem('apidocs',null,ICON.docs,'API Docs',''));
    
    
    h+=grp('help','Help',navItem('settings',null,ICON.prefs,'My Preferences','')+
      '<a class="nav-i nav-link" href="/account" data-tip="'+esc(TIP.account||'')+'">'+ICON.user+'<span class="nm">Account</span>'+ICON.out+'</a>'+
      '<div class="side-help" id="sideHelp"></div>'+
      '<a class="side-link" href="/" data-ad-home>ActivateDigital home</a>');
    s.innerHTML=h;
    binWire(s);
    var hp=el('sideHelp');if(hp&&kf)hp.appendChild(kf);
    Array.prototype.forEach.call(s.querySelectorAll('.side-grp'),function(g){g.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.add'))return;var id=g.getAttribute('data-grp');if(!id)return;STATE.collapsed=STATE.collapsed||{};STATE.collapsed[id]=!STATE.collapsed[id];saveState();renderSide();});});

    
    Array.prototype.forEach.call(s.querySelectorAll('.nav-i:not(.nav-link)'),function(n){
      var type=n.getAttribute('data-t'),id=n.getAttribute('data-id');
      n.addEventListener('click',function(e){
        if(e.target.classList.contains('del')||e.target.classList.contains('nm')&&e.target.isContentEditable)return;
        if(n.tagName==='A'){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button>0)return;e.preventDefault();}
        VIEW={type:type,id:id};Q='';renderSide();renderMain();
      });
      if(type==='folder'){
        
        n.addEventListener('dragover',function(e){e.preventDefault();n.classList.add('drop-hot');});
        n.addEventListener('dragleave',function(){n.classList.remove('drop-hot');});
        n.addEventListener('drop',function(e){e.preventDefault();n.classList.remove('drop-hot');
          var g=e.dataTransfer.getData('text/gtin');if(!g)return;
          var a=STATE.assign[g]||[];if(a.indexOf(id)<0){a.push(id);STATE.assign[g]=a;saveState();
            var f=folderById(id);toast('Added to '+(f?f.name:'folder'));renderSide();renderMain();}
        });
        
        var nm=n.querySelector('.nm');
        nm.addEventListener('dblclick',function(e){e.stopPropagation();nm.contentEditable='true';nm.focus();
          var r=document.createRange();r.selectNodeContents(nm);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);});
        nm.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();nm.blur();}});
        nm.addEventListener('blur',function(){nm.contentEditable='false';var f=folderById(id);if(f){f.name=(nm.textContent||'').trim()||f.name;nm.textContent=f.name;saveState();}});
        var del=n.querySelector('.del');
        if(del)del.addEventListener('click',function(e){e.stopPropagation();
          STATE.folders=STATE.folders.filter(function(x){return x.id!==id;});
          Object.keys(STATE.assign).forEach(function(g){STATE.assign[g]=STATE.assign[g].filter(function(x){return x!==id;});});
          if(VIEW.type==='folder'&&VIEW.id===id)VIEW={type:'all',id:null};
          saveState();toast('Folder deleted');renderSide();renderMain();});
      }
    });
    var _up=el('navUpload');
    if(_up){
      _up.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();addmOpen(null);});
      _up.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();addmOpen(null);}});
    }
    var _ck=el('navCmdk');if(_ck)_ck.addEventListener('click',cmdkOpen);
    var scan=el('navScan');if(scan)scan.onclick=function(){ADCodeScanner.open({words:ADComponents.words(),onValue:function(value){VIEW={type:'component-service',id:value};Q='';renderSide();renderMain();}});};
    var nf=el('newFolder');
    if(nf)nf.addEventListener('click',function(){
      var f={id:uid(),name:'New folder'};STATE.folders.push(f);saveState();VIEW={type:'folder',id:f.id};renderSide();renderMain();
      
      var node=el('side').querySelector('.nav-i[data-id="'+f.id+'"] .nm');
      if(node){node.contentEditable='true';node.focus();var r=document.createRange();r.selectNodeContents(node);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);}
    });
  }
  function navItem(type,id,icon,name,count,removable){
    var on=((VIEW.type===type&&VIEW.id==id)||(type==='dashboard'&&VIEW.type==='product'))?' on':'';
    var ic=(type==='folder'&&on)?ICON.folderOpen:icon;
    var tip=(id&&TIP[id])?(' data-tip="'+esc(TIP[id])+'"'):(TIP[type]?(' data-tip="'+esc(TIP[type])+'"'):'');
     
    var href=(!id&&WS_PATH[type])?'/workspace/'+WS_PATH[type]:'',tag=href?'a':'div';
    return '<'+tag+(href?' href="'+href+'"':'')+' class="nav-i'+on+'" data-t="'+type+'"'+(id?' data-id="'+id+'"':'')+tip+'>'+ic+
      '<span class="nm">'+adb(esc(name))+'</span>'+
      (count!==''?'<span class="ct'+(type==='dashboard'&&ROOMNEED?' is-need':'')+'">'+count+'</span>':'')+
      (removable?'<button class="del" title="Delete folder">'+ICON.trash+'</button>':'')+'</'+tag+'>';
  }

   
   
   
  var API_HOST='https://activatedigital.ai';
  var GATED_VIEWS=['apikeys','webhooks'];
  function navGated(type,icon,name){
    return '<div class="nav-i is-off" aria-disabled="true" data-tip="'+esc(gateTip())+'">'+
      icon+'<span class="nm">'+esc(name)+'</span><span class="soont">Pending</span></div>';
  }
  function navMaybe(type,id,icon,name,count){
    if(!mayFinish()&&GATED_VIEWS.indexOf(type)>=0)return navGated(type,icon,name);
    return navItem(type,id,icon,name,count);
  }
  function firstName(){var n=NAME||'';if(n)return n.split(/\s+/)[0];return 'there';}
  function osSoon(id,name,icon){
    var on=(VIEW.type==='soon'&&VIEW.id===id)?' on':'';
    return '<div class="nav-i soon'+on+'" data-t="soon" data-id="'+id+'"'+(TIP[id]?(' data-tip="'+esc(TIP[id])+'"'):'')+'>'+icon+'<span class="nm">'+esc(name)+'</span><span class="soont">Pending</span></div>';
  }
  var SOON={
    passports:"Every product's Digital Product Passport, live and shareable, with each value traced to its source. Building next.",
    radar:"The rules in force for each product, watched for its lifetime, with honest alerts when something changes. Building next.",
    retail:"Readiness and the pre-filled submission pack for each retailer you sell to. Building next.",
    label:"Generate and print GS1 barcode labels for your products.",
    apikeys:"Programmatic access to your product records.",
    webhooks:"Get notified in your own systems the moment a product or its readiness changes.",
    apidocs:"Reference for building on ActivateDigital.",
    team:"Invite colleagues and manage who can see and edit your products.",
    branding:"Your logo and colours across passports and consumer packs.",
    integrations:"The shops your products come from, and what connects to them.",
    notifications:"Alerts about your products and account.",
    subscription:"Your plan and usage.",
    settings:"Your answers, which shape what ActivateDigital shows you.",
    account:"Your company, team, plan and documents."
  };
  var SOONLABEL={passports:'Passports',radar:'Compliance Radar',retail:'Retail Readiness',label:'Label Printer',apikeys:'API Keys',webhooks:'Webhooks',apidocs:'API Docs',team:'Team',branding:'Branding',integrations:'Connections',notifications:'Notifications',subscription:'Subscription',settings:'My Preferences'};
   
  function upgradeView(){
    return '<div class="dv-main"><div class="dv-head"><div class="t"><h1>Upgrade</h1>'+
      '<p>Go deeper on every passport. Deep run searches for longer and reads more documents, so more of each passport is filled before anyone has to type.</p></div></div>'+
      '<div class="soonpanel"><div class="tag">Deep run</div><h3>What an upgrade adds</h3>'+
      '<p>Up to 20 searches and 40 documents per battery, over up to three minutes, against up to 6 searches and 90 seconds with Run now.</p>'+
      '<p>Plans are set up with each account for now. Get in touch and we will work out what fits.</p>'+
      '<a class="btn btn-primary" style="margin-top:14px" href="/about?topic=Upgrade%20to%20Deep%20run#contact">Contact us to upgrade</a></div></div>';
  }
  window.SignalHub={go:function(view){if(ADDM.el&&!ADDM.el.classList.contains('hide')){addmClose(true);ADDM.ours=false;try{history.replaceState(null,'',location.href);}catch(_){}}VIEW={type:String(view),id:null};Q='';renderSide();renderMain();try{window.scrollTo(0,0);}catch(_){}}};

  function showcasePanel(){
    return '<div class="soonpanel" style="margin-top:16px"><div class="tag">Showcase</div>'+
      '<h3>Showcase passports</h3>'+
      '<p>Three battery showcase passports sit alongside your own products, in every workspace. Removing one hides it from your view only; nothing is deleted for anyone else. This puts back any you have removed.</p>'+
      '<button class="btn btn-primary" style="margin-top:14px" onclick="return window.SignalSampleReset&&window.SignalSampleReset()">Restore showcase passports</button></div>';
  }
   
  function renderSettings(m){
    m.innerHTML='<div class="main-h"><h2>My Preferences</h2></div>'+
      '<section class="ya" aria-labelledby="yaH"><h3 id="yaH">Your answers</h3>'+
      '<p class="ya-s">Each one shapes what ActivateDigital shows you. Change or delete any of them.</p>'+
      '<div id="yaList">'+SPIN+'</div></section>'+
      '<a class="ya-acct" href="/account">'+ICON.user+'<span><b>Account</b><small>Your company, team, plan and documents are in Account.</small></span>'+ICON.out+'</a>'+showcasePanel();
    yaLoad();
  }
  function yaLabels(q,v){
    var all=(q.options||[]).concat(q.retired||[]),out=[];
    (Array.isArray(v)?v:[v]).forEach(function(x){for(var i=0;i<all.length;i++)if(all[i].value===x){out.push(all[i].label);return;}out.push(String(x));});
    return out.join(', ');
  }
  function yaLoad(){
    profileGet().then(function(d){
      var box=el('yaList');if(!box)return;
      if(!d){box.innerHTML='<p class="ya-s">Your answers could not be loaded. Try again in a moment.</p>';return;}
      profileHint(d);
      var f=d.fields||{};
       
      function _ans(k){var x=(f[k]||{}).value;return x!=null&&x!==''&&!(Array.isArray(x)&&!x.length);}
      var _cat=(d.catalogue||[]).filter(function(q){return !(q.field==='data_home'&&_ans('systems'));});
      box.innerHTML=_cat.map(function(q){
        var v=(f[q.field]||{}).value,has=v!=null&&v!==''&&!(Array.isArray(v)&&!v.length);
        return '<div class="ya-r" data-f="'+esc(q.field)+'"><div class="ya-q">'+esc(q.ask)+'</div>'+
          '<div class="ya-a">'+(has?esc(yaLabels(q,v)):'<span class="ya-n">Not answered</span>')+'</div>'+
          '<div class="ya-b"><button type="button" data-ya-edit>'+(has?'Change':'Answer')+'</button>'+
          (has?'<button type="button" data-ya-del>Delete</button>':'')+'</div>'+
          '<div class="ya-o" hidden>'+(q.options||[]).map(function(o){
            var on=has&&(Array.isArray(v)?v.indexOf(o.value)>=0:v===o.value);
            return '<button type="button" data-v="'+esc(o.value)+'" aria-pressed="'+on+'">'+esc(o.label)+'</button>';}).join('')+
          (q.many?'<button type="button" class="ya-save" data-ya-save>Save</button>':'')+'</div></div>';
      }).join('');
      Array.prototype.forEach.call(box.querySelectorAll('.ya-r'),function(r){
        var q=null,fld=r.getAttribute('data-f');
        (d.catalogue||[]).forEach(function(c){if(c.field===fld)q=c;});
        var opts=r.querySelector('.ya-o');
        r.querySelector('[data-ya-edit]').addEventListener('click',function(){opts.hidden=!opts.hidden;});
        var del=r.querySelector('[data-ya-del]');
        if(del)del.addEventListener('click',function(){estPost('/api/my/profile',{field:fld,clear:true}).then(yaLoad);});
        function save(v){estPost('/api/my/profile',{field:fld,value:v}).then(yaLoad);}
        Array.prototype.forEach.call(opts.querySelectorAll('[data-v]'),function(b){b.addEventListener('click',function(){
          if(!q.many){save(b.getAttribute('data-v'));return;}
          b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
        });});
        var sv=r.querySelector('[data-ya-save]');
        if(sv)sv.addEventListener('click',function(){
          var v=Array.prototype.filter.call(opts.querySelectorAll('[data-v]'),function(b){return b.getAttribute('aria-pressed')==='true';})
            .map(function(b){return b.getAttribute('data-v');});
          if(v.length)save(v);else estPost('/api/my/profile',{field:fld,clear:true}).then(yaLoad);
        });
      });
    }).catch(function(){});
  }
  function soonView(id){
    var extra=id==='settings'?showcasePanel():'';
    return '<div class="main-h"><h2>'+esc(SOONLABEL[id]||'Coming soon')+'</h2></div>'+
      '<div class="soonpanel"><div class="tag">Building next</div><h3>'+esc(SOONLABEL[id]||'')+'</h3><p>'+esc(SOON[id]||'Coming soon.')+'</p></div>'+extra;
  }
   
  function roomHead(){
    return '<div class="rm-head"><div class="rm-head-t"><h2>'+W2('dashboard','Products')+'</h2>'+
      '</div>'+
      (mayBuild()?'<button type="button" class="rm-add ad-passport-start" id="rmAdd">'+ICON.plus+'{Activate} Passport</button>':'')+
      '</div>';
  }
   
  function idDigits(p){var d=String((p&&p.identifier)||'').replace(/\D/g,'');return d.length>=8?d:'';}
   
  function kindOf(p){
    if(p.textile||(window.SignalTextiles&&SignalTextiles.isTextile&&SignalTextiles.isTextile(p.gtin)))return 'textile';
    if(isBatteryRow(p.gtin))return 'battery';
    return p.category||'';
  }
   
  function batteryOnlyAccount(){
    if(TXPENDING||TXPARTIAL)return false;
    var n=0,only=true;
    PRODUCTS.forEach(function(p){if(isDemo(p.gtin))return;n++;if(kindOf(p)!=='battery')only=false;});
    return n>0&&only;
  }
   
  function batteryWords(){var b=batteryOnlyAccount();try{if(!TXPENDING){if(b)localStorage.setItem('ad-acct-kind','battery');else localStorage.removeItem('ad-acct-kind');}}catch(e){}return b;}
  function showcaseVisible(){
    if(TXPENDING)return PRODUCTS;
    var kinds={},n=0;
    PRODUCTS.forEach(function(p){if(!isDemo(p.gtin)){n++;kinds[kindOf(p)]=1;}});
    if(!n)return PRODUCTS;
    return PRODUCTS.filter(function(p){return !isDemo(p.gtin)||kinds[(showcaseRecord(p.gtin)||{}).category||p.category];});
  }
  function roomProducts(){
    var keep=[],by={};
    showcaseVisible().forEach(function(p){
       
      var d=idDigits(p),k=d?((p.category||'')+'|'+d+'|'+(p.serial||'')):'';
      if(!k){keep.push(p);return;}
      var have=by[k];
      if(!have){p._earlier=[];by[k]=p;keep.push(p);return;}
      if(productTime(p)>productTime(have)){
        p._earlier=[have].concat(have._earlier||[]);have._earlier=[];
        keep[keep.indexOf(have)]=p;by[k]=p;
      }else{have._earlier.push(p);}
    });
    return keep;
  }
   
  function liveHref(p){
    var a=String((p&&p.address)||'');
    if(a.charAt(0)==='/'&&a.charAt(1)!=='/')return 'https://dppcode.org'+a;
    if(/^https:\/\/dppcode\.org\//.test(a))return a;
    var d=gtin14(p);return d?'https://dppcode.org/01/'+d:'';
  }
   
  function gtin14(p){
    var d=idDigits(p)||(/^\d+$/.test(String(p&&p.gtin||''))?String(p.gtin):'');
    if([8,12,13,14].indexOf(d.length)<0)return '';
    d=('00000000000000'+d).slice(-14);
    var sum=0;for(var i=0;i<13;i++)sum+=(+d[i])*(i%2?1:3);
    return ((10-sum%10)%10)===+d[13]?d:'';
  }
  var ROOMF={kind:'all',id:null}, PICK={};
   
  var SMART=[['answer','Needs you'],['approve','To approve'],['ready','Approved'],['live','Live']];
   
  var SMART_ID={nogtin:'No GTIN',badgtin:'GTIN fails its check digit',linked:'Live with a GS1 Digital Link'};
  function readinessOf(p){return passReadiness(RECORDS[p.gtin])||null;}
  function needsYou(r){return typeof r.needs_you==='number'?r.needs_you>0:true;}
  function smartHas(id,p){
    var r=readinessOf(p);
    if(id==='ready')return !!(r&&r.complete&&!r.published);
    if(id==='live')return !!(r&&r.published);
    if(id==='answer')return !!(r&&!r.complete&&!r.published&&needsYou(r));
    if(id==='approve')return !!(r&&!r.complete&&!r.published&&!needsYou(r)&&r.approvable>0);
    if(id==='complete')return !!(r&&(r.complete||r.published));
    if(id.indexOf('cat:')===0)return (p.category||'')===id.slice(4);
    if(SMART_ID[id]){var i=cbIdentity(p);return id==='nogtin'?!i.has:id==='badgtin'?i.has&&!i.valid:i.valid&&!!(r&&r.published);}
    return true;
  }
  function roomFiltered(){
    var list=roomProducts();
    if(ROOMF.kind==='folder')list=list.filter(function(p){return assignOf(p.gtin).indexOf(ROOMF.id)>=0;});
    if(ROOMF.category)list=list.filter(function(p){return (p.category||'')===ROOMF.category;});
    if(ROOMF.status)list=list.filter(function(p){return smartHas(ROOMF.status,p);});
    return list;
  }
  function roomFilterName(){
    if(ROOMF.kind==='folder'){var f=folderById(ROOMF.id);return f?f.name:'';}
    if(ROOMF.category)return catName(ROOMF.category)||'Category';
    if(ROOMF.status==='complete')return 'Passports complete';
    if(SMART_ID[ROOMF.status])return SMART_ID[ROOMF.status];
    for(var i=0;i<SMART.length;i++)if(SMART[i][0]===ROOMF.status)return SMART[i][1];
    return '';
  }
  function roomCats(){
    var seen={},out=[];
    roomProducts().forEach(function(p){var c=p.category||'';if(c&&!seen[c]){seen[c]=1;out.push(c);}});
    return out.length>1?out:[];
  }
   
  function roomFold(){
    var all=roomProducts().filter(function(p){return (!ROOMF.category||(p.category||'')===ROOMF.category)&&(ROOMF.kind!=='folder'||assignOf(p.gtin).indexOf(ROOMF.id)>=0);});
    function opt(v,label,count,on){return '<option value="'+esc(v)+'"'+(on?' selected':'')+'>'+esc(label)+(count==null?'':' ('+count+')')+'</option>';}
    function pick(id,label,body){return '<label class="rm-fs"><span class="rm-fl">'+label+'</span><select id="'+id+'">'+body+'</select></label>';}
    var smart=ROOMF.status||'';
    function tab(id,label,n,cls){var on=id?smart===id:!smart;
      return '<button type="button" class="rm-tab'+(cls?' '+cls:'')+(on?' on':'')+'" data-tab="'+id+'" role="tab" aria-selected="'+on+'">'+label+'<span class="n">'+n+'</span></button>';}
    var scoped=!!ROOMF.category||ROOMF.kind==='folder';
    function cnt(id){if(!scoped&&TXPENDING&&!TXCOUNTS)return '&hellip;';var n=all.filter(function(p){return smartHas(id,p)&&!(!scoped&&TXCOUNTS&&p.textile);}).length;
      return !scoped&&TXCOUNTS?n+(TXCOUNTS[TXKEY[id]]||0):n;}
     
    var total=scoped?all.length:accountTotal();if(total==='')total='&hellip;';
    var h='<div class="rm-tabs" role="tablist" aria-label="Show">'+tab('','All',total)+tab('answer','Needs you',cnt('answer'),'is-need')+
      tab('approve','To approve',cnt('approve'))+tab('ready','Approved',cnt('ready'))+tab('live','Live',cnt('live'))+
      (SMART_ID[smart]?tab(smart,SMART_ID[smart],all.filter(function(p){return smartHas(smart,p);}).length):'')+'</div>';
    h+='<div class="rm-fold" id="rmFold" role="toolbar" aria-label="Search and filters">'+
      '<div class="sec-search rm-search">'+ICON.search+'<input id="q-room" type="search" placeholder="Search by name, brand or barcode" autocomplete="off" aria-label="Search products" value="'+esc(ROOMQ)+'"></div>'+
      (modelsRepeat()?'<button type="button" class="rm-fs rm-group'+(ROOMGROUP?' on':'')+'" id="rmGroup" aria-pressed="'+ROOMGROUP+'">Group by model</button>':'');
    var cats=roomCats().map(function(c){return [c,roomProducts().filter(function(p){return (p.category||'')===c;}).length];})
      .sort(function(x,y){return y[1]-x[1];});
    if(cats.length){
      var cur=ROOMF.category?'cat:'+ROOMF.category:'';
      h+=pick('rmFCat','Category',opt('','All categories',null,!cur)+cats.map(function(c){return opt('cat:'+c[0],catName(c[0])||c[0],c[1],cur==='cat:'+c[0]);}).join(''));
    }
    var fcur=ROOMF.kind==='folder'?ROOMF.id:'';
    h+=pick('rmFFolder','Folder',opt('','All folders',null,!fcur)+(STATE.folders||[]).map(function(f){
      return opt(f.id,f.name,roomProducts().filter(function(p){return assignOf(p.gtin).indexOf(f.id)>=0;}).length,fcur===f.id);}).join('')+
      '<option value="__new">+ New folder</option>');
    var sat=saveApproveTargets(),can=sat.length&&window.SignalTextiles&&SignalTextiles.approvalCount(sat)>0;
    h+=(can?saveApproveButton('rmSaveApprove',saveApproveTargets()):'')+'</div>';
    var nm=roomFilterName();
    if(nm)h+='<div class="rm-crumb"><a role="button" tabindex="0" id="rmAll">'+W2('dashboard','Products')+'</a><span class="sep">/</span><span class="cur">'+esc(nm)+'</span>'+
      (ROOMF.kind==='folder'?'<span class="rm-hint">Double-click the name to rename it</span><button type="button" class="rm-fdel-b" id="rmDelFolder">Delete folder</button>':'')+'</div>';
    return h;
  }
   
  var BT_STATUS_WORDS={original:'Original',repurposed:'Repurposed',reused:'Re-used',remanufactured:'Remanufactured',waste:'Waste'};
  function roomRow(p){
    var g=esc(p.gtin||'');
    var on=(DETAIL.g===p.gtin);
    var ev=(p._earlier||[]).length;
    return '<div class="rm-row'+(on?' on':'')+(PICK[p.gtin]?' picked':'')+'" data-g="'+g+'" draggable="true">'+
      '<span class="rm-k"><input type="checkbox" class="rm-pick" data-pick="'+g+'" aria-label="Select '+esc(p.name||'product')+'"'+(PICK[p.gtin]?' checked':'')+'></span>'+
      '<span class="rm-p"><button type="button" class="rm-open" aria-expanded="'+(on?'true':'false')+'" aria-controls="roomProd"><b>'+esc(p.name||'Unnamed product')+'</b></button><span class="rm-sub" id="rmsub-'+g+'">'+esc(p.brand||'')+'</span>'+
        ((p.serial||BT_STATUS_WORDS[p.battery_status])?'<span class="rm-sub rm-serial">'+esc(p.serial||'')+(p.serial&&BT_STATUS_WORDS[p.battery_status]?' &middot; ':'')+(BT_STATUS_WORDS[p.battery_status]||'')+'</span>':'')+
        (ev?'<button type="button" class="rm-ev" data-ev="'+esc(p._earlier[0].gtin)+'">'+ev+' earlier version'+(ev===1?'':'s')+'</button>':'')+'</span>'+
      '<span class="rm-g">'+keyShown(p,'',1)+ctag(p)+(isDemo(p.gtin)?'<span class="dm-tag">Demo</span>':'')+'</span>'+
      '<span class="rm-c" id="rmc-'+g+'">'+SPIN+'</span>'+
      '<span class="rm-s" id="rms-'+g+'"></span>'+
      '<span class="rm-l" id="rml-'+g+'"></span>'+
      '<span class="rm-u">'+esc(ADLists.stamp(p.at))+'</span>'+
      '<span class="rm-v" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>'+
    '</div>';
  }
   
  function batteryProblem(){
    var t=window.SignalBatteries&&SignalBatteries.problem&&SignalBatteries.problem();
    if(!t)return '';
    return '<div class="shop-reading bt-problem" id="btProblem" role="alert"><p>'+esc(t.says)+'</p>'+
      (t.kind==='signed out'?'<button type="button" class="btn" id="btSignIn">Sign in</button>':
        '<button type="button" class="btn" id="btRetry">Try again</button>')+'</div>';
  }
  function wireBatteryProblem(){
    var again=el('btRetry'),sign=el('btSignIn');
    if(again)again.onclick=function(){again.disabled=true;mergeBatteries(true);};
    if(sign)sign.onclick=function(){if(window.SignalAuth)SignalAuth.signIn();};
  }
  function dashboardView(){
    var h='';
    h+='<section class="hz hz-room">';
    h+=roomHead();
    h+='<div class="shop-reading" id="shopReading"'+(SHOPSAY?'>'+spin(SHOPSAY,true):' hidden>')+'</div>';
    h+=textilesMissing();
    h+=batteryProblem();
    if(!LOADED)return h+'<div class="rm-wait">'+spin('Loading your products',true)+'</div></section>';
    if(!PRODUCTS.length)return h+emptyAll()+'</section>';
     
     
    var _first=!PRODUCTS.some(function(p){return !isDemo(p.gtin);});
    if(_first)h+=emptyAll();
     
    else h+='<div class="rm-nextbar" id="rmNextBar"><div class="rm-nb-t"><p class="rm-nb-hi" id="rmHi" hidden></p><p class="rm-nb-k">Do this next</p>'+
      '<p class="rm-nb-s" id="rmNextT">'+(NEXT_SHOWN?NEXT_SHOWN.t:'Reading your products&hellip;')+'</p></div>'+
      '<button type="button" class="rm-nb-go" id="rmNext"'+(NEXT_SHOWN&&!NEXT_SHOWN.hide?'':' hidden')+'>'+(NEXT_SHOWN?NEXT_SHOWN.go:'Answer now<span aria-hidden="true"> &rarr;</span>')+'</button>'+
      '<p class="rm-nb-m"'+(TXPENDING||(TXPARTIAL&&PARTIAL_READY==null)?' hidden':'')+'><span><b id="rm-ready">'+(TXPARTIAL&&PARTIAL_READY!=null?PARTIAL_READY:(NEXT_SHOWN?NEXT_SHOWN.ready:'&hellip;'))+'</b> of '+accountTotal()+' passports complete</span>'+
      '<span><b id="rm-avg">'+(NEXT_SHOWN?NEXT_SHOWN.avg:'&hellip;')+'</b> average complete</span><span><b id="rm-attn">'+(NEXT_SHOWN?NEXT_SHOWN.attn:'&hellip;')+'</b> need you</span></p></div>';
    h+='<div class="rm-card"><div id="rmFoldWrap">'+roomFold()+'</div>';
    h+='<div class="rm-bulk" id="rmBulk" hidden></div>';
    h+='<div class="rm-tbl"><div class="rm-th" id="rm-th" role="row"></div>'+
      '<div id="rm-rows"></div></div></div>';
    h+='</section>';
     
     
    var _shown=showcaseVisible(),
        _own=_shown.filter(function(p){return !isDemo(p.gtin);}).length,
        _dem=_shown.length-_own;
    h+='<div class="dnote">'+(_own?'Your own products are real and saved to your account.'
      :'None of these are yours yet.')+(_dem?(' '+_dem+' showcase passport'+(_dem===1?' is':'s are')+
      ' shown to everyone and marked Demo; removing one hides it from your view only.'):'')+'</div>';
    return h;
  }
   
   
  function roomBar(r,pct){
    if(typeof r.of!=='number'||!r.of||typeof r.established!=='number')return '<span class="rm-bar'+(r.complete?' is-done':'')+'"><i style="width:'+pct+'%"></i></span>';
    var ap=r.approvable||0,nd=r.needs_you||0,dn=Math.max(0,r.established-ap);
    function seg(c,n){return n?'<i class="'+c+'" style="width:'+(100*n/r.of).toFixed(2)+'%"></i>':'';}
    return '<span class="rm-bar rm-bar3" title="'+dn+' done, '+ap+' to approve, '+nd+' need you">'+seg('d',dn)+seg('a',ap)+seg('n',nd)+'</span>';
  }
   
  function batteryFooter(){
    var inn=document.querySelector('.sg-foot-in');
    if(!inn||inn.querySelector('[data-bt-reg]')||!PRODUCTS.some(function(p){return !isDemo(p.gtin)&&isBatteryRow(p.gtin);}))return;
    var a=document.createElement('a');a.href='https://eur-lex.europa.eu/eli/reg/2023/1542/oj';a.target='_blank';a.rel='noopener';
    a.setAttribute('data-bt-reg','1');a.title='Regulation (EU) 2023/1542 concerning batteries and waste batteries';a.textContent='Regulation (EU) 2023/1542 (Batteries)';
    var sep=document.createElement('span');sep.className='sep';sep.setAttribute('aria-hidden','true');
    var about=inn.querySelector('a[href="/about"]');
    inn.insertBefore(a,about);inn.insertBefore(sep,about);
  }
  function roomPaint(g){
    var r=passReadiness(RECORDS[g])||{},pct=(typeof r.percent==='number')?r.percent:null,miss=r.missing||[];
     
    var open=(typeof r.open==='number')?r.open:miss.length;
    var c=el('rmc-'+g),s=el('rms-'+g);
     
     
    var _bt=!!r.published&&pct!==null&&isBatteryRow(g);
    if(c)c.classList.toggle('is-pub',!!r.published&&!_bt);
    if(s)s.classList.toggle('is-pub',!!r.published&&!_bt);
    if(_bt){if(c)c.innerHTML='<span class="rm-pct">'+pct+'%</span>'+roomBar(r,pct);if(s)s.innerHTML='<span class="stpill is-pub">'+esc(ADLists.WORDS.published)+'</span>';}
    else if(r.published){if(c)c.innerHTML=ADLists.status(r);if(s)s.innerHTML='';}
    else if(r.outside){if(c)c.innerHTML='<span class="rm-na">not covered</span>';
      if(s)s.innerHTML='<span class="rm-chip">'+esc(r.outside)+'</span>';}
    else{
    if(c)c.innerHTML=(pct!==null)?('<span class="rm-pct">'+pct+'%</span>'+roomBar(r,pct)):'<span class="rm-na">not built</span>';
    var need=typeof r.needs_you==='number'?r.needs_you:open;
    if(s)s.innerHTML=(pct===null)?'<span class="rm-chip">Draft</span>'
      :(r.complete?'<span class="rm-chip rm-ok">Approved</span>'
      :need?'<button type="button" class="rm-chip rm-hold rm-ask" data-ask="'+esc(g)+'" title="Answer what only you or your supplier can">Needs you &middot; '+need+'</button>'
      :r.approvable?'<button type="button" class="rm-chip rm-appr rm-ask" data-ask="'+esc(g)+'" title="Check what I filled in and approve it">To approve &middot; '+r.approvable+'</button>'
      :'<span class="rm-chip">Being worked out</span>');
    }
    var l=el('rml-'+g),pp=findProd(g)||{},d14=gtin14(pp);
    if(l)l.innerHTML=r.published?(liveHref(pp)?'<a class="rm-live" href="'+esc(liveHref(pp))+'" target="_blank" rel="noopener">Live<span aria-hidden="true"> &#8599;</span></a>':'<span class="rm-live">Live</span>')
      :(r.complete?'<button type="button" class="rm-print" data-print="'+esc(g)+'">Print</button>':'<span class="rm-na">Not yet</span>');
    var sub=el('rmsub-'+g),p=findProd(g),br=(p&&p.brand)||'';
    if(sub){
      var areas=miss.slice(0,3).map(function(m){return (m&&(m.label||m.path))||'';}).filter(Boolean).join(', ');
      sub.textContent=br+((br&&areas)?' · ':'')+areas;
    }
  }
   
  var DETAIL={g:null,kind:null};
  var DETAIL_SUFFIX={product:'',passport:' \u00b7 Passport',retail:' \u00b7 Retail readiness',
                     radar:' \u00b7 Compliance Radar',consumer:' \u00b7 Consumer pack'};
   
  var LISTAT=null;
  function detailHost(){
    var m=el('main'); if(!m)return null;
    var c=el('roomProd');
    if(!c){
      c=document.createElement('section');
      c.className='hz hz-prod'; c.id='roomProd';
      c.setAttribute('tabindex','-1');
      m.insertBefore(c,m.firstChild);
    }
    return c;
  }
  function markDetailRows(){
    Array.prototype.forEach.call(document.querySelectorAll('[data-g]'),function(r){
      if(!r.classList.contains('rm-row')&&!r.classList.contains('pprow')&&!r.classList.contains('pcard'))return;
      var on=!!DETAIL.g&&r.getAttribute('data-g')===DETAIL.g;
      r.classList.toggle('on',on);
      var opener=r.querySelector('.rm-open')||r;
      if(opener.hasAttribute('aria-expanded'))opener.setAttribute('aria-expanded',on?'true':'false');
    });
  }
   
  function topChrome(){
    var bottom=0;
    Array.prototype.forEach.call(document.querySelectorAll('.sig-hdr,.osx-bar'),function(n){
      var cs=getComputedStyle(n);
      if(cs.display==='none'||(cs.position!=='fixed'&&cs.position!=='sticky'))return;
      var r=n.getBoundingClientRect();if(r.top<=1&&r.bottom>bottom)bottom=r.bottom;
    });
    return bottom;
  }
  window.ADTopChrome=topChrome;
  function closeDetail(){
    if(window.ADComponents)ADComponents.leave();
    var g=DETAIL.g; DETAIL={g:null,kind:null};
    PENDING_GTIN='';RESTORED=true;
    forgetOpen();
    document.documentElement.classList.remove('ws-product');
    var c=el('roomProd'); if(c&&c.parentNode)c.parentNode.removeChild(c);
    if(MOVED_UNDER){MOVED_UNDER=false;repaint();}
    markDetailRows();
    if(!WS_POP)try{history.replaceState(null,'','/workspace/'+(WS_PATH[VIEW&&VIEW.type]||WS_PATH.dashboard));document.title=wsTitle();}catch(e){}
    var at=LISTAT;LISTAT=null;
    var rows=el('rm-rows');
    if(at&&rows)rows.scrollTop=at.rows;
    window.scrollTo(0,at?at.y:0);
    var r=g&&document.querySelector('.rm-row[data-g="'+g+'"],.pprow[data-g="'+g+'"],.pcard[data-g="'+g+'"]');
    var opener=r&&(r.querySelector('.rm-open')||r);
    if(opener&&opener.focus)try{opener.focus({preventScroll:true});}catch(e){}
  }
  function backToList(){
    
    
    VIEW={type:'dashboard',id:null};closeDetail();renderSide();renderMain();
  }
  window.addEventListener('popstate',function(e){
    if(DETAIL.g&&!(e.state&&e.state.adProduct)&&!wsParse(location.pathname,location.hash)?.gtin){WS_POP=true;try{closeDetail();}finally{WS_POP=false;}}
  });
   
  if(history.state&&history.state.adProduct)try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
  function engineRow(g){
    return (window.SignalTextiles&&SignalTextiles.isTextile(g))||isBatteryRow(g);
  }
   
  var RESTORED=false;
  function openKey(){return 'ad-open-product-'+(UID||'');}
  function rememberOpen(g,kind){if(!UID)return;try{sessionStorage.setItem(openKey(),JSON.stringify({g:g,kind:kind}));}catch(e){}}
  function forgetOpen(){try{sessionStorage.removeItem(openKey());}catch(e){}}
   
  var ADDRESS_NAMES_SCREEN=false;
  function restoreOpen(){
    if(RESTORED||!UID||DETAIL.g||PENDING_GTIN||ADDRESS_NAMES_SCREEN)return;
    var want=null;try{want=JSON.parse(sessionStorage.getItem(openKey())||'null');}catch(e){}
    if(!want||!want.g||!findProd(want.g))return;
    RESTORED=true;
    openDetail(want.kind,want.g);
  }
  function openDetail(kind,g,requestedTab){
    if(!g)return;
    var currentTab=new URLSearchParams(location.search).get('tab');
    var nextTab=isBatteryRow(g)&&(requestedTab||location.pathname.replace(/\/+$/,'')===wsProductPath(g)&&currentTab);
    nextTab='';
    if(DETAIL.g===g&&DETAIL.kind===kind&&(DETAIL.tab||'')===nextTab)return;
    var target=wsProductPath(g)+(nextTab?'?tab='+nextTab:'');
    PENDING_GTIN='';
    if(window.ADComponents)ADComponents.leave();
    if(!DETAIL.g){
      var rows=el('rm-rows');
      LISTAT={y:window.scrollY,rows:rows?rows.scrollTop:0};
       
      try{if(location.pathname.replace(/\/+$/,'')===wsProductPath(g))history.replaceState({adProduct:g,adTab:nextTab},'',target);
        else history.pushState({adProduct:g,adTab:nextTab},'',target);}catch(e){}
    }else{
      try{history.replaceState({adProduct:g,adTab:nextTab},'',target);}catch(e){}
    }
    DETAIL={g:g,kind:kind,tab:nextTab};try{document.title=wsTitle();}catch(e){}
    rememberOpen(g,kind);
    document.documentElement.classList.add('ws-product');
    var prod=findProd(g)||{};
    var c=detailHost(); if(!c)return;
    c.setAttribute('aria-label',(prod.name||'Product')+(DETAIL_SUFFIX[kind]||''));
     
    var who=engineRow(g)?'':'<div class="rp-t"><h3>'+esc(prod.name||'Product')+esc(DETAIL_SUFFIX[kind]||'')+'</h3>'+
      '<p>'+esc(prod.brand||'')+(prod.brand?' &middot; ':'')+keyShown(prod,g)+'</p></div>';
    var del=binMayDelete(g)?'<button type="button" class="btn btn-ghost btn-sm bin-del" id="roomProdDel">'+esc(BIN_WORDS.del)+'</button>':'';
    c.innerHTML='<div class="rp-h'+(who?'':' is-bare')+'"><button type="button" class="rp-back" id="roomProdX">'+
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back to products</button>'+who+del+'</div>'+
      '<div class="rp-b" id="roomProdBody"><div class="rp-wait">'+SPIN+'</div></div>';
    var x=el('roomProdX'); if(x)x.addEventListener('click',backToList);
    mountPassportNavigation(c.querySelector('.rp-h'));
    syncDetailDelete(c);
    markDetailRows();
    var m=el('main');
    if(m)window.scrollTo(0,Math.max(0,m.getBoundingClientRect().top+window.scrollY-topChrome()-8));
    try{c.focus({preventScroll:true});}catch(e){}
    loadDetail(kind,g,prod);
  }
  function syncDetailDelete(host){
    var button=el('roomProdDel'),allowed=DETAIL.g&&binMayDelete(DETAIL.g);
    if(!allowed){if(button)button.remove();return;}
    if(!button){button=document.createElement('button');button.type='button';button.className='btn btn-ghost btn-sm bin-del';button.id='roomProdDel';button.textContent=BIN_WORDS.del;host.querySelector('.rp-h').appendChild(button);}
    button.onclick=function(){var selected=DETAIL.g;if(selected&&binMayDelete(selected))binDelete(selected,button);};
  }
  function mountPassportNavigation(host){
    if(!host||!window.ADPassportNavigation)return;
    ADPassportNavigation.mount(host,{
      current:function(){return DETAIL.g;},products:roomProducts,categoryName:catName,
      open:function(g){if(!findProd(g))return;var tab=isBatteryRow(g)?DETAIL.tab:'';openDetail('product',g,tab);},
      all:function(){ROOMF={kind:'all',id:null};ROOMQ='';backToList();}
    });
  }
  
  
  window.SignalHub.batteryContext=function(g,tab){
    if(!DETAIL.g||!isBatteryRow(DETAIL.g)||!isBatteryRow(g)||!findProd(g))return;
    DETAIL={g:g,kind:'product',tab:tab==='product'?'':tab};
    PENDING_GTIN='';rememberOpen(g,'product');
    try{history.replaceState({adProduct:g,adTab:DETAIL.tab},'',wsProductPath(g)+(DETAIL.tab?'?tab='+DETAIL.tab:''));document.title=wsTitle();}catch(e){}
    var c=el('roomProd'),p=findProd(g);
    if(c){c.setAttribute('aria-label',(p&&p.name)||'Product');syncDetailDelete(c);}
    var nav=c&&c.querySelector('.passport-nav');if(nav&&nav.refresh)nav.refresh();
    markDetailRows();
  };
  function detailFail(msg){
    var b=el('roomProdBody');
    if(b)b.innerHTML='<div class="pm-note">'+esc(msg)+'</div>';
  }
  function loadDetail(kind,g,prod){
    var rec=showcaseRecord(g);
    if(rec){ demoRender(kind,rec); return; }
    if((window.SignalTextiles&&SignalTextiles.isTextile(g))){ SignalTextiles.detail(kind,g,el('roomProdBody')); return; }
    if(isBatteryRow(g)){ SignalBatteries.detail(kind,g,el('roomProdBody')); return; }
    if(kind==='consumer'){
      var b0=el('roomProdBody'); if(!b0)return;
      b0.innerHTML='<iframe class="rp-frame" title="Consumer pack" src="'+
        esc(SERVER_API+'/api/consumer_pack?gtin='+encodeURIComponent(g))+'"></iframe>';
      return;
    }
    fetchProduct(g).then(function(d){
      var b=el('roomProdBody');
      if(!b||DETAIL.g!==g||DETAIL.kind!==kind)return;
      var arr=(d&&d.products)||[];
      if(kind==='product'){ b.innerHTML=productDetailHTML(d,prod,g); loadCerts(g); return; }
      if(kind==='passport'){
        var pass=_byId(arr,'passport');
        b.innerHTML=passportDocHTML(pass&&pass.body,prod);
        var link='https://id.gs1.org/01/'+g;
        loadQR().then(function(ok){
          var q=el('pa-qr'); if(!q)return;
          var svg=(ok&&window.qrcode)?qrSvg(link):'';
          q.innerHTML=svg?(svg+'<div class="pa-qrl">Scan for public link</div>'):'';
        });
        return;
      }
      if(kind==='retail'){ b.innerHTML=retailHTML((_byId(arr,'retail_match')||{}).body,prod); return; }
      if(kind==='radar'){ b.innerHTML=radarHTML((_byId(arr,'regulatory')||{}).body,prod); return; }
    }).catch(function(){ detailFail('Could not load this record right now. Please try again.'); });
  }
   
  function fold(s){
    return String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
      .replace(/['"\u2018\u2019\u201a\u201b\u2032\u0060\u00b4\u201c\u201d\u201e\u2033]/g,'')
      .toLowerCase().replace(/\s+/g,' ').trim();
  }
  function haystack(p){
    var all=[p].concat(p._earlier||[]),words=[],digits=[];
    all.forEach(function(x){
      var codes=[x.identifier,x.gtin].concat(x.codes||[]);
      words.push(x.name,x.brand,x.serial);words=words.concat(codes);
      codes.forEach(function(c){var d=String(c||'').replace(/\D/g,'');if(d)digits.push(d);});
    });
    return {text:fold(words.join(' ')),digits:digits.join(' ')};
  }
  function matches(p,ql,qd){
    var h=haystack(p);
    return h.text.indexOf(ql)>=0||(qd.length>=6&&h.digits.indexOf(qd)>=0);
  }
   
  var ROOMPAGE=50,ROOMSHOW=ROOMPAGE,ROOMGROUP=false,ROOMSEEN='';
  function modelKey(p){
    if(!p||!p.battery||!p.name)return '';
    return fold((p.brand||'')+' '+p.name);
  }
  function modelsRepeat(){
    var seen={},again=false;
    roomProducts().forEach(function(p){var k=modelKey(p);if(!k)return;if(seen[k])again=true;seen[k]=1;});
    return again;
  }
  function byModel(list){
    var first={},n=0;
    list.forEach(function(p,i){var k=modelKey(p)||('#'+i);if(!(k in first))first[k]=n++;});
    return list.map(function(p,i){return [first[modelKey(p)||('#'+i)],i,p];})
      .sort(function(a,b){return a[0]-b[0]||a[1]-b[1];}).map(function(x){return x[2];});
  }
  function roomList(q){
    var host=el('rm-rows'); if(!host)return;
    var ql=fold(q),qd=/^[\d\s-]+$/.test(q||'')?String(q).replace(/\D/g,''):'';
    var here=(q||'')+'|'+ROOMF.kind+'|'+ROOMF.id+'|'+(ROOMF.category||'')+'|'+(ROOMF.status||'')+'|'+ROOMGROUP;
    if(here!==ROOMSEEN){ROOMSEEN=here;ROOMSHOW=ROOMPAGE;}
    var list=ADLists.order('room',roomFiltered().filter(function(p){return !ql||matches(p,ql,qd);}),sortValues('passports'));
    if(ROOMGROUP)list=byModel(list);
     
    var elsewhere=(ql&&!list.length&&roomFilterName())?roomProducts().filter(function(p){return matches(p,ql,qd);}).length:0;
    ROOMSHOWN=list;
    var th=el('rm-th');
    if(th){
      var allOn=list.length&&list.every(function(p){return PICK[p.gtin];});
      th.innerHTML='<span class="rm-k"><input type="checkbox" id="rmPickAll" aria-label="Select every product shown"'+(allOn?' checked':'')+'></span>'+
        ['name','id','complete','status'].map(function(k){return ADLists.title('room',k);}).join('')+
        '<span class="ls-col rm-lh" role="columnheader">Live</span>'+ADLists.title('room','updated')+'<span aria-hidden="true"></span>';
      ADLists.wire(th,'room',function(key){ensureValues('passports',key,list).then(function(){var qr=el('q-room');roomList(qr?qr.value:'');});});
    }
    var drawn=list.slice(0,ROOMSHOW),lastModel='';
    function withHeads(p){
      var k=ROOMGROUP?modelKey(p):'',head='';
      if(k&&k!==lastModel){
        var n=list.filter(function(x){return modelKey(x)===k;}).length;
        head='<div class="rm-model" role="presentation"><b>'+esc(((p.brand||'')+' '+p.name).trim())+'</b><span>'+n+' passport'+(n===1?'':'s')+'</span></div>';
      }
      lastModel=k;
      return head+roomRow(p);
    }
    if(TXPARTIAL&&list.length<=drawn.length)
      var txMore='<div class="rm-pagebar"><span>Showing '+drawn.length+'</span><button type="button" class="rm-wide" id="rmTxMore">Show more</button></div>';
    var more=txMore?txMore:list.length>drawn.length?'<div class="rm-pagebar"><span>Showing '+drawn.length+' of '+list.length+'</span>'+
      '<button type="button" class="rm-wide" id="rmMore">Show '+Math.min(ROOMPAGE,list.length-drawn.length)+' more</button></div>'
      :(list.length>ROOMPAGE?'<div class="rm-pagebar"><span>Showing all '+list.length+'</span></div>':'');
    host.innerHTML=list.length?drawn.map(withHeads).join('')+more
      :(q?'<div class="rm-none">No products'+(roomFilterName()?' in '+esc(roomFilterName()):'')+' match &ldquo;'+esc(q)+'&rdquo;.'+
          (elsewhere?' <button type="button" class="rm-wide" id="rmWide">Show '+elsewhere+' in all products</button>':'')+'</div>'
        :'<div class="rm-none">'+(ROOMF.category||ROOMF.status?'No products match these filters.':ROOMF.kind==='folder'?'This folder is empty. Drag products onto it, or tick some and choose Add to folder.':'Nothing here yet.')+'</div>');
    
    var shown=host.querySelectorAll('.rm-row');
    var cap=shown.length>10?shown[10].offsetTop-shown[0].offsetTop:0;
    host.style.maxHeight=cap>0?cap+'px':'';
    var pa=el('rmPickAll');
    if(pa)pa.addEventListener('change',function(){list.forEach(function(p){if(pa.checked)PICK[p.gtin]=1;else delete PICK[p.gtin];});roomList(q);});
    Array.prototype.forEach.call(host.querySelectorAll('.rm-row'),function(row){
      var g=row.getAttribute('data-g');
      row.addEventListener('click',function(e){
        var t=e.target;
        if(t.closest('.rm-k'))return;
        if(t.closest('.rm-live'))return;
        var ev=t.closest('.rm-ev');if(ev){e.stopPropagation();openDetail('product',ev.getAttribute('data-ev'));return;}
        if(t.closest('.rm-ask')){e.stopPropagation();roomAsk(g);return;}
        if(t.closest('.rm-print')){e.stopPropagation();openDetail('passport',g);return;}
        openDetail('product',g);
      });
      row.addEventListener('dragstart',function(e){
        var gs=PICK[g]?Object.keys(PICK):[g];
        try{e.dataTransfer.setData('text/gtin',g);e.dataTransfer.setData('text/gtins',JSON.stringify(gs));e.dataTransfer.effectAllowed='copy';}catch(_){}
      });
      var cb=row.querySelector('.rm-pick');
      if(cb)cb.addEventListener('change',function(){if(cb.checked)PICK[g]=1;else delete PICK[g];row.classList.toggle('picked',cb.checked);roomBulk();});
    });
    var wide=el('rmWide');
    if(wide)wide.addEventListener('click',function(){ROOMF={kind:'all',id:null};renderMain();});
    var next=el('rmMore');
    if(next)next.addEventListener('click',function(){ROOMSHOW+=ROOMPAGE;roomList(q);});
    var txNext=el('rmTxMore');
    if(txNext)txNext.addEventListener('click',function(){txNext.disabled=true;ROOMSHOW+=ROOMPAGE;moreTextiles().then(function(){roomList(q);});});
    roomBulk();
     
    list.forEach(function(p){ if(RECORDS[p.gtin])roomPaint(p.gtin); });
  }
  var ROOMNEED=0;
   
  var NEXT_SHOWN=null;
   
  var PARTIAL_READY=null;
  function roomStats(){
    var n=roomProducts().length,partial=TXPENDING||TXPARTIAL;if(!n)return;
     
    var ownN=ownTotal(),ownOnly=ownN!==''&&ownN>0;
    var sum=0,cnt=0,ready=0,attn=0,toPublish=0,left=n,settled=false,next=null,live=0,batt={n:0,sum:0},readyOther=0;
    PARTIAL_READY=null;
     
    function consider(p,r){
      if(!r||r.complete||r.published||r.outside||typeof r.percent!=='number')return;
      var open=(typeof r.open==='number')?r.open:(r.missing||[]).length;
       
      var check=typeof r.needs_you==='number'&&!r.needs_you;
      if(typeof r.needs_you==='number')open=check?(r.approvable||0):r.needs_you;
      if(!open)return;
      var c={g:p.gtin,name:p.name||'Unnamed product',open:open,check:check,own:!isDemo(p.gtin),sells:sellsCat(p.gtin)};
       
      if(nextBetter(c,next))next=c;
    }
     
    function action(){
      return next?(next.check?'Approve '+next.open+' to finish <b>'+esc(next.name)+'</b>.':next.open+' answer'+(next.open===1?' finishes ':'s finish ')+'<b>'+esc(next.name)+'</b>.')
        :toPublish?(toPublish+(toPublish===1?' is approved and ready to {Activate}.':' are approved and ready to {Activate}.'))
        :(attn?'Open a product to answer what it still needs.':'Nothing needs you right now.');
    }
    function button(b){
      if(!b)return;
      b.hidden=!next&&!toPublish;
      b.innerHTML=(next?(next.check?'Check and approve':'Answer now'):'Show them')+'<span aria-hidden="true"> &rarr;</span>';
      var target=next&&next.g; 
      b.onclick=target?function(){roomAsk(target);}:function(){roomSet('smart','ready');};
    }
    var early=0;
    function soon(){
      if(settled||NEXT_SHOWN||early||(!next&&!toPublish))return;
      early=setTimeout(function(){early=0;if(settled||NEXT_SHOWN)return;
        var t=el('rmNextT');if(t)t.innerHTML=action();button(el('rmNext'));},250);
    }
    function paint(){
      if(partial!==(TXPENDING||TXPARTIAL))return;
      var b=el('rmNext'),t=el('rmNextT');
      if(partial){
        if(t)t.innerHTML=next||toPublish?action():'Reading your products&hellip;';button(b);
        if(settled&&!TXPENDING&&TXPARTIAL&&TXCOUNTS){
          PARTIAL_READY=readyOther+(TXCOUNTS.approved||0)+(TXCOUNTS.live||0);
          var re=el('rm-ready');if(re)re.textContent=PARTIAL_READY;
          var nb=document.querySelector('#rmNextBar .rm-nb-m');if(nb)nb.hidden=false;
        }
        if(next||toPublish)NEXT_SHOWN={t:action(),go:b?b.innerHTML:'',hide:false,act:b?b.onclick:null,
          ready:'&hellip;',avg:'&hellip;',attn:'&hellip;'};
        return;
      }
       
      var shown=ownOnly?ownN:n;
      var credit=ready>=shown?'I&rsquo;ve got all '+shown+' passports done for you. ':'I&rsquo;ve got '+ready+' of '+shown+' passports done for you. ';
      if(t)t.innerHTML=credit+action();
      button(b);
      NEXT_SHOWN={t:credit+action(),go:(b?b.innerHTML:''),hide:(!next&&!toPublish),act:(b?b.onclick:null),
        ready:ready,avg:cnt?(Math.round(sum/cnt)+'%'):'-',attn:attn};
      voiceSay(live,batt);
      ROOMNEED=attn;var ct=document.querySelector('#side .nav-i[data-t="dashboard"] .ct');
      if(ct){ct.classList.toggle('is-need',attn>0);ct.title=attn?attn+' need you':'';}
      var e=el('rm-ready');if(e)e.textContent=ready;
      e=el('rm-avg');if(e)e.textContent=cnt?(Math.round(sum/cnt)+'%'):'-';
      e=el('rm-attn');if(e)e.textContent=attn;
    }
    var deadline=setTimeout(function(){if(!settled)paint();},6000);
    if(NEXT_SHOWN&&NEXT_SHOWN.act){var b0=el('rmNext');if(b0)b0.onclick=NEXT_SHOWN.act;}
    roomProducts().forEach(function(p){
      listRecord(p.gtin).then(function(d){
        var r=passReadiness(d);
        if(r){if(typeof r.percent==='number'){sum+=r.percent;cnt++;}var mine=!(ownOnly&&isDemo(p.gtin));
          if(r.complete||r.published){if(mine)ready++;if(mine&&!p.textile)readyOther++;}else if(needsYou(r)){if(mine)attn++;}
          if(r.published)live++;
          if(isBatteryRow(p.gtin)&&typeof r.percent==='number'){batt.n++;batt.sum+=r.percent;}
          if(r.complete&&!r.published)toPublish++;}
        consider(p,r);
        roomPaint(p.gtin);
        soon();
      }).catch(function(){}).then(function(){left--;if(left>0)return;settled=true;clearTimeout(deadline);clearTimeout(early);paint();roomFoldPaint();});
    });
  }
   
  var VOICE_KEY='ad-voice:';
  function voiceHello(now,name){
    var h=now.getHours(),d=now.getDay(),late=h>=22||h<5,first=(name||'').split(/\s+/)[0];
    var say=late?'Working late':(d===0||d===6)?'Working the weekend':(d===1&&h<12)?'Fresh week'
      :(d===5&&h>=14)?'Nearly the weekend':h<12?'Morning':h<18?'Afternoon':'Evening';
    return say+(first?', '+first:'')+(late?'?':'.');
  }
  function nextBetter(c,next){
    return !next||(c.own&&!next.own)||(c.own===next.own&&((c.sells&&!next.sells)||(c.sells===next.sells&&c.open<next.open)));
  }
  function sellsCat(g){
    try{
      if(isBatteryRow(g))return voiceSells('batteries');
      if(window.SignalTextiles&&SignalTextiles.isTextile(g))return voiceSells('textiles');
    }catch(e){}
    return false;
  }
  function voiceSells(k){
    var h={};try{h=JSON.parse(localStorage.getItem(HINT_KEY)||'{}');}catch(e){}
    var v=h.categories;return (Array.isArray(v)?v:String(v||'').split(/[,\s]+/)).indexOf(k)>=0;
  }
  function voiceFact(live,batt,seen){
    var more=seen&&typeof seen.live==='number'?live-seen.live:0;
    if(more>0)return more===1?'One more passport went live since you were last here.'
      :more+' more passports went live since you were last here.';
    var days=Math.ceil((Date.UTC(2027,1,18)-Date.now())/864e5);
    if(days>0&&batt.n)return days+' days to battery passports. Your '+(batt.n===1?'battery is ':batt.n+' batteries are ')
      +Math.round(batt.sum/batt.n)+'% there.';
    if(days>0&&voiceSells('batteries'))return days+' days until battery passports are required in the EU.';
    return '';
  }
  function voiceSay(live,batt){
    var e=el('rmHi');if(!e||!UID)return;
     
    var fact=null;try{fact=sessionStorage.getItem(VOICE_KEY+'fact:'+UID);}catch(x){}
    if(fact===null){
      var seen=null;try{seen=JSON.parse(localStorage.getItem(VOICE_KEY+UID)||'null');}catch(x){}
      fact=voiceFact(live,batt,seen)||'';
      try{sessionStorage.setItem(VOICE_KEY+'fact:'+UID,fact);localStorage.setItem(VOICE_KEY+UID,JSON.stringify({live:live,at:Date.now()}));}catch(x){}
    }
    e.textContent=[voiceHello(new Date(),NAME),fact].filter(Boolean).join(' ');e.hidden=false;
  }
  var ROOMSHOWN=[];
   
  function roomAsk(g){
    if((window.SignalTextiles&&SignalTextiles.isTextile(g))||isBatteryRow(g)||isDemo(g)){openDetail('product',g);return;}
    openReq(g);
  }
  function roomFoldPaint(){
    var w=el('rmFoldWrap');if(!w||VIEW.type!=='dashboard')return;
    var ae=document.activeElement;if(ae&&ae.isContentEditable&&w.contains(ae))return;
    var typing=ae&&ae.id==='q-room'?[ae.selectionStart,ae.selectionEnd]:null;
    w.innerHTML=roomFold();wireFold();roomBulk();
    if(typing){var q=el('q-room');if(q){q.focus();try{q.setSelectionRange(typing[0],typing[1]);}catch(e){}}}
  }
  function roomSet(kind,id){
    if(kind==='all')ROOMF={kind:'all',id:null};
    else if(kind==='folder'){ROOMF.kind=id?'folder':'all';ROOMF.id=id||null;}
    else if(kind==='smart'){
      if((id||'').indexOf('cat:')===0)ROOMF.category=id.slice(4);
      else ROOMF.status=id||'';
    }
    closeDetail();renderMain();
  }
  function fileInto(fid,gs){
    var f=folderById(fid);if(!f||!gs.length)return;
    var n=0;
    gs.forEach(function(g){var a=STATE.assign[g]||[];if(a.indexOf(fid)<0){a.push(fid);STATE.assign[g]=a;n++;}});
    saveState();toast(n?('Added '+n+' to '+f.name):('Already in '+f.name));
    renderSide();roomFoldPaint();
  }
  function newFolder(gs){
    var f={id:uid(),name:'New folder'};STATE.folders.push(f);
    (gs||[]).forEach(function(g){var a=STATE.assign[g]||[];a.push(f.id);STATE.assign[g]=a;});
    saveState();ROOMF.kind='folder';ROOMF.id=f.id;renderSide();renderMain();
    var node=document.querySelector('.rm-crumb .cur');if(node)renameChip(node,f.id);
  }
  function renameChip(nm,fid){
    nm.contentEditable='true';nm.focus();
    var r=document.createRange();r.selectNodeContents(nm);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
    nm.onkeydown=function(e){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();nm.blur();}};
    nm.onclick=function(e){e.stopPropagation();};
    nm.onblur=function(){nm.contentEditable='false';var f=folderById(fid);if(f){f.name=(nm.textContent||'').trim().slice(0,80)||f.name;nm.textContent=f.name;saveState();renderSide();roomFoldPaint();}};
  }
  function wireFold(){
    var f=el('rmFold');if(!f)return;
    [['rmFCat','smart'],['rmFFolder','folder']].forEach(function(x){
      var s=el(x[0]);if(s)s.addEventListener('change',function(){if(s.value==='__new'){newFolder([]);return;}roomSet(x[1],s.value||(x[0]==='rmFCat'?'cat:':''));});
    });
    Array.prototype.forEach.call(document.querySelectorAll('.rm-tab[data-tab]'),function(t){
      t.addEventListener('click',function(){var id=t.getAttribute('data-tab');roomSet('smart',id);});
    });
    var qr=el('q-room');
    if(qr&&!qr.__wired){qr.__wired=1;qr.addEventListener('input',function(){ROOMQ=qr.value;roomList(qr.value);
      clearTimeout(TXSEARCH_T);TXSEARCH_T=setTimeout(function(){searchTextiles(ROOMQ);},350);});}
    var grp=el('rmGroup');
    if(grp)grp.addEventListener('click',function(){
      ROOMGROUP=!ROOMGROUP;grp.setAttribute('aria-pressed',ROOMGROUP);grp.classList.toggle('on',ROOMGROUP);
      roomList(qr?qr.value:'');
    });
    var cur=document.querySelector('.rm-crumb .cur');
    if(cur&&ROOMF.kind==='folder')cur.addEventListener('dblclick',function(e){e.preventDefault();renameChip(cur,ROOMF.id);});
    var del=el('rmDelFolder');
    if(del)del.addEventListener('click',function(){
      var id=ROOMF.id;
      STATE.folders=STATE.folders.filter(function(x){return x.id!==id;});
      Object.keys(STATE.assign).forEach(function(g){STATE.assign[g]=(STATE.assign[g]||[]).filter(function(x){return x!==id;});if(!STATE.assign[g].length)delete STATE.assign[g];});
      ROOMF.kind='all';ROOMF.id=null;saveState();toast('Folder deleted. The products are untouched.');renderSide();renderMain();
    });
    var nf=el('rmNewFolder');if(nf)nf.addEventListener('click',function(){newFolder([]);});
    var sa=el('rmSaveApprove');if(sa)sa.addEventListener('click',roomSaveApprove);
    var all=el('rmAll');if(all){all.addEventListener('click',function(){roomSet('all');});all.addEventListener('keydown',function(e){if(e.key==='Enter')roomSet('all');});}
  }
   
  function roomBulk(){
    var b=el('rmBulk');if(!b)return;
    var gs=Object.keys(PICK).filter(function(g){return findProd(g);});
    if(!gs.length){b.hidden=true;b.innerHTML='';return;}
    var ready=gs.filter(function(g){var r=passReadiness(RECORDS[g]);return r&&r.complete&&!r.published;});
    var opts=(STATE.folders||[]).map(function(f){return '<option value="'+esc(f.id)+'">'+esc(f.name)+'</option>';}).join('');
    b.hidden=false;
    b.innerHTML='<b>'+gs.length+' selected</b>'+
      '<label class="rm-bsel"><span class="sr">Add to folder</span><select id="rmBulkFolder"><option value="">Add to folder&hellip;</option>'+opts+'<option value="__new">New folder</option></select></label>'+
      (ROOMF.kind==='folder'?'<button type="button" id="rmBulkOut">Remove from this folder</button>':'')+
      '<button type="button" id="rmBulkPrint"'+(ready.length?'':' disabled')+'>Print'+(ready.length?' ('+ready.length+' ready)':'')+'</button>'+
      '<button type="button" id="rmBulkCsv">Export CSV</button>'+
      (window.SignalPacks?'<button type="button" id="rmBulkPack">Add to Product Pack</button>':'')+
      saveApproveButton('rmBulkApprove',saveApproveTargets())+
      '<button type="button" class="rm-bx" id="rmBulkClear">Clear</button>';
    var s=el('rmBulkFolder');
    if(s)s.addEventListener('change',function(){var v=s.value;if(!v)return;if(v==='__new')newFolder(gs);else fileInto(v,gs);s.value='';});
    var o=el('rmBulkOut');
    if(o)o.addEventListener('click',function(){gs.forEach(function(g){STATE.assign[g]=(STATE.assign[g]||[]).filter(function(x){return x!==ROOMF.id;});if(!STATE.assign[g].length)delete STATE.assign[g];});PICK={};saveState();toast('Removed from the folder');renderSide();renderMain();});
    var pr=el('rmBulkPrint');
    if(pr)pr.addEventListener('click',function(){var g=ready[0];if(!g)return;delete PICK[g];openDetail('passport',g);roomList((el('q-room')||{}).value||'');
      if(ready.length>1)toast((ready.length-1)+' more ready to print, still ticked');});
    var bp=el('rmBulkPack');if(bp)bp.addEventListener('click',function(){window.SignalPacks.addRows(gs);PICK={};VIEW={type:'packs',id:null};Q='';renderSide();renderMain();});
    var cv=el('rmBulkCsv');if(cv)cv.addEventListener('click',function(){roomCsv(gs);});
    var ba=el('rmBulkApprove');if(ba)ba.addEventListener('click',roomSaveApprove);
    var cl=el('rmBulkClear');if(cl)cl.addEventListener('click',function(){PICK={};roomList((el('q-room')||{}).value||'');});
  }
   
   
  var SAVE_APPROVE={label:'Approve all in batch',none:'Nothing to save or approve yet.',
    counting:'Waiting for the products to finish reading. Reload if this does not change.',
    title:'Saves every answer you typed and have not saved, then approves every value that is ready. It never fills in an answer.'};
  function saveApproveTargets(){
    var picked=Object.keys(PICK).filter(function(g){return findProd(g);});
    return (picked.length?picked:roomProducts().map(function(p){return p.gtin;})).filter(function(g){
      return window.SignalTextiles&&SignalTextiles.isTextile(g)&&!isDemo(g);});
  }
  function saveApproveButton(id,gs){
    var count=gs.length&&window.SignalTextiles?SignalTextiles.approvalCount(gs):0;
    var ready=count>0,why=count===null?SAVE_APPROVE.counting:SAVE_APPROVE.none;
    return '<button type="button" class="ad-btn ad-save-approve" id="'+id+'" title="'+esc(ready?SAVE_APPROVE.title:why)+'"'+
      (ready?'':' disabled')+'>'+esc(SAVE_APPROVE.label)+'</button>'+
      (ready?'':'<span class="rm-save-why">'+esc(why)+'</span>');
  }
  function saveApproveSaid(n,held){
    var left=held.left||0;
    return held.approved+' approved across '+n+'.'+(left?' '+(left===1?'1 still needs you.':left+' still need you.'):'');
  }
  function roomSaveApprove(){
    var gs=saveApproveTargets();
    if(!gs.length){toast(SAVE_APPROVE.none);return;}
    var count=SignalTextiles.approvalCount(gs);
    if(!(count>0)){toast(count===null?SAVE_APPROVE.counting:SAVE_APPROVE.none);return;}
    var n=gs.length+' product'+(gs.length===1?'':'s');
    if(!window.confirm('Approve all in batch on '+n+'? It approves every value that is ready and fills in nothing.'))return;
    SignalTextiles.approveProducts(gs).then(function(held){toast(saveApproveSaid(n,held));},
      function(error){toast(error.message||'Approval did not finish. Reload to check your products.');});
  }
  function roomCsv(gs){
    function q(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
    var rows=[['Product','Brand','Identifier','Category','Complete %','Status','Live passport','Updated']];
    gs.forEach(function(g){
      var p=findProd(g)||{},r=passReadiness(RECORDS[g])||{},d14=gtin14(p);
      var open=(typeof r.open==='number')?r.open:(r.missing||[]).length;
      rows.push([p.name||'',p.brand||'',p.identifier||'',catName(p.category)||'',
        typeof r.percent==='number'?r.percent:'',
        r.published?'Live':(r.outside?r.outside:(r.complete?'Approved':(typeof r.percent==='number'?(needsYou(r)?'Needs you':'To approve'):'Draft'))),
        r.published?liveHref(p):'',p.at||'']);
    });
    var blob=new Blob([rows.map(function(r){return r.map(q).join(',');}).join('\r\n')],{type:'text/csv'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='products.csv';
    document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
  }
  var ROOMQ='';
  function wireDash(){
    var qr=el('q-room');
    wireBatteryProblem();
    wireFold();
    roomList(qr?qr.value:'');
    roomStats();
  }

  
   
  var ADDM={el:null,cat:null,dirty:false,poll:null,ready:false,ours:false};
  function addmCats(){return (CATS&&CATS.categories)||[];}
  function addmPick(){
    var cs=addmCats(),h='<div class="axm-list" role="listbox" aria-label="Categories" hidden>';
    h+='<div class="axm-lh">Open now</div>';
    cs.filter(function(c){return c.tier==='live';}).forEach(function(c){
      h+='<button type="button" role="option" class="axm-opt" data-axm-cat="'+esc(c.slug)+'"'+
        (ADDM.cat===c.slug?' aria-selected="true"':'')+'><span>'+esc(c.name)+'</span>'+catPill(c)+'</button>';
    });
    h+='<div class="axm-lh">In build</div>';
    cs.filter(function(c){return c.tier!=='live';}).forEach(function(c){
      h+='<div role="option" aria-disabled="true" class="axm-opt is-off" title="'+esc(c.tier_note||'')+'">'+
        '<span>'+esc(c.name)+'</span>'+catPill(c)+'</div>';
    });
    return h+'</div>';
  }
  function addmCat(slug){var c=categoryOf(slug);return c&&c.tier==='live'?c:null;}
  function addmShell(){
    if(ADDM.el)return ADDM.el;
    var w=document.createElement('div');
    w.id='hubAddM';w.className='axm hide';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.setAttribute('aria-labelledby','axmT');
    w.innerHTML='<div class="axm-bd" data-axm-close></div><div class="axm-dev">'+
      '<button type="button" class="axm-x" data-axm-close aria-label="Close">'+
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
      '<div class="axm-sc"><div class="axm-body"></div></div><div class="axm-ask" hidden></div></div>';
    document.body.appendChild(w);
    ADDM.el=w;
    w.addEventListener('click',function(e){
      var t=e.target;
      if(t.closest('[data-axm-close]')){addmRequestClose();return;}
      if(t.closest('[data-axm-toggle]')){var l=w.querySelector('.axm-list');addmList(!!(l&&l.hidden));return;}
      var o=t.closest('[data-axm-cat]');
      if(o){addmList(false);addmChoose(o.getAttribute('data-axm-cat'),'picked');return;}
      if(!t.closest('.axm-list'))addmList(false,true);
    });
    w.addEventListener('keydown',function(e){
      var list=w.querySelector('.axm-list:not([hidden])');
      if(e.key==='Escape'){e.stopPropagation();e.preventDefault();if(list)addmList(false);else addmRequestClose();return;}
      if(!list||(e.key!=='ArrowDown'&&e.key!=='ArrowUp'))return;
      e.preventDefault();
      var opts=[].slice.call(list.querySelectorAll('button.axm-opt')),i=opts.indexOf(document.activeElement);
      i=e.key==='ArrowDown'?Math.min(opts.length-1,i+1):Math.max(0,i-1);
      if(opts[i])opts[i].focus();
    });
    if(window.__wsModals)window.__wsModals.watch(w);
    window.addEventListener('popstate',function(e){
      if(w.classList.contains('hide')||(e.state&&e.state.adAdd))return;
      ADDM.ours=false;
      if(ADDM.dirty){try{history.pushState({adAdd:1},'',location.href);ADDM.ours=true;}catch(_){}addmAsk(addmClose);return;}
      addmClose();
    });
    return w;
  }
  function addmList(on,quiet){
    var w=ADDM.el,l=w&&w.querySelector('.axm-list'),b=w&&w.querySelector('[data-axm-toggle]');
    if(!l)return;
    l.hidden=!on;if(b)b.setAttribute('aria-expanded',on?'true':'false');
    if(on){var f=l.querySelector('[aria-selected="true"]')||l.querySelector('button.axm-opt');if(f)f.focus();}
    else if(!quiet&&b)b.focus();
  }
  function addmToggle(){
    var c=ADDM.cat&&categoryOf(ADDM.cat);
    return '<div class="axm-pick"><button type="button" class="axm-sel" data-axm-toggle aria-haspopup="listbox" aria-expanded="false">'+
      (c?'<span>'+esc(c.name)+'</span>'+catPill(c):'<span>Select category</span>')+
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>'+
      addmPick()+'</div>';
  }
  function addmChooseView(){
    var b=ADDM.el.querySelector('.axm-body');
    ADDM.el.classList.remove('is-wide','is-card');
    if(!mayBuild()){
      b.innerHTML='<div class="axm-choose"><img class="axm-mark" src="/assets/signal-mark.svg" alt="" width="48" height="48">'+
        '<h2 id="axmT">Add products</h2><p class="axm-sub">'+esc(gateTip())+'</p></div>';
      return;
    }
    b.innerHTML='<div class="axm-choose"><img class="axm-mark" src="/assets/signal-mark.svg" alt="" width="48" height="48">'+
      '<h2 id="axmT">Select a category</h2><p class="axm-sub">Each category builds its passport against its own rules, so start with the one your products belong to.</p>'+
      addmToggle()+'</div>';
  }
  function addmChoose(slug,how){
    var c=addmCat(slug);if(!c||!mayBuild())return;
    if(ADDM.cat&&ADDM.dirty&&slug!==ADDM.cat){addmAsk(function(){ADDM.dirty=false;addmChoose(slug,how);});return;}
    if(slug===ADDM.cat&&ADDM.ready)return;
    estTrack('add_category_chosen',{category:slug,method:how||'picked'});
    addmStop();
    ADDM.cat=slug;ADDM.dirty=false;ADDM.ready=false;
    var w=ADDM.el,b=w.querySelector('.axm-body');
    w.classList.add('is-wide');w.classList.remove('is-card');
    b.innerHTML='<div class="axm-top"><span class="axm-k" id="axmT">Adding to</span>'+addmToggle()+'</div>'+
      '<div class="axm-spin">'+spin('Opening '+c.name.toLowerCase(),true)+'</div>'+
      '<div class="axm-host is-loading" id="axmHost"></div>';
    var host=el('axmHost'),bridge=slug==='textiles'?window.SignalTextiles:window.SignalBatteries;
    if(!bridge){addmShow(host);host.innerHTML='<div class="upl-gate"><h2>This category did not open. Try again in a moment.</h2></div>';return;}
    new MutationObserver(function(_,ob){
      var f=host.querySelector('iframe.rp-frame');
      if(host.querySelector('.is-stuck,.upl-gate,.pm-note')||(f&&!host.classList.contains('rp-holding'))){ob.disconnect();addmShow(host);}
    }).observe(host,{attributes:true,childList:true,subtree:true});
    bridge.upload(host,function(){ADDM.dirty=true;refreshProductsSilent();});
    ADDM.poll=setInterval(addmWatch,400);
  }
   
  var ADDM_FIT='html,body{background:transparent!important}'+
    'body,.layout,.main-wrap,.shell{min-height:0!important;height:auto!important}'+
    '.main-wrap,.shell{padding:0!important}'+
    '.ad-art-host{margin:0!important;border-radius:0!important;box-shadow:none!important;min-height:0!important;overflow:hidden!important}'+
    '.ad-art-host::after,.shell::after,.feedback-foot{display:none!important}';
  function addmFit(f){
    var d=null;try{d=f.contentDocument;}catch(e){return;}
    if(!d||!d.head||d.location.href==='about:blank')return false;
    if(!d.getElementById('axm-fit')){
      var st=d.createElement('style');st.id='axm-fit';st.textContent=ADDM_FIT;d.head.appendChild(st);
    }
    var theme=d.getElementById('axm-theme');
    if(!theme){
      d.documentElement.classList.add('ad-creator-entry');
      theme=d.createElement('link');theme.id='axm-theme';theme.rel='stylesheet';
      theme.href='/assets/workspace-creator.css?v=7294bf0f';
      var themeWait=setTimeout(readyTheme,8000);
      function readyTheme(){
        clearTimeout(themeWait);
        theme.dataset.ready='1';
        f.style.height=frameFit(f,0)+'px';
        addmShow(f.closest('.axm-host'));
      }
      theme.onload=theme.onerror=readyTheme;
      d.head.appendChild(theme);
    }
    if(theme.dataset.ready!=='1')return false;
    f.style.minHeight='0';f.style.height=frameFit(f,0)+'px';
    return true;
  }
   
  function frameFit(f,posted){
    var h=Math.ceil(posted||0);
    if(!f.closest('.axm-sc'))return h;
    if(h>f.offsetHeight+1)return h;
    try{
      var d=f.contentDocument,low=0;
      [].forEach.call(d.body.children,function(c){
        if(c.tagName==='SCRIPT'||c.hidden)return;
        var r=c.getBoundingClientRect();
        if(r.height)low=Math.max(low,r.bottom+parseFloat(d.defaultView.getComputedStyle(c).marginBottom||0));
      });
      if(low>0)return Math.ceil(low+d.defaultView.scrollY);
    }catch(e){}
    return h||f.offsetHeight;
  }
  window.ADFrameFit=frameFit;
  function addmShow(host){
    if(ADDM.ready||!host)return;
    var f=host.querySelector('iframe.rp-frame');
    if(f&&!host.querySelector('.is-stuck')){
      if(!addmFit(f))return;
      ADDM.el.classList.add('is-card');
    }
    ADDM.ready=true;host.classList.remove('is-loading');
    var s=ADDM.el.querySelector('.axm-spin');if(s)s.parentNode.removeChild(s);
  }
   
  function addmWatch(){
    var host=el('axmHost'),f=host&&host.querySelector('iframe.rp-frame');
    if(!f)return;
    var d=null,loc=null;
    try{d=f.contentDocument;loc=f.contentWindow.location;}catch(e){return;}
    if(ADDM.ready&&!host.querySelector('.is-stuck'))addmFit(f);
    if(d&&!d.__axm){d.__axm=1;['input','change','drop','keydown'].forEach(function(n){d.addEventListener(n,function(){ADDM.dirty=true;},true);});}
    if(!loc)return;
    var q=new URLSearchParams(loc.search),id=q.get('product');
    if(id&&q.get('view')!=='add')addmHandOver(id);
  }
  function addmHandOver(id){
    var g=(ADDM.cat==='textiles'?'TX-':'BT-')+encodeURIComponent(id);
    if(ADDM.ours){try{history.replaceState(null,'',location.href);}catch(e){}ADDM.ours=false;}
    addmClose(true);
    VIEW={type:'dashboard',id:null};Q='';renderSide();renderMain();
    refreshProductsSilent();
    openDetail('product',g);
  }
  function addmStop(){clearInterval(ADDM.poll);ADDM.poll=null;}
  function addmAsk(leave){
    var a=ADDM.el.querySelector('.axm-ask');
    a.innerHTML='<div class="axm-askc" role="alertdialog" aria-labelledby="axmAskT"><h3 id="axmAskT">Leave without saving?</h3>'+
      '<p>What you have entered here will be lost.</p><div class="axm-acts">'+
      '<button type="button" class="axm-btn" data-ask="stay">Keep working</button>'+
      '<button type="button" class="axm-btn is-ghost" data-ask="leave">Leave</button></div></div>';
    a.hidden=false;
    a.onclick=function(e){
      var k=e.target.closest('[data-ask]');if(!k)return;
      a.hidden=true;a.innerHTML='';
      if(k.getAttribute('data-ask')==='leave')leave();
    };
    var s=a.querySelector('[data-ask="stay"]');if(s)s.focus();
  }
  function addmRequestClose(){
    if(!ADDM.el||ADDM.el.classList.contains('hide'))return;
    if(ADDM.dirty){addmAsk(function(){addmClose();});return;}
    addmClose();
  }
  function addmClose(keepHistory){
    var w=ADDM.el;if(!w||w.classList.contains('hide'))return;
    addmStop();
    w.classList.remove('in');w.classList.add('hide');w.setAttribute('aria-hidden','true');
    w.querySelector('.axm-body').innerHTML='';
    var a=w.querySelector('.axm-ask');a.hidden=true;a.innerHTML='';
    ADDM.cat=null;ADDM.dirty=false;ADDM.ready=false;
    document.documentElement.classList.remove('axm-open');
    if(ADDM.ours&&!keepHistory){ADDM.ours=false;try{history.back();}catch(e){}}
  }
  function addmOpen(slug){
    var w=addmShell();
    if(w.classList.contains('hide')){
      w.classList.remove('hide');w.removeAttribute('aria-hidden');
      document.documentElement.classList.add('axm-open');
      requestAnimationFrame(function(){w.classList.add('in');});
      try{history.pushState({adAdd:1},'',location.href);ADDM.ours=true;}catch(e){}
    }
    ADDM.cat=null;ADDM.dirty=false;ADDM.ready=false;addmStop();
    addmChooseView();
    if(!CATS){loadCategories().then(function(){if(!ADDM.cat&&!w.classList.contains('hide'))addmOpen(slug);});return;}
    if(slug&&addmCat(slug)&&mayBuild())addmChoose(slug,'link');
  }
  window.SignalAdd={open:addmOpen};

  
   
  function renderUpload(m){
    var act=VIEW.id||'',cat=null;
    if(act.indexOf('cat:')===0){ cat=categoryOf(act.slice(4)); act=''; }
     
    if(withdrawn()){
      m.innerHTML='<div class="upl-view"><div class="upl-gate">'+
        '<h2>Access withdrawn</h2><p>'+esc(gateTip())+'</p>'+
        '<p class="s">Guidance and market intelligence are already live in the '+
        '<a href="/knowledge">Knowledge Hub</a>.</p></div></div>';
      return;
    }
    if(cat&&cat.slug==='textiles'&&window.SignalTextiles){
      m.innerHTML='<div class="upl-view" id="txUpload"></div>';
      SignalTextiles.upload(el('txUpload'),refreshProductsSilent);
      return;
    }
    if(cat&&cat.slug==='batteries'&&window.SignalBatteries){
      m.innerHTML='<div class="upl-view" id="btUpload"></div>';
      SignalBatteries.upload(el('btUpload'),refreshProductsSilent);
      return;
    }
    var q=[];
    if(act)q.push('act='+encodeURIComponent(act));
     
    if(cat){ var demo=showcaseFor(cat.slug); if(demo)q.push('demo='+encodeURIComponent(demo)); }
     
    if(!mayFinish())q.push('access='+encodeURIComponent(accessState()));
    if(cat){q.push('cat='+encodeURIComponent(cat.slug));
            q.push('catname='+encodeURIComponent(cat.name));
            q.push('cathub='+encodeURIComponent(cat.hub));}
    m.innerHTML='<div class="upl-view"><div class="rp-wait">'+SPIN+'</div>'+
      '<iframe id="uploadFrame" title="Add products" src="/upload-embed.html'+
      (q.length?('#'+q.join('&')):'')+'"></iframe></div>';
     
    var _f=el('uploadFrame');
    if(_f)_f.addEventListener('load',function(){ var v=_f.parentNode; if(v)v.classList.add('is-ready'); });
    if(window.__hubUploadMsg)return;
    window.__hubUploadMsg=1;
    window.addEventListener('message',function(e){
      var d=e&&e.data;if(!d)return;
      if(d.type==='signal-upload-close'){ closeUpload(); }
       
      if(d.type==='signal-upload-nav'&&d.view){ VIEW={type:String(d.view),id:null}; Q='';
        renderSide(); renderMain(); try{window.scrollTo(0,0);}catch(_){} }
       
      if(d.type==='signal-upload-showcase'&&d.gtin){
        closeUpload(); VIEW={type:'all',id:null}; Q=''; renderSide(); renderMain();
        var _g=String(d.gtin); setTimeout(function(){try{openDetail('product',_g);}catch(_){}},60);
      }
      if(d.type==='signal-upload-saved'){ try{refreshProductsSilent();}catch(_){} }
      if(d.type==='signal-upload-height'){ var f=el('uploadFrame');
        if(f&&d.height){ f.style.height=Math.max(d.height+2,520)+'px'; } }
    });
  }
  function closeUpload(){
    if(VIEW.type==='upload'){ VIEW={type:'dashboard',id:null}; renderSide(); renderMain(); }
  }
  
  function dvKey(){return 'signal_dev_'+(UID||'anon');}
  function dvLoad(){var d;try{d=JSON.parse(localStorage.getItem(dvKey()))||{};}catch(e){d={};}d.keys=d.keys||[];d.hooks=d.hooks||[];d.env=d.env||'live';d.log=d.log||[];return d;}
  function dvSave(d){try{localStorage.setItem(dvKey(),JSON.stringify(d));}catch(e){}}
  function dvMask(t){if(!t)return '';return t.split('_').slice(0,2).join('_')+'_••••••••'+t.slice(-4);}
  function dvWhen(ts){if(!ts)return 'never';var t=(typeof ts==='number')?ts:Date.parse(ts);if(!t||isNaN(t))return 'never';var s=Math.floor((Date.now()-t)/1000);if(s<0)s=0;if(s<60)return 'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' hr ago';var d=new Date(t),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return d.getDate()+' '+M[d.getMonth()]+' '+d.getFullYear();}
  
  var DV_REVEAL=null;
  function dvTok(){try{return (window.SignalAuth&&window.SignalAuth.token)?window.SignalAuth.token():Promise.resolve(null);}catch(e){return Promise.resolve(null);}}
  function dvReq(path,method,body){return dvTok().then(function(tk){if(!tk)return Promise.reject('noauth');var base=(typeof SERVER_API!=='undefined'&&SERVER_API!=null)?SERVER_API:'';var opt={method:method||'GET',headers:{Authorization:'Bearer '+tk}};if(body){opt.headers['Content-Type']='application/json';opt.body=JSON.stringify(body);}return (window.ADFetch||window.fetch)(base+path,opt).then(function(r){if(!r.ok)return Promise.reject('http'+r.status);return r.json();});});}
  var CP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>';
  var PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  var CK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 7"/></svg>';
  function dvCopyWire(scope){Array.prototype.forEach.call(scope.querySelectorAll('[data-copy]'),function(n){n.addEventListener('click',function(e){e.stopPropagation();var t=n.getAttribute('data-copy');try{navigator.clipboard.writeText(t);}catch(x){}toast('Copied to clipboard');});});}

  
  function paintApiKeys(m,d){
    var reveal=DV_REVEAL?('<div class="reveal"><div class="rh"><span class="ck">'+CK+'</span>Your new secret key</div><p>Copy it now and store it somewhere safe. For your security, ActivateDigital won’t show it again.</p><div class="keyrow"><code>'+esc(DV_REVEAL)+'</code><button class="cbtn" data-copy="'+esc(DV_REVEAL)+'">'+CP+'Copy</button></div></div>'):'';
    var body;
    if(d.keys.length){
      var rows=d.keys.map(function(k){return '<tr><td class="nm">'+esc(k.name)+'</td><td><span class="tok">'+esc(k.mask||dvMask(k.token))+'</span></td><td>'+dvWhen(k.created)+'</td><td>'+dvWhen(k.last_used)+'</td><td><div class="rowact"><button class="iconbtn danger" data-revoke="'+esc(k.id)+'" title="Revoke key">'+ICON.trash+'</button></div></td></tr>';}).join('');
      body='<div class="panel"><div class="panel-h"><h3>Secret keys</h3><span class="sub">'+d.keys.length+' active</span></div><div id="dvKForm"></div><table class="tbl"><thead><tr><th>Name</th><th>Token</th><th>Created</th><th>Last used</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>';
    } else {
      body='<div class="panel"><div id="dvKForm"></div><div class="empty"><div class="ic">'+ICON.key+'</div><h4>No API keys yet</h4><p>Create a secret key to start pulling your product records programmatically.</p><button class="btn btn-primary" id="dvCreate2">'+PLUS+'Create secret key</button></div></div>';
    }
    m.innerHTML='<div class="dv-main">'+devTabs('apikeys')+'<div class="dv-head"><div class="t"><h1>API keys</h1><p>Authenticate requests to the ActivateDigital API. Your secret keys carry the same access as your account. Keep them safe and never expose them in client-side code.</p></div><div class="dv-actions"><div class="seg" id="dvEnv"><button class="'+(d.env==='live'?'on':'')+'" data-env="live"><span class="dot live"></span>Live</button><button class="'+(d.env==='test'?'on':'')+'" data-env="test"><span class="dot test"></span>Test</button></div><button class="btn btn-ghost" id="dvCreateExp">'+PLUS+'Export key</button><button class="btn btn-primary" id="dvCreate">'+PLUS+'Create secret key</button></div></div>'+reveal+body+
      '<div class="grid2 mt24"><div class="code"><div class="ch"><span class="lang">curl</span><span class="cp" data-copy="curl '+API_HOST+'/v1/products/05060000000000 -H &quot;Authorization: Bearer sk_live_...&quot;">'+CP+'Copy</span></div><pre><span class="c"># Fetch a product with your key</span>\ncurl '+API_HOST+'<span class="p">/v1/products/</span>05060000000000 \\\n  -H <span class="s">"Authorization: Bearer sk_live_..."</span></pre></div><div class="panel"><div class="panel-h"><h3>Keeping keys safe</h3></div><div style="padding:16px 20px;font-size:13.5px;color:var(--ink-faint);line-height:1.6">Treat secret keys like passwords. Use a separate key per system so you can revoke one without breaking the others, store them in your server’s secret manager, and never commit them to source control.</div></div></div></div>';
    m.innerHTML=m.innerHTML.replace('Your secret keys carry the same access as your account',
      'Full keys access the supported account API; export keys are read-only');
    wireApiKeys(m);
  }
  
  function devTabs(active){
    var T=[['apikeys','API keys'],['webhooks','Webhooks'],['apidocs','API docs']];
    return '<div class="ws-tabs" role="tablist" aria-label="Developer">'+T.map(function(t){return '<button type="button" class="ws-tab'+(t[0]===active?' on':'')+'" role="tab" aria-selected="'+(t[0]===active?'true':'false')+'" data-devtab="'+t[0]+'">'+t[1]+'</button>';}).join('')+'</div>';
  }
  function renderApiKeys(m){ var d=dvLoad();d.keys=[];paintApiKeys(m,d);syncKeys(m); }
  function syncKeys(m){ dvReq('/api/my/keys','GET').then(function(res){ if(VIEW.type!=='apikeys')return; var d=dvLoad(); d.keys=(res.keys||[]).map(function(k){return {id:k.id,name:k.name||'',mask:k.mask||'',created:k.created,last_used:k.last_used||null,env:k.env||'live',caps:k.caps||'full'};}); d._server=true; dvSave(d); paintApiKeys(m,d); }).catch(function(){toast('API keys could not be loaded');}); }
  function wireApiKeys(m){
    dvCopyWire(m);
    function doCreate(nm,caps){
      var isExp=(caps==='export');
      dvReq('/api/my/keys','POST',{name:nm,env:dvLoad().env,caps:isExp?'export':'full'}).then(function(res){ DV_REVEAL=res.token||''; toast(isExp?'Export key created':'Secret key created'); syncKeys(m); })
        .catch(function(){toast('The key was not created. Please try again.');});
    }
    function showForm(caps){var host=m.querySelector('#dvKForm');if(!host)return;var isExp=(caps==='export');
      var note=isExp?'<div class="kf-note" style="margin-top:8px;font-size:12.5px;color:var(--ink-faint);line-height:1.5">An export key is read-only over your product list. It is the only key type accepted in a URL query parameter; prefer the Authorization header whenever your client supports it.</div>':'';
      host.innerHTML='<div class="createbar"><input class="inp" id="dvKName" placeholder="'+(isExp?'Name this export key, e.g. Reporting feed':'Name this key, e.g. Production server')+'" style="max-width:340px"><button class="btn btn-primary btn-sm" id="dvKGo">'+(isExp?'Create export key':'Create key')+'</button><button class="btn btn-ghost btn-sm" id="dvKCancel">Cancel</button></div>'+note;var i=m.querySelector('#dvKName');if(i)i.focus();
      m.querySelector('#dvKGo').addEventListener('click',function(){var nm=(m.querySelector('#dvKName').value||'').trim()||(isExp?'Export key':'Secret key');doCreate(nm,isExp?'export':'full');});
      m.querySelector('#dvKCancel').addEventListener('click',function(){host.innerHTML='';});
      m.querySelector('#dvKName').addEventListener('keydown',function(e){if(e.key==='Enter')m.querySelector('#dvKGo').click();});
    }
    var c=m.querySelector('#dvCreate');if(c)c.addEventListener('click',function(){showForm('full');});
    var c2=m.querySelector('#dvCreate2');if(c2)c2.addEventListener('click',function(){showForm('full');});
    var c3=m.querySelector('#dvCreateExp');if(c3)c3.addEventListener('click',function(){showForm('export');});
    Array.prototype.forEach.call(m.querySelectorAll('[data-revoke]'),function(n){n.addEventListener('click',function(){var id=n.getAttribute('data-revoke');var td=n.closest('.rowact');td.innerHTML='<span class="inline-confirm">Revoke?</span><button class="iconbtn danger" id="rv-y" title="Confirm">'+CK+'</button><button class="iconbtn" id="rv-n" title="Cancel">✕</button>';td.querySelector('#rv-y').addEventListener('click',function(){dvReq('/api/my/keys/revoke','POST',{id:id}).then(function(){toast('Key revoked');syncKeys(m);}).catch(function(){toast('The key was not revoked. Please try again.');syncKeys(m);});});td.querySelector('#rv-n').addEventListener('click',function(){syncKeys(m);});});});
    Array.prototype.forEach.call(m.querySelectorAll('#dvEnv button'),function(n){n.addEventListener('click',function(){var d=dvLoad();d.env=n.getAttribute('data-env');dvSave(d);paintApiKeys(m,d);});});
  }

  
  var DV_EVENTS=[['product.saved','A product is saved to your account.']];
  function paintWebhooks(m,d){
    var eps=d.hooks.length?d.hooks.map(function(w){
      return '<div style="padding:18px 20px;border-bottom:1px solid var(--rule)"><div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><span class="tok" style="flex:1">'+esc(w.url)+'</span><span class="pill '+(w.on?'ok':'mute')+'"><span class="d"></span>'+(w.on?'Enabled':'Disabled')+'</span><div class="switch'+(w.on?'':' off')+'" data-toggle="'+esc(w.id)+'"></div></div><div class="eventchips">'+(w.events||[]).map(function(e){return '<span class="evchip">'+esc(e)+'</span>';}).join('')+'</div>'+(w.secret?'<div style="display:flex;align-items:center;gap:10px;margin-top:12px"><span style="font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-subtle);font-weight:700;white-space:nowrap">Signing secret</span><span class="tok" style="flex:1">whsec_••••••••'+esc(String(w.secret).slice(-4))+'</span><button class="iconbtn" data-copy="'+esc(w.secret)+'" title="Copy signing secret">'+CP+'</button></div>':'')+'<div style="display:flex;gap:8px;margin-top:14px"><button class="btn btn-ghost btn-sm" data-test="'+esc(w.id)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Send test</button><button class="btn btn-danger btn-sm" data-remove="'+esc(w.id)+'">Remove</button></div></div>';
    }).join(''):'<div class="empty"><div class="ic">'+ICON.hook+'</div><h4>No endpoints yet</h4><p>Add an endpoint and ActivateDigital will POST to it whenever the events you choose happen.</p><button class="btn btn-primary" id="dvHAdd2">'+PLUS+'Add endpoint</button></div>';
    var log=(d.log||[]).slice(0,6).map(function(l){return '<div class="deliv"><span class="st"'+(l.ok?'':' style="background:var(--warn)"')+'></span><span class="ev">'+esc(l.ev)+'</span><span class="pill '+(l.ok?'ok':'warnp')+'" style="padding:2px 8px">'+(l.ok?(l.status||200):(l.status||'failed'))+'</span><span class="tm">'+dvWhen(l.at)+'</span></div>';}).join('')||'<div style="padding:14px 20px;color:var(--ink-subtle);font-size:13px">No deliveries yet. Send a test to see one here.</div>';
    var evref=DV_EVENTS.map(function(e){return '<div style="padding:12px 20px;border-bottom:1px solid var(--rule)"><div style="font-family:var(--mono);font-weight:600;color:var(--ink);font-size:13px">'+e[0]+'</div><div style="font-size:12.5px;color:var(--ink-faint);margin-top:3px">'+esc(e[1])+'</div></div>';}).join('');
    m.innerHTML='<div class="dv-main">'+devTabs('webhooks')+'<div class="dv-head"><div class="t"><h1>Webhooks</h1><p>ActivateDigital can notify your own systems when a product is saved by sending a signed POST to an endpoint you control.</p></div><div class="dv-actions"><button class="btn btn-primary" id="dvHAdd">'+PLUS+'Add endpoint</button></div></div><div class="grid2"><div class="panel"><div class="panel-h"><h3>Endpoints</h3><span class="sub">'+d.hooks.filter(function(w){return w.on;}).length+' active</span></div><div id="dvHForm"></div>'+eps+'<div style="padding:16px 20px 6px;background:#FafBfD"><div style="font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-subtle);font-weight:700">Recent deliveries</div></div>'+log+'</div><div><div class="panel"><div class="panel-h"><h3>Live event type</h3></div><div style="padding:6px 0">'+evref+'</div></div><div class="code" style="margin-top:20px"><div class="ch"><span class="lang">example payload</span></div><pre>{\n  <span class="k">"event"</span>: <span class="s">"product.saved"</span>,\n  <span class="k">"created"</span>: <span class="m">1786220000</span>,\n  <span class="k">"data"</span>: {\n    <span class="k">"gtin"</span>: <span class="s">"05060000000000"</span>,\n    <span class="k">"name"</span>: <span class="s">"Example product"</span>,\n    <span class="k">"brand"</span>: <span class="s">"Example brand"</span>\n  }\n}</pre></div><p style="font-size:12.5px;color:var(--ink-faint);line-height:1.55;margin:12px 2px">Deliveries use <b>Signal-Signature</b> HMAC-SHA256 signing. A failed delivery is retried once after 0.5 seconds. There is currently no dead-letter queue.</p></div></div></div>';
    wireWebhooks(m);
  }
  function renderWebhooks(m){ var d=dvLoad();d.hooks=[];d.log=[];paintWebhooks(m,d);syncHooks(m); }
  function syncHooks(m){ dvReq('/api/my/webhooks','GET').then(function(res){ if(VIEW.type!=='webhooks')return; var d=dvLoad(); d.hooks=res.hooks||[]; d.log=res.log||[]; d._server=true; dvSave(d); paintWebhooks(m,d); }).catch(function(){toast('Webhook endpoints could not be loaded');}); }
  function wireWebhooks(m){
    dvCopyWire(m);
    function showForm(){var host=m.querySelector('#dvHForm');if(!host)return;host.innerHTML='<div class="createbar" style="flex-wrap:wrap"><input class="inp" id="dvHUrl" placeholder="https://your-app.com/webhooks/signal" style="flex:1;min-width:260px">'+DV_EVENTS.map(function(e){return '<label class="chk"><input type="checkbox" value="'+e[0]+'" checked>'+e[0]+'</label>';}).join('')+'<button class="btn btn-primary btn-sm" id="dvHGo">Add endpoint</button><button class="btn btn-ghost btn-sm" id="dvHCancel">Cancel</button></div>';var i=m.querySelector('#dvHUrl');if(i)i.focus();
      m.querySelector('#dvHGo').addEventListener('click',function(){var url=(m.querySelector('#dvHUrl').value||'').trim();if(!/^https?:\/\//.test(url)){toast('Enter a valid https URL');return;}var evs=Array.prototype.filter.call(m.querySelectorAll('#dvHForm input[type=checkbox]'),function(c){return c.checked;}).map(function(c){return c.value;});
        dvReq('/api/my/webhooks','POST',{url:url,events:evs}).then(function(){toast('Endpoint added');syncHooks(m);}).catch(function(){toast('The endpoint was not added. Please try again.');});});
      m.querySelector('#dvHCancel').addEventListener('click',function(){host.innerHTML='';});
    }
    var a=m.querySelector('#dvHAdd');if(a)a.addEventListener('click',showForm);
    var a2=m.querySelector('#dvHAdd2');if(a2)a2.addEventListener('click',showForm);
    Array.prototype.forEach.call(m.querySelectorAll('[data-toggle]'),function(n){n.addEventListener('click',function(){var id=n.getAttribute('data-toggle');dvReq('/api/my/webhooks/toggle','POST',{id:id}).then(function(){syncHooks(m);}).catch(function(){toast('The endpoint status was not changed.');syncHooks(m);});});});
    Array.prototype.forEach.call(m.querySelectorAll('[data-remove]'),function(n){n.addEventListener('click',function(){var id=n.getAttribute('data-remove');dvReq('/api/my/webhooks/remove','POST',{id:id}).then(function(){toast('Endpoint removed');syncHooks(m);}).catch(function(){toast('The endpoint was not removed.');syncHooks(m);});});});
    Array.prototype.forEach.call(m.querySelectorAll('[data-test]'),function(n){n.addEventListener('click',function(){var ev='product.saved';
      dvReq('/api/my/webhooks/test','POST',{event:ev}).then(function(){toast('Test event queued');setTimeout(function(){syncHooks(m);},900);}).catch(function(){toast('The test event was not queued.');});});});
  }

  

  function apiDocsView(){
    var auth='<div class="panel" style="margin-bottom:22px"><div class="panel-h"><h3>Authentication</h3></div><div style="padding:16px 20px;font-size:14px;color:var(--ink-faint);line-height:1.65">Use a secret API key in the <span class="tok">Authorization: Bearer</span> header. Full keys can use the supported product API; export keys are read-only and can use the product and export reads documented below. Keys have no automatic expiry today and can be revoked in <b>API keys</b>.<div class="code" style="margin-top:14px"><div class="ch"><span class="lang">Base URL</span><span class="cp" data-copy="https://activatedigital.ai/v1">'+CP+'Copy</span></div><pre>https://activatedigital.ai/v1</pre></div></div></div>';
    var list='<div class="ep" data-api-route="GET /v1/products" style="margin-bottom:18px"><div class="eph"><span class="verb get">GET</span><span class="path">/v1/products</span></div><div class="epb">List products saved to the authenticated account, newest first. <span class="tok">limit</span> accepts 1–100 and defaults to 20. Use a returned product GTIN as <span class="tok">starting_after</span>. The response contains <span class="tok">object</span>, <span class="tok">data</span>, <span class="tok">has_more</span> and <span class="tok">url</span>.</div></div>';
    var one='<div class="ep" data-api-route="GET /v1/products/{gtin}" style="margin-bottom:18px"><div class="eph"><span class="verb get">GET</span><span class="path">/v1/products/{gtin}</span></div><div class="epb">Retrieve one product already saved to the authenticated account. The response contains the product object, GTIN, name, brand, readiness percentage when available, passport URL and saved timestamp.<div class="params"><div class="param"><b>gtin</b><span>The product GTIN. A product outside the authenticated account returns 404.</span></div></div></div></div>';
    var exp='<div class="ep" data-api-route="GET /api/my/export.json" style="margin-bottom:18px"><div class="eph"><span class="verb get">GET</span><span class="path">/api/my/export.json</span></div><div class="epb">Export the authenticated account product list as JSON. A full or export key may be sent as a bearer token. Only an export key may be supplied through <span class="tok">?key=</span>.</div></div><div class="ep" data-api-route="GET /api/my/export.csv"><div class="eph"><span class="verb get">GET</span><span class="path">/api/my/export.csv</span></div><div class="epb">The same account-scoped export as CSV, with GTIN, name, brand, saved timestamp and passport URL.</div></div>';
    var errors='<div class="panel" style="margin-top:22px"><div class="panel-h"><h3>Errors and limits</h3></div><div style="padding:16px 20px;font-size:14px;color:var(--ink-faint);line-height:1.65"><b>401</b> means the credential is absent or invalid. <b>403</b> means the account is not enabled or a read-only key was used outside its scope. <b>404</b> means the account does not contain the requested product. <b>429</b> means the request limit was reached. Responses are JSON except the CSV export.</div></div>';
    var hooks='<div class="panel" style="margin-top:22px"><div class="panel-h"><h3>Webhooks</h3></div><div style="padding:16px 20px;font-size:14px;color:var(--ink-faint);line-height:1.65">There is no public <span class="tok">POST /v1/webhooks</span> endpoint. Signed-in users manage endpoints in the Workspace <b>Webhooks</b> page. The production event currently emitted is <span class="tok">product.saved</span>. Deliveries carry a <span class="tok">Signal-Signature</span> HMAC-SHA256 header, retry once after 0.5 seconds, and do not currently use a dead-letter queue.</div></div>';
    return '<div class="dv-main">'+devTabs('apidocs')+'<div class="dv-head"><div class="t"><h1>API reference</h1><p>The currently supported programmatic read surface for your ActivateDigital product records.</p></div></div><div class="doc-grid"><nav class="docnav" aria-label="API reference sections"><div class="docsec-h">Reference</div><a class="on">Authentication</a><a>Products</a><a>Exports</a><a>Errors</a><a>Webhooks</a></nav><div>'+auth+list+one+exp+errors+hooks+'</div></div></div>';
  }

  
  
  
   
  var DV_INTG_REGISTRY=[
    {n:'Zapier',state:'DORMANT_FUTURE',c:'Automation',bg:'#5A31F4',ic:'Z',d:'Trigger external automations from ActivateDigital events.',s:'road'},
    {n:'Google Sheets',state:'DORMANT_FUTURE',c:'Data',bg:'#0F9D58',ic:'G',d:'Export product records into a spreadsheet.',s:'road'},
    {n:'Shopify',c:'Commerce',bg:'#96BF48',ic:'S',d:'Connect your store to see sales and return on ad spend in Activate&Measure.',s:'ok',act:'measure',live:'shopify',href:'/shopify-digital-product-passport',store:'https://apps.shopify.com/activatedigital-dpp',storeLabel:'Make passports in Shopify: install the app'},
    {n:'WooCommerce',c:'Commerce',bg:'#7F54B3',ic:'W',d:'Make passports for your WooCommerce products with the plugin.',s:'ok',act:'link',href:'/woocommerce-digital-product-passport',store:'https://wordpress.org/plugins/activatedigital-digital-product-passports-for-woocommerce/',storeLabel:'Install from WordPress.org'},
    {n:'Google Ads',c:'Advertising',bg:'#4285F4',ic:'G',d:'Advertising costs for Activate&Measure.',s:'ok',act:'measure',live:'google'},
    {n:'Custom REST API',c:'Data',bg:'#0A1A30',ic:'API',d:'Send products and answers from your own systems with an API key, and read passports and facts back.',s:'ok',act:'keys'},
    {n:'Amazon',state:'DORMANT_FUTURE',c:'Commerce',bg:'#FF9900',ic:'A',d:'Prepare and export marketplace submission packs.',s:'road'},
    {n:'ChannelEngine',state:'ON_THE_PUBLIC_ROADMAP',c:'Commerce',bg:'#1A2B4C',ic:'CE',d:'Planned: send passports to marketplaces through ChannelEngine. Not available yet.',s:'road'},
    {n:'Mirakl',state:'ON_THE_PUBLIC_ROADMAP',c:'Commerce',bg:'#6C3CE0',ic:'M',d:'Planned: send passports to Mirakl marketplaces. Not available yet.',s:'road'},
    {n:'PrestaShop',state:'ON_THE_PUBLIC_ROADMAP',c:'Commerce',bg:'#DF0067',ic:'P',d:'Planned: passports for PrestaShop stores. Not available yet.',s:'road'},
    {n:'TikTok Shop',state:'ON_THE_PUBLIC_ROADMAP',c:'Commerce',bg:'#010101',ic:'TT',d:'Planned: passports for TikTok Shop products. Not available yet.',s:'road'}
  ];
   
  var VRM_ENTRY={n:'Victron VRM',c:'Data',bg:'#0066B3',ic:'V',d:'Read charge, voltage and current from your Victron installations onto your batteries.',s:'ok',act:'vrm'};
  DV_INTG_REGISTRY.forEach(function(x){if(!x.state)x.state='ACTIVE_LAUNCH';});
  var DV_INTG=DV_INTG_REGISTRY.filter(function(x){return x.state==='ACTIVE_LAUNCH';});
   
  var INTG_WANT_KEY='ad-intg-want', INTG_WANT=null;
  function intgFlat(v){return String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
  function intgByName(v){
    var f=intgFlat(v);
    for(var i=0;i<DV_INTG.length;i++){if(intgFlat(DV_INTG[i].n)===f)return DV_INTG[i].n;}
    return null;
  }
   
  var DV_BETA_TITLE='In beta';
  var DV_BETA_INTRO="We're opening these connections to a small group of early customers first. Request an invitation and we'll set you up personally.";
   
  var DV_BETA_GROUPS=[
    {h:'Battery systems',pill:'Battery systems',cards:[
      {name:'Victron VRM',ic:'V',c:'Battery data',early:true,d:"Built for battery makers: live state of charge, cycles and location from Victron systems, kept with each battery's service history"},
      {name:'Geotab',ic:'G',c:'Fleet data',early:true,d:"For fleet batteries: vehicle and battery locations from Geotab, linked to each passport's unit"},
      {name:'Samsara',ic:'SM',c:'Fleet data',early:false,d:"For fleet batteries: vehicle and battery data from Samsara, linked to each passport's unit"}]},
    {h:'Enterprise systems',pill:'Enterprise systems',cards:[
      {name:'Microsoft Dynamics 365 Business Central',ic:'BC',c:'Business systems',early:true,d:'Your product and stock records from Business Central, ready to fill passports without retyping'},
      {name:'SAP S/4HANA',ic:'SAP',c:'Business systems',early:true,d:'Product master data from SAP, so passports stay in step with your ERP'},
      {name:'Oracle NetSuite',ic:'NS',c:'Business systems',early:true,d:'Items and stock from NetSuite, straight into ActivateDigital'},
      {name:'Xero',ic:'X',c:'Business systems',early:false,d:'Products and stock from Xero, ready to fill passports without retyping'}]},
    {h:'Fashion product design (PLM)',pill:'Fashion PLM',cards:[
      {name:'Centric PLM',ic:'CP',c:'Fashion PLM',early:false,d:'For fashion brands: styles, materials and suppliers from Centric PLM, ready to build passports.'},
      {name:'Lectra',ic:'LT',c:'Fashion PLM',early:false,d:'For fashion brands: product and material data from Lectra, ready to build passports.'}]},
    {h:'Labels and devices',pill:'Labels and devices',cards:[
      {name:'Finished labels',ic:'L',c:'Labels',early:true,d:'Order printed, durable QR labels for your passports from our label partners, inside your Workspace'},
      {name:'Zebra label printers',ic:'Z',c:'Labels',early:false,d:'Print passport labels straight to the Zebra printers on your line'},
      {name:'Barcode scanners',ic:'BS',c:'Devices',early:false,d:'Scan passports with the Zebra, Honeywell and Datalogic handhelds your team already uses'}]},
    {h:'Supply chain',pill:'Supply chain',cards:[
      {name:'EPCIS',ic:'EP',c:'Supply chain',early:false,d:'Share supply chain events in the EPCIS standard with your partners'}]},
    {h:'Documents',pill:'Documents',cards:[
      {name:'Google Drive',ic:'GD',c:'Documents',early:true,d:'Pick certificates and test reports from Google Drive and attach them as passport evidence.'},
      {name:'SharePoint',ic:'SP',c:'Documents',early:false,d:'Pick certificates and test reports from SharePoint and attach them as passport evidence.'}]}
  ];
   
  var DV_INTG_PILLS=['All','Commerce','Advertising','Data','Battery systems','Enterprise systems','Fashion PLM','Labels and devices','Supply chain','Documents'];
  function betaCard(x,pill){
    var early=x.early,chip=early?'Early access':'Planning',btn=early?'Request an invitation':'Show interest',topic=early?'Beta access':'Partnership';
    return '<div class="intg-b" data-beta="'+(early?'early':'planning')+'" data-sec="'+esc(pill)+'"><div class="top"><span class="logo is-tile'+(x.ic.length>1?' is-word':'')+'" aria-hidden="true">'+esc(x.ic)+'</span><div><div class="nm">'+esc(x.name)+'</div><div class="cat">'+esc(x.c)+'</div></div></div><p>'+esc(x.d)+'</p><div class="foot"><span class="pill mute"><span class="d"></span>'+chip+'</span><button type="button" class="btn btn-ghost btn-sm" data-contact="'+topic+'" data-contact-msg="'+esc(btn+': '+x.name)+'">'+btn+'</button></div></div>';
  }
  function betaSection(){
    return '<section class="intg-beta" id="dvBeta" aria-labelledby="dvBetaH"><h2 id="dvBetaH">'+esc(DV_BETA_TITLE)+'</h2><p class="intg-beta-intro">'+esc(DV_BETA_INTRO)+'</p>'
      +DV_BETA_GROUPS.map(function(g){return '<div class="intg-beta-grp" data-sec="'+esc(g.pill)+'"><h3 class="intg-beta-sub">'+esc(g.h)+'</h3><div class="intg-grid intg-beta-grid">'+g.cards.map(function(x){return betaCard(x,g.pill);}).join('')+'</div></div>';}).join('')+'</section>';
  }
  function renderIntegrations(m){
    function pill(s){if(s==='key')return '<span class="pill blue"><span class="d"></span>Connect via key</span>';if(s==='ok')return '<span class="pill ok"><span class="d"></span>Available</span>';return '<span class="pill mute"><span class="d"></span>On the roadmap</span>';}
    var onAct=!mayFinish();
    function card(x){
      var wait=onAct;
      var live=x.live?'<p class="intg-st" data-live="'+x.live+'">'+(onAct?'Not connected':'Checking status')+'</p>':'';
      var btn=wait?'<button class="btn btn-ghost btn-sm" data-intg="'+esc(x.n)+'" data-act="'+x.act+'">Access on activation</button>':x.act==='keys'?'<button class="btn btn-ghost btn-sm" data-intg="'+esc(x.n)+'" data-act="keys">Open API keys</button>'
        :x.act==='measure'?'<button class="btn btn-ghost btn-sm" data-intg="'+esc(x.n)+'" data-act="measure" data-live-btn="'+x.live+'">Open in Measurement</button>'
        :x.act==='vrm'?'<div class="intg-vrm" data-vrm></div>'
        :x.act==='link'?'<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer" href="'+x.store+'" data-install>'+esc(x.storeLabel)+'</a>':'';
      var more=!wait&&x.act==='measure'&&x.store?'<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer" href="'+x.store+'" data-install>'+esc(x.storeLabel)+'</a>':'';
      return '<div class="intg'+(onAct?' is-wait':'')+'" data-cat="'+x.c+'" data-platform="'+intgFlat(x.n)+'"><div class="top"><span class="logo'+(x.ic.length>1?' is-word':'')+'" style="background:'+x.bg+'">'+x.ic+'</span><div><div class="nm">'+esc(x.n)+'</div><div class="cat">'+x.c+'</div></div></div><p>'+esc(x.d)+'</p>'+live+'<div class="foot">'+pill(x.s)+(x.href?'<a class="btn btn-ghost btn-sm" href="'+x.href+'">See how it works</a>':'')+btn+more+'</div></div>';}
    m.innerHTML='<div class="dv-main"><div class="dv-head"><div class="t"><h1>'+(window.__WS_NAMES?'Integrations':'Connections')+'</h1><p>Where your shops and tools connect. Connect live now, or ask to join the closed betas.</p></div></div><div class="filterbar" id="dvFilter">'+DV_INTG_PILLS.map(function(p,i){return '<button class="chipf'+(i?'':' on')+'" data-f="'+p+'" aria-pressed="'+(i?'false':'true')+'">'+(p==='Documents'?'Cloud document upload':p)+'</button>';}).join('')+'</div><div class="intg-grid" id="dvIntgGrid">'+DV_INTG.map(card).join('')+'</div>'+betaSection()+'</div>';
    Array.prototype.forEach.call(m.querySelectorAll('#dvFilter button'),function(n){n.addEventListener('click',function(){var f=n.getAttribute('data-f');Array.prototype.forEach.call(m.querySelectorAll('#dvFilter button'),function(b){b.classList.toggle('on',b===n);b.setAttribute('aria-pressed',b===n?'true':'false');});Array.prototype.forEach.call(m.querySelectorAll('#dvIntgGrid .intg'),function(c){c.style.display=(f==='All'||c.getAttribute('data-cat')===f)?'':'none';});
      var shown=0;Array.prototype.forEach.call(m.querySelectorAll('#dvBeta .intg-beta-grp'),function(g){var on=(f==='All'||g.getAttribute('data-sec')===f);g.style.display=on?'':'none';if(on)shown++;});
      var bs=m.querySelector('#dvBeta');if(bs)bs.style.display=shown?'':'none';
      var dd=m.querySelector('#dvDocs');if(dd)dd.style.display=(f==='All'||f==='Documents')?'':'none';});});
     
    Array.prototype.forEach.call(m.querySelectorAll('[data-intg]'),function(n){n.addEventListener('click',function(){
      var act=n.getAttribute('data-act');var name=n.getAttribute('data-intg');
      if(!mayFinish()){toast('Access on activation. '+name+' connects once your account is live.');return;}
      if(act==='keys'){window.SignalHub.go('apikeys');return;}
      if(act==='measure'){try{sessionStorage.setItem('ad-measure-step',n.getAttribute('data-live-btn')==='shopify'?'shopify':'');}catch(e){}window.SignalHub.go('activity');}});});
    drawStatus(m);
    drawConnected(m);
    drawVrm(m,card);
    drawDrive(m);drawMicrosoft(m);
     
    if(INTG_WANT){
      var wantCard=m.querySelector('[data-intg="'+INTG_WANT+'"]');
      var wantHost=wantCard&&wantCard.closest?wantCard.closest('.intg'):null;
      if(wantHost){
        wantHost.classList.add('is-want');
        try{wantHost.scrollIntoView({block:'center'});}catch(e){}
      }
      INTG_WANT=null;
      try{sessionStorage.removeItem(INTG_WANT_KEY);}catch(e){}
    }
  }

   
  function drawVrm(m,card){
     
    if(!window.SignalTextiles||!SignalTextiles.vrm||!mayFinish())return;
    var host=null;
    function show(held){
      var w=held.words||{};var on=!!held.connected;
      host.innerHTML='<p class="intg-st">'+esc(on?w.connected:w.not_connected)+'</p>'
        +(on?'<label class="intg-f">'+esc(w.installation)+'<input type="text" inputmode="numeric" autocomplete="off" data-vrm-site></label>'
          +'<button class="btn btn-ghost btn-sm" data-vrm-act="read">'+esc(w.read)+'</button>'
          +'<button class="btn btn-ghost btn-sm" data-vrm-act="disconnect">'+esc(w.disconnect)+'</button>'
        :'<label class="intg-f">'+esc(w.token)+'<input type="password" autocomplete="off" data-vrm-token></label>'
          +'<button class="btn btn-ghost btn-sm" data-vrm-act="connect">'+esc(w.connect)+'</button>')
        +'<p class="intg-st" data-vrm-said aria-live="polite"></p>';
      Array.prototype.forEach.call(host.querySelectorAll('[data-vrm-act]'),function(b){b.addEventListener('click',function(){
        var act=b.getAttribute('data-vrm-act'),said=host.querySelector('[data-vrm-said]'),call;
        if(act==='connect'){var t=host.querySelector('[data-vrm-token]');call=SignalTextiles.vrm.connect(t.value);t.value='';}
        else if(act==='read')call=SignalTextiles.vrm.read(host.querySelector('[data-vrm-site]').value.trim());
        else call=SignalTextiles.vrm.disconnect();
        b.disabled=true;
        call.then(function(j){
          if(act==='read'){b.disabled=false;var line=j.ok&&!j.reason?w.read_done:w.read_refused;said.textContent=line?String(line).replace('{sent}',j.sent==null?'':j.sent):'';return;}
          if(j.ok)show({connected:j.connected,words:j.words||w});else b.disabled=false;
        },function(){b.disabled=false;});});});
    }
    SignalTextiles.vrm.status().then(function(held){
      if(!held||!held.available||m.querySelector('[data-vrm]'))return;
      var first=m.querySelector('.intg');if(!first||!first.parentNode)return;
      var tmp=document.createElement('div');tmp.innerHTML=card(VRM_ENTRY);
      var el=tmp.firstChild,before=m.querySelector('.intg[data-platform="customrestapi"]');
      first.parentNode.insertBefore(el,before||null);host=el.querySelector('[data-vrm]');show(held);
    },function(){});
  }

   
  var DRIVE_LINE='Pick files from your Google Drive to use as evidence in your passports.';
   
  var DRIVE_REFUSED=false,DRIVE_REFUSED_LINE='Google Drive didn\'t connect. Nothing was changed. Try again.';
   
  function docsSection(m,anchor){
    var sec=m.querySelector('#dvDocs');if(sec)return sec;
    sec=document.createElement('section');sec.className='intg-docs';sec.id='dvDocs';
    sec.innerHTML='<h3 class="intg-beta-sub">Cloud documents</h3><div class="intg-grid"></div>';
    var on=m.querySelector('#dvFilter button.on'),f=on?on.getAttribute('data-f'):'All';
    if(f!=='All'&&f!=='Documents')sec.style.display='none';
    anchor=anchor||m.querySelector('#dvBeta');if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor);else m.appendChild(sec);
    return sec;
  }
   
  var MS_LINE='Pick files from SharePoint or OneDrive to use as evidence in your passports.';
  function drawMicrosoft(m){
    if(!window.SignalCloudAttach||!mayFinish()||!m.isConnected||m.querySelector('[data-ms-card]'))return;
    var sec=docsSection(m),cell=document.createElement('div');
    var oldBeta=[].slice.call(m.querySelectorAll('#dvBeta .intg-b')).filter(function(c){return (c.querySelector('.nm')||{}).textContent==='SharePoint';})[0];if(oldBeta&&oldBeta.parentNode)oldBeta.parentNode.removeChild(oldBeta);
    cell.innerHTML='<div class="intg" data-ms-card data-cat="Documents" data-platform="microsoft"><div class="top"><span class="logo" style="background:#0078D4">SP</span><div><div class="nm">SharePoint and OneDrive</div><div class="cat">Documents</div></div></div>'+
      '<p>'+esc(MS_LINE)+'</p><p class="intg-st" data-ms-said aria-live="polite"></p><div class="foot"><span class="pill"></span><span class="intg-tag">In beta</span><button type="button" class="btn btn-ghost btn-sm" data-ms-act></button></div></div>';
    var card=cell.firstChild;sec.querySelector('.intg-grid').appendChild(card);
    var A=SignalCloudAttach,said=card.querySelector('[data-ms-said]');
    function show(on){var pill=card.querySelector('.pill'),b=card.querySelector('[data-ms-act]');
      pill.className='pill '+(on?'ok':'mute');pill.innerHTML='<span class="d"></span>'+esc(on?'Connected':'Available');
      b.setAttribute('data-ms-act',on?'disconnect':'connect');b.textContent=on?'Disconnect':'Connect';b.disabled=false;}
    A.microsoft.connected().then(show);
    card.querySelector('[data-ms-act]').addEventListener('click',function(){
      var b=this,act=b.getAttribute('data-ms-act');b.disabled=true;said.textContent='';
      (act==='connect'?A.microsoft.connect():A.microsoft.disconnect()).then(show,function(e){
        b.disabled=false;said.textContent=(e&&e.kind==='blocked')?A.words.blocked:(e&&e.kind==='approve')?A.words.approve:(e&&e.kind==='cancel')?'':A.words.failed;});
    });
  }
  function drawDrive(m){
    if(!window.SignalTextiles||!SignalTextiles.drive||!mayFinish())return;
    Promise.all([SignalTextiles.drive.status(),(SignalTextiles.connections?SignalTextiles.connections():Promise.resolve({})).catch(function(){return {};})]).then(function(res){
      var st=res[0]||{},w=(res[1]&&res[1].words)||{};
      if(!st.available||!m.isConnected||m.querySelector('[data-drive-card]'))return;
      var anchor=m.querySelector('#dvBeta');if(!anchor||!anchor.parentNode)return;
      var beta=[].slice.call(m.querySelectorAll('#dvBeta .intg-b')).filter(function(c){return (c.querySelector('.nm')||{}).textContent==='Google Drive';})[0];
      if(beta&&beta.parentNode)beta.parentNode.removeChild(beta);
      var sec=docsSection(m,anchor),cell=document.createElement('div');cell.innerHTML='<div class="intg" data-drive-card data-cat="Documents" data-platform="googledrive">'+
        '<div class="top"><span class="logo" style="background:#4285F4">GD</span><div><div class="nm">Google Drive</div><div class="cat">Documents</div></div></div>'+
        '<p>'+esc(DRIVE_LINE)+'</p><p class="intg-st" data-drive-said aria-live="polite"></p><div class="foot"><span class="pill"></span><button type="button" class="btn btn-ghost btn-sm" data-drive-act></button></div></div>';
      sec.querySelector('.intg-grid').insertBefore(cell.firstChild,sec.querySelector('.intg-grid').firstChild);
      function show(on){
        var pill=sec.querySelector('.pill'),b=sec.querySelector('[data-drive-act]');
        pill.className='pill '+(on?'ok':'mute');pill.innerHTML='<span class="d"></span>'+esc(on?(w.connected||'Connected'):'Available');
        b.setAttribute('data-drive-act',on?'disconnect':'connect');b.textContent=on?(w.disconnect||'Disconnect'):'Connect';b.disabled=false;
      }
      show(!!st.connected);
      if(DRIVE_REFUSED&&!st.connected){sec.querySelector('[data-drive-said]').textContent=DRIVE_REFUSED_LINE;}
       
      var connecting=false,startPending=false,checking=false;
      function unhook(){window.removeEventListener('pageshow',onReturn);window.removeEventListener('focus',onReturn);document.removeEventListener('visibilitychange',onReturn);}
      function onReturn(){
        if(!sec.isConnected){unhook();return;}
        if(connecting&&!checking)sec.querySelector('[data-drive-act]').disabled=false;
      }
      window.addEventListener('pageshow',onReturn);window.addEventListener('focus',onReturn);document.addEventListener('visibilitychange',onReturn);
      sec.querySelector('[data-drive-act]').addEventListener('click',function(){
        var b=this,act=b.getAttribute('data-drive-act'),said=sec.querySelector('[data-drive-said]');
        if(b.disabled||checking)return;
        b.disabled=true;DRIVE_REFUSED=false;said.textContent='';
        if(connecting){
          checking=true;
          SignalTextiles.drive.status().then(function(r){
            checking=false;if(!sec.isConnected)return;
            if(!r||r.__status!==200||!r.available){b.disabled=false;said.textContent='Nothing was changed. Try again in a moment.';return;}
            if(r.connected||!startPending)connecting=false;
            show(!!r.connected);
          },function(){checking=false;if(sec.isConnected){b.disabled=false;said.textContent='Nothing was changed. Try again in a moment.';}});
          return;
        }
        if(act==='connect'){connecting=true;startPending=true;}
        var call=act==='connect'?SignalTextiles.drive.start():SignalTextiles.drive.disconnect();
        call.then(function(r){
          if(act==='connect'){
            startPending=false;if(!connecting)return;
            if(r&&r.authorize_url&&/^https:\/\//.test(r.authorize_url)){window.location.href=r.authorize_url;return;}
            connecting=false;b.disabled=false;said.textContent='Nothing was changed. Try again in a moment.';return;
          }
          show(!!(r&&r.connected));
        },function(){startPending=false;connecting=false;b.disabled=false;said.textContent='Nothing was changed. Try again in a moment.';});
      });
    },function(){});
  }

   
  function drawStatus(m){
    var cells=m.querySelectorAll('[data-live]');if(!cells.length)return;
    function say(kind,text,btn){Array.prototype.forEach.call(m.querySelectorAll('[data-live="'+kind+'"]'),function(c){c.textContent=(kind==='shopify'?'Measurement: ':'')+text;});
      var b=m.querySelector('[data-live-btn="'+kind+'"]');if(b&&btn)b.textContent=btn;}
    if(!mayFinish()||!window.SignalTextiles||!SignalTextiles.measurement){say('shopify','Not connected');say('google','Not connected');return;}
    SignalTextiles.measurement().then(function(held){
      var sh=held.shopify||{},stores=sh.stores||[];
      if(!sh.available)say('shopify','Not available yet');
      else if(!stores.length)say('shopify','Not connected','Connect in Measurement');
      else say('shopify','Connected: '+stores.map(function(s){return s.shop;}).join(', '),'Manage in Measurement');
      var g=held.google||{};
      say('google',!g.available?'Not switched on yet':g.connected?'Connected':'Not connected','Open in Measurement');
    },function(){say('shopify','Status unavailable. Open Measurement to see it.');say('google','Status unavailable. Open Measurement to see it.');});
  }

   
  function drawConnected(m){
    var host=m.querySelector('#dvIntgGrid');if(!host||!window.SignalTextiles||!SignalTextiles.connections||!mayFinish())return;
    SignalTextiles.connections().then(function(held){
      var w=held.words||{},list=held.connections||[];
      function said(t,v){return String(t||'').replace(/\{(\w+)\}/g,function(_,k){return v[k]==null?'':v[k];});}
      Array.prototype.forEach.call(host.querySelectorAll('.intg[data-platform]'),function(card){
        var shops=list.filter(function(c){return intgFlat(c.platform)===card.getAttribute('data-platform');});
        var active=shops.some(function(c){return c.connected;}),detail=card.querySelector('.intg-shops');
        var state=shops.length?(active?(w.connected||'Connected'):(w.disconnected_state||'Disconnected')):'Available';
        card.classList.toggle('is-on',active);
        card.querySelector('.pill').innerHTML='<span class="d"></span>'+esc(state);
        Array.prototype.forEach.call(card.querySelectorAll('[data-install]'),function(a){a.style.display=active?'none':'';});
        if(!shops.length){if(detail)detail.remove();return;}
        if(!detail){detail=document.createElement('div');detail.className='intg-shops';card.insertBefore(detail,card.querySelector('.foot'));}
        detail.innerHTML=shops.map(function(c){
          var off=c.disconnect?'<a class="btn btn-ghost btn-sm" href="'+esc(c.disconnect)+'" target="_blank" rel="noopener noreferrer">'+esc(w.shopify_disconnect)+'</a>'
            :c.connected?'<button class="btn btn-ghost btn-sm" data-off="'+esc(c.platform)+'" data-store="'+esc(c.store)+'">'+esc(w.disconnect)+'</button>':'';
          return '<div class="intg-shop"><p class="intg-st" style="overflow-wrap:anywhere">'+esc(c.store)+'</p>'+off+'</div>';
        }).join('');
      });
      Array.prototype.forEach.call(host.querySelectorAll('[data-off]'),function(b){b.addEventListener('click',function(){
        if(!window.confirm(said(w.disconnect_ask,{store:b.getAttribute('data-store')})))return;
        SignalTextiles.disconnect(b.getAttribute('data-off')).then(function(){toast(w.disconnected);drawConnected(m);},function(){toast('Nothing was changed. Try again in a moment.');});});});
    },function(){});
  }


   
  var BIN_WORDS={rail:'Bin',del:'Delete',moved:'Moved to Bin.',undo:'Undo',title:'Bin',empty:'The Bin is empty.',
    restore:'Restore',purge:'Delete permanently',emptyAll:'Empty Bin',cancel:'Cancel',restored:'Restored.',
    purged:'Deleted permanently.',deleted:'Deleted',
    askAll:function(n){return 'Delete '+n+' items permanently? This cannot be undone.';},
    askOne:function(name){return 'Delete '+name+' permanently? This cannot be undone.';}};
  var BIN_ERROR='Nothing was changed. Try again in a moment.';
  var BIN={count:null,items:[],loading:false};
  function binApi(){return window.SignalBatteries&&SignalBatteries.bin?SignalBatteries.bin:null;}
  function binMayDelete(g){return !!(isBatteryRow(g)&&binApi()&&SignalBatteries.isPublished&&!SignalBatteries.isPublished(g));}
  function binPaintCount(){var ct=document.querySelector('#side .nav-i[data-t="bin"] .ct');if(ct)ct.textContent=BIN.count==null?'':BIN.count;}
  function binLoad(){
    var api=binApi();if(!api||BIN.loading)return Promise.resolve();
    BIN.loading=true;
    return api.list().then(function(d){
      BIN.items=(d&&d.items)||[];BIN.count=(d&&typeof d.count==='number')?d.count:BIN.items.length;
    },function(){}).then(function(){BIN.loading=false;binPaintCount();});
  }
  function binCss(){
    if(el('binCss'))return;
    var st=document.createElement('style');st.id='binCss';
    st.textContent='.bin-page{max-width:900px;padding:8px 4px}.bin-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}'
      +'.bin-head h1{margin:0}.bin-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 0;border-top:1px solid var(--line,#dce4ed)}'
      +'.bin-i{min-width:0}.bin-i b{display:block;overflow-wrap:anywhere}.bin-i span{display:block;color:var(--mut,#536379);font-size:13px;overflow-wrap:anywhere}'
      +'.bin-a{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.bin-empty{color:var(--mut,#536379);padding:18px 0}'
      +'.bin-ask{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;background:rgba(10,26,48,.45);padding:16px}'
      +'.bin-ask>div{background:#fff;border-radius:12px;padding:22px;max-width:420px;width:100%}.bin-ask p{margin:0 0 16px;font-weight:600}'
      +'.bin-ask .row{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}.bin-menu{position:fixed;z-index:2100;background:#fff;border:1px solid var(--line,#dce4ed);border-radius:8px;box-shadow:0 8px 24px rgba(10,26,48,.18);padding:4px}'
      +'.bin-menu button{display:block;width:100%;text-align:left;padding:8px 14px;border:0;background:none;cursor:pointer;font:inherit}.bin-menu button:hover,.bin-menu button:focus-visible{background:#f2f5f9}'
      +'#hubToast .bin-undo{margin-left:12px;pointer-events:auto;cursor:pointer;background:none;border:1px solid currentColor;border-radius:6px;color:inherit;font:inherit;padding:2px 10px}'
      +'@media(max-width:600px){.bin-row{flex-direction:column;align-items:flex-start}.bin-a{justify-content:flex-start}}';
    document.head.appendChild(st);
  }
   
  function binAsk(text){
    binCss();
    return new Promise(function(done){
      var o=document.createElement('div');o.className='bin-ask';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','binAskQ');
      o.innerHTML='<div><p id="binAskQ">'+esc(text)+'</p><div class="row"><button type="button" class="btn btn-ghost btn-sm" data-no>'+esc(BIN_WORDS.cancel)+'</button>'
        +'<button type="button" class="btn btn-primary btn-sm" data-yes>'+esc(BIN_WORDS.purge)+'</button></div></div>';
      function end(v){document.removeEventListener('keydown',key);if(o.parentNode)o.parentNode.removeChild(o);done(v);}
      function key(e){if(e.key==='Escape')end(false);}
      o.querySelector('[data-no]').addEventListener('click',function(){end(false);});
      o.querySelector('[data-yes]').addEventListener('click',function(){end(true);});
      document.addEventListener('keydown',key);document.body.appendChild(o);o.querySelector('[data-no]').focus();
    });
  }
  function binToast(text,undo){
    binCss();
    var t=el('hubToast');if(!t)return;
    t.textContent=text;
    if(undo){var b=document.createElement('button');b.type='button';b.className='bin-undo';b.textContent=BIN_WORDS.undo;b.addEventListener('click',function(){t.className='';undo();});t.appendChild(b);}
    t.className='on';clearTimeout(t._h);t._h=setTimeout(function(){t.className='';},undo?8000:2600);
  }
  function binDelete(g,btn){
    var api=binApi();if(!api)return;
    if(btn)btn.disabled=true;
    var name='';try{name=((PRODUCTS.filter(function(x){return x.gtin===g;})[0])||{}).name||'';}catch(e){}
    api.put(g).then(function(){
      return binLoad().then(function(){
        var back=BIN.items.filter(function(i){return i.name===name;})[0];
        backToList();
        binToast(BIN_WORDS.moved,back?function(){
          api.restore(back.id).then(function(){binLoad();binToast(BIN_WORDS.restored);},function(){binToast(BIN_ERROR);});
        }:null);
      });
    },function(){if(btn)btn.disabled=false;binToast(BIN_ERROR);});
  }
  function binEmptyAll(m){
    var api=binApi();if(!api||!BIN.count)return;
    binAsk(BIN_WORDS.askAll(BIN.count)).then(function(yes){
      if(!yes)return;
      api.empty().then(function(){return binLoad();}).then(function(){binToast(BIN_WORDS.purged);if(m)renderBin(m);},function(){binToast(BIN_ERROR);});
    });
  }
  function binWire(s){
    var n=s.querySelector('.nav-i[data-t="bin"]');if(!n)return;
    if(BIN.count===null&&!BIN.loading)binLoad();
    n.addEventListener('contextmenu',function(e){
      e.preventDefault();binCss();
      var old=document.querySelector('.bin-menu');if(old)old.parentNode.removeChild(old);
      var m=document.createElement('div');m.className='bin-menu';m.setAttribute('role','menu');
      m.style.left=Math.min(e.clientX,innerWidth-170)+'px';m.style.top=Math.min(e.clientY,innerHeight-60)+'px';
      m.innerHTML='<button type="button" role="menuitem">'+esc(BIN_WORDS.emptyAll)+'</button>';
      function away(ev){if(!m.contains(ev.target)){close();}}
      var awayTimer;
      function close(){clearTimeout(awayTimer);document.removeEventListener('click',away,true);document.removeEventListener('keydown',esc2,true);if(m.parentNode)m.parentNode.removeChild(m);}
      function esc2(ev){if(ev.key==='Escape')close();}
      m.firstChild.addEventListener('click',function(){close();binEmptyAll(VIEW.type==='bin'?el('main'):null);});
      document.addEventListener('keydown',esc2,true);
      document.body.appendChild(m);m.firstChild.focus();
      awayTimer=setTimeout(function(){document.addEventListener('click',away,true);},0);
    });
  }
  function renderBin(m){
    binCss();
    function when(i){var d=i.deleted_at?new Date(i.deleted_at):null;return d&&!isNaN(d)?d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';}
    function draw(){
      var rows=BIN.items.map(function(i){
        var who=i.by&&String(i.by).indexOf('@')>0?' &middot; '+esc(i.by):'';
        return '<div class="bin-row" data-id="'+esc(i.id)+'"><div class="bin-i"><b>'+esc(i.name||'')+'</b>'+(i.serial?'<span>'+esc(i.serial)+'</span>':'')
          +'<span>'+esc(BIN_WORDS.deleted)+(when(i)?' '+esc(when(i)):'')+who+'</span></div>'
          +'<div class="bin-a"><button type="button" class="btn btn-ghost btn-sm" data-bin-restore>'+esc(BIN_WORDS.restore)+'</button>'
          +'<button type="button" class="btn btn-ghost btn-sm" data-bin-purge>'+esc(BIN_WORDS.purge)+'</button></div></div>';
      }).join('');
      m.innerHTML='<div class="bin-page"><div class="bin-head"><h1>'+esc(BIN_WORDS.title)+'</h1>'
        +'<button type="button" class="btn btn-ghost btn-sm" id="binEmpty"'+(BIN.items.length?'':' hidden')+'>'+esc(BIN_WORDS.emptyAll)+'</button></div>'
        +(rows||'<p class="bin-empty">'+esc(BIN_WORDS.empty)+'</p>')+'</div>';
      var e=el('binEmpty');if(e)e.addEventListener('click',function(){binEmptyAll(m);});
      Array.prototype.forEach.call(m.querySelectorAll('.bin-row'),function(r){
        var id=r.getAttribute('data-id'),item=BIN.items.filter(function(i){return String(i.id)===id;})[0]||{};
        r.querySelector('[data-bin-restore]').addEventListener('click',function(){
          binApi().restore(id).then(function(){return binLoad();}).then(function(){binToast(BIN_WORDS.restored);draw();},function(){binToast(BIN_ERROR);});});
        r.querySelector('[data-bin-purge]').addEventListener('click',function(){
          binAsk(BIN_WORDS.askOne(item.name||'')).then(function(yes){if(!yes)return;
            binApi().purge(id).then(function(){return binLoad();}).then(function(){binToast(BIN_WORDS.purged);draw();},function(){binToast(BIN_ERROR);});});});
      });
    }
    draw();binLoad().then(function(){if(VIEW.type==='bin')draw();});
  }

  
  var WAS_ON_LIST=false;
  function renderMain(){
    if(window.ADComponents&&VIEW.type!=='component-service')ADComponents.leave();
    var m=el('main');
    if(['all','passports','retail','radar','consumer'].indexOf(VIEW.type)>=0)VIEW={type:'dashboard',id:null};
    if(VIEW.type==='folder'){ROOMF.kind='folder';ROOMF.id=VIEW.id;VIEW={type:'dashboard',id:null};}
     
    var _was=DETAIL;DETAIL={g:null,kind:null};if(_was.g)PENDING_GTIN='';wsSync();DETAIL=_was;
    if(VIEW.type!=='integrations')DRIVE_REFUSED=false;
    knowledgeSync();
    try{m.setAttribute('data-view',VIEW.type||'');}catch(e){}
    
    try{var _L={branding:'focused',soon:'focused',apidocs:'application',console:'application',app:'application'};m.setAttribute('data-layout',_L[VIEW.type]||'standard');}catch(e){}
     
    try{m.classList.toggle('is-home', VIEW.type==='dashboard'||VIEW.type==='upload');}catch(e){}
     
    try{m.classList.toggle('is-planes', ['all','folder','passports','retail','radar','consumer'].indexOf(VIEW.type)>=0);}catch(e){}
    try{m.classList.toggle('is-roi', VIEW.type==='activity');}catch(e){}
    try{m.classList.toggle('is-protect', VIEW.type==='protect');}catch(e){}
    try{m.classList.toggle('is-labels', VIEW.type==='labels' || VIEW.type==='soon' && VIEW.id==='label');}catch(e){}
    try{m.classList.toggle('is-port', VIEW.type==='portfolio');}catch(e){}
     
    document.documentElement.classList.toggle('ws-packs',VIEW.type==='packs'||VIEW.type==='labels');
    if(VIEW.type==='packs'||VIEW.type==='labels'){var openCard=document.querySelector('#adpCard [data-min]');if(openCard)openCard.click();}  
     
    var _onList=['dashboard','all','folder','passports','retail','radar','consumer','portfolio'].indexOf(VIEW.type)>=0;
    document.documentElement.classList.toggle('ws-list',_onList);
    if(_onList&&!WAS_ON_LIST){var _oc=document.querySelector('#adpCard [data-min]');if(_oc)_oc.click();}
    WAS_ON_LIST=_onList;
    DV_REVEAL=null;
    DETAIL={g:null,kind:null};
     
    document.documentElement.classList.remove('ws-product');
    if(VIEW.type==='home'&&window.__WS_HOME){renderHome(m);return;}
    if(VIEW.type==='dashboard'){m.innerHTML=dashboardView();wireDash();return;}
    if(VIEW.type==='product'){renderProduct(m,VIEW.id);return;}
    if(VIEW.type==='upload'){renderUpload(m);return;}
    if(VIEW.type==='soon' && VIEW.id==='label')VIEW={type:'labels',id:null};
    if(VIEW.type==='labels'){if(window.ADLabelPrinter)window.ADLabelPrinter.render(m);return;}
    if(VIEW.type==='soon'){m.innerHTML=soonView(VIEW.id);return;}
    if(VIEW.type==='settings'){renderSettings(m);return;}
    if(VIEW.type==='apikeys'){renderApiKeys(m);return;}
    if(VIEW.type==='webhooks'){renderWebhooks(m);return;}
    if(VIEW.type==='apidocs'){m.innerHTML=apiDocsView();dvCopyWire(m);return;}
    if(VIEW.type==='bin'){renderBin(m);return;}
    if(VIEW.type==='integrations'){renderIntegrations(m);return;}
    if(VIEW.type==='upgrade'){m.innerHTML=upgradeView();return;}
    if(VIEW.type==='passports'){renderSection('passports');return;}
    if(VIEW.type==='retail'){renderSection('retail');return;}
    if(VIEW.type==='radar'){renderSection('radar');return;}
    if(VIEW.type==='consumer'){renderSection('consumer');return;}
    if(VIEW.type==='portfolio'){renderPortfolio(m);return;}
    if(VIEW.type==='packs'){if(window.SignalPacks){window.SignalPacks.render(m,{toast:toast,name:NAME,open:openProductModal,products:function(){return PRODUCTS.map(function(p){return {gtin:p.gtin,name:p.name,brand:p.brand,identifier:p.identifier,published:!!(passReadiness(RECORDS[p.gtin])||{}).published};});}});}else{m.innerHTML='<div class="main-h"><h2>Product Packs</h2></div><div class="ad-wait">'+SPIN+'</div>';}return;}
    if(VIEW.type==='branding'){renderBranding(m);return;}
    if(VIEW.type==='imports'){renderImports(m);return;}
    if(VIEW.type==='component-service'){if(window.ADComponents)ADComponents.render(m,VIEW.id||null);return;}
    if(VIEW.type==='protect'){
      if(window.ADProtect){window.ADProtect.render(m,{toast:toast});return;}
      m.innerHTML='<div class="main-h"><h2>'+adb('Activate&Track')+'</h2></div><div class="ad-wait">'+SPIN+'</div>';
      return;
    }
    var title=VIEW.type==='all'?'Project Folders':VIEW.type==='activity'?'Activity':(folderById(VIEW.id)||{}).name||'Folder';
    if(VIEW.type==='activity'){
      if(window.ADRoi){window.ADRoi.render(m,{toast:toast,activity:function(id){loadActivity(id,20);}});return;}
      m.innerHTML='<div class="main-h"><h2>'+adb('Activate&Measure')+'</h2></div><div id="actwrap"><div class="ad-wait">'+SPIN+'</div></div>';
      loadActivity('actwrap',100);return;
    }
    renderCatalogue(m);return;
  }
  function folderTile(f){return '<div class="foltile" data-fid="'+f.id+'"><span class="foli">'+ICON.folder+'</span><span class="foln" title="'+esc(f.name)+'">'+esc(f.name)+'</span><span class="folc">'+folderCount(f.id)+'</span><button class="foldel" data-fdel="'+f.id+'" title="Delete folder">&times;</button></div>';}
  function renderCatalogue(m){
    var isFolder=VIEW.type==='folder';
    var list=viewProducts();
    var h='';
    if(isFolder){
      var f=folderById(VIEW.id)||{name:'Folder'};
      h+='<div class="crumb"><a id="catBack" role="button" tabindex="0">'+ICON_BACK+'Project Folders</a><span class="sep">/</span><span class="cur">'+esc(f.name)+'</span></div>';
      h+='<div class="main-h"><h2>'+esc(f.name)+' <span class="c">'+folderCount(VIEW.id)+'</span></h2><div class="tools"><div class="srch">'+ICON.search+'<input id="q" placeholder="Search this folder" value="'+esc(Q)+'"></div>'+modeBtns()+'</div></div>';
    }else{
      h+=head('Project Folders',PRODUCTS.length);
      h+='<p class="cat-intro">Organise live product records into working folders. Drag a product into a folder, rename folders in place and remove a folder without changing the underlying product record.</p>';
      
      
      
      h+='<div class="catbar"><button class="newfol" id="newFolderBtn">'+ICON.plus+'New folder</button></div>';
      if((STATE.folders||[]).length)h+='<div class="folgrid">'+STATE.folders.map(folderTile).join('')+'</div>';
    }
    if(!LOADED){h+='<div class=\"ad-wait\">'+SPIN+'</div>';}
    else if(!PRODUCTS.length){h+=emptyAll();}
    else if(!list.length){h+= Q?emptyMsg(ICON.search,'Nothing matches','No products match "'+esc(Q)+'".'):(isFolder?'<div class="fol-empty">'+ICON.folderOpen+'This folder is empty. Drag products in from your list to file them.</div>':emptyMsg(ICON.all,'No products yet','Upload a file to add your first products.'));}
    else{h+=listHead('all',[{key:'name',cls:'ls-name'},{key:'category',cls:'ls-cat'},{key:'updated',cls:'ls-when'}],'ls-cards')+
      '<div class="cards '+MODE+'" id="cards">'+list.map(function(p){return card(p);}).join('')+'</div>';}
    m.innerHTML='<section class="hz hz-list">'+h+'</section>';
    wireMain(list);
    ADLists.wire(m.querySelector('.ls-head'),'all',function(){renderMain();});
    var cb=el('catBack');if(cb)cb.onclick=function(){VIEW={type:'all',id:null};Q='';renderSide();renderMain();};
    var nb=el('newFolderBtn');if(nb)nb.onclick=function(){var nf={id:uid(),name:'New folder'};STATE.folders.push(nf);saveState();renderSide();renderMain();var node=el('main').querySelector('.foltile[data-fid="'+nf.id+'"] .foln');if(node){node.contentEditable='true';node.focus();var r=document.createRange();r.selectNodeContents(node);var s=window.getSelection();s.removeAllRanges();s.addRange(r);}};
    Array.prototype.forEach.call(m.querySelectorAll('.foltile'),function(t){
      var fid=t.getAttribute('data-fid');
      t.addEventListener('click',function(e){if((e.target.closest&&e.target.closest('.foldel'))||(e.target.classList.contains('foln')&&e.target.isContentEditable))return;VIEW={type:'folder',id:fid};Q='';renderSide();renderMain();});
      t.addEventListener('dragover',function(e){e.preventDefault();t.classList.add('drop-hot');});
      t.addEventListener('dragleave',function(){t.classList.remove('drop-hot');});
      t.addEventListener('drop',function(e){e.preventDefault();t.classList.remove('drop-hot');var g=e.dataTransfer.getData('text/gtin');if(!g)return;var a=STATE.assign[g]||[];if(a.indexOf(fid)<0){a.push(fid);STATE.assign[g]=a;saveState();var f=folderById(fid);toast('Filed in '+(f?f.name:'folder'));renderMain();}});
      var nm=t.querySelector('.foln');
      if(nm){nm.addEventListener('dblclick',function(e){e.stopPropagation();nm.contentEditable='true';nm.focus();var r=document.createRange();r.selectNodeContents(nm);var s=window.getSelection();s.removeAllRanges();s.addRange(r);});
        nm.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();nm.blur();}});
        nm.addEventListener('blur',function(){nm.contentEditable='false';var f=folderById(fid);if(f){f.name=(nm.textContent||'').trim()||f.name;nm.textContent=f.name;saveState();renderSide();}});}
      var del=t.querySelector('.foldel');
      if(del)del.addEventListener('click',function(e){e.stopPropagation();STATE.folders=STATE.folders.filter(function(x){return x.id!==fid;});Object.keys(STATE.assign).forEach(function(g){STATE.assign[g]=(STATE.assign[g]||[]).filter(function(x){return x!==fid;});});if(VIEW.type==='folder'&&VIEW.id===fid){VIEW={type:'all',id:null};}saveState();toast('Folder deleted');renderSide();renderMain();});
    });
  }
  function modeBtns(){
    return '<button class="tbtn'+(MODE==='grid'?' on':'')+'" id="mGrid" title="Grid">'+ICON.grid+'</button>'+
           '<button class="tbtn'+(MODE==='list'?' on':'')+'" id="mList" title="List">'+ICON.list+'</button>';
  }
  function head(title,count){
    return '<div class="main-h"><h2>'+esc(title)+(count!==''?' <span class="c">'+count+'</span>':'')+'</h2>'+
      '<div class="tools">'+
      '<div class="srch">'+ICON.search+'<input id="q" placeholder="Search products" value="'+esc(Q)+'"></div>'+
      modeBtns()+
      (/[?&]admin=1/.test(location.search)?'<button class="tbtn" title="Restore the showcase passports" style="width:auto;padding:0 10px;font-size:12px" onclick="return window.SignalSampleReset&&window.SignalSampleReset()">Restore showcase</button>':'')+
            '</div></div>';
  }
  function card(p){
    var g=esc(p.gtin||'');
    var outs=OUTPUTS.map(function(o){var u=o.url(g);if(o.kind==='download')return '<a class="out dl" href="'+u+'" title="Downloads a file">'+ICON.dl+o.label+'</a>';return '<a class="out view" href="'+u+'" data-modal="'+u+'" data-title="'+esc(o.label)+' \u00b7 '+esc(p.name||'')+'" rel="noopener">'+ICON.view+o.label+'</a>';}).join('');
    var tags=assignOf(p.gtin).map(function(fid){var f=folderById(fid);if(!f)return '';
      return '<span class="ftag">'+esc(f.name)+'<span class="x" data-rm="'+fid+'" title="Remove from folder">&times;</span></span>';}).join('');
    return '<div class="pcard" draggable="true" data-g="'+g+'">'+
      '<div class="pc-top"><span class="pini">'+esc(pini(p))+'</span>'+
        '<div class="pmeta">'+ctag(p)+'<b>'+esc(p.name||'Unnamed product')+'</b><span>'+esc(p.brand||'')+(p.brand?' &middot; ':'')+keyShown(p)+'</span>'+(p.at?'<span class="pc-when" style="display:block;font-size:11.5px;color:var(--ink-subtle);margin-top:3px">Last updated '+esc(dvWhen(p.at))+'</span>':'')+'</div></div>'+
      (tags?'<div class="pc-tags">'+tags+'</div>':'')+
      '<div class="pc-outs">'+outs+'</div>'+
      '<span class="pc-whencol">'+(ADLists.stamp(p.at)?esc(ADLists.stamp(p.at)):'&ndash;')+'</span>'+
    '</div>';
  }
  function wireMain(list){
    var q=el('q');if(q){q.addEventListener('input',function(){Q=q.value;var pos=q.selectionStart;renderMain();var q2=el('q');if(q2){q2.focus();try{q2.setSelectionRange(pos,pos);}catch(e){}}});}
    var g=el('mGrid'),l=el('mList');
    if(g)g.onclick=function(){MODE='grid';renderMain();};
    if(l)l.onclick=function(){MODE='list';renderMain();};
    Array.prototype.forEach.call(document.querySelectorAll('.pcard'),function(c){
      c.addEventListener('dragstart',function(e){e.dataTransfer.setData('text/gtin',c.getAttribute('data-g'));e.dataTransfer.effectAllowed='copy';c.classList.add('dragging');});
      c.addEventListener('dragend',function(){c.classList.remove('dragging');});
    });
    Array.prototype.forEach.call(document.querySelectorAll('.ftag .x'),function(x){
      x.addEventListener('click',function(e){e.stopPropagation();var fid=x.getAttribute('data-rm');
        var pc=x.closest('.pcard');var gg=pc.getAttribute('data-g');
        STATE.assign[gg]=(STATE.assign[gg]||[]).filter(function(y){return y!==fid;});saveState();
        toast('Removed from folder');renderSide();renderMain();});
    });
  }
   
  function emptyAll(){
    return '<div class="rm-start"><p class="rm-nb-k">Your first passport</p><h3>Bring what you have. I&rsquo;ll do the rest with you.</h3>'+
      '<p>Upload a product file or connect your shop. I fill in what I can and ask you only for what I can&rsquo;t.</p>'+
      '<ol><li><i>1</i>Connect: a file or your shop, and I read the columns</li>'+
      '<li><i>2</i>Build: answer a few questions, approve the rest</li><li><i>3</i>{Activate}: live, with its QR code</li></ol>'+
      '<button type="button" class="rm-start-go" data-go-upload>+ {Activate} Passport</button></div>';
  }
   
  function renderHome(m){
    try{m.classList.remove('is-home');m.removeAttribute('data-layout');m.setAttribute('data-view','home');}catch(e){}
    var own=(PRODUCTS||[]).filter(function(p){return !isDemo(p.gtin);});
    var recent=own.slice().sort(function(a,b){return productTime(b)-productTime(a);}).slice(0,3);
    var need=[];own.forEach(function(p){var r=passReadiness(RECORDS[p.gtin])||{},n=typeof r.needs_you==='number'?r.needs_you:(typeof r.open==='number'?r.open:0);if(n>0&&!r.complete)need.push({p:p,n:n});});
    var first=!own.length;
    function ic(path){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';}
    var cards=[['create','<path d="M12 5v14M5 12h14"/>','Create a passport','Start from a product or a datasheet'],['import','<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>','Import','Spreadsheets from your computer, Google Drive or SharePoint'],
      ['scan','<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>','Scan a code','Open any passport from its QR or barcode'],
      ['labels','<path d="M7 9V3h10v6M7 17H5a1 1 0 0 1-1-1v-6h16v6a1 1 0 0 1-1 1h-2M7 14h10v7H7z"/>','Print labels','QR labels for products and parts']];
    var h='<section class="v2h"><h1 id="v2hGreet" aria-label="Hi, what shall we do boss?"><span class="v2h-typed" aria-hidden="true">Hi, what shall we do boss?</span><span class="v2h-pad" aria-hidden="true"></span></h1><p class="v2h-l">Search a product, scan a code or start a passport.</p>'+
      '<button type="button" class="v2h-search" id="v2hSearch">'+ICON.search+'<span>Search products, codes or actions</span><kbd>&#8984;K</kbd></button>'+
      (recent.length?'<div class="v2h-chips">'+recent.map(function(p){return '<button type="button" class="v2h-chip" data-open="'+esc(p.gtin)+'">'+esc(p.name||keyShown(p))+'</button>';}).join('')+'</div>':'')+
      '<div class="v2h-cards">'+cards.map(function(c){return '<button type="button" class="v2h-card'+(first&&c[0]==='import'?' is-first':'')+'" data-act="'+c[0]+'">'+ic(c[1])+'<b>'+c[2]+'</b><span>'+c[3]+'</span></button>';}).join('')+'</div>'+
      '<div class="v2h-below"><div class="v2h-box"><h3>'+(first?'Your first passport':'Needs you')+'</h3>'+
      (first?'<ol><li>Connect: a file or your shop, and I read the columns</li><li>Build: answer a few questions, approve the rest</li><li>{Activate}: live, with its QR code</li></ol>'
        :(need.length?need.slice(0,3).map(function(x){return '<div class="v2h-li"><span><b>'+esc(x.p.name||keyShown(x.p))+'</b></span><button type="button" class="v2h-link" data-ask="'+esc(x.p.gtin)+'">Answer</button></div>';}).join(''):'<p class="v2h-q">Nothing needs you.</p>'))+'</div>'+
      '<div class="v2h-box"><h3>Recent activity</h3><p class="v2h-q">'+(first?'Nothing yet. What you add and publish shows here.':'Open Products to see everything you have added.')+'</p></div></div></section>';
    m.innerHTML=h;
     
    try{
      var _g=m.querySelector('.v2h-typed'),_full=_g?_g.textContent:'',_done=false;
      function _v2boss(t,f){var k=f.indexOf('boss');if(k<0||t.length<=k)return t;return t.slice(0,k)+'<b>'+t.slice(k)+'</b>';}
      try{_done=sessionStorage.getItem('ad-v2h-typed')==='1';}catch(e){}
      var _still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var _st=window.__v2hType||(window.__v2hType={i:0,t:0});
      if(_st.t){clearInterval(_st.t);_st.t=0;}
      if(_g&&(_done||_still||_st.i>=_full.length)){
        _g.innerHTML=_v2boss(_full,_full);
      }else if(_g){
         
        var _pad=_g.nextElementSibling;_g.classList.add('is-typing');_g.innerHTML=_v2boss(_full.slice(0,_st.i),_full);if(_pad)_pad.setAttribute('data-rest',_full.slice(_st.i));
        _st.t=setInterval(function(){
          if(!document.body.contains(_g)){clearInterval(_st.t);_st.t=0;return;}
          _st.i++;_g.innerHTML=_v2boss(_full.slice(0,_st.i),_full);if(_pad)_pad.setAttribute('data-rest',_full.slice(_st.i));
          if(_st.i>=_full.length){clearInterval(_st.t);_st.t=0;_g.classList.remove('is-typing');try{sessionStorage.setItem('ad-v2h-typed','1');}catch(e){}}
        },38);
      }
    }catch(e){}
    var sb=m.querySelector('#v2hSearch');if(sb)sb.addEventListener('click',function(){cmdkOpen();});
    Array.prototype.forEach.call(m.querySelectorAll('[data-open]'),function(b){b.addEventListener('click',function(){openDetail('product',b.getAttribute('data-open'));});});
    Array.prototype.forEach.call(m.querySelectorAll('[data-ask]'),function(b){b.addEventListener('click',function(){roomAsk(b.getAttribute('data-ask'));});});
    Array.prototype.forEach.call(m.querySelectorAll('[data-act]'),function(b){b.addEventListener('click',function(){
      var a=b.getAttribute('data-act');
      if(a==='create')addmOpen(null);
      else if(a==='upload'){VIEW={type:'upload',id:null};renderSide();renderMain();}
      else if(a==='import'){VIEW={type:'imports',id:null};renderSide();renderMain();}
      else if(a==='labels'){VIEW={type:'labels',id:null};renderSide();renderMain();}
      else if(a==='scan'){var sc=el('navScan');if(sc)sc.click();else cmdkOpen();}
    });});
  }
  function emptyMsg(ic,t,p){return '<div class="empty"><div class="ic">'+ic+'</div><h3>'+t+'</h3><p>'+p+'</p></div>';}
  function activityView(){
    return '<div class="empty"><div class="ic">'+ICON.activity+'</div><h3>No activity yet</h3>'+
      '<p>As you activate, update and export products, the history will show here.</p></div>';
  }
  function actAgo(iso){try{var t=Date.parse(iso);if(!t)return '';var s=Math.floor((Date.now()-t)/1000);if(s<60)return 'just now';var m=Math.floor(s/60);if(m<60)return m+'m';var h=Math.floor(m/60);if(h<24)return h+'h';return Math.floor(h/24)+'d';}catch(e){return '';}}
  function actLabel(k){return {product:'Product saved',product_removed:'Product removed',evidence:'Document filed',pack:'Pack prepared',passport:'Passport updated',member:'Details updated'}[k]||'Update';}
  function activityFeed(ev){return '<ul class="feed">'+ev.map(function(e){return '<li><span class="ad"></span><em>'+esc(e.title||actLabel(e.kind))+'</em>'+(e.gtin?' <span style="color:var(--ink-subtle);font-size:12px">GTIN '+esc(e.gtin)+'</span>':'')+'<span class="at">'+esc(actAgo(e.at))+'</span></li>';}).join('')+'</ul>';}
  function loadActivity(hostId,limit){var host=el(hostId);if(!host)return;window.SignalAuth.token().then(function(tk){if(!tk){host.innerHTML=activityView();return;}return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/activity?limit='+(limit||50),{headers:{Authorization:'Bearer '+tk}}).then(function(r){return r.ok?r.json():{events:[]};}).then(function(d){var h2=el(hostId);if(!h2)return;var ev=(d&&d.events)||[];h2.innerHTML=ev.length?activityFeed(ev):activityView();});}).catch(function(){var h2=el(hostId);if(h2)h2.innerHTML=activityView();});}
  function logActivity(kind,title,gtin){try{window.SignalAuth.token().then(function(tk){if(!tk)return;(window.ADFetch||window.fetch)(SERVER_API+'/api/my/activity',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({kind:kind,title:title,gtin:gtin||''})}).catch(function(){});}).catch(function(){});}catch(e){}}

  
  function _hmLoadCss(){ if(document.getElementById('hm-load-css'))return; var st=document.createElement('style'); st.id='hm-load-css';
    st.textContent='#hubModal .hm-box{position:relative}'
      +'#hmLoad{position:absolute;left:0;right:0;bottom:0;top:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#fff;z-index:5;transition:opacity .3s ease}'
      +'#hmLoad.gone{opacity:0;pointer-events:none}'
      +'#hmLoad .hm-load-t{font-size:15px;font-weight:400;color:var(--ink-soft,#475467);letter-spacing:-.01em}'
      +'#hmLoad .hm-load-s{font-size:12.5px;color:var(--ink-faint);margin-top:-8px}';
    document.head.appendChild(st); }
  function openModal(url,title){var m=el('hubModal');if(!m)return;_hmLoadCss();
    el('hmTitle').textContent=title||'';el('hmOpen').href=url;
    var box=m.querySelector('.hm-box'), fr=el('hmFrame');
    var ov=el('hmLoad'); if(!ov&&box){ov=document.createElement('div');ov.id='hmLoad';box.appendChild(ov);}
    if(ov){ov.className='';ov.style.display='flex';ov.innerHTML=''+SPIN+'<div class="hm-load-t">Building '+esc(title||'your output')+'\u2026</div><div class="hm-load-s">Preparing it live. This can take a few seconds.</div>';}
    if(fr){ fr.onload=function(){ if(ov){ov.classList.add('gone');setTimeout(function(){if(ov)ov.style.display='none';},320);} };
      try{if(m._hmT)clearTimeout(m._hmT);}catch(e){} m._hmT=setTimeout(function(){ if(ov){ov.classList.add('gone');ov.style.display='none';} },40000);
      fr.src=url; }
    m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';}
  function closeModal(){var m=el('hubModal');if(!m)return;el('hmFrame').src='about:blank';var ov=el('hmLoad');if(ov)ov.style.display='none';try{if(m._hmT)clearTimeout(m._hmT);}catch(e){}m.classList.add('hide');m.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';}



  
  
  
  var NEWS=[
    {when:"2026-2027",title:"UK packaging EPR moves to recyclability-based fees",
     text:"From the 2026 to 2027 year, UK packaging fees shift to a recyclability-based red, amber, green rating.",
     url:"https://commonslibrary.parliament.uk/research-briefings/cbp-10352/",kws:[]},
    {when:"30 Dec 2026",title:"EU Deforestation Regulation (EUDR) applies",
     text:"Large and medium operators must show products are deforestation-free from 30 December 2026 (micro and small from 30 June 2027).",
     url:"https://trade.ec.europa.eu/access-to-markets/en/news/delay-until-december-2026-and-other-developments-implementation-eudr-regulation",
     kws:["coffee","cocoa","chocolate","cattle","beef","leather","palm","soy","soya","rubber","wood","timber","paper","charcoal"]},
    {when:"18 Feb 2027",title:"EU Digital Battery Passport becomes mandatory",
     text:"Batteries placed on the EU market need a digital passport from 18 February 2027; the EU registry opens 20 July 2026.",
     url:"https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en",
     kws:["battery","batteries","cell","power bank","powerbank","e-bike","ebike","e-scooter","scooter"]},
    {when:"Expected 2027",expected:true,title:"EU Digital Product Passport for textiles",
     text:"Textiles are among the first product groups under the ESPR working plan; the binding date comes with the delegated act, expected around 2027.",
     url:"https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en",
     kws:["textile","apparel","clothing","garment","shirt","fabric","cotton","wool","knit","denim","jacket","dress"]}
  ];
  function newsRelevant(item){
    if(!item.kws||!item.kws.length)return false;
    for(var i=0;i<PRODUCTS.length;i++){var s=((PRODUCTS[i].name||'')+' '+(PRODUCTS[i].brand||'')).toLowerCase();
      for(var j=0;j<item.kws.length;j++){if(item.kws[j]&&s.indexOf(item.kws[j])>=0)return true;}}
    return false;
  }
  
  var PRODCACHE={};
   
  var SHOPSAY='';
  function shopSay(words){SHOPSAY=words||'';var box=el('shopReading');if(box){box.hidden=!SHOPSAY;box.innerHTML=SHOPSAY?spin(SHOPSAY,true):'';}}
  function textileRows(){if(window.SignalTextiles&&SignalTextiles.shopChanges)SignalTextiles.shopChanges(shopSay);
    return window.SignalTextiles?SignalTextiles.products():Promise.resolve([]);}
  function isBatteryRow(g){return !!(window.SignalBatteries&&SignalBatteries.isBattery(g));}
   
  var RECORDS={};
   
  var INFLIGHT={};
  function once(cache,g,url){
    if(INFLIGHT[url])return INFLIGHT[url];
    var p=INFLIGHT[url]=(window.ADFetch||window.fetch)(url)
      .then(function(r){return r.ok?r.json():null;})
      .catch(function(){return null;})
      .then(function(d){if(INFLIGHT[url]===p){delete INFLIGHT[url];cache[g]=d;}return d;});
    return p;
  }
  function fetchProduct(g){
    if((window.SignalTextiles&&SignalTextiles.isTextile(g)))return kept(g,SignalTextiles.record(g));
    if(isBatteryRow(g))return kept(g,SignalBatteries.record(g));
    if(PRODCACHE.hasOwnProperty(g))return kept(g,Promise.resolve(PRODCACHE[g]));
    var _sc=showcaseRecord(g);
    if(_sc){PRODCACHE[g]=demoEntity(_sc);return kept(g,Promise.resolve(PRODCACHE[g]));}
    var held=heldProd(g);
    if(held){PRODCACHE[g]=held;return kept(g,Promise.resolve(held));}
    return kept(g,once(PRODCACHE,g,SERVER_API+'/api/products?gtin='+encodeURIComponent(g)).then(function(d){keepProd(g,d);return d;}));
  }
   
  var HELD_FOR=180000,HELD_KEY='ad-rec:';
  function heldName(g){return UID?HELD_KEY+UID+':'+g:'';}
  function heldProd(g){
    var k=heldName(g);if(!k)return null;
    try{var h=JSON.parse(sessionStorage.getItem(k)||'null');
      if(h&&Date.now()-h.at<HELD_FOR&&h.d)return h.d;
      if(h)sessionStorage.removeItem(k);}catch(e){}
    return null;
  }
  function keepProd(g,d){
    var k=heldName(g);if(!k||!d)return;
    try{sessionStorage.setItem(k,JSON.stringify({at:Date.now(),d:d}));}
    catch(e){try{for(var i=sessionStorage.length-1;i>=0;i--){var n=sessionStorage.key(i);if(n&&n.indexOf(HELD_KEY)===0)sessionStorage.removeItem(n);}}catch(x){}}
  }
  function dropProd(g){delete PRODCACHE[g];delete SUMS[g];var k=heldName(g);if(k){try{sessionStorage.removeItem(k);}catch(e){}}}
  function kept(g,got){return got.then(function(d){RECORDS[g]=d;return d;});}
   
   
  var SUMS={},SUMWAIT={},SUMQ=[],SUMT=0,SUMOFF=false,SUMMAX=50;
  function summaryRecord(row){
    return {_summary:true,last_update:row.last_update,products:[
      {id:'passport',readiness:row.passport},
      {id:'retail_match',readiness:{percent:row.retail_match}},
      {id:'regulatory',readiness:{alerts:row.regulatory}}]};
  }
  function summaryApplies(g){
    if(PRODCACHE.hasOwnProperty(g))return false;
    if(window.SignalTextiles&&SignalTextiles.isTextile(g))return false;
    return !(isBatteryRow(g)||showcaseRecord(g)||heldProd(g));
  }
  function sendSummary(gs){
    (window.ADFetch||window.fetch)(SERVER_API+'/api/products/summary?gtins='+gs.map(encodeURIComponent).join(','))
      .then(function(r){if(r.status===404)SUMOFF=true;return r.ok?r.json():null;})
      .catch(function(){return null;})
      .then(function(d){
        var rows={};((d&&d.products)||[]).forEach(function(r){if(r&&r.gtin&&!r.error)rows[r.gtin]=r;});
        gs.forEach(function(g){
          var rec=rows[g]?summaryRecord(rows[g]):null,w=SUMWAIT[g];delete SUMWAIT[g];
          if(rec){SUMS[g]=rec;RECORDS[g]=rec;}
          w.resolve(rec);
        });
      });
  }
  function flushSummaries(){
    var gs=SUMQ.splice(0);SUMT=0;
    for(var i=0;i<gs.length;i+=SUMMAX)sendSummary(gs.slice(i,i+SUMMAX));
  }
  function queueSummary(g){
    if(SUMS.hasOwnProperty(g))return Promise.resolve(SUMS[g]);
    if(SUMWAIT[g])return SUMWAIT[g].promise;
    var w={};w.promise=new Promise(function(r){w.resolve=r;});
    SUMWAIT[g]=w;SUMQ.push(g);
    if(!SUMT)SUMT=setTimeout(flushSummaries,30);
    return w.promise;
  }
   
  function listRecord(g){
    if(!summaryApplies(g)||(SUMOFF&&!SUMS.hasOwnProperty(g)))return fetchProduct(g);
    return queueSummary(g).then(function(rec){return rec||fetchProduct(g);});
  }
   
  function passReadiness(d){var pass=_byId((d&&d.products)||[],'passport');return (pass&&pass.readiness)||null;}
  var CIPCACHE={};
  function fetchCIP(g){
    if(CIPCACHE.hasOwnProperty(g))return Promise.resolve(CIPCACHE[g]);
    if((window.SignalTextiles&&SignalTextiles.isTextile(g))||isBatteryRow(g))return Promise.resolve(null);
    var _sc=showcaseRecord(g);
    if(_sc){CIPCACHE[g]=demoCIP(_sc);return Promise.resolve(CIPCACHE[g]);}
    return once(CIPCACHE,g,SERVER_API+'/api/consumer_pack.json?gtin='+encodeURIComponent(g));
  }
  function cipClaims(cip){var n=0;((cip&&cip.sections)||[]).forEach(function(s){n+=((s&&s.items)||[]).length;});return n;}
  function cipTrust(cip){return ((cip&&cip.trust_signals)||[]).length;}

  
  function passRow(p){
    var g=esc(p.gtin||'');
    return '<div class="pprow" data-g="'+g+'"><span class="pini">'+esc(pini(p))+'</span>'+
      '<div class="ppmeta">'+ctag(p)+'<b>'+esc(p.name||'Unnamed product')+'</b><span>'+esc(p.brand||'')+(p.brand?' · ':'')+keyShown(p)+'</span></div>'+
      '<span class="pppct" id="pct-'+g+'">'+SPIN+'</span>'+whenCell(p)+
      '<button class="view-pass" data-g="'+g+'">Open passport</button></div>';
  }
   
  function whenCell(p){var d=ADLists.stamp(p&&p.at);return '<span class="ppwhen">'+(d?esc(d):'&ndash;')+'</span>';}
  function loadPassPct(g){
    var cell=el('pct-'+g); if(!cell)return;
    listRecord(g).then(function(d){
      var c=el('pct-'+g); if(!c)return;
      c.innerHTML=ADLists.status(passReadiness(d));
    }).catch(function(){var c=el('pct-'+g);if(c)c.textContent='';});
  }
  function renderPassports(m){
    m.innerHTML='<div class="main-h"><h2>Passports <span class="c">'+PRODUCTS.length+'</span></h2></div>'+
      '<div class="pp-intro">Each product\'s Digital Product Passport, built from its record. Completeness is read live from your data. Open a passport for the full detail and exactly what is still missing.</div>'+
      (PRODUCTS.length?('<div id="ppList">'+PRODUCTS.map(passRow).join('')+'</div>'):emptyAll());
    Array.prototype.forEach.call(m.querySelectorAll('.view-pass'),function(btn){btn.onclick=function(e){e.stopPropagation();openPassport(btn.getAttribute('data-g'));};});
    Array.prototype.forEach.call(m.querySelectorAll('.pprow'),function(row){row.style.cursor='pointer';row.addEventListener('click',function(e){if(e.target.closest('.view-pass'))return;openPassport(row.getAttribute('data-g'));});});
    PRODUCTS.forEach(function(p){loadPassPct(p.gtin);});
  }


  
  var SECLABEL={identity:'Identity',composition:'Composition',nutrition:'Nutrition',safety:'Safety',sustainability:'Sustainability',compliance:'Compliance',operators:'Operators',commerce:'Commerce',labels:'Labels',packaging:'Packaging',attributes:'Attributes',logistics:'Logistics'};
  var FLABEL={gtin:'Barcode (GTIN)',unique_product_identifier:'Digital Link',gs1:'GS1',name:'Product name',brand:'Brand',net_content:'Net content',categories:'Categories',gpc:'GPC',origin:'Country of origin',ingredients_text:'Ingredients',additives:'Additives',allergens:'Allergens',materials:'Materials',substances_of_concern:'Substances of concern'};
  function tierChip(tier){if(!tier)return '';var c={real:'tr-real',member:'tr-member',modelled:'tr-model',inferred:'tr-inf'}[tier]||'tr-inf';return '<span class="tchip '+c+'">'+esc(tier)+'</span>';}
  function tierChipP(tier,prov){if(!tier)return '';var c={real:'tr-real',member:'tr-member',modelled:'tr-model',inferred:'tr-inf'}[tier]||'tr-inf';return '<span class="tchip '+c+'" data-tip="'+esc(prov)+'">'+esc(tier)+'</span>';}
   
  function loadQR(){return new Promise(function(res){if(window.qrcode){res(true);return;}var s=document.createElement('script');s.src='/assets/vendor/qrcode.js?v=43eff182';s.onload=function(){res(!!window.qrcode);};s.onerror=function(){res(false);};(document.head||document.body).appendChild(s);});}
  function qrSvg(text){try{var qr=window.qrcode(0,'M');qr.addData(text);qr.make();var n=qr.getModuleCount(),c=2,sz=n+2*c,cells='';for(var r=0;r<n;r++){for(var col=0;col<n;col++){if(qr.isDark(r,col))cells+='<rect x="'+(col+c)+'" y="'+(r+c)+'" width="1" height="1"/>';}}return '<svg viewBox="0 0 '+sz+' '+sz+'" width="96" height="96" shape-rendering="crispEdges"><rect width="'+sz+'" height="'+sz+'" fill="#fff"/><g fill="#0A1A30">'+cells+'</g></svg>';}catch(e){return '';}}
  function cellVal(f){
    if(f==null)return null;
    if(typeof f!=='object')return String(f);
    if(Array.isArray(f))return f.map(function(x){return cellVal(x);}).filter(Boolean).join(', ')||null;
    if('value' in f){var v=f.value;if(v==null)return null;
      if(Array.isArray(v))return v.map(function(x){return cellVal((x&&typeof x==='object')?(x.value||x.name||x.label||x.text||''):x);}).filter(Boolean).join(', ')||null;
      if(typeof v==='object')return cellVal(v.value||v.name||v.label||v.text||null);
      return String(v);}
    return cellVal(f.name||f.text||f.label||null);
  }
   
  function gtinValid(g){
    var d=String(g||'').replace(/\D/g,'');
    if([8,12,13,14].indexOf(d.length)<0)return null;
    var sum=0;
    for(var i=0;i<d.length-1;i++){
      var w=((d.length-i)%2===0)?3:1;
      sum+=w*(+d.charAt(i));
    }
    return ((10-(sum%10))%10)===(+d.charAt(d.length-1));
  }
  function ppProductCategory(prod,body){
    var c=(prod&&(prod.category||prod.categories))||'';
    if(Array.isArray(c))c=c.join(', ');
    if(!c&&body&&body.product&&body.product.identity)
      c=cellVal(body.product.identity.categories)||'';
    return c;
  }
  function ppDeclarer(body){
    var ops=body&&body.product&&body.product.operators;
    var m=ops&&ops.manufacturer;
    return cellVal(m&&m.name)||'';
  }
  function ppPackProduct(prod){
    var g=String((prod&&prod.gtin)||'');
    if(!g)return '';
    var eg=encodeURIComponent(g);
    return '<div class="pp-pack"><span class="pp-pack-ic" aria-hidden="true">▤</span>'+
      '<span class="pp-pack-tx"><b>Passport publishing tools</b>'+
      '<span>Use the existing submission-pack and barcode-kit routes for this product. '+
      '<a href="/position" target="_blank" rel="noopener">Our publishing principles</a>.</span></span>'+
      '<span class="pp-pack-actions"><a class="pm-mini" href="'+SERVER_API+
      '/api/package/download?gtin='+eg+'&amp;dest=general&amp;format=pdf">Submission pack</a>'+
      '<a class="pm-mini" href="'+SERVER_API+'/api/barcode_kit?gtin='+eg+'">Barcode kit</a></span></div>';
  }
  function ppBandProduct(prod,rd,body){
    var g=String((prod&&prod.gtin)||''),ok=gtinValid(g);
    var link=g?('https://id.gs1.org/01/'+g):'';
    var cat=ppProductCategory(prod,body),sub=[];
    if(prod&&prod.brand)sub.push(prod.brand);
    if(cat)sub.push(cat);
    var ids='<div><span>GTIN</span><b>'+(esc(g)||'—')+'</b></div>';
    ids+='<div><span>GS1 Digital Link</span><b>'+(link?esc(link.replace('https://','')):'—')+'</b></div>';
    ids+='<div><span>GTIN check</span><b>'+(ok===null?'n/a':(ok?'valid':'invalid'))+'</b></div>';
    if(rd&&typeof rd.percent==='number')
      ids+='<div><span>Completeness</span><b>'+rd.percent+'% complete</b></div>';
    return '<div class="pp-band"><div class="pp-band-l">'+
      '<div class="pp-kick">Digital Product Passport</div>'+
      '<div class="pp-name">'+esc((prod&&prod.name)||'Product')+'</div>'+
      '<div class="pp-sub">'+esc(sub.join(' · '))+'</div>'+
      '<div class="pp-ids">'+ids+'</div>'+
      '</div><div class="pp-qrbox"><div class="pa-qr" id="pa-qr"></div></div></div>';
  }
  function passportDocHTML(body,prod){
    if(!body||!body.product)return '<div class="pm-note" style="padding:20px">This passport is not available yet.</div>';
    var prd=body.product, order=(body.presentation&&body.presentation.order)||Object.keys(prd), rd=body.readiness||{};
    var h=ppBandProduct(prod,rd,body);
    h+=ppPackProduct(prod);
    h+='<div class="pa-legend">Every value is stamped with where it came from: '+tierChip('real')+' verified, '+tierChip('member')+' from you, '+tierChip('modelled')+' modelled, '+tierChip('inferred')+' inferred.</div>';
    var secs='';
    order.forEach(function(sec){
      var sv=prd[sec];if(!sv||typeof sv!=='object')return;
      var rows='';
      Object.keys(sv).forEach(function(k){
        var f=sv[k];
        if(f&&typeof f==='object'&&f.visibility&&!/public/.test(f.visibility))return;
        var val=cellVal(f);if(val==null||val==='')return;
        var tier=(f&&typeof f==='object')?f.tier:null;
        rows+='<div class="pa-row"><span class="pa-k">'+esc(FLABEL[k]||(k.charAt(0).toUpperCase()+k.slice(1)).replace(/_/g,' '))+'</span><span class="pa-v">'+esc(val)+tierChipP(tier,'Source: '+((f&&f.source)||'not recorded')+((f&&f.as_at)?(' · as at '+f.as_at):''))+'</span></div>';
      });
      if(rows)secs+='<div class="pp-sec"><h4>'+esc(SECLABEL[sec]||sec)+'</h4></div>'+
        '<div class="pa-fields pp-rows">'+rows+'</div>';
    });
     
    if(secs)h+='<div class="pp-grpnote">Grouped as this record presents itself.</div>'+
      '<div class="pp-secs">'+secs+'</div>';
    h+='<div class="pm-note">This is your passport built live from the record. A public shareable page and a PDF are coming.</div>';
    var declarer=ppDeclarer(body);
    h+='<div class="pp-foot"><span class="decl">'+(declarer?('Declared by '+esc(declarer)+'.'):
      'Declarer not recorded in this passport.')+
      '</span> Built by Signal Analytics Ltd. A field shown as not provided, none or not '+
      'applicable can be a valid completed state rather than an error, depending on the field. '+
      'A modelled figure is labelled as modelled rather than measured.</div>';
    return h;
  }

  function openPassport(g){ openDetail('passport',g); }
  function openPassportLegacy(g){
    var m=el('hubPass');if(!m)return;
    var prod=null;for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].gtin===g){prod=PRODUCTS[i];break;}
    el('paTitle').textContent=((prod&&prod.name)||'Product')+' · Passport';
    el('paBody').innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';
    m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
    fetchProduct(g).then(function(d){
      var pass=((d&&d.products)||[]).filter(function(p){return p&&p.id==='passport';})[0];
      el('paBody').innerHTML=passportDocHTML(pass&&pass.body,prod);
      var _dl='https://id.gs1.org/01/'+((prod&&prod.gtin)||'');
      loadQR().then(function(ok){var q=el('pa-qr');if(!q)return;if(ok&&window.qrcode){var s=qrSvg(_dl);q.innerHTML=s?(s+'<div class="pa-qrl">Scan for public link</div>'):'';}else{q.innerHTML='';}});
    }).catch(function(){el('paBody').innerHTML='<div class="pm-note" style="padding:20px">Could not load this passport right now.</div>';});
  }
  function closePass(){var m=el('hubPass');if(!m)return;m.classList.add('hide');m.setAttribute('aria-hidden','true');if(el('hubModal').classList.contains('hide')&&el('hubProd').classList.contains('hide'))document.documentElement.style.overflow='';}


  
  function retailRow(p){var g=esc(p.gtin||'');
    return '<div class="pprow" data-g="'+g+'"><span class="pini">'+esc(pini(p))+'</span>'+
      '<div class="ppmeta">'+ctag(p)+'<b>'+esc(p.name||'Unnamed product')+'</b><span>'+esc(p.brand||'')+(p.brand?' · ':'')+keyShown(p)+'</span></div>'+
      '<span class="pppct" id="rt-'+g+'">'+SPIN+'</span>'+whenCell(p)+
      '<button class="view-retail" data-g="'+g+'">View retailers</button></div>';
  }
  function loadRetailHeadline(g){var cell=el('rt-'+g);if(!cell)return;
    fetchProduct(g).then(function(d){var rm=((d&&d.products)||[]).filter(function(p){return p&&p.id==='retail_match';})[0];
      var c=el('rt-'+g);if(!c)return;var co=rm&&rm.readiness&&rm.readiness.counts;
      c.innerHTML=(co&&co.of)?('<b>'+(co.ready||0)+'</b> of '+co.of+' ready'):'<span style="color:var(--ink-subtle)">not yet</span>';
    }).catch(function(){var c=el('rt-'+g);if(c)c.textContent='';});
  }
  function renderRetail(m){
    m.innerHTML='<div class="main-h"><h2>Retail Readiness <span class="c">'+PRODUCTS.length+'</span></h2></div>'+
      '<div class="pp-intro">How ready each product is for the retailers we assess, read live from its record. Open a product for per-retailer readiness, the gaps and what unlocks the most retailers.</div>'+
      (PRODUCTS.length?('<div>'+PRODUCTS.map(retailRow).join('')+'</div>'):emptyAll());
    Array.prototype.forEach.call(m.querySelectorAll('.view-retail'),function(btn){btn.onclick=function(e){e.stopPropagation();openRetail(btn.getAttribute('data-g'));};});
    Array.prototype.forEach.call(m.querySelectorAll('.pprow'),function(row){row.style.cursor='pointer';row.addEventListener('click',function(e){if(e.target.closest('.view-retail'))return;openRetail(row.getAttribute('data-g'));});});
    PRODUCTS.forEach(function(p){loadRetailHeadline(p.gtin);});
  }
  function retailHTML(body,prod){
    if(!body||!body.retailers)return '<div class="pm-note" style="padding:20px">Retail readiness is not available yet.</div>';
    var sm=body.summary||{}, rs=(body.retailers||[]).slice().sort(function(a,b){return (b.readiness||0)-(a.readiness||0);}), un=body.unlock||[];
    var h='<div class="pa-head"><div class="pa-name">'+esc((prod&&prod.name)||'Product')+'</div><div class="pa-brand">'+esc((prod&&prod.brand)||'')+((prod&&prod.brand)?' · ':'')+keyShown(prod)+'</div></div>';
    h+='<div class="rt-sum">';
    if(sm.ready_now!=null)h+='<div class="rt-chip">Ready now<b>'+sm.ready_now+'</b></div>';
    if(sm.nearly!=null)h+='<div class="rt-chip">Nearly<b>'+sm.nearly+'</b></div>';
    if(sm.retailers_assessed!=null)h+='<div class="rt-chip">Assessed<b>'+sm.retailers_assessed+'</b></div>';
    if(sm.best!=null)h+='<div class="rt-chip">Best<b>'+sm.best+'%</b></div>';
    if(sm.median_readiness!=null)h+='<div class="rt-chip">Median<b>'+sm.median_readiness+'%</b></div>';
    h+='</div>';
    var _pg=encodeURIComponent((prod&&prod.gtin)||'');
    h+='<div style="margin:14px 0 2px;display:flex;gap:8px;flex-wrap:wrap"><a class="pm-fullbtn" style="text-decoration:none;display:inline-flex;align-items:center;gap:7px" href="'+SERVER_API+'/api/package/download?gtin='+_pg+'&dest=general&format=pdf" title="Downloads a PDF pack">'+ICON.dl+'Download submission pack (PDF)</a><button class="pm-linkbtn" data-req="'+((prod&&prod.gtin)||'')+'">Fix gaps</button></div>';
    if(un.length){h+='<div class="pa-sec">Unlock more retailers</div><div class="rt-unlock">';
      un.slice(0,5).forEach(function(u){h+='<div class="u"><b>'+esc(u.title||u.canonical_key||'')+'</b> unlocks '+(u.count||0)+' retailer'+((u.count===1)?'':'s')+'</div>';});
      h+='</div>';}
    h+='<div class="pa-sec">Retailers</div>';
    rs.forEach(function(r){
      var pc=(typeof r.readiness==='number')?r.readiness:0;
      h+='<div class="rt-r"><div class="rt-rh"><span class="nm">'+esc(r.name||r.id||'Retailer')+(r.country?' <span style="color:var(--ink-subtle);font-weight:500">'+esc(r.country)+'</span>':'')+'</span><span class="pc">'+pc+'%</span></div>';
      h+='<div class="rt-bar"><span style="width:'+pc+'%"></span></div>';
      var c=r.counts||{};h+='<div class="rt-counts">'+(c.met||0)+' met · '+(c.missing||0)+' missing · '+(c.manual||0)+' manual</div>';
      if(r.gaps&&r.gaps.length){h+='<div class="rt-gaps">';
        r.gaps.slice(0,6).forEach(function(gp){var st=(gp.status||'').toLowerCase();var cls=st==='missing'?'miss':(st==='manual'?'manual':'');h+='<div class="rt-gap"><span class="gs '+cls+'">'+esc(gp.status||'gap')+'</span>'+esc(gp.title||gp.canonical_key||'')+'</div>';});
        h+='</div>';}
      h+='</div>';
    });
    h+='<div class="pm-note">Read live from your product record against each retailer\'s requirements.</div>';
    return h;
  }
  function openRetail(g){ openDetail('retail',g); }
  function openRetailLegacy(g){var m=el('hubRetail');if(!m)return;var prod=null;for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].gtin===g){prod=PRODUCTS[i];break;}
    el('rtTitle').textContent=((prod&&prod.name)||'Product')+' · Retail readiness';
    el('rtBody').innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';
    m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
    fetchProduct(g).then(function(d){var rm=((d&&d.products)||[]).filter(function(p){return p&&p.id==='retail_match';})[0];el('rtBody').innerHTML=retailHTML(rm&&rm.body,prod);}).catch(function(){el('rtBody').innerHTML='<div class="pm-note" style="padding:20px">Could not load retail readiness right now.</div>';});
  }
  function closeRetail(){var m=el('hubRetail');if(!m)return;m.classList.add('hide');m.setAttribute('aria-hidden','true');if(el('hubModal').classList.contains('hide')&&el('hubProd').classList.contains('hide')&&el('hubPass').classList.contains('hide'))document.documentElement.style.overflow='';}


  
  function radarRow(p){var g=esc(p.gtin||'');
    return '<div class="pprow" data-g="'+g+'"><span class="pini">'+esc(pini(p))+'</span>'+
      '<div class="ppmeta">'+ctag(p)+'<b>'+esc(p.name||'Unnamed product')+'</b><span>'+esc(p.brand||'')+(p.brand?' · ':'')+keyShown(p)+'</span></div>'+
      '<span class="pppct" id="cr-'+g+'">'+SPIN+'</span>'+whenCell(p)+
      '<button class="view-radar" data-g="'+g+'">View rules</button></div>';
  }
  function loadRadarHeadline(g){var cell=el('cr-'+g);if(!cell)return;
    fetchProduct(g).then(function(d){var reg=((d&&d.products)||[]).filter(function(p){return p&&p.id==='regulatory';})[0];
      var c=el('cr-'+g);if(!c)return;var rd=reg&&reg.readiness;
      if(rd){var al=rd.alerts||0;c.innerHTML='<b>'+(rd.applies||0)+'</b> in force'+(al?(' · <span style="color:var(--amber)">'+al+' alert'+(al===1?'':'s')+'</span>'):'');}
      else c.innerHTML='<span style="color:var(--ink-subtle)">not yet</span>';
    }).catch(function(){var c=el('cr-'+g);if(c)c.textContent='';});
  }
  function renderRadar(m){
    m.innerHTML='<div class="main-h"><h2>Compliance Radar <span class="c">'+PRODUCTS.length+'</span></h2></div>'+
      '<div class="pp-intro">The rules in force for each product, read live from its record. Open a product for the regulations it must meet, what is on the horizon, and any alerts.</div>'+
      (PRODUCTS.length?('<div>'+PRODUCTS.map(radarRow).join('')+'</div>'):emptyAll());
    Array.prototype.forEach.call(m.querySelectorAll('.view-radar'),function(btn){btn.onclick=function(e){e.stopPropagation();openRadar(btn.getAttribute('data-g'));};});
    Array.prototype.forEach.call(m.querySelectorAll('.pprow'),function(row){row.style.cursor='pointer';row.addEventListener('click',function(e){if(e.target.closest('.view-radar'))return;openRadar(row.getAttribute('data-g'));});});
    PRODUCTS.forEach(function(p){loadRadarHeadline(p.gtin);});
  }
  function regItem(x){
    var act=x.act||x.title||x.name||x.regulation_id||'Regulation';
    var rid=x.regulation_id&&x.regulation_id!==act?('<span class="rid">'+esc(x.regulation_id)+'</span>'):'';
    var when=x.as_at?('as at '+esc(x.as_at)):(x.date?esc(x.date):(x.applies_from?('from '+esc(x.applies_from)):''));
    return '<div class="cr-item"><div class="a">'+esc(act)+rid+'</div>'+(when?'<div class="m">'+when+'</div>':'')+'</div>';
  }
  function radarHTML(body,prod){
    if(!body)return '<div class="pm-note" style="padding:20px">Compliance radar is not available yet.</div>';
    var reflects=body.reflects||[], horizon=body.horizon||[], alerts=body.alerts||[], monitored=!!body.monitored;
    var h='<div class="pa-head"><div class="pa-name">'+esc((prod&&prod.name)||'Product')+'</div><div class="pa-brand">'+esc((prod&&prod.brand)||'')+((prod&&prod.brand)?' · ':'')+keyShown(prod)+'</div><div style="margin-top:10px"><span class="cr-mon '+(monitored?'on':'off')+'">'+(monitored?'Monitored live':'Live monitoring coming')+'</span></div></div>';
    h+='<div class="pa-sec">In force now</div>';
    h+= reflects.length ? reflects.map(regItem).join('') : '<div class="cr-empty">No regulations recorded for this product yet.</div>';
    h+='<div class="pa-sec">On the horizon</div>';
    h+= horizon.length ? horizon.map(regItem).join('') : '<div class="cr-empty">Nothing flagged on the horizon yet.</div>';
    h+='<div class="pa-sec">Alerts</div>';
    h+= alerts.length ? alerts.map(regItem).join('') : '<div class="cr-empty">No open alerts.</div>';
    h+='<div class="cr-note">'+(monitored?'These rules are monitored for changes.':'These are the rules currently reflected in your product. We are not yet actively watching them for changes; live monitoring and horizon alerts are coming.')+'</div>';
    return h;
  }
  function openRadar(g){ openDetail('radar',g); }
  function openRadarLegacy(g){var m=el('hubRadar');if(!m)return;var prod=null;for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].gtin===g){prod=PRODUCTS[i];break;}
    el('crTitle').textContent=((prod&&prod.name)||'Product')+' · Compliance Radar';
    el('crBody').innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';
    m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
    fetchProduct(g).then(function(d){var reg=((d&&d.products)||[]).filter(function(p){return p&&p.id==='regulatory';})[0];el('crBody').innerHTML=radarHTML(reg&&reg.body,prod);}).catch(function(){el('crBody').innerHTML='<div class="pm-note" style="padding:20px">Could not load compliance radar right now.</div>';});
  }
  function closeRadar(){var m=el('hubRadar');if(!m)return;m.classList.add('hide');m.setAttribute('aria-hidden','true');if(el('hubModal').classList.contains('hide')&&el('hubProd').classList.contains('hide')&&el('hubPass').classList.contains('hide')&&el('hubRetail').classList.contains('hide'))document.documentElement.style.overflow='';}


  
  var SECROW={passports:passRow, retail:retailRow, radar:radarRow, consumer:consumerRow};
  var SECHEAD={passports:loadPassPct, retail:loadRetailHeadline, radar:loadRadarHeadline, consumer:loadConsumerHead};
  var SECOPEN={passports:openPassport, retail:openRetail, radar:openRadar, consumer:openConsumer};
  var SECTITLE={passports:'Passports', retail:'Retail Readiness', radar:'Compliance Radar', consumer:'Consumer Pack'};
  var SECVBTN={passports:'view-pass', retail:'view-retail', radar:'view-radar', consumer:'view-consumer'};
  function statTile(l,v,m,tip){return '<div class="dstat"'+(tip?(' data-tip="'+esc(tip)+'"'):'')+'><div class="l">'+l+'</div><div class="v">'+v+'</div><div class="m">'+(m||'')+'</div></div>';}
  function snapSkeleton(){var s='';for(var i=0;i<3;i++)s+='<div class="dstat"><div class="l"><span class="sk-bar" style="width:64px;height:9px"></span></div><div class="v"><span class="sk-bar" style="width:52px;height:22px"></span></div><div class="m"><span class="sk-bar" style="width:82px;height:9px"></span></div></div>';return s;}
   
  var SECSTATUS={passports:'status',retail:'readiness',radar:'alerts',consumer:'claims'};
  function statusValue(kind,g){
    var d=RECORDS[g],arr=(d&&d.products)||[];
    if(kind==='retail'){var rm=_byId(arr,'retail_match');return (rm&&rm.readiness&&typeof rm.readiness.percent==='number')?rm.readiness.percent:null;}
    if(kind==='radar'){var reg=_byId(arr,'regulatory');return (reg&&reg.readiness)?(reg.readiness.alerts||0):null;}
    if(kind==='consumer'){var sc=showcaseRecord(g);
      if(sc){var cp=sc.consumer_pack||{};return (cp.claims&&cp.claims.rules)?cp.claims.rules.length:(cp.audiences||[]).length;}
      return CIPCACHE.hasOwnProperty(g)?cipClaims(CIPCACHE[g]):null;}
    return ADLists.rank(passReadiness(d));
  }
  function sortValues(kind){
    return {name:function(p){return p.name||'';},
      category:function(p){return catName(p&&p.category)||'';},
      id:function(p){return p.identifier||p.gtin||'';},
      updated:function(p){var t=productTime(p);return t<0?null:t;},
      complete:function(p){var r=passReadiness(RECORDS[p.gtin]);return (r&&typeof r.percent==='number')?r.percent:null;},
      status:function(p){return statusValue(kind,p.gtin);}};
  }
   
  function ensureValues(kind,key,list){
    if(key!=='status'&&key!=='complete')return Promise.resolve();
    return Promise.all(list.map(function(p){
      var got=(kind==='consumer'&&!showcaseRecord(p.gtin))?fetchCIP(p.gtin):listRecord(p.gtin);
      return got.catch(function(){});
    }));
  }
  function listHead(kind,cols,extra){return ADLists.header(kind,cols,'ls-'+MODE+(extra?' '+extra:''));}
  function sectionList(kind,q){
    var host=el('list-'+kind); if(!host)return;
    if(!PRODUCTS.length){host.innerHTML=emptyAll();return;}
    var ql=(q||'').toLowerCase();
    var list=PRODUCTS.filter(function(p){if(!ql)return true;var s=((p.name||'')+' '+(p.brand||'')+' '+(p.gtin||'')).toLowerCase();return s.indexOf(ql)>=0;});
    if(!list.length){host.innerHTML='<div class="cr-empty">No products match &ldquo;'+esc(q)+'&rdquo;.</div>';return;}
    list=ADLists.order(kind,list,sortValues(kind));
    host.innerHTML=listHead(kind,[{key:'name',cls:'ls-name'},{key:'category',cls:'ls-cat'},
        {key:'status',label:ADLists.WORDS.columns[SECSTATUS[kind]],cls:'ls-stat'},{key:'updated',cls:'ls-when'},{cls:'ls-act'}])+
      '<div class="cards seccards '+MODE+'">'+list.map(SECROW[kind]).join('')+'</div>';
    ADLists.wire(host,kind,function(key){ensureValues(kind,key,list).then(function(){var i=el('q-'+kind);sectionList(kind,i?i.value:'');});});
    var openf=SECOPEN[kind], vb=SECVBTN[kind];
    Array.prototype.forEach.call(host.querySelectorAll('.'+vb),function(b){b.onclick=function(e){e.stopPropagation();openf(b.getAttribute('data-g'));};});
    Array.prototype.forEach.call(host.querySelectorAll('.pprow'),function(r){r.style.cursor='pointer';r.addEventListener('click',function(e){if(e.target.closest('.'+vb))return;openf(r.getAttribute('data-g'));});});
    list.forEach(function(p){SECHEAD[kind](p.gtin);});
  }
  function renderSection(kind){
    var m=el('main'), n=PRODUCTS.length;
    var SECTITLE={passports:'Passports',retail:'Retail Readiness',radar:'Compliance Radar',consumer:'Consumer Pack'};
    var _st=SECTITLE[kind]||'Products';
    
    
    var h='<div class="main-h"><h2>'+_st+' <span class="c">'+PRODUCTS.length+'</span></h2><div class="tools">'+modeBtns()+'</div></div>';
    h+='<div class="dstats" id="snap-'+kind+'">'+snapSkeleton()+'</div>';
    h+='<div id="hot-'+kind+'" class="hotwrap"></div>';
    h+='<div class="sec-search">'+ICON.search+'<input id="q-'+kind+'" placeholder="Search products" autocomplete="off" aria-label="Search products"></div>';
    h+='<div id="list-'+kind+'"></div>';
    m.innerHTML='<section class="hz hz-list">'+h+'</section>';
    var inp=el('q-'+kind); if(inp)inp.addEventListener('input',function(){sectionList(kind,inp.value);});
    var sg=el('mGrid'), sl=el('mList');
    function setMode(mode){return function(){MODE=mode;var i=el('q-'+kind);sectionList(kind,i?i.value:'');var a=el('mGrid'),b=el('mList');if(a)a.classList.toggle('on',MODE==='grid');if(b)b.classList.toggle('on',MODE==='list');};}
    if(sg)sg.onclick=setMode('grid');
    if(sl)sl.onclick=setMode('list');
    sectionList(kind,'');
    computeSnapshot(kind);
  }
  function computeSnapshot(kind){
    var n=PRODUCTS.length; if(!n)return;
    if(kind==='consumer'){computeConsumerSnapshot();return;}
    var a={sumPct:0,cntPct:0,ready:0,alerts:0,applies:0,retSum:0,retCnt:0,retReady:0,hot:null}, left=n;
    PRODUCTS.forEach(function(p){
      fetchProduct(p.gtin).then(function(d){
        var arr=(d&&d.products)||[];
        var pass=arr.filter(function(x){return x&&x.id==='passport';})[0];
        var rm=arr.filter(function(x){return x&&x.id==='retail_match';})[0];
        var reg=arr.filter(function(x){return x&&x.id==='regulatory';})[0];
        if(kind==='passports'&&pass&&pass.readiness){var pc=pass.readiness.percent;if(typeof pc==='number'){a.sumPct+=pc;a.cntPct++;if(pass.readiness.complete)a.ready++;if(pc<100&&!pass.readiness.published&&(!a.hot||pc<a.hot.metric))a.hot={p:p,metric:pc,label:pc+'% complete'};}}
        if(kind==='retail'&&rm&&rm.readiness){var rp=rm.readiness.percent;var co=rm.readiness.counts;if(typeof rp==='number'){a.retSum+=rp;a.retCnt++;}if(co&&co.of&&co.ready===co.of)a.retReady++;if(typeof rp==='number'&&rp<100&&(!a.hot||rp<a.hot.metric))a.hot={p:p,metric:rp,label:rp+'% ready'};}
        if(kind==='radar'&&reg&&reg.readiness){var al=reg.readiness.alerts||0;a.alerts+=al;a.applies+=(reg.readiness.applies||0);if(al>0&&(!a.hot||al>a.hot.metric))a.hot={p:p,metric:al,label:al+' alert'+(al===1?'':'s')};}
      }).catch(function(){}).then(function(){left--;if(left<=0)renderSnapshot(kind,a);});
    });
  }
  function renderSnapshot(kind,a){
    var snap=el('snap-'+kind), hot=el('hot-'+kind); if(!snap)return;
    var n=PRODUCTS.length, tiles='';
    if(kind==='passports'){var avg=a.cntPct?Math.round(a.sumPct/a.cntPct):null;
      tiles=statTile('Products',n,'in your account')+statTile('Passports ready',a.ready+' of '+n,(a.ready===n?'all complete':(n-a.ready)+' in progress'))+statTile('Average completeness',(avg!=null?avg+'<small>%</small>':'-'),'across products');}
    else if(kind==='retail'){var avg=a.retCnt?Math.round(a.retSum/a.retCnt):null;
      tiles=statTile('Products',n,'assessed')+statTile('Fully ready',a.retReady+' of '+n,'for all retailers')+statTile('Average readiness',(avg!=null?avg+'<small>%</small>':'-'),'across retailers');}
    else if(kind==='radar'){
      tiles=statTile('Products',n,'watched')+statTile('Regulations in force',a.applies||0,'across products')+statTile('Alerts',(a.alerts?a.alerts:'None'),(a.alerts?'need attention':'no open alerts'));}
    else if(kind==='consumer'){var cavg=a.cipCnt?Math.round(a.claims/a.cipCnt):null;
      tiles=statTile('Products',n,'with a pack')+statTile('Claims available',(a.claims||0),'across your range')+statTile('Average per product',(cavg!=null?cavg:'-'),'substantiated claims');}
    snap.innerHTML=tiles;
    if(!hot)return;
    if(a.hot){
      var btn={passports:'Finish it',retail:'Open',radar:'Review',consumer:'Enrich'}[kind];
      hot.innerHTML='<div class="hotcard" data-hg="'+esc(a.hot.p.gtin)+'"><span class="hi">!</span><div class="ht"><b>'+esc(a.hot.p.name||'A product')+'</b><span>'+esc(a.hot.label)+' &middot; needs your attention</span></div><button class="hotbtn">'+btn+'</button></div>';
      var card=hot.querySelector('.hotcard'); if(card)card.addEventListener('click',function(){SECOPEN[kind](card.getAttribute('data-hg'));});
    } else {
      hot.innerHTML='<div class="hotcard ok"><span class="hi ok">&#10003;</span><div class="ht"><b>All clear</b><span>Nothing needs your attention on this page right now</span></div></div>';
    }
  }
  
  function consumerRow(p){
    var g=esc(p.gtin||'');
    return '<div class="pprow" data-g="'+g+'"><span class="pini">'+esc(pini(p))+'</span>'+
      '<div class="ppmeta">'+ctag(p)+'<b>'+esc(p.name||'Unnamed product')+'</b><span>'+esc(p.brand||'')+(p.brand?' · ':'')+keyShown(p)+'</span></div>'+
      '<span class="pppct" id="cip-'+g+'">'+SPIN+'</span>'+whenCell(p)+
      '<button class="view-consumer" data-g="'+g+'">Open pack</button></div>';
  }
  function loadConsumerHead(g){
    var e=el('cip-'+g); if(!e)return;
    var _sc=showcaseRecord(g);
    if(_sc){var _cp=_sc.consumer_pack||{},_cl=_cp.claims;
      if(_cl&&_cl.rules)e.innerHTML='<b>'+_cl.rules.length+'</b> claim rule'+(_cl.rules.length===1?'':'s');
      else{var _a=(_cp.audiences||[]).length;e.innerHTML='<b>'+_a+'</b> audience pack'+(_a===1?'':'s');}
      return;}
    fetchCIP(g).then(function(cip){var e2=el('cip-'+g);if(!e2)return;var cc=cipClaims(cip);e2.textContent=cc?(cc+' claim'+(cc===1?'':'s')):'empty';})
      .catch(function(){var e2=el('cip-'+g);if(e2)e2.textContent='';});
  }
  function openConsumer(g){ openDetail('consumer',g); }
  function openConsumerLegacy(g){var p=findProd(g);openModal(SERVER_API+'/api/consumer_pack?gtin='+encodeURIComponent(g),((p&&p.name)||'Product')+' · Consumer pack');}
  function computeConsumerSnapshot(){
    var n=PRODUCTS.length, a={claims:0,cipCnt:0,hot:null}, left=n, thin=null;
    PRODUCTS.forEach(function(p){
      fetchCIP(p.gtin).then(function(cip){
        var cc=cipClaims(cip); a.claims+=cc; a.cipCnt++;
        if(thin===null||cc<thin.metric)thin={p:p,metric:cc,label:(cc?cc+' claim'+(cc===1?'':'s'):'no claims yet')};
      }).catch(function(){}).then(function(){left--;if(left<=0){if(thin&&thin.metric===0)a.hot=thin;renderSnapshot('consumer',a);}});
    });
  }
  
   
  function pmHost(){return el('roomProdBody')||el('pmBody');}
  function findProd(g){for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].gtin===g)return PRODUCTS[i];return null;}
  function hubSaveP(g,name,brand){return window.SignalAuth.token().then(function(tk){if(!tk)return null;return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/save',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({gtin:g,name:name||'',brand:brand||''})}).then(function(r){return r.ok?r.json():null;});});}
  function hubRemoveP(g){return window.SignalAuth.token().then(function(tk){if(!tk)return null;return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/remove',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({gtin:g})}).then(function(r){return r.ok?r.json():null;});});}
  function afterWrite(rec){if(rec&&rec.products)PRODUCTS=rec.products;LOADED=true;renderAll();}
  function openAdd(){var m=el('hubAdd');if(!m)return;el('adGtin').value='';el('adPreview').innerHTML='';m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';setTimeout(function(){var i=el('adGtin');if(i)i.focus();},30);}
  function closeAdd(){var m=el('hubAdd');if(!m)return;m.classList.add('hide');m.setAttribute('aria-hidden','true');if(el('hubModal').classList.contains('hide')&&el('hubProd').classList.contains('hide')&&el('hubPass').classList.contains('hide')&&el('hubRetail').classList.contains('hide')&&el('hubRadar').classList.contains('hide'))document.documentElement.style.overflow='';}
  function adLookup(){
    var g=((el('adGtin')||{}).value||'').replace(/[^0-9]/g,''); if(!g){toast('Enter a barcode');return;}
    el('adPreview').innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';
    fetchProduct(g).then(function(d){
      var pass=((d&&d.products)||[]).filter(function(x){return x&&x.id==='passport';})[0];
      var idn=pass&&pass.body&&pass.body.product&&pass.body.product.identity;
      var nm=idn&&idn.name&&idn.name.value, br=idn&&idn.brand&&idn.brand.value;
      if(!(d&&d.products&&d.products.length)){el('adPreview').innerHTML='<div class="cr-empty">We could not find a product for that barcode yet. You can add it and complete it from documents.</div><div style="margin-top:12px"><button class="pm-fullbtn" id="adAdd">Add anyway</button></div>';}
      else{el('adPreview').innerHTML='<div class="pprow"><span class="pini">'+esc((br||nm||'S').slice(0,2).toUpperCase())+'</span><div class="ppmeta"><b>'+esc(nm||'Unnamed product')+'</b><span>'+esc(br||'')+(br?' · ':'')+'GTIN '+esc(g)+'</span></div></div><div style="margin-top:12px"><button class="pm-fullbtn" id="adAdd">Add to my products</button></div>';}
      var addb=el('adAdd'); if(addb)addb.onclick=function(){addb.disabled=true;hubSaveP(g,nm||'',br||'').then(function(rec){toast('Product added');closeAdd();afterWrite(rec);}).catch(function(){addb.disabled=false;toast('Could not add. Please try again.');});};
    }).catch(function(){el('adPreview').innerHTML='<div class="cr-empty">Lookup failed. Please try again.</div>';});
  }
  function startRename(g){
    var prod=findProd(g), cur=(prod&&prod.name)||'', body=pmHost(); if(!body||el('rnInput'))return;
    var box=document.createElement('div'); box.className='pm-rename';
    box.innerHTML='<input id="rnInput" value="'+esc(cur)+'"><button class="pm-fullbtn" id="rnSave">Save</button><button class="pm-mini" id="rnCancel">Cancel</button>';
    body.insertBefore(box,body.firstChild); el('rnInput').focus();
    el('rnSave').onclick=function(){var nm=(el('rnInput').value||'').trim(); if(!nm){toast('Enter a name');return;} hubSaveP(g,nm,(prod&&prod.brand)||'').then(function(rec){dropProd(g);toast('Renamed');afterWrite(rec);openProductModal(g);}).catch(function(){toast('Could not rename.');});};
    el('rnCancel').onclick=function(){if(box.parentNode)box.parentNode.removeChild(box);};
  }
  function startRemove(g){
    var body=pmHost(); if(!body||el('rmYes'))return;
    var box=document.createElement('div'); box.className='pm-remove';
    box.innerHTML='<span>Remove this product from your hub? You can add it again any time.</span><button class="pm-mini danger" id="rmYes">Remove</button><button class="pm-mini" id="rmNo">Cancel</button>';
    body.insertBefore(box,body.firstChild);
    el('rmYes').onclick=function(){
       
      if(isDemo(g)){demoHide(g);dropProd(g);toast('Removed from your workspace');closeProd();loadProducts();return;}
      hubRemoveP(g).then(function(rec){dropProd(g);toast('Removed');closeProd();afterWrite(rec);}).catch(function(){toast('Could not remove.');});};
    el('rmNo').onclick=function(){if(box.parentNode)box.parentNode.removeChild(box);};
  }


  
  var EV_SAVE_MAP={"identity.net_content":"net_content","net_content":"net_content","composition.materials":"materials","materials":"materials","composition.ingredients":"ingredients_text","ingredients":"ingredients_text","packaging":"packaging_materials","packaging.materials":"packaging_materials","packaging.recyclability":"recyclability_label","recyclability":"recyclability_label","identity.origin":"origin","origin":"origin","name":"name","brand":"brand","category":"categories","categories":"categories","compliance.certificates":"certificates","certifications":"certificates","nutrition":"nutrition"};
  function evLabel(k){var m={"identity.net_content":"Net content","net_content":"Net content","composition.materials":"Materials","materials":"Materials","composition.ingredients":"Ingredients","ingredients":"Ingredients","packaging":"Packaging","packaging.materials":"Packaging","packaging.recyclability":"Recyclability","recyclability":"Recyclability","identity.origin":"Origin","origin":"Origin","name":"Product name","brand":"Brand","category":"Category","categories":"Category","compliance.certificates":"Certificate","certifications":"Certificate","nutrition":"Nutrition"};return m[k]||(k.split('.').pop().replace(/_/g,' '));}
  var EVLAST=null;
  function evOpen(g){
    var host=el('pm-evpanel'); if(!host)return;
    host.innerHTML='<div class="ev-box"><label class="ev-lab" for="ev-file">Upload a document or photo and ActivateDigital will read it, then you confirm before anything saves.</label><input type="file" id="ev-file" accept="image/*,.pdf,.png,.jpg,.jpeg,.webp"><div id="ev-out"></div></div>';
    var f=el('ev-file'); if(f)f.onchange=function(){if(f.files&&f.files[0])evExtract(f.files[0],g);};
    host.scrollIntoView&&host.scrollIntoView({block:'nearest'});
  }
  function evExtract(file,g){
    var out=el('ev-out'); if(!out)return;
    out.innerHTML='<div class="ev-done">'+SPIN+' Reading '+esc(file.name)+'&hellip;</div>';
    var rd=new FileReader();
    rd.onload=function(){
      var b64=String(rd.result||'').split(',')[1]||''; var media=file.type||'image/jpeg';
      EVLAST={g:g,b64:b64,name:file.name||'',media:media};
      (window.ADFetch||window.fetch)(SERVER_API+'/api/extract',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({filename:file.name||'',media_type:media,content_base64:b64})})
        .then(function(r){if(r.status===503)throw new Error('vision-off');return r.ok?r.json():null;})
        .then(function(res){if(!res||!res.fields||!Object.keys(res.fields).length){out.innerHTML='<div class="cr-empty">ActivateDigital could not read fields from that document. Try a clearer photo or another file.</div>';return;}out.innerHTML=evReviewHTML(res,file.name);wireEvReview(g);})
        .catch(function(e){out.innerHTML='<div class="cr-empty">'+((e&&e.message==='vision-off')?'Document reading is not switched on yet.':'Could not read that document right now.')+'</div>';});
    };
    rd.readAsDataURL(file);
  }
  function evReviewHTML(res,fname){
    var keys=Object.keys(res.fields||{});
    var rows=keys.map(function(k){var cell=res.fields[k]||{};var val=cellVal(cell)||'';var conf=(cell.confidence==null)?null:cell.confidence;var low=(conf!=null&&conf<0.7);
      return '<div class="ev-frow'+(low?' warn':'')+'"><span class="ev-fk">'+esc(evLabel(k))+'</span><input class="ev-fv" data-k="'+esc(k)+'" value="'+esc(val)+'"><span class="ev-conf '+(low?'chk':'hi')+'">'+(low?'Check':'Found')+'</span></div>';}).join('');
    return '<div class="ev-rev"><div class="ev-h">ActivateDigital read '+esc(fname||'your document')+' and found these</div>'+rows+'<div class="ev-acts"><button class="pm-fullbtn" id="ev-save">Confirm and save</button><button class="pm-mini" id="ev-cancel">Cancel</button></div><div class="pm-note">Nothing is saved until you confirm. Edit anything first.</div></div>';
  }
  function wireEvReview(g){var s=el('ev-save'),c=el('ev-cancel');if(s)s.onclick=function(){evCommit(g);};if(c)c.onclick=function(){var p=el('pm-evpanel');if(p)p.innerHTML='';};}
  function evCommit(g){
    var fields={},n=0;
    Array.prototype.forEach.call(document.querySelectorAll('#pm-evpanel .ev-fv'),function(inp){var k=inp.getAttribute('data-k');var v=String(inp.value||'').trim();if(v){fields[EV_SAVE_MAP[k]||k]=v;n++;}});
    if(!n){var p=el('pm-evpanel');if(p)p.innerHTML='';return;}
    var p=el('pm-evpanel'); if(p)p.innerHTML='<div class="ev-done">'+SPIN+' Saving&hellip;</div>';
    if(EVLAST&&EVLAST.g===g){try{(window.ADFetch||window.fetch)(SERVER_API+'/api/evidence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gtin:g,type:'document',filename:EVLAST.name,content_base64:EVLAST.b64})}).catch(function(){});}catch(e){}}
    (window.ADFetch||window.fetch)(SERVER_API+'/api/member',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gtin:g,fields:fields})})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(){dropProd(g);logActivity('evidence','Filed a document to close a gap',g);toast('Saved. Updating your product&hellip;');return fetchProduct(g);})
      .then(function(){openProductModal(g);})
      .catch(function(){var p=el('pm-evpanel');if(p)p.innerHTML='<div class="cr-empty">Could not save right now. Please try again.</div>';});
  }


  
  
  function certDays(expiry){
    
    if(!expiry)return null;
    var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(expiry)); if(!m)return null;
    var exp=new Date(+m[1],+m[2]-1,+m[3]); if(isNaN(exp.getTime()))return null;
    var now=new Date(); var t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    return Math.round((exp.getTime()-t0.getTime())/86400000);
  }
  function certBadge(expiry){
    var d=certDays(expiry);
    if(d==null)return '<span class="cert-badge none">No expiry</span>';
    if(d<0)return '<span class="cert-badge bad">Expired</span>';
    if(d<=90)return '<span class="cert-badge warn">'+(d===0?'Expires today':('Expires in '+d+' day'+(d===1?'':'s')))+'</span>';
    return '<span class="cert-badge ok">Valid · '+esc(expiry)+'</span>';
  }
  function certRowHTML(c,g){
    var meta=[]; if(c.issuer)meta.push(esc(c.issuer)); if(c.expiry)meta.push('expires '+esc(c.expiry));
    return '<div class="cert-row"><div class="cert-meta"><b>'+esc(c.type||'Certificate')+'</b>'+(meta.length?'<span>'+meta.join(' · ')+'</span>':'')+'</div>'+certBadge(c.expiry)+'<button class="cert-del" title="Remove this certificate" data-certdel="'+esc(c.id)+'" data-certg="'+esc(g)+'">&times;</button></div>';
  }
  function loadCerts(g){
    var host=el('pm-certs'); if(!host)return;
    window.SignalAuth.token().then(function(tk){
      if(!tk){var h2=el('pm-certs');if(h2)h2.innerHTML='';return;}
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/certificates?gtin='+encodeURIComponent(g),{headers:{Authorization:'Bearer '+tk}})
        .then(function(r){return r.ok?r.json():{certs:[]};})
        .then(function(d){var h2=el('pm-certs');if(!h2)return;var cs=(d&&d.certs)||[];
          h2.innerHTML=cs.length?cs.map(function(c){return certRowHTML(c,g);}).join(''):'<div class="cert-empty">No certificates on record yet. Add BRCGS, organic, ISO and the like with their expiry, and ActivateDigital watches what is lapsing.</div>';});
    }).catch(function(){var h2=el('pm-certs');if(h2)h2.innerHTML='<div class="cert-empty">Could not load certificates right now.</div>';});
  }
  function certOpen(g){
    var host=el('pm-certpanel'); if(!host||el('certType'))return;
    host.innerHTML='<div class="cert-form"><input id="certType" placeholder="Certificate (e.g. BRCGS Food Safety, Organic)"><input id="certIssuer" placeholder="Issuer (optional, e.g. Soil Association)"><label class="cert-explab" for="certExpiry">Expiry (optional)</label><input id="certExpiry" type="date"><div class="cert-acts"><button class="pm-fullbtn" id="certSave">Save certificate</button><button class="pm-mini" id="certCancel">Cancel</button></div></div>';
    el('certType').focus();
    el('certSave').onclick=function(){certCommit(g);};
    el('certCancel').onclick=function(){var p=el('pm-certpanel');if(p)p.innerHTML='';};
  }
  function certCommit(g){
    var type=(el('certType')&&el('certType').value||'').trim();
    if(!type){toast('Enter a certificate name');return;}
    var issuer=(el('certIssuer')&&el('certIssuer').value||'').trim();
    var expiry=(el('certExpiry')&&el('certExpiry').value||'').trim();
    var p=el('pm-certpanel'); if(p)p.innerHTML='<div class="ev-done">'+SPIN+' Saving&hellip;</div>';
    window.SignalAuth.token().then(function(tk){
      if(!tk){toast('Please sign in again');return;}
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/certificate',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({gtin:g,type:type,issuer:issuer,expiry:expiry})})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(res){if(!res)throw new Error('save');var p2=el('pm-certpanel');if(p2)p2.innerHTML='';toast('Certificate saved');loadCerts(g);});
    }).catch(function(){var p2=el('pm-certpanel');if(p2)p2.innerHTML='<div class="cert-empty">Could not save right now. Please try again.</div>';});
  }
  function certDelete(id,g){
    window.SignalAuth.token().then(function(tk){
      if(!tk)return;
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/certificate/remove',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({id:id,gtin:g})})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(){toast('Certificate removed');loadCerts(g);});
    }).catch(function(){toast('Could not remove.');});
  }


  
  
  
  var BRAND={logo:'',use_logo:false,filename:''};
  var BRAND_MIME=['image/png','image/svg+xml','image/jpeg','image/webp'];
  var BRAND_MAX=512*1024;
  function renderBranding(m){
    m.innerHTML='<div class="main-h"><h2>Branding</h2></div>'+
      '<div class="pp-intro">Put your own logo on the packs you send to '+(batteryWords()?'customers and partners':'retailers and shoppers')+'. By default they carry the ActivateDigital logo. Upload yours, see exactly how it looks, then switch it on. You can switch back any time. Your public “Verified by ActivateDigital” passport page always keeps the ActivateDigital mark.</div>'+
      '<div id="brwrap"><div class="ad-wait">'+SPIN+'</div></div>';
    window.SignalAuth.token().then(function(tk){
      if(!tk){var w=el('brwrap');if(w)w.innerHTML='<div class="cr-empty">Sign in to set your branding.</div>';return;}
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/brand',{headers:{Authorization:'Bearer '+tk}})
        .then(function(r){return r.ok?r.json():{brand:{}};})
        .then(function(d){BRAND=(d&&d.brand)||{logo:'',use_logo:false,filename:''};brandPanel();});
    }).catch(function(){var w=el('brwrap');if(w)w.innerHTML='<div class="cr-empty">Could not load your branding right now.</div>';});
  }
  function brandPanel(){
    var w=el('brwrap'); if(!w)return;
    var has=!!BRAND.logo, on=!!BRAND.use_logo;
    var status=!has?'Using the ActivateDigital logo on your downloads.':(on?'Your logo is on your downloads now.':'Your logo is uploaded. Switch it on below to use it.');
    var h='';
    
    h+='<div class="br-card"><div class="br-status"><span class="br-dot '+(on?'live':'')+'"></span><b>'+esc(status)+'</b></div>';
    if(has){h+='<label class="br-tog"><input type="checkbox" id="brToggle"'+(on?' checked':'')+'><span>Use my logo on downloads</span></label>';}
    h+='</div>';
    
    h+='<div class="sec-h" style="margin-top:22px"><h3>Your logo</h3></div>';
    h+='<div class="br-drop"><input type="file" id="brFile" accept="image/png,image/svg+xml,image/jpeg,image/webp"><label for="brFile" class="br-dropL">'+(has?'Replace your logo':'Choose a logo file')+'</label><div class="br-crit">PNG or SVG with a transparent background looks best (JPEG and WebP also work). Landscape or square, at least ~200px wide, under 512&nbsp;KB. We fit it neatly into the pack header so it never stretches or overflows.</div><div id="brErr" class="br-err"></div></div>';
    if(has){h+='<div style="margin-top:8px"><button class="pm-mini danger" id="brRemove">Remove my logo</button></div>';}
    
    h+='<div class="sec-h" style="margin-top:24px"><h3>Preview</h3><span class="cnt">how a consumer pack header will look</span></div>';
    h+='<div class="br-prev" id="brPrev">'+brandPreviewInner(has?BRAND.logo:'')+'</div>';
    w.innerHTML=h;
    var f=el('brFile'); if(f)f.onchange=function(){if(f.files&&f.files[0])brandUpload(f.files[0]);};
    var t=el('brToggle'); if(t)t.onchange=function(){brandToggle(t.checked);};
    var rm=el('brRemove'); if(rm)rm.onclick=function(){brandRemove();};
  }
  function brandPreviewInner(logo){
    var mark=logo?('<img src="'+logo+'" alt="Your logo" class="br-plogo">')
                 :('<span class="br-psig">'+ICON.brand+'<b>ActivateDigital</b></span>');
    var ey=logo?'Consumer Pack':'ActivateDigital · Consumer Pack';
    return '<div class="br-hero"><div class="br-hlogo">'+mark+'</div><div class="br-hey">'+ey+'</div><div class="br-hname">'+(batteryWords()?'Home storage battery, 5 kWh':'Rosemary &amp; Sea Salt Crackers')+'</div><div class="br-hbrand">'+(batteryWords()?'Your brand · 5 kWh':'Field &amp; Flint · 150g')+'</div></div>';
  }
  function brandUpload(file){
    var err=el('brErr'); if(err)err.textContent='';
    if(BRAND_MIME.indexOf(file.type)<0){if(err)err.textContent='Please choose a PNG or SVG (JPEG or WebP also work).';return;}
    if(file.size>BRAND_MAX){if(err)err.textContent='That file is over 512 KB. Please choose a smaller one.';return;}
    var rd=new FileReader();
    rd.onload=function(){
      var dataUrl=String(rd.result||''); var b64=dataUrl.split(',')[1]||'';
      
      var pv=el('brPrev'); if(pv)pv.innerHTML=brandPreviewInner(dataUrl);
      
      
      brandRasterise(dataUrl,function(pngB64){
        window.SignalAuth.token().then(function(tk){
          if(!tk){if(err)err.textContent='Please sign in again.';return;}
          var payload={content_base64:b64,media_type:file.type,filename:file.name||''};
          if(pngB64)payload.png_base64=pngB64;
          return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/brand/logo',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify(payload)})
            .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});})
            .then(function(res){
              if(!res.ok||!res.j||res.j.ok===false){if(err)err.textContent=(res.j&&res.j.error)||'Could not save that logo.';return;}
              BRAND=res.j.brand||BRAND;toast('Logo uploaded. Switch it on to use it.');brandPanel();
            });
        }).catch(function(){if(err)err.textContent='Could not save that logo right now.';});
      });
    };
    rd.readAsDataURL(file);
  }
  
  
  
  function brandRasterise(dataUrl,cb){
    try{
      var img=new Image();
      img.onload=function(){
        try{
          var w=img.naturalWidth||img.width||256, h=img.naturalHeight||img.height||256;
          if(!w||!h){w=256;h=256;}
          var scale=Math.min(1,512/Math.max(w,h)); 
          var cw=Math.max(1,Math.round(w*scale)), ch=Math.max(1,Math.round(h*scale));
          var cv=document.createElement('canvas'); cv.width=cw; cv.height=ch;
          var ctx=cv.getContext('2d'); ctx.clearRect(0,0,cw,ch); ctx.drawImage(img,0,0,cw,ch);
          var png=cv.toDataURL('image/png'); cb((png.split(',')[1])||'');
        }catch(e){cb('');}
      };
      img.onerror=function(){cb('');};
      img.src=dataUrl;
    }catch(e){cb('');}
  }
  function brandToggle(on){
    window.SignalAuth.token().then(function(tk){
      if(!tk)return;
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/brand/toggle',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({on:!!on})})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(res){if(res&&res.brand)BRAND=res.brand;toast(on?'Your logo is on your downloads':'Back to the ActivateDigital logo');brandPanel();});
    }).catch(function(){toast('Could not change that right now.');brandPanel();});
  }
  function brandRemove(){
    window.SignalAuth.token().then(function(tk){
      if(!tk)return;
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/brand/remove',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({})})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(res){BRAND=(res&&res.brand)||{logo:'',use_logo:false,filename:''};toast('Logo removed');brandPanel();});
    }).catch(function(){toast('Could not remove right now.');});
  }


  
  
  var IMP_MAX=10*1024*1024;
  var IMP_WAIT=null;
  function renderImports(m){
    m.innerHTML='<div class="main-h"><h2>Import</h2></div>'+
      '<div class="pp-intro">Add many products at once from a spreadsheet. Drop in a CSV or Excel and ActivateDigital reads it, maps the columns and adds the products to your account. Each upload is kept as one record, stamped with who added it and when. Passports and packs still build on demand, so a big upload is instant and never clutters your products.</div>'+
      '<div class="imp-drop" id="imp-drop"><input type="file" id="imp-file" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">'+
        '<div class="imp-dropinner">'+ICON.upload+'<label for="imp-file" class="imp-dropL">Choose a spreadsheet</label><span class="imp-or">or drag it here</span></div>'+
        '<div class="imp-hint">CSV or Excel with a header row. Include a <b>GTIN / barcode</b> column; we map the rest: '+(batteryWords()?'name, brand, serial, chemistry, capacity, voltage, category':'name, brand, net content, ingredients, materials, origin, category')+' and more. Rows without a barcode are flagged, not lost. Up to 2,000 rows per file.</div>'+
        '<div id="imp-err" class="br-err"></div>'+
      '</div>'+
      '<div class="imp-cloud" id="imp-cloud"><span class="imp-cloud-l">Or import from</span></div>'+
      '<div class="imp-hint imp-cloud-hint">CSV or Excel files from Google Drive, SharePoint or OneDrive. Save a Google Sheet as Excel first. Connect them once in Integrations and they stay connected.</div>'+
      '<div id="imp-result"></div>'+
      '<div class="sec-h" style="margin-top:26px"><h3>Recent imports</h3><span class="cnt">every upload, with its chain of custody</span></div>'+
      '<div id="imp-list"><div class="ad-wait">'+SPIN+'</div></div>';
    var f=el('imp-file'); if(f)f.onchange=function(){if(f.files&&f.files[0])impUpload(f.files[0]);};
    var cloud=el('imp-cloud');
    if(cloud&&window.SignalCloudAttach)SignalCloudAttach.mount(cloud,{accept:IMP_CLOUD,onFile:function(x){impUpload(impCloudFile(x));}});
    var dz=el('imp-drop');
    if(dz){
      dz.addEventListener('dragover',function(e){e.preventDefault();dz.classList.add('hot');});
      dz.addEventListener('dragleave',function(){dz.classList.remove('hot');});
      dz.addEventListener('drop',function(e){e.preventDefault();dz.classList.remove('hot');
        if(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0])impUpload(e.dataTransfer.files[0]);});
    }
    loadImports();
    if(IMP_WAIT)impRetryDraw();
  }
   
  function impRefused(state){
    return '<div class="cr-empty" style="margin-top:14px">'+esc(GATE_TIP[state]||'Spreadsheet import is not switched on for this account yet.')+
      ' Textiles and batteries can be added now: choose <b>{Activate} Passport</b>, pick the category and upload the same file there.'+
      '<div style="margin-top:12px"><button type="button" class="pm-fullbtn" data-go-upload="textiles">Upload textiles</button></div></div>';
  }
  function impValid(file){
    var n=(file.name||'').toLowerCase();
    var okName=/\.(csv|xlsx)$/.test(n);
    if(!okName){return 'Please choose a CSV or Excel (.xlsx) file.';}
    if(file.size>IMP_MAX){return 'That file is over 10 MB. Please upload a smaller file.';}
    return '';
  }
  function impRetryDelay(value){
    if(value==null||!String(value).trim())return null;
    var raw=String(value).trim(),seconds=/^\d+$/.test(raw)?Number(raw):(Date.parse(raw)-Date.now())/1000;
    if(!Number.isFinite(seconds))return null;
    seconds=Math.max(0,Math.ceil(seconds));
    return Number.isSafeInteger(Date.now()+seconds*1000)?seconds:null;
  }
  function impRetryDraw(){
    var w=IMP_WAIT;if(!w)return;
    var seconds=w.until==null?null:Math.max(0,Math.ceil((w.until-Date.now())/1000));
    var waiting=seconds!=null&&seconds>0,input=el('imp-file'),host=el('imp-result');
    if(input)input.disabled=waiting;
    if(!waiting&&w.timer){clearInterval(w.timer);w.timer=null;}
    if(!host)return;
    var message=seconds==null?'Please wait before trying again.':waiting?'Try again in '+seconds+' seconds.':'You can try again.';
    host.innerHTML='<div class="cr-empty" style="margin-top:14px"><b>Too many uploads.</b> '+
      esc(w.file.name||'Your file')+' has not been imported. '+message+
      '<div style="margin-top:12px"><button type="button" class="pm-fullbtn" id="imp-retry"'+
      (waiting?' disabled':'')+'>'+(waiting?'Try again in '+seconds+' seconds':'Try again')+'</button></div></div>';
    el('imp-retry').onclick=function(){
      if(IMP_WAIT!==w||(w.until!=null&&Date.now()<w.until))return;
      clearInterval(w.timer);IMP_WAIT=null;if(input)input.disabled=false;impUpload(w.file);
    };
  }
  function impRateWait(file,header){
    if(IMP_WAIT)clearInterval(IMP_WAIT.timer);
    var seconds=impRetryDelay(header);
    IMP_WAIT={file:file,until:seconds==null?null:Date.now()+seconds*1000,timer:null};
    impRetryDraw();
    if(seconds>0)IMP_WAIT.timer=setInterval(impRetryDraw,1000);
  }
  function impUpload(file){
    if(IMP_WAIT&&IMP_WAIT.until!=null&&Date.now()<IMP_WAIT.until){impRetryDraw();return;}
    if(IMP_WAIT){clearInterval(IMP_WAIT.timer);IMP_WAIT=null;}
    var input=el('imp-file');if(input)input.disabled=false;
    var err=el('imp-err'); if(err)err.textContent='';
    var bad=impValid(file); if(bad){if(err)err.textContent=bad;return;}
    var res=el('imp-result');
    if(res)res.innerHTML='<div class="ev-done" style="margin-top:14px">'+SPIN+' Reading '+esc(file.name)+' and adding your products&hellip;</div>';
    var rd=new FileReader();
    rd.onload=function(){
      var b64=String(rd.result||'').split(',')[1]||'';
      var media=file.type||(/\.xlsx$/i.test(file.name)?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'text/csv');
      window.SignalAuth.token().then(function(tk){
        if(!tk){if(res)res.innerHTML='<div class="cr-empty">Please sign in again.</div>';return;}
        return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/import',{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({filename:file.name||'',media_type:media,content_base64:b64})})
          .then(function(r){
            if(r.status===429){impRateWait(file,r.headers&&r.headers.get('Retry-After'));return null;}
            return r.json().then(function(j){return {ok:r.ok,j:j};});
          })
          .then(function(out){
            if(!out)return;
            if(out.j&&out.j.access_status){if(res)res.innerHTML=impRefused(out.j.access_status);return;}
            if(!out.ok||!out.j||out.j.ok===false){if(res)res.innerHTML='<div class="cr-empty" style="margin-top:14px">'+esc((out.j&&out.j.error)||'That import could not be completed.')+'</div>';return;}
            var summary=out.j.summary||{},changed=(summary.created||0)+(summary.updated||0);
            if(res)res.innerHTML=impResultHTML(summary,file.name);
            toast(changed?'Import complete':'No products imported');
            refreshProductsSilent();
            loadImports();
          });
      }).catch(function(){if(res)res.innerHTML='<div class="cr-empty" style="margin-top:14px">Could not complete that import right now. Please try again.</div>';});
    };
    rd.readAsDataURL(file);
  }
  var IMP_CLOUD={types:['.csv','.xlsx'],mimes:'text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',single:true};
  function impCloudFile(x){
    var raw=atob(x.content||''),bytes=new Uint8Array(raw.length);
    for(var i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    return new File([bytes],x.filename||'spreadsheet',{type:x.media_type||''});
  }
  function impChip(n,label,cls){return n?('<span class="imp-chip '+cls+'">'+n+' '+esc(label)+'</span>'):'';}
  function impResultHTML(s,fname){
    var created=s.created||0,updated=s.updated||0,need=s.needs_attention||0,dup=s.duplicates_in_file||0;
    var chips=impChip(created,'added','ok')+impChip(updated,'updated','info')+impChip(need,'need a barcode','warn')+impChip(dup,'duplicate'+(dup===1?'':'s'),'mut');
    var unmapped=(s.unmapped_columns||[]);
    var extra=unmapped.length?'<div class="imp-note">Kept but not mapped to a standard field: '+esc(unmapped.slice(0,6).join(', '))+(unmapped.length>6?'…':'')+'.</div>':'';
    var changed=created+updated;
    var note=changed?(changed+' product'+(changed===1?'':'s')+' are in your account now. Open any one to build its passport or a retail pack live.')
      :'No products were added or updated. Review the import details below.';
    return '<div class="imp-res"><div class="imp-resh">'+(changed?ICON.tick:'')+'<b>'+esc(fname||'Spreadsheet')+'</b> '+(changed?'processed':'read')+'</div>'+
      '<div class="imp-chips">'+(chips||'<span class="imp-chip mut">nothing to add</span>')+'</div>'+
      '<div class="imp-note">'+note+'</div>'+extra+'</div>';
  }
  function loadImports(){
    var host=el('imp-list'); if(!host)return;
    window.SignalAuth.token().then(function(tk){
      if(!tk){host.innerHTML='<div class="cr-empty">Sign in to see your imports.</div>';return;}
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/imports',{headers:{Authorization:'Bearer '+tk}})
        .then(function(r){return r.ok?r.json():{imports:[]};})
        .then(function(d){var h2=el('imp-list');if(!h2)return;var list=(d&&d.imports)||[];
          if(!list.length){h2.innerHTML='<div class="cr-empty">No imports yet. Drop a spreadsheet above to add your first batch.</div>';return;}
          h2.innerHTML=list.map(impRowHTML).join('');
          Array.prototype.forEach.call(h2.querySelectorAll('.imp-row'),function(row){row.addEventListener('click',function(){impDetail(row.getAttribute('data-id'));});});
        });
    }).catch(function(){var h2=el('imp-list');if(h2)h2.innerHTML='<div class="cr-empty">Could not load your imports right now.</div>';});
  }
  function impRowHTML(e){
    var s=e.summary||{};
    var created=s.created||0,updated=s.updated||0,need=s.needs_attention||0;
    var who=(e.actor&&(e.actor.company||e.actor.email))||'';
    var chips=impChip(created,'added','ok')+impChip(updated,'updated','info')+impChip(need,'need a barcode','warn');
    return '<div class="imp-row" data-id="'+esc(e.id)+'"><div class="imp-ricon">'+ICON.upload+'</div>'+
      '<div class="imp-rmeta"><b>'+esc(e.filename||'Spreadsheet')+'</b>'+
        '<span>'+esc(actAgo(e.at))+(who?' · '+esc(who):'')+' · '+(e.item_count||0)+' rows</span></div>'+
      '<div class="imp-chips">'+(chips||'')+'</div>'+ICON.ext+'</div>'+
      '<div class="imp-detail" id="impd-'+esc(e.id)+'"></div>';
  }
  function impDetail(id){
    var host=el('impd-'+id); if(!host)return;
    if(host.getAttribute('data-open')==='1'){host.innerHTML='';host.setAttribute('data-open','0');return;}
    host.setAttribute('data-open','1');
    host.innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';
    window.SignalAuth.token().then(function(tk){
      if(!tk)return;
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/import?id='+encodeURIComponent(id),{headers:{Authorization:'Bearer '+tk}})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(d){var h=el('impd-'+id);if(!h)return;var rec=d&&d.import;if(!rec){h.innerHTML='<div class="cr-empty">Could not load this import.</div>';return;}
          var items=rec.items||[];var shown=items.slice(0,120);
          var rows=shown.map(function(it){var st=it.status||'ready';var cls=st==='ready'?'ok':(st==='duplicate'?'mut':'warn');var lab=st==='ready'?'added':(st==='needs_attention'?'no barcode':st);
            return '<div class="imp-mrow"><span class="imp-mg">'+esc(it.gtin||'-')+'</span><span class="imp-chip '+cls+'">'+esc(lab)+'</span></div>';}).join('');
          var more=items.length>shown.length?('<div class="imp-note">+ '+(items.length-shown.length)+' more rows</div>'):'';
          h.innerHTML='<div class="imp-man">'+rows+'</div>'+more;
        });
    }).catch(function(){var h=el('impd-'+id);if(h)h.innerHTML='<div class="cr-empty">Could not load this import.</div>';});
  }
  function refreshProductsSilent(){
    if(!window.SignalAuth)return;
    var owner=UID;
    window.SignalAuth.token().then(function(t){
      if(!t)return;
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/products',{headers:{Authorization:'Bearer '+t}})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(d){var mine=(d&&d.products)||[];return firstTextileRows().then(function(tx){return showcaseProducts().concat(mine,tx);});})
        .then(function(list){if(owner!==UID)return;PRODUCTS=list;repaint();mergeBatteries(false,null,function(){return owner===UID;});});
    }).catch(function(){});
  }


  
  var REQG=null;
  function reqKeyMember(k){var b=String(k||'').replace(/^general\./,'');return EV_SAVE_MAP[k]||EV_SAVE_MAP[b]||b;}
  function reqHTML(spec,g){
    if(!spec||!spec.groups||!spec.groups.length)return '<div class="cr-empty">No requirements available for this product yet.</div>';
    var h='<div class="rq-intro">What this product needs to be ready. Add a value inline, or attach a document and ActivateDigital reads it and fills what it can.</div>';
    h+='<div style="margin-bottom:6px"><button class="pm-fullbtn" data-reqattach="1">Attach a document</button></div><div id="req-evpanel"></div>';
    spec.groups.forEach(function(gr){
      if(!gr.fields||!gr.fields.length)return;
      h+='<div class="rq-grp">'+esc(gr.title||'Details')+'</div>';
      gr.fields.forEach(function(f){
        var key=f.key||f.canonical_key||f.id||f.label||'', st=f.status||'';
        var pill=(st==='met')?'<span class="rq-pill met">Have it</span>':(st==='gap'?'<span class="rq-pill gap">Needed</span>':'<span class="rq-pill">'+esc(st||'ok')+'</span>');
        h+='<div class="rq-f" data-fkey="'+esc(key)+'"><div class="rq-top"><span class="rq-lab">'+esc(f.label||key)+'</span>'+pill+'</div>';
        if(st==='gap'){ if(f.gap&&(f.gap.why||f.gap.where))h+='<div class="rq-why"><b>Missing.</b> '+esc(f.gap.why||'')+(f.gap.where?(' <b>From</b> '+esc(f.gap.where)+'.'):'')+'</div>'; h+='<div class="rq-acts"><button class="pm-mini" data-reqadd="'+esc(key)+'">Add</button></div>'; }
        else { var v=cellVal(f); if(v)h+='<div class="rq-why">'+esc(v)+'</div>'; }
        h+='</div>';
      });
    });
    return h;
  }
  function loadReq(g){var b=el('rqBody');if(!b)return;(window.ADFetch||window.fetch)(SERVER_API+'/api/destination_spec?gtin='+encodeURIComponent(g)+'&dest=general').then(function(r){return r.ok?r.json():null;}).then(function(spec){var b=el('rqBody');if(b)b.innerHTML=reqHTML(spec,g);}).catch(function(){var b=el('rqBody');if(b)b.innerHTML='<div class="cr-empty">Could not load requirements right now.</div>';});}
  function openReq(g){var m=el('hubReq');if(!m)return;REQG=g;var prod=findProd(g);el('rqTitle').textContent=((prod&&prod.name)||'Product')+' · Requirements';el('rqBody').innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';loadReq(g);}
  function closeReq(){var m=el('hubReq');if(!m)return;m.classList.add('hide');m.setAttribute('aria-hidden','true');if(el('hubModal').classList.contains('hide')&&el('hubProd').classList.contains('hide')&&el('hubPass').classList.contains('hide')&&el('hubRetail').classList.contains('hide')&&el('hubRadar').classList.contains('hide')&&el('hubAdd').classList.contains('hide'))document.documentElement.style.overflow='';}
  function reqStartAdd(key){
    var row=document.querySelector('.rq-f[data-fkey="'+key+'"]'); if(!row||row.querySelector('.rq-editrow'))return;
    var box=document.createElement('div'); box.className='rq-editrow';
    box.innerHTML='<input id="rqin" placeholder="Enter value"><button class="pm-fullbtn" id="rqsave">Save</button>';
    row.appendChild(box); el('rqin').focus();
    el('rqsave').onclick=function(){var v=(el('rqin').value||'').trim(); if(!v){toast('Enter a value');return;} var fld={}; fld[reqKeyMember(key)]=v; var g=REQG; (window.ADFetch||window.fetch)(SERVER_API+'/api/member',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gtin:g,fields:fld})}).then(function(){dropProd(g);logActivity('member','Added a value',g);toast('Saved');loadReq(g);}).catch(function(){toast('Could not save.');});};
  }
  function reqEvOpen(g){var host=el('req-evpanel');if(!host)return;host.innerHTML='<div class="ev-box"><label class="ev-lab" for="rev-file">Upload a document or photo; ActivateDigital reads it, then you confirm before anything saves.</label><input type="file" id="rev-file" accept="image/*,.pdf,.png,.jpg,.jpeg,.webp"><div id="rev-out"></div></div>';var f=el('rev-file');if(f)f.onchange=function(){if(f.files&&f.files[0])reqEvExtract(f.files[0],g);};}
  function reqEvExtract(file,g){var out=el('rev-out');if(!out)return;out.innerHTML='<div class="ev-done">'+SPIN+' Reading '+esc(file.name)+'&hellip;</div>';var rd=new FileReader();rd.onload=function(){var b64=String(rd.result||'').split(',')[1]||'';var media=file.type||'image/jpeg';EVLAST={g:g,b64:b64,name:file.name||'',media:media};(window.ADFetch||window.fetch)(SERVER_API+'/api/extract',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({filename:file.name||'',media_type:media,content_base64:b64})}).then(function(r){if(r.status===503)throw new Error('vision-off');return r.ok?r.json():null;}).then(function(res){if(!res||!res.fields||!Object.keys(res.fields).length){out.innerHTML='<div class="cr-empty">ActivateDigital could not read fields from that document.</div>';return;}var rows=Object.keys(res.fields).map(function(k){var cell=res.fields[k]||{};var val=cellVal(cell)||'';var conf=(cell.confidence==null)?null:cell.confidence;var low=(conf!=null&&conf<0.7);return '<div class="ev-frow'+(low?' warn':'')+'"><span class="ev-fk">'+esc(evLabel(k))+'</span><input class="ev-fv" data-k="'+esc(k)+'" value="'+esc(val)+'"><span class="ev-conf '+(low?'chk':'hi')+'">'+(low?'Check':'Found')+'</span></div>';}).join('');out.innerHTML='<div class="ev-rev"><div class="ev-h">ActivateDigital read '+esc(file.name)+' and found these</div>'+rows+'<div class="ev-acts"><button class="pm-fullbtn" id="rev-save">Confirm and save</button><button class="pm-mini" id="rev-cancel">Cancel</button></div></div>';el('rev-save').onclick=function(){reqEvCommit(g);};el('rev-cancel').onclick=function(){var p=el('req-evpanel');if(p)p.innerHTML='';};}).catch(function(e){out.innerHTML='<div class="cr-empty">'+((e&&e.message==='vision-off')?'Document reading is not switched on yet.':'Could not read that document.')+'</div>';});};rd.readAsDataURL(file);}
  function reqEvCommit(g){var fields={},n=0;Array.prototype.forEach.call(document.querySelectorAll('#req-evpanel .ev-fv'),function(inp){var k=inp.getAttribute('data-k');var v=String(inp.value||'').trim();if(v){fields[EV_SAVE_MAP[k]||k]=v;n++;}});if(!n){var p=el('req-evpanel');if(p)p.innerHTML='';return;}var p=el('req-evpanel');if(p)p.innerHTML='<div class="ev-done">'+SPIN+' Saving&hellip;</div>';if(EVLAST&&EVLAST.g===g){try{(window.ADFetch||window.fetch)(SERVER_API+'/api/evidence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gtin:g,type:'document',filename:EVLAST.name,content_base64:EVLAST.b64})}).catch(function(){});}catch(e){}}(window.ADFetch||window.fetch)(SERVER_API+'/api/member',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({gtin:g,fields:fields})}).then(function(r){return r.ok?r.json():null;}).then(function(){dropProd(g);logActivity('evidence','Filed a document to close a gap',g);toast('Saved');loadReq(g);}).catch(function(){var p=el('req-evpanel');if(p)p.innerHTML='<div class="cr-empty">Could not save right now.</div>';});}


   
  var CB_JOIN=function(n){return '/about?topic='+encodeURIComponent(n)+'#contact';};
  var CB_GS1='https://www.gs1uk.org/about-us/membership/get-a-barcode';

   
  function cbIdentity(p){
    var c=[p.identifier,p.batteryGtin].concat(p.codes||[]);
    if(!/^TX-|^BAT-/i.test(String(p.gtin||''))&&/^\d+$/.test(String(p.gtin||'')))c.push(p.gtin);
    for(var i=0;i<c.length;i++){
      var d=String(c[i]==null?'':c[i]).replace(/\s/g,'');
      if(/^\d+$/.test(d)&&[8,12,13,14].indexOf(d.length)>=0){
        var ok=gtinValid(d);
        return {has:true,valid:!!ok,g14:ok?('00000000000000'+d).slice(-14):'',raw:d};
      }
    }
    return {has:false,valid:false,g14:'',raw:''};
  }
  function cbRec(p){
    var r=passReadiness(RECORDS[p.gtin])||{},id=cbIdentity(p);
    var live=!!r.published,est=typeof r.established==='number'?r.established:null;
    var of=typeof r.of==='number'?r.of:null;
    return {p:p,id:id,live:live,known:!!passReadiness(RECORDS[p.gtin]),
      pct:typeof r.percent==='number'?r.percent:null,est:est,of:of,
      open:typeof r.open==='number'?r.open:null,
      need:typeof r.needs_you==='number'?r.needs_you:null,
      appr:typeof r.approvable==='number'?r.approvable:null,
      state:live?'live':(r.complete?'ready':(smartHas('approve',p)?'approve':(smartHas('answer',p)?'answer':'unread')))};
  }
  var CB_NC='<span class="cb-nc">Not yet connected</span>';

  function cbModel(){
    var all=roomProducts().filter(function(p){return !isDemo(p.gtin);});
    var recs=all.map(cbRec);
    var tx=TXCOUNTS,held=recs.filter(function(r){return r.p.textile;}).length;
    var other=recs.filter(function(r){return !r.p.textile;}).length;
    var m={recs:recs,n:all.length,samples:roomProducts().length-all.length};
     
    var ot=ownTotal();m.total=ot!==''?ot:(tx?other+(tx.all||0):all.length);
    m.partial=!!tx&&m.total>m.n;
    function cnt(id,key){var n=recs.filter(function(r){return r.state===id&&!(tx&&r.p.textile);}).length;
      return tx?n+(tx[key]||0):n;}
    m.live=cnt('live','live');m.approve=cnt('approve','to_approve');
    m.answer=cnt('answer','needs_you');m.ready=cnt('ready','approved');
    m.gtin=recs.filter(function(r){return r.id.has;}).length;
    m.valid=recs.filter(function(r){return r.id.valid;}).length;
    m.badcheck=recs.filter(function(r){return r.id.has&&!r.id.valid;});
    m.none=recs.filter(function(r){return !r.id.has;});
    m.linked=recs.filter(function(r){return r.live&&r.id.valid;});
    var rd=recs.filter(function(r){return r.est!=null&&r.of;});
    m.est=rd.reduce(function(a,r){return a+r.est;},0);m.of=rd.reduce(function(a,r){return a+r.of;},0);
    m.rdN=rd.length;
    return m;
  }

  function cbWorkHTML(m){
    function tile(name,stage,state,body,acts){
      return '<section class="roi-card roi-c3 cb-tile"><header><b>'+name+'</b><em class="cb-stage">'+stage+'</em></header>'+
        '<div class="cb-note"><span class="cb-state">'+state+'</span>'+body+'</div><div class="cb-acts">'+acts+'</div></section>';
    }
    var links=m.linked.slice(0,4).map(function(r){
      return '<a class="cb-pack" href="'+esc(liveHref(r.p)||('https://dppcode.org/01/'+r.id.g14))+'" target="_blank" rel="noopener">'+esc(r.p.name||'Passport')+' ↗</a>';}).join('');
    var h='<div class="ph-bar2"><h3>Put it to work</h3><span class="roi-sub">the same record, connected to what it is for</span></div><div class="roi-grid">';
    h+='<section class="roi-card roi-c3 cb-tile"><header><button type="button" class="pm-mini" data-cb-go="protect">'+adb('Activate&Track')+'</button></header></section>';
    if(!batteryOnlyAccount())h+=tile(adb('Activate&Measure'),'Beta','Not yet connected',
        'No sales, EPOS or passport scan data supplied, so no result is shown. Scans from the resolver: '+CB_NC+'.',
        '<a class="pm-mini is-primary" href="'+CB_JOIN('Activate&Measure beta')+'">Connect</a>'+
        '<button type="button" class="pm-mini" data-cb-go="activity">Sample data</button>');
    h+=tile('Partner hub','Closed beta',m.linked.length?m.linked.length+' GS1 passport link'+(m.linked.length===1?'':'s')+(m.partial?' (loaded products)':''):(m.partial?'No GS1 passport links among loaded products':'No GS1 passport links yet'),
        m.linked.length?'<div class="cb-packs">'+links+(m.linked.length>4?'<span class="ct">+'+(m.linked.length-4)+' more</span>':'')+'</div>'
          :'This list shows live passports with valid GTINs.',
        '<a class="pm-mini is-primary" href="'+CB_JOIN('Partner hub closed beta')+'">Connect</a>');
    h+=tile('Lifecycle','Closed beta','Not yet connected',
        'No repair, resale or recall events recorded against these identities.',
        '<a class="pm-mini is-primary" href="'+CB_JOIN('Lifecycle closed beta')+'">Connect</a>');
    return h+'</div>';
  }

   
  var CB_TIME='all', CB_GUIDE={publish:5,approve:10,answer:15,check:5,gtin:10};
  function cbMoves(m){
    var moves=[];
    function add(kind,r,eyebrow,title,next,href){
      moves.push({kind:kind,mins:CB_GUIDE[kind],eyebrow:eyebrow,title:title,name:r?r.p.name||'Unnamed product':'',open:r&&!href?r.p.gtin:'',href:href||'',next:next});
    }
    var by=function(state){return m.recs.filter(function(r){return r.state===state;});};
    by('ready').forEach(function(r){add('publish',r,'Ready to publish','Publish this passport','Opens the passport at its publish step.');});
    by('approve').sort(function(a,b){return (b.appr||0)-(a.appr||0);}).forEach(function(r){
      add('approve',r,'Ready for your check','Check '+(r.appr?r.appr+' value'+(r.appr===1?'':'s'):'the values')+' already worked out','Opens the passport with each value, its source and Approve beside it.');});
    by('answer').sort(function(a,b){return (b.need||0)-(a.need||0);}).forEach(function(r){
      add('answer',r,'Publication blocked','Answer '+(r.need?r.need+' question'+(r.need===1?'':'s'):'what is missing'),'Opens the passport at the first question that needs you.');});
    m.badcheck.forEach(function(r){add('check',r,'Identifier problem','Fix a GTIN that fails its check digit','Opens the passport so you can correct '+r.id.raw+'.');});
    if(m.none.length)add('gtin',null,'No GS1 Digital Link · '+m.none.length+' product'+(m.none.length===1?'':'s'),'Get GTINs for products that have none',
      'Opens GS1 UK in a new tab. A GTIN gives the passport a GS1 Digital Link and a code to print.',CB_GS1);
    return moves;
  }
  function cbPlan(moves){
    if(CB_TIME==='all')return moves;
    var left=+CB_TIME,plan=[];
    moves.forEach(function(x){if(x.mins<=left){plan.push(x);left-=x.mins;}});
    return plan;
  }
  function cbStat(list,value,of,label,act){
    var pct=of?Math.round(100*value/of):null;
    return '<section class="na-stat na-click" data-cb-list="'+list+'" role="button" tabindex="0"><div class="na-num">'+value+(of!=null?'<small> of '+of+'</small>':'')+'</div>'+
      '<p>'+(pct!=null?'<b>'+pct+'%</b> ':'')+esc(label)+'</p>'+act+'</section>';
  }
  function cbActHTML(m){
    var moves=cbMoves(m),plan=cbPlan(moves),n=m.n,loaded=m.partial?' loaded':'';
    var first=function(kind){return moves.filter(function(x){return x.kind===kind;})[0];};
    var go=function(x,label){return !x?'':x.href?'<a class="na-go" href="'+x.href+'" target="_blank" rel="noopener">'+label+' ↗</a>'
      :'<button type="button" class="na-go" data-cb-open="'+esc(x.open)+'">'+label+' →</button>';};
    var push=first('publish')||first('approve')||first('answer');
    var h='<div class="na-stats">'+
      cbStat('live',m.live,m.total,'published'+(m.partial?' ('+n+' loaded so far)':''),go(push,first('publish')?'Publish the next one':'Work on the next one'))+
      cbStat('linked',m.linked.length,m.live,'of live passports have a GS1 Digital Link',go(first('gtin'),'Get a GTIN from GS1 UK'))+
      cbStat('nogtin',m.none.length,n,'of'+loaded+' products have no GTIN',go(first('gtin'),'Get a GTIN from GS1 UK')||'<span class="na-ok">Every product has one</span>')+'</div>';
    h+='<div class="na-bar"><h3>Your next moves</h3><div class="na-time" role="group" aria-label="Time you have"><span>I have</span>'+
      [['all','All work'],['30','30 minutes'],['60','An hour']].map(function(o){
        return '<button type="button" data-cb-time="'+o[0]+'" aria-pressed="'+(CB_TIME===o[0])+'">'+o[1]+'</button>';}).join('')+'</div></div>';
    if(CB_TIME!=='all')h+='<p class="na-plan">'+(plan.length?'A plan for '+(CB_TIME==='30'?'30 minutes':'an hour')+': '+plan.length+' move'+(plan.length===1?'':'s')+', about '+
      plan.reduce(function(a,x){return a+x.mins;},0)+' minutes. The minutes are a rough guide, not measured times.':'Nothing fits this time. Choose All work.')+'</p>';
    var good=[],line=function(list,text){return '<li>'+(list?'<button type="button" class="na-line" data-cb-list="'+list+'">'+text+' →</button>':text)+'</li>';};
    if(m.live)good.push(line('live','<b>'+m.live+'</b> passport'+(m.live===1?' is':'s are')+' live on dppcode.org'));
    if(m.ready)good.push(line('ready','<b>'+m.ready+'</b> approved and waiting only for you to publish'));
    if(m.gtin&&!m.badcheck.length)good.push(line('','Every GTIN you have passes its check digit'));
    if(m.of)good.push(line('',Math.round(100*m.est/m.of)+'% of attributes are established across '+m.rdN+' product'+(m.rdN===1?'':'s')));
    var shown=plan.slice(0,CB_TIME==='all'?12:plan.length);
    h+='<div class="na-cols"><div class="na-moves">'+(shown.length?shown.map(function(x){
        return '<section class="na-move na-click" '+(x.open?'data-cb-open="'+esc(x.open)+'"':'data-cb-list="nogtin"')+' role="button" tabindex="0"><p class="na-eyebrow">'+esc(x.eyebrow)+' · about '+x.mins+' min</p><h4>'+esc(x.title)+'</h4>'+
          (x.name?'<p class="na-name">'+esc(x.name)+'</p>':'')+'<p class="na-next">'+esc(x.next)+'</p>'+go(x,x.kind==='gtin'?'Get a GTIN from GS1 UK':x.kind==='publish'?'Publish':x.kind==='approve'?'Review the evidence':'Open')+'</section>';
      }).join(''):'<section class="na-move"><h4>Nothing needs you right now</h4><p class="na-next">Every product loaded is live or waiting on something outside this page.</p></section>')+
      (plan.length>shown.length?'<p class="na-more">+'+(plan.length-shown.length)+' more. They move up as you clear these.</p>':'')+'</div>'+
      '<aside class="na-side"><section class="na-move"><p class="na-eyebrow">Going well</p>'+(good.length?'<ul>'+good.join('')+'</ul>':'<p class="na-next">Nothing to report yet.</p>')+'</section>'+
      '<section class="na-move"><p class="na-eyebrow">Holding you back</p><ul>'+
      [['answer',m.answer,'product'+(m.answer===1?' waits':'s wait')+' on your answers'],['approve',m.approve,'product'+(m.approve===1?' waits':'s wait')+' on your check'],['nogtin',m.none.length,'product'+(m.none.length===1?' has':'s have')+' no GTIN'],['badgtin',m.badcheck.length,'GTIN'+(m.badcheck.length===1?' fails':'s fail')+' the check digit']]
        .filter(function(x){return x[1];}).map(function(x){return line(x[0],'<b>'+x[1]+'</b> '+x[2]);}).join('')+'</ul></section></aside></div>';
    return h;
  }

  function cbHTML(){
    var m=cbModel();
    if(!m.n)return '<div class="ph-bar2"><h3>Nothing to connect yet</h3></div>'+emptyAll();
    return cbActHTML(m)+cbWorkHTML(m)+
      '<p class="ph-note">'+(m.partial?'Showing '+m.n+' of '+m.total+' products; the rest are loading and this page updates when they arrive. ':'')+
      (m.samples?m.samples+' sample item'+(m.samples===1?'':'s')+' left out of every count. ':'')+
      'Read from your account’s stored summary. Nothing here is estimated except the minutes.</p>';
  }

  function renderPortfolio(m){
    var mounted=m.querySelector('#cbRoot');
    function bodyHTML(){return LOADED?cbHTML():'<div class="ad-wait">'+spin('Loading your products',true)+'</div>';}
    function paint(){
      if(!mounted||mounted.parentNode!==m)return;
      var b=mounted.querySelector('#cbBody'),html=bodyHTML();
      if(b&&b._readinessHTML!==html){b.innerHTML=html;b._readinessHTML=html;}
    }
    if(!mounted){
    m.innerHTML='<div class="roi ph" id="cbRoot">'+
      '<div class="ph-head"><div><h2>'+W2('portfolio','Passport Readiness')+'</h2>'+
        '<p>Your business, the work that matters and the next move.</p></div>'+
        '<div class="roi-acts"><span class="ph-live"><span class="roi-live"></span><span id="phRead">your account, live</span></span>'+
        '<button type="button" class="ph-re" id="phRe">Re-read</button>'+
        '<button type="button" class="ph-re" id="phSnap">Save snapshot</button></div></div>'+
      '<div id="cbBody"></div></div>';
    mounted=m.querySelector('#cbRoot');
    var re=el('phRe');if(re)re.addEventListener('click',function(){
      re.disabled=true;(window.SignalTextiles&&SignalTextiles.firstPage?SignalTextiles.firstPage(25).then(function(pg){
        if(pg&&!pg.full)TXCOUNTS=pg.counts;}):Promise.resolve()).catch(function(){}).then(function(){re.disabled=false;paint();});});
     
    var sn=el('phSnap');if(sn)sn.addEventListener('click',function(){
      if(sn.disabled||!window.SignalAuth)return;sn.disabled=true;
      SignalAuth.token().then(function(t){if(!t)return null;
        return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/analytics/snapshot',{method:'POST',
          headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:'{}'});})
        .then(function(r){toast(r&&r.ok?'Snapshot saved.':'Could not save the snapshot. Please try again.');},
              function(){toast('Could not save the snapshot. Please try again.');})
        .then(function(){sn.disabled=false;});});
    var root=el('cbRoot');
    root.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('na-click')){e.preventDefault();e.target.click();}});
    root.addEventListener('click',function(e){
      var o=e.target.closest('[data-cb-open]');if(o){openProductModal(o.getAttribute('data-cb-open'));return;}
      var w=e.target.closest('[data-cb-time]');if(w){CB_TIME=w.getAttribute('data-cb-time');paint();return;}
      if(e.target.closest('a'))return;
      var hit=e.target.closest('[data-cb-open],[data-cb-list]');
      if(hit&&hit.hasAttribute('data-cb-list')){ROOMF={kind:'all',id:null,status:hit.getAttribute('data-cb-list')};ROOMQ='';VIEW={type:'dashboard',id:null};renderSide();renderMain();try{window.scrollTo(0,0);}catch(_){}return;}
      var g=e.target.closest('[data-cb-go]');if(g){VIEW={type:g.getAttribute('data-cb-go'),id:null};renderSide();renderMain();}
    });
    }
    paint();
    if(!LOADED)return;
     
    Promise.all(roomProducts().filter(function(p){return !isDemo(p.gtin)&&(p.textile||isBatteryRow(p.gtin));}).map(function(p){
      return fetchProduct(p.gtin).catch(function(){});})).then(paint);
  }

  
  function fmtItem(g,fmt,label){return '<a class="dlm" href="'+SERVER_API+'/api/package/download?gtin='+encodeURIComponent(g)+'&dest=general&format='+fmt+'" title="Downloads '+label+'">'+label+'</a>';}
  function emailPack(g){var prod=findProd(g);var nm=(prod&&prod.name)||'product';var url=SERVER_API+'/api/package/download?gtin='+encodeURIComponent(g)+'&dest=general&format=pdf';var subj='Retail submission pack: '+nm;var body='Hi,\n\nHere is the retail submission pack for '+nm+' (GTIN '+g+').\n\nDownload it here: '+url+'\n\nSent from ActivateDigital.';window.location.href='mailto:?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);}

  
  function _byId(arr,id){for(var i=0;i<arr.length;i++)if(arr[i]&&arr[i].id===id)return arr[i];return null;}
  var ICON_BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
  var ICON_SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v14"/></svg>';
  function renderProduct(m,g){
    var prod=null;for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].gtin===g){prod=PRODUCTS[i];break;}
    var nm=(prod&&prod.name)||'Product';var brand=(prod&&prod.brand)||'';
    m.innerHTML='<div class="view-in"><div class="crumb"><a id="pbBack" role="button" tabindex="0">'+ICON_BACK+'Products</a><span class="sep">/</span><span class="cur">'+esc(nm)+'</span></div>'+
      '<div class="prod-head"><span class="pini lg">'+esc(pini(prod||{name:nm}))+'</span><div class="ph-meta"><h1>'+esc(nm)+'</h1><span>'+(brand?esc(brand)+' &middot; ':'')+keyShown(prod,g)+'</span></div>'+
        '<button class="out ph-share" id="pbShare" title="Copy the passport link">'+ICON_SHARE+'Share</button></div>'+
      '<div id="pInline"><div class="ad-wait">'+SPIN+'</div></div></div>';
    var back=el('pbBack');if(back){back.onclick=function(){VIEW={type:'all',id:null};Q='';renderSide();renderMain();};back.onkeydown=function(e){if(e.key==='Enter'||e.key===' ')back.onclick();};}
    var sh=el('pbShare');if(sh)sh.onclick=function(){var url=SERVER_API+'/api/passport_page?gtin='+encodeURIComponent(g);try{navigator.clipboard.writeText(url);}catch(e){}toast('Passport link copied');};
    if((window.SignalTextiles&&SignalTextiles.isTextile(g))){SignalTextiles.detail('product',g,el('pInline'));return;}
    if(isBatteryRow(g)){SignalBatteries.detail('product',g,el('pInline'));return;}
    fetchProduct(g).then(function(d){var host=el('pInline');if(!host||VIEW.type!=='product'||VIEW.id!==g)return;host.innerHTML=productDetailHTML(d,prod,g);loadCerts(g);}).catch(function(){var host=el('pInline');if(host)host.innerHTML='<div class="pm-note" style="padding:20px">Could not load this product right now. Please try again.</div>';});
  }
  function openProductModal(g){ openDetail('product',g); }
  function openProductModalLegacy(g){
    var m=el('hubProd');if(!m)return;
    var prod=null;for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].gtin===g){prod=PRODUCTS[i];break;}
    el('pmTitle').textContent=(prod&&prod.name)||'Product';
    el('pmBody').innerHTML='<div class=\"ad-wait\">'+SPIN+'</div>';
    m.classList.remove('hide');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
    fetchProduct(g).then(function(d){
      el('pmBody').innerHTML=productDetailHTML(d,prod,g);
      loadCerts(g);
    }).catch(function(){el('pmBody').innerHTML='<div class="pm-note" style="padding:20px">Could not load this product right now. Please try again.</div>';});
  }
  function closeProd(){var m=el('hubProd');if(!m)return;m.classList.add('hide');m.setAttribute('aria-hidden','true');if(el('hubModal').classList.contains('hide'))document.documentElement.style.overflow='';}
  
  
  function capCard(icon,name,state,sub,dataAttr,go,tone){
    return '<button type="button" class="pd-cap'+(tone?' '+tone:'')+'" '+dataAttr+'>'+
      '<span class="pd-cap-ic">'+icon+'</span>'+
      '<span class="pd-cap-main"><b>'+esc(name)+((name==='Retail Readiness'||name==='Consumer Pack')?' <i class="pd-cap-pv">Preview</i>':'')+'</b><span class="pd-cap-state">'+esc(state)+'</span><span class="pd-cap-sub">'+esc(sub)+'</span></span>'+
      '<span class="pd-cap-go">'+esc(go)+'</span>'+
    '</button>';
  }
  function productDetailHTML(d,prod,g){
    if(!d||!d.products)return '<div class="pm-note" style="padding:20px">No detail available yet.</div>';
    var arr=d.products;
    var pass=_byId(arr,'passport'),rm=_byId(arr,'retail_match'),reg=_byId(arr,'regulatory');
    var pr=(pass&&pass.readiness)||{};
    var pct=(typeof pr.percent==='number')?pr.percent:null;
    var present=(pr.present||[]).length, missing=(pr.missing||[]);
    
    
    var h='';
    
    h+='<div class="pm-manage"><button class="pm-mini" data-rename="'+g+'">Rename</button><button class="pm-mini danger" data-remove="'+g+'">Remove</button></div>';
    
    
    
    if(missing.length){
      h+='<div class="pd-sec"><h3>Passport: needs attention</h3></div>';
      h+='<div class="pd-work"><div class="pd-work-h"><div class="t"><b>'+missing.length+' passport field'+(missing.length===1?'':'s')+' still needed</b><span>Complete these core fields to finish this product’s passport. Retail, compliance and consumer are tracked separately below.</span></div><button class="pm-fullbtn" data-req="'+g+'">Finish passport</button></div>';
      h+='<ul class="pm-miss">';missing.forEach(function(mm){var lab=(mm&&(mm.label||mm.path))||(typeof mm==='string'?mm:'')||'';h+='<li><span class="mdot"></span><span class="mlab">'+esc(lab)+'</span><button class="pm-mini" data-req="'+g+'" title="Add this to your record">Add</button></li>';});h+='</ul></div>';
    } else {
      h+='<div class="pd-sec"><h3>Passport</h3></div>';
      h+='<div class="pd-allclear"><span class="pd-ok">'+ICON.tick+'</span><div class="t"><b>Passport core fields complete</b><span>All core passport fields are present. Retail, compliance and consumer are tracked separately below.</span></div></div>';
    }
    h+='<div id="pm-evpanel"></div>';
    
    h+='<div class="pd-sec"><h3>ActivateDigital capabilities</h3></div><div class="pd-caps">';
    var passState=(pct!==null)?(pr.complete?'Complete':pct+'% complete'):'Not built yet';
    var passSub=(pct!==null)?(present+' of '+(present+missing.length)+' core fields'):'Digital Product Passport';
    h+=capCard(ICON.pass,'Passport',passState,passSub,'data-passport="'+g+'"','Open',(pr.complete?'ok':''));
    if(rm&&rm.readiness&&typeof rm.readiness.percent==='number'){
      var rc=rm.readiness.counts||{};
      h+=capCard(ICON.retail,'Retail Readiness',rm.readiness.percent+'% ready',(rc.of?('ready for '+(rc.ready||0)+' of '+rc.of+' retailers'):'across your retailers'),'data-retail="'+g+'"','Open','');
    } else {
      h+=capCard(ICON.retail,'Retail Readiness','Not assessed','Match against your retailers','data-retail="'+g+'"','Open','');
    }
    var _al=(reg&&reg.readiness&&reg.readiness.alerts)||0, _ap=(reg&&reg.readiness&&reg.readiness.applies)||0;
    h+=capCard(ICON.radar,'Compliance',(_al?_al+' alert'+(_al===1?'':'s'):'No alerts'),(_ap?_ap+' regulations in force':'Rules watched for this product'),'data-radar="'+g+'"',(_al?'Review':'Open'),(_al?'attn':'ok'));
    h+=capCard(ICON.consumer,'Consumer Pack','Shopper pack','Available claims & trust signals','data-modal="'+SERVER_API+'/api/consumer_pack?gtin='+g+'" data-title="Consumer pack · '+esc((prod&&prod.name)||'')+'"','Open','');
    h+='</div>';
    
    h+='<div class="pd-sec"><h3>Outputs</h3></div><div class="pd-outs">';
    h+='<div class="pm-out"><span class="ot">Benchmark</span><a class="oa" href="'+SERVER_API+'/api/benchmark?gtin='+g+'" data-modal="'+SERVER_API+'/api/benchmark?gtin='+g+'" data-title="Benchmark · '+esc((prod&&prod.name)||'')+'">'+ICON.view+'Open</a></div>';
    h+='<div class="pm-out"><span class="ot">Barcode kit</span><a class="oa" href="'+SERVER_API+'/api/barcode_kit?gtin='+g+'" title="Downloads a file">'+ICON.dl+'Download</a></div>';
    h+='</div>';
    h+='<div class="dlwrap"><button class="pm-fullbtn" data-dl="'+g+'">Download &#9662;</button><div class="dlmenu hide" id="dlmenu-'+g+'">'+fmtItem(g,'pdf','PDF')+fmtItem(g,'docx','Word')+fmtItem(g,'xlsx','Excel')+fmtItem(g,'csv','CSV')+'<a class="dlm" href="'+SERVER_API+'/api/passport_page?gtin='+encodeURIComponent(g)+'" target="_blank" rel="noopener">Passport page</a><a class="dlm mail" data-email="'+g+'">Email a copy</a></div></div>';
    
    h+='<div class="pd-sec"><h3>Product record</h3></div>';
    h+='<div class="pd-rec-h"><b>Certificates</b><button class="pm-mini" data-certadd="'+g+'">Add certificate</button></div><div id="pm-certpanel"></div><div id="pm-certs"><div style="padding:8px 0">'+SPIN+'</div></div>';
    var _sus=(pass&&pass.body&&pass.body.product&&pass.body.product.sustainability)||null;
    if(_sus){var _sr='';Object.keys(_sus).forEach(function(k){var f=_sus[k];if(f&&typeof f==='object'&&f.visibility&&!/public/.test(f.visibility))return;var vv=cellVal(f);if(vv==null||vv==='')return;_sr+='<div class="pm-out"><span class="ot">'+esc((k.charAt(0).toUpperCase()+k.slice(1)).replace(/_/g,' '))+'</span><span style="font-size:12.5px;color:var(--ink-soft)">'+esc(vv)+tierChip(f&&f.tier)+'</span></div>';});if(_sr)h+='<div class="pd-rec-h" style="margin-top:18px"><b>Sustainability</b></div>'+_sr;}
    h+='<div class="pd-rec-h" style="margin-top:18px"><b>Digital Link</b></div><div class="pm-dl">https://id.gs1.org/01/'+esc(g)+'</div>';
    h+='<div class="pm-note">Each capability opens its own workspace above. Readiness and missing fields are read live from your product record.</div>';
    return h;
  }

  
   
  function SignalSampleReset(){
    demoRestoreAll();
    try{loadProducts();}catch(e){}
    try{toast('Showcase passports restored');}catch(e){}
    return false;
  }
  try{window.SignalSampleReset=SignalSampleReset;}catch(e){}
  var PENDING_GTIN='';
   
  function bareBattery(g){
    if(!g||findProd(g)||!window.SignalBatteries)return g;
    var b=findProd('BT-'+encodeURIComponent(g));
    return b?b.gtin:g;
  }
  function openPending(){
    if(!PENDING_GTIN)return;
    var g=bareBattery(PENDING_GTIN); PENDING_GTIN='';
    try{openProductModal(g);}catch(e){}
  }
   
   
   
  var SHOWCASE_FILES=['/assets/showcase-live.json'];
  var SHOWCASE=null;
  function loadShowcase(){
    if(SHOWCASE)return Promise.resolve(SHOWCASE);
    return Promise.all(SHOWCASE_FILES.map(function(u){
      return fetch(u,{cache:'no-cache'})
        .then(function(r){return r.ok?r.json():null;})
        .catch(function(){return null;});
    })).then(function(cats){
      var out={products:[],rules:{}};
      cats.forEach(function(c){
        if(!c)return;
        (c.products||[]).forEach(function(p){
          if(!p.category)p.category=c.category||'';
          out.products.push(p);
        });
         
        (c.claim_rules||[]).forEach(function(r){ if(r&&r.id)out.rules[r.id]=r; });
      });
      SHOWCASE=out; return SHOWCASE;
    });
  }
  function claimRule(id){ return (SHOWCASE&&SHOWCASE.rules&&SHOWCASE.rules[id])||null; }
   
  var CATNAME=null;
  function catName(v){
    var k=(v||'').toLowerCase().trim(); if(!k)return '';
    if(!CATNAME&&CATS&&CATS.categories){
      CATNAME={};
      CATS.categories.forEach(function(c){
        if(!c||!c.slug||!c.name)return;
        CATNAME[c.slug]=c.name;
        CATNAME[c.slug.replace(/ies$/,'y').replace(/s$/,'')]=c.name;
      });
    }
    if(!CATNAME)return '';
    return CATNAME[k]||CATNAME[k+'s']||'';
  }
  function ctag(p){
    var n=catName(p&&p.category);
    return (n?'<span class="ctag">'+esc(n)+'</span>':'')+newTag(p&&p.gtin);
  }
   
  function productTime(p){var t=Date.parse((p&&p.at)||'');return isNaN(t)?-1:t;}
  function orderProducts(){
    PRODUCTS=PRODUCTS.map(function(p,i){return [p,i];}).sort(function(a,b){
      return productTime(b[0])-productTime(a[0])||a[1]-b[1];
    }).map(function(r){return r[0];});
  }
   
  var SEEN=null;
  function seenKey(){return 'ad.seen.'+(UID||'anon');}
  function sessionBaseline(){
    var held=null;
    try{held=sessionStorage.getItem(seenKey());}catch(e){held=null;}
    if(held){try{SEEN=JSON.parse(held);}catch(e){SEEN=null;}}
    if(SEEN)return;
    SEEN=PRODUCTS.map(function(p){return p.gtin;});
    try{sessionStorage.setItem(seenKey(),JSON.stringify(SEEN));}catch(e){}
  }
  function newTag(g){return (SEEN&&g&&SEEN.indexOf(g)<0)?'<span class="newtag">New</span>':'';}
   
   
   
   
   var SECTIONS=[['dashboard',null,'Products'],['bin',null,'Bin'],['packs',null,'Product Packs'],['upgrade',null,'Upgrade'],['portfolio',null,'Passport Readiness'],['imports',null,'Imports'],['activity',null,'Measurement'],['protect',null,'Tracking'],['labels',null,'Label Printer'],['branding',null,'Branding'],['integrations',null,'Integrations'],['apikeys',null,'API Keys'],['webhooks',null,'Webhooks'],['apidocs',null,'API Docs']]; 
  var SEC_WANT_KEY='ad-sec-want', SEC_WANT=null;
  function sectionOpen(v){
    var f=String(v||'').toLowerCase().replace(/[^a-z0-9-]/g,'');
    if(f==='component-service')return f;
    for(var i=0;i<SECTIONS.length;i++){if(SECTIONS[i][0]===f)return SECTIONS[i][0];}
    return null;
  }
  var CAT_WANT_KEY='ad-cat-want', CAT_WANT=null, ADD_WANT_KEY='ad-add-want';
  function catOpen(v){
    var f=String(v||'').toLowerCase().replace(/[^a-z0-9-]/g,'');
    var cs=(CATS&&CATS.categories)||[];
    for(var i=0;i<cs.length;i++){if(cs[i].slug===f&&cs[i].tier==='live')return cs[i].slug;}
    return null;
  }
  var CATS=null;
  function loadCategories(){
    if(CATS)return Promise.resolve(CATS);
    return fetch('/assets/product-categories.json',{cache:'no-cache'})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){CATS=d||{categories:[]};return CATS;})
      .catch(function(){CATS={categories:[]};return CATS;});
  }
  function demoDismissed(){ return (STATE&&STATE.demos_hidden)||[]; }
  function demoHide(id){
    var h=demoDismissed(); if(h.indexOf(id)<0)h.push(id);
    STATE.demos_hidden=h; saveState();
  }
  function demoRestoreAll(){ STATE.demos_hidden=[]; saveState(); }
  function showcaseRecord(g){
    var a=(SHOWCASE&&SHOWCASE.products)||[];
    for(var i=0;i<a.length;i++)if(a[i].id===g)return a[i];
    return null;
  }
  function showcaseProducts(){
    var hid=demoDismissed();
    return ((SHOWCASE&&SHOWCASE.products)||[])
      .filter(function(p){return hid.indexOf(p.id)<0;})
      .map(function(p){
        return {gtin:p.id,name:p.name||'',brand:p.brand||'',demo:true,
                category:p.category||'',at:''};
      });
  }
  function isDemo(g){ return !!showcaseRecord(g); }
  function keyLabel(g){ return ((window.SignalTextiles&&SignalTextiles.isTextile(g))||isBatteryRow(g))?'':(isDemo(g)?'Showcase ID ':'GTIN '); }
   
  function keyShown(p,g,bare){g=g||(p&&p.gtin)||'';return p&&p.identifier?esc(p.identifier):(bare?'':keyLabel(g))+esc(g);}

   
  var PVCLS={"SYSTEM":"pv-sys","EVIDENCE":"pv-ev","DERIVED":"pv-dv",
             "DEMO_INPUT":"pv-demo","EVIDENCE+DEMO":"pv-mix",
             "EVIDENCE+DERIVED":"pv-evdv","EVIDENCE_THIRD_PARTY_ID":"pv-ev3",
             "DERIVED_PARTIAL":"pv-dv","MODELLED_AT_BUILD":"pv-model",
             "MODELLED_DEMO_INPUT":"pv-model","POLICY_NA":"pv-na",
             "PROVISIONAL_ROUTE":"pv-route",
             "REAL":"pv-ev","REAL_PARTIAL":"pv-part",
             "CURRENT_COMPLIANCE_EVIDENCE":"pv-current",
             "BLANK_FUTURE_DPP":"pv-blank","BLANK_NOT_ESTABLISHED":"pv-blank",
             "NOT_APPLICABLE_EVIDENCED":"pv-na"};
  var PVTIP={"SYSTEM":"Issued by the workspace. Not a claim about the product.",
             "EVIDENCE":"Read from a named public document.",
             "DERIVED":"Worked out from evidence already on this record.",
             "DEMO_INPUT":"Supplied by an operator for the showcase. Not evidence.",
             "EVIDENCE+DEMO":"Part evidence, part operator-supplied. Not wholly evidence.",
             "EVIDENCE+DERIVED":"Read from evidence, then worked out.",
             "EVIDENCE_THIRD_PARTY_ID":"Exact variant identifier from a retailer or product feed, not the brand page.",
             "DERIVED_PARTIAL":"An ActivateDigital candidate classification. Merchant-reviewable, not a customs ruling.",
             "MODELLED_AT_BUILD":"Output of a governed model, with its method pinned. Modelled is never measured.",
             "MODELLED_DEMO_INPUT":"No governed model for this field in this category yet. Nothing is asserted in its place.",
             "POLICY_NA":"A finished not-applicable decision under the policy layer. A complete answer.",
             "PROVISIONAL_ROUTE":"An evidenced practical route, not a governed score.",
             "REAL":"An exact value from a named public source.",
             "REAL_PARTIAL":"Part of this legal field is established. The rest is named, not guessed.",
             "CURRENT_COMPLIANCE_EVIDENCE":"Real compliance evidence that exists today. Not yet the statement the new Regulation asks for.",
             "BLANK_FUTURE_DPP":"Blank on purpose. This value only exists once the manufacturer creates the passport.",
             "BLANK_NOT_ESTABLISHED":"Blank on purpose. No public value was established for this exact product.",
             "NOT_APPLICABLE_EVIDENCED":"Not applicable, and a source says so. A complete answer, not an absence."};
  function demoReview(id){var s=(STATE&&STATE.demo_review)||{};return s[id]||{};}
  function demoReviewSet(id,n,patch){
    var s=(STATE.demo_review=STATE.demo_review||{}),r=(s[id]=s[id]||{}),e=(r[n]=r[n]||{});
    for(var k in patch)if(Object.prototype.hasOwnProperty.call(patch,k))e[k]=patch[k];
    saveState();
  }
  function demoField(rec,f){
    var e=demoReview(rec.id)[f.n]||{},ed=(typeof e.value==='string');
    return {n:f.n,attribute:f.attribute,value:ed?e.value:f.value,
      source_class:ed?'DEMO_INPUT':f.source_class,
      operator_supplied:ed?true:!!f.operator_supplied,
      note:ed?'Edited in this workspace. Operator-supplied, not evidence.':(f.note||''),
       
      sources:ed?[]:(f.sources||[]),
      corroborating:ed?[]:(f.corroborating||[]),
      method:ed?null:(f.method||null),
      policy:ed?'':(f.policy||''),
      provisional:ed?false:!!f.provisional,
       
      blank:ed?false:!!f.blank,
      blank_reason:ed?'':(f.blank_reason||''),
      not_established:ed?[]:(f.not_established||[]),
      current_only:ed?false:!!f.current_evidence_only,
      not_applicable:ed?false:!!f.not_applicable,
      legal_group:f.legal_group||'',
      approved:!!e.approved,edited:ed};
  }
  function demoByN(rec,n){
    for(var i=0;i<rec.fields.length;i++)if(rec.fields[i].n===n)return demoField(rec,rec.fields[i]);
    return null;
  }
  function pvChip(cls){
    return '<span class="pv '+(PVCLS[cls]||'pv-demo')+'" data-tip="'+esc(PVTIP[cls]||'')+'">'+esc(cls)+'</span>';
  }
  function demoHead(rec,suffix){
    return '<div class="pa-head"><div class="pa-name">'+esc(rec.name||'')+
      ' <span class="dm-tag">Demo</span></div><div class="pa-brand">'+esc(rec.brand||'')+
      (rec.brand?' &middot; ':'')+'Showcase ID '+esc(rec.id)+'</div>'+(suffix||'')+'</div>';
  }
  function demoBanner(rec){
    return '<div class="dm-banner">'+esc(rec.banner||'')+'</div>';
  }
  function demoOpLine(v){
    if(v.operator_supplied)return '<span class="dm-op">Operator-supplied'+
      (v.note?' &middot; '+esc(v.note):'')+'</span>';
     
    if(v.method)return '<span class="dm-model">Modelled'+(v.note?' &middot; '+esc(v.note):'')+'</span>';
    if(v.policy)return '<span class="dm-na">'+esc(v.policy.replace(/_/g,' '))+
      (v.note?' &middot; '+esc(v.note):'')+'</span>';
    if(v.provisional)return '<span class="dm-route">Route, not a score'+
      (v.note?' &middot; '+esc(v.note):'')+'</span>';
    if(v.not_applicable)return '<span class="dm-na">Not applicable, evidenced'+
      (v.note?' &middot; '+esc(v.note):'')+'</span>';
     
    if(v.current_only)return '<span class="dm-current">Current compliance evidence, not a '+
      'future passport declaration'+(v.note?' &middot; '+esc(v.note):'')+'</span>';
    return v.note?'<span class="dm-why">'+esc(v.note)+'</span>':'';
  }
  function demoMethodLine(v){
    if(!v.method)return '';
    var m=v.method,bits=[];
    bits.push(m.exists?'Model present':'No model implemented');
    if(m.implementation)bits.push(esc(m.implementation));
    if(m.method)bits.push('method '+esc(m.method));
    bits.push('version '+(m.version?esc(m.version):'not stamped by the engine'));
    bits.push(m.ran?(m.produced_a_value?'ran, returned a value':'ran, returned nothing')
                   :'nothing to run');
    return '<span class="dm-meth">'+bits.join(' &middot; ')+'</span>';
  }
  function demoSrcLine(v){
    if(!(v.sources||[]).length)return '';
    return '<span class="dm-srcs">'+v.sources.map(function(x){
      return '<a class="dm-src" href="'+esc(x.url)+'" target="_blank" rel="noopener nofollow" '+
        'data-tip="'+esc(x.title||'')+'">'+esc(x.title||x.url)+'</a>';}).join('')+'</span>';
  }
  function demoCorroLine(v){
    if(!(v.corroborating||[]).length)return '';
    return '<span class="dm-corro"><b>Corroborating, not adopted:</b>'+
      v.corroborating.map(function(x){
        return '<span class="c">'+(x.url?('<a href="'+esc(x.url)+'" target="_blank" rel="noopener nofollow">'+
          esc(x.label)+'</a>'):esc(x.label))+': '+esc(x.value)+'</span>';}).join('')+'</span>';
  }
  function demoRowKind(v){
    if(v.blank)return ' is-blank';
    if(v.operator_supplied)return ' is-op';
    if(v.method)return ' is-model';
    if(v.not_applicable)return ' is-na';
    if(v.current_only)return ' is-current';
    if(v.policy)return ' is-na';
    if(v.provisional)return ' is-route';
    if((v.not_established||[]).length)return ' is-part';
    return '';
  }
   
  function demoBlankBody(v){
    return '<span class="dm-blank"><i></i>Left blank</span>'+
      (v.blank_reason?'<span class="dm-why">'+esc(v.blank_reason)+'</span>':'')+
      '<span class="dm-why">'+esc(v.note||'')+'</span>';
  }
  function demoPartLine(v){
    if(!(v.not_established||[]).length)return '';
    return '<span class="dm-part"><b>Not established</b>'+
      v.not_established.map(function(x){return '<span class="p">'+esc(x)+'</span>';}).join('')+
      '</span>';
  }
  function demoRowHTML(rec,f){
    var v=demoField(rec,f);
    return '<div class="pa-row dm-row'+demoRowKind(v)+(v.approved?' is-ok':'')+
      '" data-n="'+v.n+'"><span class="pa-k"><span class="dm-n">'+v.n+'</span>'+esc(v.attribute)+
      (v.legal_group&&v.legal_group!==v.attribute?'<span class="dm-lg">'+esc(v.legal_group)+'</span>':'')+
      '</span><span class="pa-v">'+
      (v.blank?demoBlankBody(v):('<span class="dm-val">'+esc(v.value)+'</span>'))+
      pvChip(v.source_class)+
      (v.blank?'':demoOpLine(v)+demoPartLine(v)+demoMethodLine(v)+demoSrcLine(v)+demoCorroLine(v))+
      '<span class="dm-acts">'+
      '<button type="button" class="pm-mini dm-ok'+(v.approved?' on':'')+'" data-dmok="'+v.n+'">'+
      (v.approved?'Approved':'Approve')+'</button>'+
      '<button type="button" class="pm-mini" data-dmedit="'+v.n+'">Edit</button></span></span></div>';
  }
   
  var CATSET={battery:{count:'mandatory fields',sec:'Battery mandatory fields'},
              textile:{count:'tracked fields',sec:'Textile tracked fields'},
              detergent:{count:'legal information groups',
                         sec:'Regulation (EU) 2026/405 Annex VI Part A'},
              toy:{count:'legal information groups',
                   sec:'Regulation (EU) 2025/2509 Annex VI Part I'}};
  function catSet(rec){ return CATSET[rec.category]||{count:'fields',sec:'Tracked fields'}; }
  function demoTally(rec){
    var t={ops:0,app:0,model:0,ev:0,na:0,route:0,blank:0,part:0,current:0};
    rec.fields.forEach(function(f){
      var v=demoField(rec,f);
      if(v.approved)t.app++;
      if(v.blank)t.blank++;
      else if(v.operator_supplied)t.ops++;
      else if(v.method)t.model++;
      else if(v.current_only)t.current++;
      else if(v.not_applicable||v.policy)t.na++;
      else if(v.provisional)t.route++;
      else { t.ev++; if((v.not_established||[]).length)t.part++; }
    });
    return t;
  }
  function demoTallyLine(t){
    var b=[];
    if(t.ev)b.push(t.ev+' from public evidence'+(t.part?' ('+t.part+' partly)':''));
    if(t.ops)b.push(t.ops+' operator-supplied');
    if(t.current)b.push(t.current+' current compliance evidence, not a passport declaration');
    if(t.model)b.push(t.model+' awaiting a governed model');
    if(t.na)b.push(t.na+' not applicable and evidenced');
    if(t.route)b.push(t.route+' an evidenced route rather than a score');
    if(t.blank)b.push(t.blank+' deliberately blank');
    return b.join(', ')+'. '+t.app+' approved.';
  }
   
  function demoLegend(rec){
    var seen=[],t=demoTally(rec);
    rec.fields.forEach(function(f){
      var c=demoField(rec,f).source_class;
      if(seen.indexOf(c)<0)seen.push(c);
    });
    return '<div class="pa-legend"><b>Where every value came from.</b> '+
      seen.map(function(c){return pvChip(c);}).join(' ')+
      '<span class="dm-tally">'+demoTallyLine(t)+'</span></div>';
  }
  function demoLegalHTML(rec){
    var lb=rec.legal_basis; if(!lb)return '';
    return '<div class="dm-legal"><b>'+esc(lb.regulation)+' '+esc(lb.annex)+'</b>'+
      '<span>'+lb.groups+' mandatory information groups, applying from '+esc(lb.applies_from)+
      '. '+esc(lb.note||'')+'</span>'+
      (lb.url?'<a class="dm-src" href="'+esc(lb.url)+'" target="_blank" rel="noopener nofollow">'+
        esc(lb.url)+'</a>':'')+'</div>';
  }
   
  function demoDisputeHTML(rec){
    var d=rec.coverage_dispute; if(!d)return '';
    var rows=Object.keys(d.differs_on||{}).map(function(k){
      return '<span class="r">'+esc(k.replace(/_/g,' '))+': the snapshot says '+
        d.differs_on[k][0]+', the tables give '+d.differs_on[k][1]+'</span>';}).join('');
    return '<div class="pa-sec">The specification disagrees with itself</div>'+
      '<div class="dm-conf"><b>Coverage snapshot against the per-row tables</b>'+rows+
      '<span class="h">'+esc(d.note||'')+'</span></div>';
  }
  function demoOptionalHTML(rec){
    var bs=rec.optional_evidence||[]; if(!bs.length)return '';
    var h='<div class="pa-sec">Beyond the mandatory groups</div>'+
      '<div class="pm-note">Optional evidence the record also holds. It sits below the '+
      'legal passport and is never counted as one of its groups.</div>';
    bs.forEach(function(b){
      h+='<div class="dm-opt"><b>'+esc(b.title)+'</b><ul>'+
        b.items.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
    });
    return h;
  }
  function demoConflictsHTML(rec){
    var cs=rec.conflicts||[];
    if(!cs.length)return '';
    var h='<div class="pa-sec">Evidence that disagrees</div>';
    cs.forEach(function(c){
      h+='<div class="dm-conf"><b>Field '+c.field+' &middot; '+esc(c.about)+'</b>'+
        c.readings.map(function(r){
          return '<span class="r">'+esc(r.source)+': '+esc(r.value)+'</span>';}).join('')+
        '<span class="h">'+esc(c.handling)+'</span></div>';
    });
    return h;
  }
   
  function ppSections(rec){
    var seen=[],by={},n=0,last='';
    rec.fields.forEach(function(f){
      var k=f.section||'';
      if(!k)return;
       
      if(k!==last&&seen.indexOf(k)>=0){n=-1;return;}
      if(!by[k]){by[k]=[];seen.push(k);}
      by[k].push(f); n++; last=k;
    });
    if(!seen.length||n!==rec.fields.length)return null;
    return seen.map(function(k){return {name:k,fields:by[k]};});
  }
   
  var PPGRPNOTE='ActivateDigital grouping, for reading. The numbered order is the record’s own.';
  function ppSecState(rec,fields){
    var app=0,blank=0,ed=0;
    fields.forEach(function(f){var v=demoField(rec,f);
      if(v.approved)app++; if(v.blank)blank++; if(v.edited&&!v.approved)ed++;});
    return {app:app,of:fields.length,blank:blank,edited:ed};
  }
  function ppSecHead(rec,sec,i){
    var st=ppSecState(rec,sec.fields),ns=sec.fields.map(function(f){return f.n;}).join(',');
    var note='';
    if(st.blank)note=st.blank+' deliberately blank';
    else if(st.edited)note=st.edited+' edited, not approved';
    else if(st.app===st.of)note='all approved';
    return '<div class="pp-sec"><h4>'+esc(sec.name)+'</h4>'+
      '<span class="pp-sec-n">'+st.app+' of '+st.of+' approved'+(note?' · '+note:'')+'</span>'+
      '<button type="button" class="pm-mini pp-secok" data-dmsec="'+esc(ns)+'">Approve all in this section</button>'+
      '</div>';
  }
  function ppBandShowcase(rec){
    var n=rec.fields.length,cs=catSet(rec);
    return '<div class="pp-band"><div class="pp-band-l">'+
      '<div class="pp-kick">Showcase passport</div>'+
      '<div class="pp-name">'+esc(rec.name||'')+' <span class="dm-tag">Demo</span></div>'+
      '<div class="pp-sub">'+esc(rec.brand||'')+(rec.brand&&rec.category?' · ':'')+
        esc(catName(rec.category)||rec.category||'')+'</div>'+
      '<div class="pp-ids">'+
        '<div><span>Showcase ID</span><b>'+esc(rec.id)+'</b></div>'+
        '<div><span>Completeness</span><b>'+n+' of '+n+' '+esc(cs.count)+'</b></div>'+
      '</div>'+
      '<div class="pp-noqr">A showcase record carries a demo identifier, so it has no GS1 '+
      'Digital Link and no scannable code.</div>'+
      '</div></div>';
  }
  function ppFootShowcase(rec){
    return '<div class="pp-foot"><span class="decl">Declared by the showcase, not by an '+
      'operator.</span> Built by Signal Analytics Ltd. Not provided, None and Not applicable '+
      'can be valid completed states, depending on the field. Deliberate blanks and figures '+
      'awaiting a governed model remain labelled and counted; they are not measured evidence.</div>';
  }
  function demoPassportHTML(rec){
    var t=demoTally(rec),n=rec.fields.length,secs=ppSections(rec);
    var h=ppBandShowcase(rec);
     
    h+='<div class="pp-pack pp-pack-off"><span class="pp-pack-ic" aria-hidden="true">▤</span>'+
      '<span class="pp-pack-tx"><b>Publishing is off for a showcase record</b>'+
      '<span>It carries a demo identifier rather than a GTIN, so it cannot reach the '+
      'passport namespace.</span></span></div>';
    h+=demoBanner(rec);
    if(rec.tracking_note)h+='<div class="dm-scope">'+esc(rec.tracking_note)+'</div>';
    h+=demoLegalHTML(rec);
    h+=demoLegend(rec);
    h+='<div class="pp-appr"><b>'+t.app+' of '+n+' '+esc(catSet(rec).count)+' approved.</b> '+
      'Approving is a statement about a value, so editing one clears its approval.'+
      '<button type="button" class="pm-mini pp-allok" data-dmall="1">Approve all</button></div>';
    if(secs){
      h+='<div class="pp-grpnote">'+esc(PPGRPNOTE)+'</div>';
      h+='<div class="pp-secs">'+secs.map(function(sec,i){
        return ppSecHead(rec,sec,i)+'<div class="pa-fields pp-rows">'+
          sec.fields.map(function(f){return demoRowHTML(rec,f);}).join('')+'</div>';
      }).join('')+'</div>';
    } else {
      h+='<div class="pa-sec">'+esc(catSet(rec).sec)+'</div><div class="pa-fields">'+
        rec.fields.map(function(f){return demoRowHTML(rec,f);}).join('')+'</div>';
    }
    h+=demoConflictsHTML(rec);
    h+=demoDisputeHTML(rec);
    h+=demoOptionalHTML(rec);
    var pack=rec.source_pack||null;
    if(pack&&pack.length){
      h+='<div class="pa-sec">Documents this record reads</div><div class="pa-fields">'+
        pack.map(function(u){
          return '<div class="pa-row"><span class="pa-k">'+esc(u.covers||'')+'</span>'+
            '<span class="pa-v"><a class="dm-src" href="'+esc(u.url)+
            '" target="_blank" rel="noopener nofollow">'+esc(u.url)+'</a></span></div>';}).join('')+'</div>';
    } else if((rec.sources||[]).length){
      h+='<div class="pa-sec">Documents this record reads</div><div class="pa-fields">'+
        rec.sources.map(function(u){
          return '<div class="pa-row"><span class="pa-v"><a class="dm-src" href="'+esc(u)+
            '" target="_blank" rel="noopener nofollow">'+esc(u)+'</a></span></div>';}).join('')+'</div>';
    }
    h+='<div class="pm-note">Publishing is off for a showcase record. It carries a demo identifier '+
      'rather than a GTIN, so it cannot reach the passport namespace.</div>';
    h+=ppFootShowcase(rec);
    return h;
  }

   
  function demoRetailEngineHTML(rec){
    var rp=rec.retail_pack,sm=rp.summary||{},rs=(rp.retailers||[]).slice();
    var h=demoHead(rec)+demoBanner(rec);
    h+='<div class="rt-sum">';
    if(sm.retailers_assessed!=null)h+='<div class="rt-chip">Assessed<b>'+sm.retailers_assessed+'</b></div>';
    if(sm.ready_now!=null)h+='<div class="rt-chip">Ready now<b>'+sm.ready_now+'</b></div>';
    if(sm.median_readiness!=null)h+='<div class="rt-chip">Median<b>'+sm.median_readiness+'%</b></div>';
    h+='</div>';
    h+='<div class="pm-note">'+esc(rp.note||'')+'</div>';
    rs.sort(function(a,b){return (b.readiness||0)-(a.readiness||0);});
    rs.forEach(function(r){
      var pc=(typeof r.readiness==='number')?r.readiness:0,c=r.counts||{};
      h+='<div class="rt-r"><div class="rt-rh"><span class="nm">'+esc(r.name||r.id||'')+
        (r.country?' <span style="color:var(--ink-subtle);font-weight:500">'+esc(r.country)+'</span>':'')+
        '</span><span class="pc">'+(r.vacuous?'&mdash;':pc+'%')+'</span></div>';
      h+='<div class="rt-bar"><span style="width:'+(r.vacuous?0:pc)+'%"></span></div>';
       
      h+=r.vacuous
        ? '<div class="dm-vac">Nothing automatically assessable for this retailer: '+
          (c.manual||0)+' manual process step'+((c.manual===1)?'':'s')+' and no checkable '+
          'requirement, so the engine\'s 100% is measured against zero.</div>'
        : '<div class="rt-counts">'+(c.met||0)+' met &middot; '+(c.missing||0)+' missing &middot; '+
          (c.manual||0)+' manual, out of '+(r.assessable||0)+' assessable</div>';
      if(r.gaps&&r.gaps.length){h+='<div class="rt-gaps">';
        r.gaps.slice(0,8).forEach(function(gp){
          var st=(gp.status||'').toLowerCase(),cls=st==='missing'?'miss':(st==='manual'?'manual':'');
          h+='<div class="rt-gap"><span class="gs '+cls+'">'+esc(gp.status||'gap')+'</span>'+
            '<span class="dm-rq">'+esc(gp.title||gp.canonical_key||'')+'</span></div>';});
        h+='</div>';}
      h+='</div>';
    });
    if((rp.unlock||[]).length){
      h+='<div class="pa-sec">Fix once, unlock several</div><div class="rt-unlock">';
      rp.unlock.slice(0,6).forEach(function(u){
        h+='<div class="u"><b>'+esc(u.title||u.canonical_key||'')+'</b> unlocks '+(u.count||0)+
          ' retailer'+((u.count===1)?'':'s')+'</div>';});
      h+='</div>';
    }
    return h;
  }
  function demoRetailHTML(rec){
    if((rec.retail_pack||{}).engine_run)return demoRetailEngineHTML(rec);
    var ds=((rec.retail_pack||{}).destinations)||[],met=0,tot=0,best=0;
    ds.forEach(function(d){met+=d.ready;tot+=d.total;var p=Math.round(d.ready*100/d.total);if(p>best)best=p;});
    var h=demoHead(rec)+demoBanner(rec);
    h+='<div class="rt-sum"><div class="rt-chip">Counterparties<b>'+ds.length+'</b></div>'+
      '<div class="rt-chip">Requirements held<b>'+met+' of '+tot+'</b></div>'+
      '<div class="rt-chip">Best<b>'+best+'%</b></div></div>';
    h+='<div class="pm-note">'+esc(RTNOTE[rec.category]||
      'Counterparties for this category, not grocery retailers.')+' Each block is the question '+
      'that party actually asks, answered only from this record. A requirement the record does '+
      'not hold is shown as a gap and left empty.</div>';
    ds.forEach(function(d){
      var pc=Math.round(d.ready*100/d.total);
      h+='<div class="rt-r"><div class="rt-rh"><span class="nm">'+esc(d.name)+'</span><span class="pc">'+pc+'%</span></div>'+
        '<div class="rt-bar"><span style="width:'+pc+'%"></span></div>'+
        '<div class="rt-counts">'+d.ready+' held &middot; '+(d.total-d.ready)+' missing</div>'+
        '<div class="dm-q">'+esc(d.question)+'</div><div class="rt-gaps">';
      (d.requirements||[]).forEach(function(r){
        var live=r.field?demoByN(rec,r.field):null;
        var ok=r.status==='ready'&&live&&!live.blank;
        var val=ok?live.value:(r.guidance||(live&&live.blank_reason)||'');
        h+='<div class="rt-gap"><span class="gs '+(ok?'':'miss')+'">'+(ok?'held':'gap')+'</span>'+
          '<span class="dm-rq"><b>'+esc(r.group)+'</b> &middot; '+esc(r.label)+
          '<span class="dm-rv">'+esc(val.length>180?val.slice(0,180)+'…':val)+'</span>'+
          (ok?pvChip(live.source_class)+(live.operator_supplied?'<span class="dm-op">Operator-supplied</span>':''):'')+
          '</span></div>';
      });
      h+='</div></div>';
    });
    return h;
  }
  var RTNOTE={battery:'Battery counterparties, not grocery retailers.',
              textile:'Clothing counterparties, not grocers and not battery parties.',
              toy:'Toy counterparties. The engine holds no toy retailer and no toy-safety '+
                  'requirement, so this set was written for the category.'};
  function demoConsumerHTML(rec){
    var cp=rec.consumer_pack||{},h=demoHead(rec)+demoBanner(rec);
    h+='<div class="pm-note">'+esc(CPNOTE[rec.category]||
      'The blocks are the questions this category puts to each reader, answered from this record only.')+'</div>';
    (cp.audiences||[]).forEach(function(a){
      h+='<div class="pa-sec">'+esc(a.title)+'</div><div class="pa-fields">';
      (a.items||[]).forEach(function(it){
        var v=demoByN(rec,it.field)||{value:it.value,source_class:it.source_class,
          operator_supplied:it.operator_supplied,note:'',attribute:it.label};
        h+='<div class="pa-row dm-row'+demoRowKind(v)+'"><span class="pa-k">'+
          '<span class="dm-n">'+it.field+'</span>'+esc(it.label)+'</span><span class="pa-v">'+
          (v.blank?demoBlankBody(v):esc(v.value))+pvChip(v.source_class)+
          (v.blank?'':demoOpLine(v)+demoPartLine(v))+'</span></div>';
      });
      h+='</div>';
    });
    if((cp.certifications||[]).length){
      h+='<div class="pa-sec">Conformity stated from this record</div><div class="pa-fields">';
      cp.certifications.forEach(function(c){
        var v=demoByN(rec,c.field)||{value:c.value,source_class:c.source_class,operator_supplied:false,note:''};
        h+='<div class="pa-row"><span class="pa-k"><span class="dm-n">'+c.field+'</span>'+esc(c.label)+
          '</span><span class="pa-v">'+esc(v.value)+pvChip(v.source_class)+demoOpLine(v)+'</span></div>';
      });
      h+='</div>';
    }
    h+=demoClaimsHTML(cp);
    return h;
  }
  var CPNOTE={
    battery:'Battery categories, not food ones. The three blocks are the questions the '+
      'Batteries Regulation puts to a buyer, an installer and an end-of-life operator, '+
      'answered from this record only.',
    textile:'Clothing categories, not food or battery ones. The three blocks are what a '+
      'shopper, the person keeping the garment in use and an end-of-life operator each '+
      'ask, answered from this record only.',
    detergent:'The three blocks are what a shopper, a safety reader and whoever answers '+
      'for the product each ask of the legal groups. A group that is blank stays blank '+
      'here too.',
    toy:'The three blocks are what a gift buyer, a safety reader and a conformity reader '+
      'each ask of the legal groups. A group that is blank stays blank here too.'};
  var CLAIMSTATE={statable:'dm-cs-ok','verify-then-state':'dm-cs-verify',
                  'verification-required':'dm-cs-need','category-context':'dm-cs-ctx',
                  opportunity:'dm-cs-ctx',assumption:'dm-cs-ctx'};
  var CLAIMSTATEWORD={statable:'can be stated','verify-then-state':'verify, then state',
                      'verification-required':'needs verification first',
                      'category-context':'category context',opportunity:'opportunity',
                      assumption:'assumption'};
   
  function demoClaimsHTML(cp){
    var cl=cp.claims;
    if(!cl||typeof cl!=='object'||!cl.rules)
      return '<div class="pa-sec">Claims</div><div class="cr-empty">'+esc(cp.claims_note||'')+'</div>';
    var h='';
     
    if((cl.withheld||[]).length){
      h+='<div class="pa-sec">Returned by the engine and withheld</div>'+
        '<div class="dm-conf"><b>'+cl.withheld.length+' claim'+(cl.withheld.length===1?'':'s')+
        ' not shown</b>'+cl.withheld.map(function(c){
          return '<span class="r">'+esc(c.claim||'')+': '+esc(c.basis||'')+'</span>';
        }).join('')+'<span class="h">'+esc(cl.withheld_reason||'')+'</span></div>';
    }
    h+='<div class="pa-sec">Claims already proven</div>';
    h+=(cl.proven||[]).length?('<div class="pa-fields">'+cl.proven.map(function(c){
        return '<div class="pa-row"><span class="pa-k">'+esc(c.family||'')+'</span>'+
          '<span class="pa-v">'+esc(c.claim||'')+'<span class="dm-why">'+esc(c.basis||'')+'</span></span></div>';
      }).join('')+'</div>')
      :'<div class="cr-empty">Nothing on this record is proven enough to state outright yet.</div>';
    var by={};
    (cl.rules||[]).forEach(function(r){
      var b=claimRule(r.id); if(!b)return;
      (by[b.domain]=by[b.domain]||[]).push({v:r,b:b});
    });
    var doms=Object.keys(by).sort();
    h+='<div class="pa-sec">Governed claim rules for this category <span class="dm-cnt">'+
      (cl.rules||[]).length+'</span></div>';
    h+='<div class="pm-note">'+esc(cl.note||'')+'</div>';
    doms.forEach(function(d){
      h+='<div class="dm-cdom">'+esc(d.replace(/-/g,' '))+'</div><div class="pa-fields">';
      by[d].forEach(function(x){
        var r=x.v,b=x.b;
        h+='<div class="pa-row dm-crow"><span class="pa-k">'+esc(b.title||b.id)+
          '<span class="dm-rid">'+esc(b.id)+'</span></span><span class="pa-v">'+
          '<span class="dm-cs '+(CLAIMSTATE[r.status]||'dm-cs-ctx')+'">'+
          esc(CLAIMSTATEWORD[r.status]||r.status)+'</span>'+
          (b.statement?'<span class="dm-cst">'+esc(b.statement)+'</span>':'')+
          ((b.evidence_required||[]).length?'<span class="dm-why">Evidence needed: '+
            esc(b.evidence_required.join('; '))+'</span>':'')+
          ((b.caveats||[]).length?'<span class="dm-cav">'+esc(b.caveats.join(' '))+'</span>':'')+
          ((b.evidence||[]).length?'<span class="dm-srcs">'+b.evidence.map(function(e){
            return '<a class="dm-src" href="'+esc(e.url)+'" target="_blank" rel="noopener nofollow">'+
              esc(e.title||e.url)+'</a>';}).join('')+'</span>':'')+
          '</span></div>';
      });
      h+='</div>';
    });
    return h;
  }
  var CATPARTY={battery:'battery counterparties',textile:'clothing counterparties',
                toy:'toy counterparties',detergent:'grocery organisations, by the engine'},
      CATAUD={battery:'Buyer, installer and end of life',
              textile:'Shopper, keeping it in use, end of life',
              detergent:'Shopper, safety reader, who answers for it',
              toy:'Gift buyer, safety reader, conformity reader'};
  function demoProductHTML(rec){
    var g=rec.id,t=demoTally(rec),n=rec.fields.length;
    var rp=rec.retail_pack||{},ds=rp.destinations||[],met=0,tot=0;
    ds.forEach(function(d){met+=d.ready;tot+=d.total;});
    var rstate=rp.engine_run
      ? ((rp.summary||{}).ready_now||0)+' of '+((rp.summary||{}).retailers_assessed||0)+' ready'
      : met+' of '+tot+' requirements';
    var rsub=rp.engine_run?((rp.summary||{}).retailers_assessed||0)+' '+(CATPARTY[rec.category]||'counterparties')
                          :ds.length+' '+(CATPARTY[rec.category]||'counterparties');
    var regs=((rec.regulatory||{}).reflects||[]).length;
    var cl=((rec.consumer_pack||{}).claims)||{};
    var h='<div class="pm-manage"><button class="pm-mini danger" data-remove="'+esc(g)+'">Remove</button></div>';
    h+=demoBanner(rec);
    if(rec.tracking_note)h+='<div class="dm-scope">'+esc(rec.tracking_note)+'</div>';
    h+=demoLegalHTML(rec);
    h+='<div class="pd-sec"><h3>Passport</h3></div>';
    h+='<div class="pd-allclear"><span class="pd-ok">'+ICON.tick+'</span><div class="t">'+
      '<b>'+(n-t.blank)+' of '+n+' '+esc(catSet(rec).count)+' established</b><span>'+
      demoTallyLine(t)+' Every field has Approve and Edit, including the blanks.</span></div></div>';
    h+='<div class="pd-sec"><h3>ActivateDigital capabilities</h3></div><div class="pd-caps">';
    h+=capCard(ICON.pass,'Passport',n+' of '+n+' fields','Provenance on every row',
      'data-passport="'+esc(g)+'"','Open','ok');
    h+=capCard(ICON.retail,'Retail Readiness',rstate,rsub,'data-retail="'+esc(g)+'"','Open','');
    h+=capCard(ICON.radar,'Compliance','No alerts',
      regs+' instrument'+(regs===1?'':'s')+' cited by this record','data-radar="'+esc(g)+'"','Open','ok');
    h+=capCard(ICON.consumer,'Consumer Pack',
      (cl.rules?(cl.rules.length+' governed claim rules'):
        (((rec.consumer_pack||{}).audiences||[]).length+' audience packs')),
      CATAUD[rec.category]||'Reader packs','data-consumer="'+esc(g)+'"','Open','');
    h+='</div>';
    h+='<div class="pd-sec"><h3>Publication</h3></div>';
    h+='<div class="dm-pub"><b>Publishing is off for this record</b><span>A showcase record is '+
      'keyed by a demo identifier, not a GTIN, so it cannot be written to the passport namespace. '+
      'The publish, submission-pack and barcode routes are not offered for it'+
      (Object.keys(rec.identifiers||{}).length?', and the real public identifiers this record '+
      'holds stay inside the record as evidence rather than becoming its key':'')+'.</span></div>';
    h+='<div class="pd-sec"><h3>Record</h3></div><div class="pa-fields">';
    [['Model',rec.model],['Variant',rec.variant],['Version',rec.version],
     ['Manufacturer',rec.manufacturer],['Chemistry',rec.chemistry],
     ['Nominal energy',rec.energy],['Showcase ID',rec.id]].forEach(function(p){
      if(p[1])h+='<div class="pa-row"><span class="pa-k">'+esc(p[0])+'</span><span class="pa-v">'+esc(p[1])+'</span></div>';
    });
    Object.keys(rec.identifiers||{}).forEach(function(k){
      h+='<div class="pa-row"><span class="pa-k">'+esc(k)+'</span><span class="pa-v">'+
        esc(rec.identifiers[k])+'<span class="dm-why">Held as evidence on the record. Not the '+
        'key this showcase is stored under.</span></span></div>';
    });
    if(rec.product_url)h+='<div class="pa-row"><span class="pa-k">Product page</span><span class="pa-v">'+
      '<a class="dm-src" href="'+esc(rec.product_url)+'" target="_blank" rel="noopener nofollow">'+
      esc(rec.product_url)+'</a></span></div>';
    h+='</div>';
    if((rec.sources||[]).length){
      h+='<div class="pd-rec-h" style="margin-top:18px"><b>Documents this record reads</b></div><div class="pa-fields">'+
        rec.sources.map(function(u){
          return '<div class="pa-row"><span class="pa-v"><a class="dm-src" href="'+esc(u)+
            '" target="_blank" rel="noopener nofollow">'+esc(u)+'</a></span></div>';}).join('')+'</div>';
    }
    return h;
  }
   
  var RDNOTE={
    battery:'Read off this record\'s own conformity evidence. Nothing is listed that the '+
      'evidence does not name.',
    textile:'Every instrument cited by the governed claim rules that activate for this '+
      'category, counted by how many rules cite it. That is a category list, not a finding '+
      'that each one bites on this exact garment.',
    detergent:'The instruments the governed claim rules for household cleaning cite, plus '+
      'the Regulation this passport is built against, shown on the horizon because it does '+
      'not apply yet.',
    toy:'The instruments the governed claim rules for toys cite, plus the Regulation this '+
      'passport is built against, shown on the horizon because it does not apply yet.'};
   
  function liveHTML(rec){
    var url=esc(rec.live_url);
    return '<div class="dm-live"><h2>'+esc(rec.name)+'</h2><p>'+esc(rec.brand)+' &middot; GTIN '+esc(rec.gtin)+'</p>'+
      '<p>'+esc(rec.banner||'')+'</p>'+
      '<p><a class="btn" href="'+url+'" target="_blank" rel="noopener">Open the live passport</a></p></div>';
  }
  function demoRender(kind,rec){
    var b=el('roomProdBody'); if(!b)return;
    if(rec.live_url){b.innerHTML=liveHTML(rec);return;}
    if(kind==='passport'){b.innerHTML=demoPassportHTML(rec);wireDemoRows(rec,kind);return;}
    if(kind==='retail'){b.innerHTML=demoRetailHTML(rec);return;}
    if(kind==='consumer'){b.innerHTML=demoConsumerHTML(rec);return;}
    if(kind==='radar'){
      b.innerHTML=radarHTML(rec.regulatory,{name:rec.name,brand:rec.brand,gtin:rec.id})+
        '<div class="pm-note">'+esc(RDNOTE[rec.category]||'')+'</div>';
      return;}
    b.innerHTML=demoProductHTML(rec);
  }
  function wireDemoRows(rec,kind){
    var b=el('roomProdBody'); if(!b)return;
    Array.prototype.forEach.call(b.querySelectorAll('[data-dmok]'),function(btn){
      btn.onclick=function(e){e.stopPropagation();
        var n=+btn.getAttribute('data-dmok'),was=(demoReview(rec.id)[n]||{}).approved;
        demoReviewSet(rec.id,n,{approved:!was});
        demoRowRefresh(rec,kind,n); ppSyncCounts(rec);
        toast(was?('Field '+n+' approval cleared'):('Field '+n+' approved'));};
    });
    Array.prototype.forEach.call(b.querySelectorAll('[data-dmedit]'),function(btn){
      btn.onclick=function(e){e.stopPropagation();demoEditRow(rec,kind,+btn.getAttribute('data-dmedit'));};
    });
     
    Array.prototype.forEach.call(b.querySelectorAll('[data-dmsec]'),function(btn){
      btn.onclick=function(e){e.stopPropagation();
        var ns=btn.getAttribute('data-dmsec').split(',').map(Number),done=0;
        if(ns.some(function(n){return !!b.querySelector('.dm-row[data-n="'+n+'"] .dm-in');})){
          toast('Finish or cancel the open edit before approving this section');return;
        }
        ns.forEach(function(n){var v=demoByN(rec,n);
          if(v&&!v.approved){demoReviewSet(rec.id,n,{approved:true});done++;}});
        demoRender(kind,rec);
        toast(done?(done+' field'+(done===1?'':'s')+' approved'):'Every field here was already approved');};
    });
    var all=b.querySelector('[data-dmall]');
    if(all)all.onclick=function(e){e.stopPropagation();
      if(b.querySelector('.dm-in')){
        toast('Finish or cancel the open edit before approving the record');return;
      }
      var done=0;
      rec.fields.forEach(function(f){var v=demoField(rec,f);
        if(!v.approved){demoReviewSet(rec.id,v.n,{approved:true});done++;}});
      demoRender(kind,rec);
      toast(done?(done+' field'+(done===1?'':'s')+' approved'):'Every field was already approved');};
  }
   
  function demoRowRefresh(rec,kind,n){
    var row=document.querySelector('#roomProdBody .dm-row[data-n="'+n+'"]'); if(!row)return;
    var f=null;
    for(var i=0;i<rec.fields.length;i++)if(rec.fields[i].n===n)f=rec.fields[i];
    if(!f)return;
    var tmp=document.createElement('div'); tmp.innerHTML=demoRowHTML(rec,f);
    var next=tmp.firstChild;
    row.parentNode.replaceChild(next,row);
    var ok=next.querySelector('[data-dmok]'),ed=next.querySelector('[data-dmedit]');
    if(ok)ok.onclick=function(e){e.stopPropagation();
      var was=(demoReview(rec.id)[n]||{}).approved;
      demoReviewSet(rec.id,n,{approved:!was});
      demoRowRefresh(rec,kind,n); ppSyncCounts(rec);
      toast(was?('Field '+n+' approval cleared'):('Field '+n+' approved'));};
    if(ed)ed.onclick=function(e){e.stopPropagation();demoEditRow(rec,kind,n);};
  }
   
  function ppSyncCounts(rec){
    var b=el('roomProdBody'); if(!b)return;
    var t=demoTally(rec),n=rec.fields.length;
    var a=b.querySelector('.pp-appr b');
    if(a)a.textContent=t.app+' of '+n+' '+catSet(rec).count+' approved.';
    Array.prototype.forEach.call(b.querySelectorAll('[data-dmsec]'),function(btn){
      var ns=btn.getAttribute('data-dmsec').split(',').map(Number);
      var fs=rec.fields.filter(function(f){return ns.indexOf(f.n)>=0;});
      var st=ppSecState(rec,fs),note='',open=fs.some(function(f){
        return !!b.querySelector('.dm-row[data-n="'+f.n+'"] .dm-in');});
      if(open)note='unfinished edit';
      else if(st.blank)note=st.blank+' deliberately blank';
      else if(st.edited)note=st.edited+' edited, not approved';
      else if(st.app===st.of)note='all approved';
      var lab=btn.parentNode.querySelector('.pp-sec-n');
      if(lab)lab.textContent=st.app+' of '+st.of+' approved'+(note?' · '+note:'');
    });
  }
   
  function demoEditRow(rec,kind,n){
    var row=document.querySelector('#roomProdBody .dm-row[data-n="'+n+'"]'); if(!row)return;
    var cur=demoByN(rec,n); if(!cur)return;
    var v=row.querySelector('.pa-v'); if(!v)return;
    v.innerHTML='<span class="dm-state" data-dmstate>Editing. Saves as you type.</span>'+
      '<textarea class="dm-in" rows="3"></textarea><span class="dm-acts">'+
      '<button type="button" class="pm-mini" data-dmcancel="1">Cancel</button>'+
      (cur.edited?'<button type="button" class="pm-mini" data-dmreset="1">Restore original</button>':'')+
      '</span><span class="dm-op">Anything typed here is operator-supplied. The row will say so.</span>';
    var ta=v.querySelector('.dm-in'),st=v.querySelector('[data-dmstate]');
    var old=demoReview(rec.id)[n]||{},before={};
    for(var bk in old)if(Object.prototype.hasOwnProperty.call(old,bk))before[bk]=old[bk];
     
    demoReviewSet(rec.id,n,{approved:false});
    ppSyncCounts(rec);
    ta.value=cur.value;
    try{ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);}catch(e){}
    var timer=null,last=cur.value,leaving=false;
    function mark(cls,txt){st.className='dm-state '+cls;st.textContent=txt;}
    function commit(){
      var t=(ta.value||'').replace(/^\s+|\s+$/g,'');
      if(!t){mark('is-hold','Not saved. A mandatory field cannot be emptied, so the previous value is held.');return false;}
      if(t===last){mark('is-ok','Saved');return true;}
      last=t;
      demoReviewSet(rec.id,n,{value:t,approved:false});
      mark('is-ok','Saved');
      ppSyncCounts(rec);
      return true;
    }
    ta.addEventListener('input',function(){
      mark('is-busy','Saving');
      if(timer)clearTimeout(timer);
      timer=setTimeout(function(){timer=null;commit();},600);
    });
    ta.addEventListener('blur',function(){
      if(leaving)return;
      if(timer){clearTimeout(timer);timer=null;}
      if(commit()){demoRowRefresh(rec,kind,n);ppSyncCounts(rec);}
    });
     
    var cx=v.querySelector('[data-dmcancel]');
    cx.addEventListener('mousedown',function(){leaving=true;});
    cx.onclick=function(){
      if(timer)clearTimeout(timer);
      var sr=(STATE.demo_review=STATE.demo_review||{}),rr=(sr[rec.id]=sr[rec.id]||{});
      if(Object.keys(before).length)rr[n]=before;else delete rr[n];
      saveState();demoRowRefresh(rec,kind,n);ppSyncCounts(rec);
    };
    var rs=v.querySelector('[data-dmreset]');
    if(rs){
      rs.addEventListener('mousedown',function(){leaving=true;});
      rs.onclick=function(){
        if(timer)clearTimeout(timer);
        var sr=(STATE.demo_review||{})[rec.id];
        if(sr&&sr[n]){delete sr[n].value;delete sr[n].approved;}
        saveState(); demoRowRefresh(rec,kind,n); ppSyncCounts(rec); toast('Original value restored');
      };
    }
  }

   
  function demoEntity(rec){
    var ds=((rec.retail_pack||{}).destinations)||[],met=0,tot=0,full=0;
    ds.forEach(function(d){met+=d.ready;tot+=d.total;if(d.ready>=d.total)full++;});
     
    var got=[],want=[];
    rec.fields.forEach(function(f){
      ((f.method||f.blank)?want:got).push({label:f.attribute,path:'field.'+f.n});
    });
    var pct=rec.fields.length?Math.round(got.length*100/rec.fields.length):0;
    return {demo:true,products:[
      {id:'passport',demo:true,readiness:{percent:pct,complete:!want.length,missing:want,
        present:got}},
      {id:'retail_match',demo:true,readiness:{percent:tot?Math.round(met*100/tot):0,
        counts:{ready:full,of:ds.length}}},
      {id:'regulatory',demo:true,readiness:{applies:((rec.regulatory||{}).reflects||[]).length,alerts:0}}
    ]};
  }
  function demoCIP(rec){
    var cp=rec.consumer_pack||{},cl=cp.claims;
    return {demo:true,sections:(cl&&cl.rules)?[{items:cl.rules}]:[],
      claims_note:(cl&&cl.note)||cp.claims_note||'',
      trust_signals:((cl&&cl.proven)||cp.certifications||[]).map(function(c){
        return {label:c.claim||c.label||'',value:c.basis||c.value||''};})};
  }

  var EXCAT=null;
  function loadExampleCatalogue(){
    if(EXCAT)return Promise.resolve(EXCAT);
    return fetch('/assets/example-catalogue.json',{cache:'no-cache'})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){
        if(!d||!d.products)return null;
        EXCAT=d;
        d.products.forEach(function(p){
          if(p.gtin&&p.entity&&!PRODCACHE[p.gtin])PRODCACHE[p.gtin]=p.entity;
        });
        return d;
      }).catch(function(){return null;});
  }
  function exampleProducts(d){
    return ((d&&d.products)||[]).map(function(p){
      return {gtin:p.gtin,name:p.name||'',brand:p.brand||'',sample:true,at:(d&&d.built_at)||''};
    });
  }
  function seedExample(){
    return loadExampleCatalogue().then(function(d){
      PRODUCTS=exampleProducts(d);LOADED=true;renderAll();sessionBaseline();
      return d;
    });
  }
  window.SignalExampleCatalogue=function(){return EXCAT;};

  var productLoadTurn=0;
  function loadProducts(){
    var turn=++productLoadTurn,owner=UID;
    function currentLoad(){return turn===productLoadTurn&&owner===UID;}
    var tokenReady=window.SignalAuth?SignalAuth.token():Promise.resolve(null);
    var memberRead=tokenReady.then(function(t){
      if(!t)return null;
      return (window.ADFetch||window.fetch)(SERVER_API+"/api/my/products",{headers:{Authorization:"Bearer "+t}})
        .then(function(r){return r.ok?r.json():{products:[]};});
    }).catch(function(){return {products:[],failed:true};});
    var batteryRead=tokenReady.then(function(t){return t&&window.SignalBatteries?SignalBatteries.products():[];}).catch(function(){return [];});
    var textileRead=tokenReady.then(function(t){return t&&window.SignalTextiles&&SignalTextiles.firstPage?SignalTextiles.firstPage(25):null;}).catch(function(){return null;});
     
    Promise.all([loadShowcase(),loadCategories(),loadAccess(),memberRead]).then(function(loaded){
      if(!currentLoad())return;
      applyAccess();
       
      if(CAT_WANT){
        var openCat=catOpen(CAT_WANT);
        if(!openCat){
           
          CAT_WANT=null;
          try{sessionStorage.removeItem(CAT_WANT_KEY);}catch(e){}
        }else if(mayBuild()){
          CAT_WANT=null;
          try{sessionStorage.removeItem(CAT_WANT_KEY);sessionStorage.removeItem(ADD_WANT_KEY);}catch(e){}
          setTimeout(function(){addmOpen(openCat);},0);
        }
         
      }else{
        var wantAdd=null;try{wantAdd=sessionStorage.getItem(ADD_WANT_KEY);}catch(e){}
        if(wantAdd&&mayBuild()){
          try{sessionStorage.removeItem(ADD_WANT_KEY);}catch(e){}
          setTimeout(function(){addmOpen(null);},0);
        }
      }
      var d=loaded[3];
      if(!d){PRODUCTS=showcaseProducts();LOADED=true;renderAll();sessionBaseline();return;}
      if(d.failed)toast("Couldn't load your products. Please refresh.");
      var mine=(d&&d.products)||[];PRODUCTS=showcaseProducts().concat(mine);NEXT_SHOWN=null;TXCOUNTS=null;TXTOTAL=null;TXPENDING=!!window.SignalTextiles;TXPARTIAL=false;TXNEXT=null;TXSEARCHED={};
             
             
            var shown=false,txReady=false,tryShow=function(){if(!currentLoad()||shown||!txReady||BATT_PENDING)return;shown=true;LOADED=true;renderAll();openPending();};
            BATT_PENDING=!!window.SignalBatteries;
            var battHeld=setTimeout(function(){if(currentLoad()){BATT_PENDING=false;tryShow();}},BATTERIES_WAIT_MS),batt=mergeBatteries(false,batteryRead,currentLoad).catch(function(){});
            batt.then(function(){clearTimeout(battHeld);if(!currentLoad())return;BATT_PENDING=false;tryShow();});
            var held=setTimeout(function(){txReady=true;tryShow();},TEXTILES_WAIT_MS),tx=firstTextiles(textileRead,currentLoad).then(function(early){
              if(!currentLoad())return;
              if(early){clearTimeout(held);txReady=true;tryShow();return;}
              return mergeTextiles(currentLoad);
            }).catch(function(){});
            tx.then(function(){clearTimeout(held);if(!currentLoad())return;txReady=true;tryShow();repaint();});
            Promise.all([tx,batt]).catch(function(){}).then(function(){if(currentLoad()){sessionBaseline();repaint();}});
            
    }).catch(function(){if(!currentLoad())return;PRODUCTS=showcaseProducts();LOADED=true;renderAll();sessionBaseline();toast("Couldn't load your products. Please refresh.");});
  }
  
  var CMDK={idx:0,items:[],filtered:[]};
  function greeting(){try{var h=new Date().getHours();return h<12?'Good morning':(h<18?'Good afternoon':'Good evening');}catch(e){return 'Welcome back';}}
  function cmdkBuild(){
    var it=[{t:'action',label:'{Activate} Passport',hint:'choose a category',go:function(){addmOpen(null);}}];
    if(window.ADComponents&&ADComponents.words())it.push({t:'action',label:ADComponents.words().service_scan,hint:'',go:function(){setTimeout(function(){var b=el('navScan');if(b)b.click();},0);}});
    var SEC=SECTIONS;
    SEC.forEach(function(s){var _nn=W2(s[0],s[2]);it.push({t:'nav',label:_nn,hint:(_nn!==s[2]?s[2]+' · section':'section'),go:function(){VIEW={type:s[0],id:s[1]};Q='';}});});
    (PRODUCTS||[]).forEach(function(p){it.push({t:'product',label:(p.name||'Unnamed product'),hint:(p.brand?esc(p.brand)+' · ':'')+keyShown(p),go:function(){VIEW={type:'product',id:p.gtin};Q='';}});});
    (STATE.folders||[]).forEach(function(f){it.push({t:'folder',label:f.name,hint:'folder',go:function(){VIEW={type:'folder',id:f.id};Q='';}});});
    return it;
  }
  function cmdkIcon(t){return t==='product'?ICON.all:(t==='folder'?ICON.folder:(t==='action'?ICON.plus:ICON.dash));}
  function cmdkEnsure(){
    if(el('cmdk'))return;
    var o=document.createElement('div');o.id='cmdk';o.className='cmdk hide';
    o.innerHTML='<div class="cmdk-box"><div class="cmdk-in">'+ICON.search+'<input id="cmdkQ" placeholder="Search products, sections, actions…" autocomplete="off" spellcheck="false"><span class="cmdk-esc">esc</span></div><div class="cmdk-list" id="cmdkList"></div></div>';
    document.body.appendChild(o);
    o.addEventListener('click',function(e){if(e.target===o)cmdkClose();});
    el('cmdkQ').addEventListener('input',cmdkFilter);
    el('cmdkQ').addEventListener('keydown',cmdkKey);
  }
  function cmdkOpen(){cmdkEnsure();try{if(window.__wsModals)window.__wsModals.watch(el('cmdk'));}catch(e){}CMDK.items=cmdkBuild();CMDK.idx=0;var o=el('cmdk');o.classList.remove('hide');document.documentElement.style.overflow='hidden';var q=el('cmdkQ');q.value='';cmdkFilter();setTimeout(function(){q.focus();},20);}
  function cmdkClose(){var o=el('cmdk');if(o)o.classList.add('hide');document.documentElement.style.overflow='';}
  function cmdkFilter(){var q=((el('cmdkQ')||{}).value||'').trim().toLowerCase();var arr=CMDK.items.filter(function(i){return !q||(i.label+' '+i.hint).toLowerCase().indexOf(q)>=0;});CMDK.filtered=arr.slice(0,60);CMDK.idx=0;cmdkRender();}
  function cmdkRender(){var L=el('cmdkList');if(!L)return;if(!CMDK.filtered.length){L.innerHTML='<div class="cmdk-empty">No matches</div>';return;}L.innerHTML=CMDK.filtered.map(function(i,n){return '<div class="cmdk-row'+(n===CMDK.idx?' on':'')+'" data-n="'+n+'"><span class="cmdk-ic">'+cmdkIcon(i.t)+'</span><span class="cmdk-lab">'+esc(i.label)+'</span><span class="cmdk-hint">'+i.hint+'</span></div>';}).join('');Array.prototype.forEach.call(L.querySelectorAll('.cmdk-row'),function(r){r.addEventListener('mousemove',function(){CMDK.idx=+r.getAttribute('data-n');cmdkHi();});r.addEventListener('click',function(){cmdkRun(+r.getAttribute('data-n'));});});}
  function cmdkHi(){var L=el('cmdkList');if(L)Array.prototype.forEach.call(L.querySelectorAll('.cmdk-row'),function(r){r.classList.toggle('on',+r.getAttribute('data-n')===CMDK.idx);});}
  function cmdkKey(e){if(e.key==='ArrowDown'){e.preventDefault();CMDK.idx=Math.min(CMDK.filtered.length-1,CMDK.idx+1);cmdkHi();cmdkScroll();}else if(e.key==='ArrowUp'){e.preventDefault();CMDK.idx=Math.max(0,CMDK.idx-1);cmdkHi();cmdkScroll();}else if(e.key==='Enter'){e.preventDefault();cmdkRun(CMDK.idx);}else if(e.key==='Escape'){e.preventDefault();cmdkClose();}}
  function cmdkScroll(){var L=el('cmdkList');var on=L&&L.querySelector('.cmdk-row.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest'});}
  function cmdkRun(n){var i=CMDK.filtered[n];if(!i)return;cmdkClose();try{i.go();}catch(e){}renderSide();renderMain();}
  document.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();var o=el('cmdk');if(o&&!o.classList.contains('hide'))cmdkClose();else cmdkOpen();}});

  
  
  
  
  
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-devtab]');if(!t)return;var v=t.getAttribute('data-devtab');if(!v||v===VIEW.type)return;VIEW={type:v,id:null};Q='';renderSide();renderMain();try{window.scrollTo(0,0);}catch(_){}});

   
  var repaintQueued=false;
  function repaint(){
    if(repaintQueued)return;
    repaintQueued=true;
    (window.requestAnimationFrame||function(fn){setTimeout(fn,16);})(function(){
    repaintQueued=false;
    if(!LOADED)return;
    orderProducts();
    try{batteryFooter();}catch(e){}
    var c=el('wsCount');if(c)c.textContent=productCount();
    renderSide();
    if(!DETAIL.g&&['dashboard','all','folder','passports','retail','radar','consumer','portfolio'].indexOf(VIEW.type)>=0){
      var y=window.scrollY;renderMain();window.scrollTo(0,y);
    }
    });
  }
   
  var MOVED_UNDER=false;
  function engineMoved(){
    return function(fresh,pg){
      if(!LOADED||!UID)return;
      var summary=!!(pg&&pg.counts&&TXPARTIAL);
      if(summary){TXCOUNTS=pg.counts;TXTOTAL=pg.total;}
      if(!fresh.length&&!summary)return;
      var by={},seen={};fresh.forEach(function(p){by[p.gtin]=p;});
      PRODUCTS.forEach(function(p){seen[p.gtin]=1;var f=by[p.gtin];if(f){p.at=f.at;p.name=f.name||p.name;p.brand=f.brand||p.brand;
        p.identifier=f.identifier||p.identifier;p.codes=f.codes||p.codes;p.updating=f.updating;}});
      fresh.forEach(function(p){if(!seen[p.gtin])PRODUCTS.push(p);});
      if(!DETAIL.g){repaint();return;}
      MOVED_UNDER=true;restatus();
    };
  }
   
  function restatus(){
    Array.prototype.forEach.call(document.querySelectorAll('.pprow[data-g],.rm-row[data-g]'),function(r){
      var g=r.getAttribute('data-g');
      if(el('pct-'+g))loadPassPct(g);
      if(el('rmc-'+g))fetchProduct(g).then(function(){roomPaint(g);}).catch(function(){});
    });
  }
  var TEXTILES_WAIT_MS=20000;
  var BATTERIES_WAIT_MS=15000,BATT_PENDING=false;
   
  var TXPENDING=false,TXTOTAL=null,TXCOUNTS=null,TXKEY={answer:'needs_you',approve:'to_approve',ready:'approved',live:'live'};
   
  var TXPARTIAL=false,TXNEXT=null,TXSEARCHED={},TXSEARCH_T=0;
  function moreTextiles(){
    if(!TXPARTIAL||moreTextiles.busy||!(window.SignalTextiles&&SignalTextiles.page))return Promise.resolve();
    moreTextiles.busy=true;var owner=UID,size=50;
    return SignalTextiles.page(TXNEXT||0,size).then(function(pg){
      if(owner!==UID||!pg)return;
      var seen={};PRODUCTS.forEach(function(p){seen[p.gtin]=1;});
      var fresh=pg.rows.filter(function(p){return !seen[p.gtin];});
      PRODUCTS=PRODUCTS.concat(fresh);
      if(pg.full||!pg.more){TXPARTIAL=false;TXNEXT=null;TXCOUNTS=null;TXTOTAL=null;}
      else{TXNEXT=pg.next;if(pg.counts){TXCOUNTS=pg.counts;TXTOTAL=pg.total;}}
      return Promise.all(fresh.map(function(p){return fetchProduct(p.gtin).catch(function(){});})).then(repaint);
    }).catch(function(){}).then(function(){moreTextiles.busy=false;});
  }
  function searchTextiles(q){
    q=String(q||'').trim();var key=q.toLowerCase();
    if(!TXPARTIAL||q.length<2||TXSEARCHED[key]||!(window.SignalTextiles&&SignalTextiles.page))return Promise.resolve();
    TXSEARCHED[key]=1;var owner=UID,size=50;
    return SignalTextiles.page(0,size,q).then(function(pg){
      if(owner!==UID||!pg)return;
      var seen={};PRODUCTS.forEach(function(p){seen[p.gtin]=1;});
      var fresh=pg.rows.filter(function(p){return !seen[p.gtin];});
      if(!fresh.length)return;
      PRODUCTS=PRODUCTS.concat(fresh);
      return Promise.all(fresh.map(function(p){return fetchProduct(p.gtin).catch(function(){});})).then(repaint);
    }).catch(function(){});
  }
   
  function firstTextileRows(){
    if(!(window.SignalTextiles&&SignalTextiles.firstPage))return textileRows();
    return SignalTextiles.firstPage(25).then(function(pg){
      if(!pg)return PRODUCTS.filter(function(p){return p.textile;});
      TXPENDING=false;TXSEARCHED={};
      if(pg.full||!pg.more){TXPARTIAL=false;TXNEXT=null;TXCOUNTS=null;TXTOTAL=null;}
      else{TXPARTIAL=true;TXNEXT=pg.next;TXCOUNTS=pg.counts;TXTOTAL=pg.total;}
      return pg.rows;
    });
  }
   
  var QUIET_MS=5000;
  function whenQuiet(){
    return new Promise(function(ok){var t0=Date.now();
      (function look(){var waited=Date.now()-t0;if(waited>=30000||waited>=QUIET_MS&&!document.querySelector('.rp-holding'))return ok();setTimeout(look,500);})();});
  }
  function firstTextiles(pending,valid){
    if(!(window.SignalTextiles&&SignalTextiles.firstPage))return Promise.resolve(false);
    return (pending||SignalTextiles.firstPage(25)).then(function(pg){
      if(valid&&!valid())return false;
      if(!pg||pg.full)return false;
       
      if(SignalTextiles.shopChanges)SignalTextiles.shopChanges(shopSay);
      var seen={};PRODUCTS.forEach(function(p){seen[p.gtin]=1;});
      var fresh=pg.rows.filter(function(p){return !seen[p.gtin];});
      PRODUCTS=PRODUCTS.concat(fresh);TXCOUNTS=pg.counts;TXTOTAL=pg.total;
      TXPENDING=false;TXSEARCHED={};
      if(pg.more){TXPARTIAL=true;TXNEXT=pg.next!=null?pg.next:pg.rows.length;}
      else{TXPARTIAL=false;TXNEXT=null;TXCOUNTS=null;TXTOTAL=null;}
      return Promise.all(fresh.map(function(p){return fetchProduct(p.gtin).catch(function(){});})).then(function(){return true;});
    });
  }
   
   
  function textilesMissing(){
    if(!(window.SignalTextiles&&SignalTextiles.failed&&SignalTextiles.failed()))return '';
    var p=SignalTextiles.problem&&SignalTextiles.problem();
    if(p&&p.kind==='signed out')
      return '<div class="shop-reading tx-missing" role="alert"><b>Your textile products did not load.</b> '+
        (p.says?esc(p.says)+' ':'')+'<button type="button" class="pm-mini" data-tx-signin>Sign in</button></div>';
    return '<div class="shop-reading tx-missing" role="alert"><b>Your textile products did not load.</b> '+
      'Nothing is lost. <button type="button" class="pm-mini" data-tx-retry>Try again</button></div>';
  }
  document.addEventListener('click',function(e){
    var s=e.target.closest&&e.target.closest('[data-tx-signin]');
    if(s){if(window.SignalAuth)SignalAuth.signIn();return;}
    var b=e.target.closest&&e.target.closest('[data-tx-retry]');if(!b)return;
    b.disabled=true;mergeTextiles().catch(function(){}).then(repaint);
  });
  function mergeTextiles(valid){
    return textileRows().then(function(tx){
      if(typeof valid==='function'&&!valid())return;
      var wasPending=TXPENDING;
      if(!(window.SignalTextiles&&SignalTextiles.failed&&SignalTextiles.failed())){TXPENDING=false;TXCOUNTS=null;TXTOTAL=null;TXPARTIAL=false;TXNEXT=null;}
       
      if(wasPending&&!TXPENDING&&!tx.length){try{renderSide();}catch(e){}}
      if(!tx.length)return;
      var seen={};PRODUCTS.forEach(function(p){seen[p.gtin]=1;});
      tx=tx.filter(function(p){return !seen[p.gtin];});
      if(!tx.length)return;
      PRODUCTS=PRODUCTS.concat(tx);
       
      return Promise.all(tx.map(function(p){return fetchProduct(p.gtin).catch(function(){});})).then(repaint);
    });
  }
   
  function mergeBatteries(again,pending,valid){
    if(!window.SignalBatteries)return Promise.resolve();
    return (pending||SignalBatteries.products()).then(function(bt){
      if(valid&&!valid())return;
      var seen={};PRODUCTS.forEach(function(p){seen[p.gtin]=1;});
      bt=bt.filter(function(p){return !seen[p.gtin];});
      if(bt.length){PRODUCTS=PRODUCTS.concat(bt);repaint();}
      else if(again)repaint();
      restoreOpen();
    });
  }

  function renderAll(){
    orderProducts();
    try{batteryFooter();}catch(e){}
    el('wsCount').textContent=productCount();
    renderSide();renderMain();knowledgeInit();
  }
   
   
  function listTotal(){
    if(TXPENDING||TXPARTIAL){if(typeof TXTOTAL!=='number')return '';
      return roomProducts().filter(function(p){return !p.textile;}).length+TXTOTAL;}
    return roomProducts().length;
  }
   
  function ownTotal(){
    var own=roomProducts().filter(function(p){return !isDemo(p.gtin);});
    if(TXPENDING||TXPARTIAL){if(typeof TXTOTAL!=='number')return '';return own.filter(function(p){return !p.textile;}).length+TXTOTAL;}
    return own.length;
  }
  function accountTotal(){
    var own=ownTotal();
    return (own!==''&&own>0)?own:listTotal();
  }
  function productCount(){var n=accountTotal();return n===''?'':n+(n===1?' product':' products');}

  
  function ungate(){
     
    document.documentElement.classList.remove('ws-gated','ws-out-early');
    var o=el('osx'); if(!o)return;
    try{o.removeAttribute('aria-hidden');}catch(e){}
    try{o.inert=false;}catch(e){}
  }
  function showLoading(){el('gate').classList.remove('hide');el('locked').classList.add('hide');el('osx').classList.add('hide');ungate();}
   
  function showLocked(){
    el('gate').classList.add('hide');
    el('locked').classList.remove('hide');
    var o=el('osx'); o.classList.remove('hide');
    document.documentElement.classList.add('ws-gated');document.documentElement.classList.remove('ws-in');
    try{o.setAttribute('aria-hidden','true');}catch(e){}
    try{o.inert=true;}catch(e){}
    try{PRODUCTS=[];NEXT_SHOWN=null;LOADED=true;loadState();renderAll();}catch(e){}
  }
  function showWorkspace(){el('gate').classList.add('hide');el('locked').classList.add('hide');el('osx').classList.remove('hide');ungate();document.documentElement.classList.add('ws-in');}

   
  var WS_PATH={dashboard:'products',bin:'bin',packs:'product-packs',upgrade:'upgrade',portfolio:'portfolio-health',imports:'imports',
    activity:'measure',protect:'track','component-service':'components',labels:'labels',branding:'branding',integrations:'connections',apikeys:'api-keys',
    webhooks:'webhooks',apidocs:'api-docs',settings:'preferences',upload:'add'};
  var WS_NAME={dashboard:'Products',bin:'Bin',packs:'Product Packs',upgrade:'Upgrade',portfolio:'Passport Readiness',imports:'Imports',
    activity:'Measurement',protect:'Tracking','component-service':'Component service',labels:'Label Printer',branding:'Branding',integrations:'Connections',
    apikeys:'API Keys',webhooks:'Webhooks',apidocs:'API Docs',settings:'My Preferences',upload:'Add products'};
  var WS_FROM={};Object.keys(WS_PATH).forEach(function(k){WS_FROM[WS_PATH[k]]=k;});
   
  if(window.__WS_HOME){WS_PATH.home='home';WS_NAME.home='Home';WS_FROM.home='home';}
   
  if(window.__WS_NAMES){WS_NAME.dashboard=WS2.dashboard;WS_NAME.portfolio=WS2.portfolio;WS_NAME.packs=WS2.packs;WS_NAME.integrations=WS2.integrations;}
  var WS_READY=false,WS_POP=false;
  function wsProductPath(g){return '/workspace/product/'+encodeURIComponent(g);}
  function wsViewPath(){
    var g=(DETAIL&&DETAIL.g)||PENDING_GTIN;
    if(g)return '/workspace/product/'+encodeURIComponent(g);
    return '/workspace/'+(WS_PATH[VIEW&&VIEW.type]||WS_PATH.dashboard);
  }
  function wsTitle(){
    if(DETAIL&&DETAIL.g){var p=findProd(DETAIL.g);return ((p&&p.name)||'Product')+' · Workspace';}
    var _t=(VIEW&&VIEW.type)||'dashboard';return W2(_t,WS_NAME[_t]||WS_NAME.dashboard)+' · Workspace';
  }
  function wsParse(path,hash){
    var m=/^\/workspace(?:\/([^\/?#]*)(?:\/([^?#]*))?)?\/?$/.exec(path||'');
    if(!m)return null;
    var seg=m[1]||'';
    if(seg==='product'&&m[2]){try{return {gtin:decodeURIComponent(m[2])};}catch(e){return null;}}
    if(WS_FROM[seg])return {type:WS_FROM[seg]};
    var h=String(hash||'').replace(/^#/,'');
    if(h&&h!=='product'&&h!=='upload'){var sec=sectionOpen(h);if(sec)return {type:sec};}
    return null;
  }
   
   
  var STALE_BUILD=false,BUILD_AT=0;
  var BUILD_STAMP=(function(){var m=document.querySelector('meta[name="ws-build"]');return m?(m.getAttribute('content')||''):'';})();
   
  function buildCheck(floor){
    if(!BUILD_STAMP||STALE_BUILD||Date.now()-BUILD_AT<(floor||60000))return;
    BUILD_AT=Date.now();
    try{
      fetch('/workspace',{cache:'no-cache',credentials:'omit'}).then(function(r){return r.ok?r.text():'';}).then(function(t){
        var m=/<meta name="?ws-build"? content="?([0-9a-f]+)/.exec(t);
        if(m&&m[1]!==BUILD_STAMP)STALE_BUILD=true;
      }).catch(function(){});
    }catch(e){}
  }
  function buildCheckOnMove(){buildCheck(600000);}
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')buildCheck();});
  function wsSync(mode){
    if(!WS_READY)return;
    try{
      document.title=wsTitle();
      var want=wsViewPath(),now=location.pathname.replace(/\/+$/,'');
      if(now===want||WS_POP)return;
      var st=(DETAIL&&DETAIL.g)?{adProduct:DETAIL.g}:null;
      if(mode==='replace'||now==='/workspace'||!/^\/workspace\//.test(now))history.replaceState(st,'',want);
      else if(STALE_BUILD&&!(ADDM&&ADDM.dirty)){location.assign(want);return;}
      else{history.pushState(st,'',want);buildCheckOnMove();}
    }catch(e){}
  }
  window.addEventListener('popstate',function(){
    if(!WS_READY)return;
    var r=wsParse(location.pathname,location.hash);
    if(!r)return;
    WS_POP=true;
    try{
      if(r.gtin){r.gtin=bareBattery(r.gtin);if(findProd(r.gtin)){try{openProductModal(r.gtin);}catch(e){}}else PENDING_GTIN=r.gtin;}
      else{VIEW={type:r.type,id:null};Q='';renderSide();renderMain();}
      document.title=wsTitle();
    }finally{WS_POP=false;}
  });

  function onAuth(user){
    
    if(user&&UID===user.uid&&WS_READY){NAME=user.displayName||NAME;showWorkspace();refreshProductsSilent();return;}
     
    var _wr=wsParse(location.pathname,location.hash);
    if(_wr){if(_wr.gtin)PENDING_GTIN=_wr.gtin;else if(_wr.type){VIEW={type:_wr.type,id:null};ADDRESS_NAMES_SCREEN=true;}}
    if(window.__WS_HOME&&!_wr&&/^\/workspace\/?$/.test(location.pathname)&&!location.search.replace(/[?&](ui|home|theme)=[a-z0-9]+/g,'')&&!location.hash){VIEW={type:'home',id:null};}
    if(/[?&]drive=(connected|refused)/.test(location.search)){DRIVE_REFUSED=/[?&]drive=refused/.test(location.search);try{history.replaceState(null,'',location.pathname);}catch(e){}}
    var wantsUpload=/[?&]upload=1/.test(location.search)||location.hash.replace('#','')==='upload';
    if(wantsUpload){ try{sessionStorage.setItem(ADD_WANT_KEY,'1');}catch(e){} try{history.replaceState(null,'',location.pathname);}catch(e){} }
    if(/[?&]view=upgrade/.test(location.search)){ VIEW={type:'upgrade',id:null}; try{history.replaceState(null,'',location.pathname);}catch(e){} }
     
    try{
      var mi=/[?&]connect=([^&#]+)/.exec(location.search);
      if(mi){
        var wantIntg=intgByName(decodeURIComponent(mi[1]));
         
        if(wantIntg==='Shopify'||wantIntg==='WooCommerce'){try{sessionStorage.setItem(CAT_WANT_KEY,'textiles');}catch(e){}wantIntg=null;}
        if(wantIntg){try{sessionStorage.setItem(INTG_WANT_KEY,wantIntg);}catch(e){}}
        try{history.replaceState(null,'',location.pathname);}catch(e){}
      }
      INTG_WANT=sessionStorage.getItem(INTG_WANT_KEY)||null;
    }catch(e){}
    if(INTG_WANT){ VIEW={type:'integrations',id:null}; }
    try{
      var msec=/[?&]open=([^&#]+)/.exec(location.search);
      if(msec){
        var wantSec=sectionOpen(decodeURIComponent(msec[1]));
        if(wantSec){try{
          sessionStorage.setItem(SEC_WANT_KEY,wantSec);
          if(wantSec==='activity'&&new URLSearchParams(location.search).get('step')==='shopify')sessionStorage.setItem('ad-measure-step','shopify');
        }catch(e){}}
        try{history.replaceState(null,'',location.pathname);}catch(e){}
      }
      SEC_WANT=sessionStorage.getItem(SEC_WANT_KEY)||null;
    }catch(e){}
    if(SEC_WANT){ VIEW={type:SEC_WANT,id:null}; }
    try{
      var mcat=/[?&]create=([^&#]+)/.exec(location.search);
      if(mcat){
        try{sessionStorage.setItem(CAT_WANT_KEY,decodeURIComponent(mcat[1]));}catch(e){}
        try{history.replaceState(null,'',location.pathname);}catch(e){}
      }
      CAT_WANT=sessionStorage.getItem(CAT_WANT_KEY)||null;
    }catch(e){}
     
     
    var wantsRestore=/[?&](seedsample|seeddemo)=1/.test(location.search);
    if(wantsRestore){ try{history.replaceState(null,'',location.pathname);}catch(e){} }
    var wantsGtin='';
    try{ var mg=/[?&]gtin=([^&#]+)/.exec(location.search); if(mg)wantsGtin=decodeURIComponent(mg[1]); }catch(e){}
    if(wantsGtin){ PENDING_GTIN=wantsGtin; try{history.replaceState(null,'',location.pathname);}catch(e){} }
    if(user){
      UID=user.uid;NAME=user.displayName||'';loadState();foldersPull();if(wantsRestore)demoRestoreAll();
      showWorkspace();
      if(SEC_WANT){
        VIEW={type:SEC_WANT,id:null};
        SEC_WANT=null;
        try{sessionStorage.removeItem(SEC_WANT_KEY);}catch(e){}
      }
       
      if(VIEW&&VIEW.type&&VIEW.type!=='dashboard')ADDRESS_NAMES_SCREEN=true;
      el('wsTitle').textContent=(user.displayName?user.displayName.split(/\s+/)[0]+'’s workspace':'Your workspace');
      LOADED=false;renderAll();loadProducts();
    }else{
       
      UID=null;PRODUCTS=[];showLocked();
    }
    var si=el('wsSignin');
    if(si){ si.classList[UID?'add':'remove']('hide');
      si.onclick=function(){ if(window.SignalAuth)SignalAuth.signIn(); }; }
    WS_READY=true;wsSync('replace');
  }

  var TIP={
    dashboard:"Your portfolio at a glance: what is ready and what needs you.",
    portfolio:"Your identity, your passports and what they are connected to.",
    imports:"Add many products at once from a spreadsheet.",
    branding:"Put your own logo on the packs you send out.",
    all:"Every product you have activated, saved to your account.",
    passports:"The public record for each product, built from your data.",
    radar:"The regulations each product must meet, watched over its life.",
    retail:"How ready each product is for the retailers you sell to.",
    consumer:"The shopper-facing pack for each product: available claims and trust signals.",
    activity:"Media, retailer sales and incremental return, measured in one place.",
    label:"Print GS1 barcode labels. Coming soon.",
    apikeys:"Programmatic access to your records.",
    webhooks:"Tell your systems when something changes.",
    apidocs:"How to build on ActivateDigital.",
    team:"Invite colleagues and manage access. Coming soon.",
    integrations:"Your shops and tools: see what is connected or disconnect it.",
    notifications:"Alerts about your products. Coming soon.",
    subscription:"Your plan and usage. Coming soon.",
    settings:"Your answers, which shape what ActivateDigital shows you.",
    account:"Your company, team, plan and documents."
  };
  function initTips(){
    if(window.__tipInit)return; window.__tipInit=true;
    var tip=document.createElement('div'); tip.className='sig-tip'; tip.style.display='none'; document.body.appendChild(tip);
    function show(elm){var tx=elm.getAttribute('data-tip'); if(!tx){tip.style.display='none';return;} tip.textContent=tx; tip.style.display='block';
      var r=elm.getBoundingClientRect(), tr=tip.getBoundingClientRect();
      var top=r.bottom+8, left=r.left;
      if(left+tr.width>window.innerWidth-10)left=window.innerWidth-tr.width-10; if(left<10)left=10;
      if(top+tr.height>window.innerHeight-10)top=r.top-tr.height-8;
      tip.style.top=top+'px'; tip.style.left=left+'px';
    }
    function hide(){tip.style.display='none';}
    document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('[data-tip]'); if(t)show(t);});
    document.addEventListener('mouseout',function(e){var t=e.target.closest&&e.target.closest('[data-tip]'); if(t)hide();});
    document.addEventListener('focusin',function(e){var t=e.target.closest&&e.target.closest('[data-tip]'); if(t)show(t);});
    document.addEventListener('focusout',hide);
    window.addEventListener('scroll',hide,true);
  }
   
  var EST={was:undefined,entered:false,asked:false};
  var LATER_KEY='ad-profile-later';
  function pendingDoor(){
    var q=[],m;
    try{
      m=/[?&]connect=([^&#]+)/.exec(location.search); var i=m?intgByName(decodeURIComponent(m[1])):sessionStorage.getItem(INTG_WANT_KEY);
      if(i)q.push('connect='+intgFlat(i));
      m=/[?&]open=([^&#]+)/.exec(location.search); var sct=m?sectionOpen(decodeURIComponent(m[1])):sessionStorage.getItem(SEC_WANT_KEY);
      if(sct)q.push('open='+sct);
      if(sct==='activity'&&(new URLSearchParams(location.search).get('step')==='shopify'||sessionStorage.getItem('ad-measure-step')==='shopify'))q.push('step=shopify');
      m=/[?&]create=([^&#]+)/.exec(location.search); var c=m?decodeURIComponent(m[1]):sessionStorage.getItem(CAT_WANT_KEY);
      if(c)q.push('create='+String(c).toLowerCase().replace(/[^a-z0-9-]/g,''));
    }catch(e){}
    return q.join('&');
  }
  window.ADIntent={query:pendingDoor};
  function estTrack(n,p){try{if(window.adAnalytics)adAnalytics.track(n,p||{});}catch(e){}}
  function estPost(path,body){
    return window.SignalAuth.token().then(function(tk){if(!tk)return null;
      return (window.ADFetch||window.fetch)(SERVER_API+path,{method:'POST',headers:{Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify(body)})
        .then(function(r){return r.ok?r.json():null;});}).catch(function(){return null;});
  }
  function estateAuth(user){
    var door=pendingDoor();
    var act=door&&window.adAnalytics&&adAnalytics.actionFor?adAnalytics.actionFor('/workspace?'+door):null;
    var ap={action_id:act?act.id:undefined,product_id:act?act.product:undefined};
    if(!user){
       
      if(window.ADIsStartupNull&&ADIsStartupNull(user))return;
      if(door&&EST.was!==null)estTrack('auth_required',ap);
      EST.was=null;return;
    }
    var events=[],method='';
    try{method=sessionStorage.getItem('ad_auth_method')||'';sessionStorage.removeItem('ad_auth_method');}catch(e){}
    if(EST.was===null||method){
      var p={method:method||'session',action_id:ap.action_id,product_id:ap.product_id};
      estTrack('auth_completed',p);events.push({event:'auth_completed',params:p});
      var md=user.metadata||{};
      if(md.creationTime&&md.lastSignInTime&&Math.abs(Date.parse(md.lastSignInTime)-Date.parse(md.creationTime))<120000){
        estTrack('account_created',{method:p.method});events.push({event:'account_created',params:{method:p.method}});
      }
    }
    EST.was=user;
    if(!EST.entered){
      EST.entered=true;
      estTrack('workspace_entered',{action_id:ap.action_id});events.push({event:'workspace_entered',params:{action_id:ap.action_id}});
      if(act){
        var sec=(/open=([a-z0-9-]+)/.exec(door)||[])[1];
        var wp={action_id:act.id,product_id:act.product,section:sec};
        estTrack('workspace_product_opened',wp);events.push({event:'workspace_product_opened',params:wp});
      }
    }
    var ctx=null;try{ctx=window.adAnalytics&&adAnalytics.context?adAnalytics.context():null;}catch(e){}
    estPost('/api/my/journey',{link:ctx||{},events:events});
    profileMerge().then(profileAsk);
  }

   
  var WHO_KEY='ad.who';
  function whoRead(){try{return JSON.parse(localStorage.getItem(WHO_KEY)||'{}')||{};}catch(e){return {};}}
  function profileMerge(){
    var w=whoRead(),a=w.ans||{},sent=w.synced||{};
    var todo=Object.keys(a).filter(function(k){return !sent[k]&&a[k]&&a[k].v!=null;});
    if(!todo.length)return Promise.resolve(0);
    return Promise.all(todo.map(function(k){
      return estPost('/api/my/profile',{field:k,value:a[k].v,source:'in_flow',at:a[k].at,where:a[k].where})
        .then(function(r){if(r)sent[k]=1;return !!r;});
    })).then(function(rs){
      var w2=whoRead();w2.synced=sent;try{localStorage.setItem(WHO_KEY,JSON.stringify(w2));}catch(e){}
      return rs.filter(Boolean).length;
    });
  }

  var EXTRAS_KEY='ad-profile-extras',MERGED_KEY='ad.who.merged';
  function profileGet(){
    return window.SignalAuth.token().then(function(tk){if(!tk)return null;
      return (window.ADFetch||window.fetch)(SERVER_API+'/api/my/profile',{headers:{Authorization:'Bearer '+tk}})
        .then(function(r){return r.ok?r.json():null;});});
  }
  function profileAsk(merged){
    if(EST.asked)return;EST.asked=true;
    var parked=false;try{parked=!!sessionStorage.getItem(LATER_KEY);}catch(e){}
    profileGet().then(function(d){if(!d)return;profileHint(d);
        var qs=d.questions||[],card=d.card||{};
        var note='';
        if(merged&&card.merged){try{if(!localStorage.getItem(MERGED_KEY)){note=card.merged;localStorage.setItem(MERGED_KEY,'1');}}catch(e){}}
         
        if(qs.length&&qs[0].extra){
          var used=0;try{used=+sessionStorage.getItem(EXTRAS_KEY)||0;}catch(e){}
          qs=qs.slice(0,Math.max(0,2-used));
        }
        if(parked||!qs.length){if(note)setTimeout(function(){profileThanks({title:'',body:note});},1200);return;}
        var total=card.total||qs.length;
        setTimeout(function(){profileCard({qs:qs,card:card,total:total,note:note,type:d.reader_type,
          extra:!!qs[0].extra,done:Math.max(0,total-qs.length)},0);},1200);})
      .catch(function(){});
  }
   
  function qTrack(n,q,type){
    var ok=false;try{ok=localStorage.getItem('ad_consent_analytics')==='granted';}catch(e){}
    if(ok)estTrack(n,{field:q.field,placement:q.where||'P7',reader_type:type||'unknown'});
  }
   
  var HINT_KEY='ad_profile_hint';
  function profileHint(d){
    var f=(d&&d.fields)||{},h={signed_in:true};
    var keys=((d&&d.catalogue)||[]).map(function(q){return q.field;}).filter(function(k){return k!=='email_optin';});
    keys.forEach(function(k){if(f[k]&&f[k].value&&f[k].source_type==='DECLARED')h[k]=f[k].value;});
    var st=((d&&d.relationship)||{}).state;
    h.first_value=['first_value','completed','returning_active','advocated'].indexOf(st)>=0;
    try{localStorage.setItem(HINT_KEY,JSON.stringify(h));}catch(e){}
  }
  function hintSet(k,v){try{var h=JSON.parse(localStorage.getItem(HINT_KEY)||'{}');h[k]=v;h.signed_in=true;localStorage.setItem(HINT_KEY,JSON.stringify(h));}catch(e){}}
  function profileCss(){
    if(el('adpCss'))return;
    var st=document.createElement('style');st.id='adpCss';
     
    st.textContent='.adp{position:fixed;right:20px;bottom:20px;z-index:2900;width:min(360px,calc(100vw - 32px));max-height:min(72vh,560px);overflow:auto;background:#fff;border:1px solid var(--rule-mid,#D2D2D7);border-top:4px solid var(--cobalt,#0B67D0);border-radius:6px 6px 18px 18px;box-shadow:0 24px 60px -18px rgba(10,26,48,.35),0 2px 6px rgba(10,26,48,.06);padding:14px 16px 16px;font-family:var(--sans)}'+
      '.adp .bar{display:flex;align-items:center;gap:8px;margin:0 0 8px}.adp .bar .k{flex:1;min-width:0;font-size:.6875rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--cobalt,#0B67D0)}'+
      '.adp .bar button{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border:1px solid var(--rule-mid,#D2D2D7);border-radius:999px;background:#fff;font:inherit;font-size:.75rem;font-weight:600;color:var(--ink-soft,#424247);cursor:pointer}'+
      '.adp .bar button:hover,.adp .bar button:focus-visible{border-color:var(--ink-subtle,#86868b);color:var(--ink,#1d1d1f)}.adp .bar button svg{width:12px;height:12px}'+
      '.adp .t{font-size:1rem;line-height:1.3;font-weight:700;color:var(--navy,#0A1A30);margin:0 0 4px}.adp .s{font-size:.78125rem;line-height:1.45;color:var(--ink-soft,#424247);margin:0 0 10px}.adp .s a{color:inherit;text-decoration:underline}'+
      '.adp .p{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:.71875rem;color:var(--ink-faint,#6e6e73)}.adp .pb{flex:1;height:4px;border-radius:2px;background:#E6EEF8;overflow:hidden}.adp .pb i{display:block;height:100%;background:var(--cobalt,#0B67D0);transition:width .25s ease}'+
      '.adp h3{font-size:.9375rem;line-height:1.35;margin:2px 0 4px;color:var(--navy,#0A1A30)}.adp .h{font-size:.75rem;color:var(--ink-faint,#6e6e73);margin:0 0 8px}'+
      '.adp .o{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.adp .o button{border:1px solid var(--rule-mid,#D2D2D7);background:#fff;border-radius:999px;padding:6px 11px;font:inherit;font-size:.78125rem;color:var(--ink,#1d1d1f);cursor:pointer}'+
      '.adp .o button:hover,.adp .o button:focus-visible,.adp .o button[data-pre]{border-color:var(--cobalt,#0B67D0);color:var(--cobalt,#0B67D0)}.adp .o button[aria-pressed=true]{background:#EBF4FD;border-color:var(--cobalt,#0B67D0);color:var(--cobalt,#0B67D0)}'+
      '.adp input{width:100%;height:40px;padding:0 12px;border:1px solid var(--rule-mid,#D2D2D7);border-radius:10px;font:inherit;font-size:.875rem}'+
      '.adp .f{display:flex;justify-content:flex-end;margin-top:12px}.adp .nx{border:0;border-radius:999px;padding:8px 18px;background:var(--cobalt,#0B67D0);color:#fff;font:inherit;font-size:.8125rem;font-weight:600;cursor:pointer}.adp .nx[disabled]{opacity:.4;cursor:default}'+
      '.adp-pill{position:fixed;right:20px;bottom:20px;z-index:2900;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 8px 0 16px;border:0;border-radius:999px;background:var(--navy,#0A1A30);color:#fff;font:inherit;font-size:.8125rem;font-weight:600;box-shadow:0 16px 36px -14px rgba(10,26,48,.6);cursor:pointer}'+
      '.adp-pill .n{opacity:.7;font-weight:500}.adp-pill .x{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:15px;line-height:1}.adp-pill .x:hover{background:rgba(255,255,255,.26)}'+
      '@media (max-width:760px){.adp{right:12px;left:12px;bottom:12px;width:auto;max-height:55vh}.adp-pill{right:12px;bottom:12px}}'+
       
      'html.ws-product .adp,html.ws-product .adp-pill{display:none!important}'+
       
      'html.ws-packs .adp{display:none!important}'+
       
      '.rm-card{margin-bottom:0}body:has(.adp-pill) .rm-card,body:has(.adp) .rm-card{margin-bottom:72px}'+
      '@media (max-width:760px){html.ws-list .adp{max-height:42vh}}'+
      '@media (prefers-reduced-motion:no-preference){.adp,.adp-pill{animation:adpIn .32s cubic-bezier(.2,.8,.2,1)}@keyframes adpIn{from{opacity:0;transform:translateX(28px)}}}';
    document.head.appendChild(st);
  }
  function profileThanks(t){
    var box=document.createElement('div');
    box.className='adp';box.id='adpCard';box.setAttribute('role','status');
    box.innerHTML='<div class="bar"><span class="k">About you</span><button type="button" class="x" aria-label="Close">'+HIDE_ICON+'Close</button></div>'+(t.title===''?'':'<p class="t">'+esc(t.title||'Thank you.')+'</p>')+'<p class="s" style="margin:0">'+esc(t.body||'')+'</p>';
    placeCard(box);
    function close(){if(box.parentNode)box.parentNode.removeChild(box);}
    box.querySelector('.x').addEventListener('click',close);
    setTimeout(close,12000);
  }
   
  function placeCard(box){
    var pill=el('adpPill');if(pill)pill.parentNode.removeChild(pill);
    document.body.appendChild(box);
  }
  var MIN_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>';
  var HIDE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
  function profileCard(run,i,open){
    var old=el('adpCard');if(old)old.parentNode.removeChild(old);
    if(document.documentElement.classList.contains('ws-gated'))return;
    profileCss();
    var qs=run.qs;
    if(i>=qs.length){if(!run.extra)profileThanks(run.card.thanks||{});return;}
    var q=qs[i],pos=run.done+i+1,box=document.createElement('div'),pick=[];
    var intro=run.card.intro||{},card=run.card;
    box.className='adp';box.id='adpCard';box.setAttribute('role','dialog');box.setAttribute('aria-labelledby','adpQ');
    var left=qs.length,sub=run.done?(left===1?'Just one quick question left.':'Just '+left+' quick questions left.'):intro.sub;
    var line=card.line?'<p class="s">'+esc(card.line)+' <a href="'+esc(card.privacy)+'" target="_blank" rel="noopener">'+esc(card.line_link)+'</a></p>':'';
    var note=i===0&&run.note?'<p class="s">'+esc(run.note)+'</p>':'';
    var head=run.extra?note:(i===0&&intro.title?'<p class="t">'+esc(intro.title)+'</p>'+(sub?'<p class="s">'+esc(sub)+'</p>':'')+line+note:'');
    var prog=run.extra?'':'<div class="p"><span>Question '+pos+' of '+run.total+'</span><span class="pb"><i style="width:'+Math.round((pos-1)/run.total*100)+'%"></i></span></div>';
    var w=whoRead(),pre=((card.preselect||{})[q.field]||{})[q.field==='org_size'?w.size:w.role];
    var body=q.options?'<div class="o">'+q.options.map(function(o){return '<button type="button" data-v="'+esc(o.value)+'"'+(q.many?' aria-pressed="false"':'')+(o.value===pre?' data-pre':'')+'>'+esc(o.label)+'</button>';}).join('')+'</div>'
      :'<form id="adpForm"><input id="adpIn" maxlength="80" aria-labelledby="adpQ"></form>';
    box.innerHTML='<div class="bar"><span class="k">About you</span><button type="button" data-min aria-label="Minimise">'+MIN_ICON+'Minimise</button>'+
      '<button type="button" data-later aria-label="Hide these questions">'+HIDE_ICON+'Hide</button></div>'+
      head+prog+'<h3 id="adpQ">'+esc(q.ask)+'</h3>'+(q.hint?'<p class="h">'+esc(q.hint)+'</p>':'')+body+(q.line?'<p class="h" style="margin:10px 0 0">'+esc(q.line)+'</p>':'')+
      (q.many?'<div class="f"><button type="button" class="nx" disabled>Next</button></div>':'');
    placeCard(box);
    qTrack('question_shown',q,run.type);
    if(run.extra){try{sessionStorage.setItem(EXTRAS_KEY,String((+sessionStorage.getItem(EXTRAS_KEY)||0)+1));}catch(e){}}
    function send(v){
      var body={field:q.field,value:v,where:q.where||'P7'};if(q.again)body.again=true;
      estPost('/api/my/profile',body);if(q.options&&q.field!=='email_optin')hintSet(q.field,v);
      qTrack('question_answered',q,run.type);profileCard(run,i+1,true);
    }
    var nx=box.querySelector('.nx');
    Array.prototype.forEach.call(box.querySelectorAll('.o button'),function(b){b.addEventListener('click',function(){
      var v=b.getAttribute('data-v');
      if(!q.many){send(v);return;}
      var at=pick.indexOf(v);if(at<0)pick.push(v);else pick.splice(at,1);
      b.setAttribute('aria-pressed',at<0?'true':'false');nx.disabled=!pick.length;});});
    if(nx)nx.addEventListener('click',function(){if(pick.length)send(pick.slice());});
    var f=box.querySelector('#adpForm');if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=el('adpIn').value.trim();if(v)send(v);});
    function hide(){try{sessionStorage.setItem(LATER_KEY,'1');}catch(e){}qTrack('question_later',q,run.type);if(box.parentNode)box.parentNode.removeChild(box);
      var pl=el('adpPill');if(pl)pl.parentNode.removeChild(pl);}
    Array.prototype.forEach.call(box.querySelectorAll('[data-later]'),function(b){b.addEventListener('click',hide);});
    box.querySelector('[data-min]').addEventListener('click',function(){
      if(box.parentNode)box.parentNode.removeChild(box);
      var pl=document.createElement('div');pl.className='adp-pill';pl.id='adpPill';pl.setAttribute('role','button');pl.tabIndex=0;
      pl.innerHTML='<span>About you</span><span class="n">'+(run.extra?'':pos+' of '+run.total)+'</span><button type="button" class="x" aria-label="Hide these questions">&times;</button>';
      document.body.appendChild(pl);
      function reopen(){if(pl.parentNode)pl.parentNode.removeChild(pl);profileCard(run,i,true);}
      pl.addEventListener('click',function(e){if(e.target.closest('.x'))return;reopen();});
      pl.addEventListener('keydown',function(e){if(e.target.closest('.x'))return;if(e.key==='Enter'||e.key===' '){e.preventDefault();reopen();}});
      pl.querySelector('.x').addEventListener('click',function(e){e.stopPropagation();hide();});
    });
     
    if(!open||document.documentElement.classList.contains('ws-packs'))box.querySelector('[data-min]').click();
  }

   
  function phoneBar(){
    var mq=window.matchMedia&&matchMedia('(max-width:760px)'),bar=document.querySelector('.osx-bar'),acct=el('signalAuth');
    if(!mq||!bar||!acct||!acct.parentNode)return;
    var home=acct.parentNode,mark=document.createComment('account');home.insertBefore(mark,acct);
    var root=document.documentElement;
    function place(){
      var phone=mq.matches&&root.classList.contains('ws-in');
      if(phone&&acct.parentNode!==bar)bar.appendChild(acct);
      else if(!phone&&acct.parentNode!==home)home.insertBefore(acct,mark);
    }
    place();
    if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);
    if(window.MutationObserver)new MutationObserver(place).observe(root,{attributes:true,attributeFilter:['class']});
  }
  var started=false;
  function begin(){
    if(started)return;started=true;initTips();phoneBar();
     
    document.addEventListener('click',function(e){
       
      var _rn=e.target&&e.target.closest?e.target.closest('[data-rename]'):null;
      if(_rn){e.preventDefault();startRename(_rn.getAttribute('data-rename'));return;}
      var _rm=e.target&&e.target.closest?e.target.closest('[data-remove]'):null;
      if(_rm){e.preventDefault();startRemove(_rm.getAttribute('data-remove'));return;}
      var _ev=e.target&&e.target.closest?e.target.closest('[data-evidence]'):null;
      if(_ev){e.preventDefault();evOpen(_ev.getAttribute('data-evidence'));return;}
      var _dl=e.target&&e.target.closest?e.target.closest('[data-dl]'):null;
      if(_dl){e.preventDefault();var _mm=el('dlmenu-'+_dl.getAttribute('data-dl'));if(_mm)_mm.classList.toggle('hide');return;}
      var _em=e.target&&e.target.closest?e.target.closest('[data-email]'):null;
      if(_em){e.preventDefault();emailPack(_em.getAttribute('data-email'));return;}
      var _ca=e.target&&e.target.closest?e.target.closest('[data-certadd]'):null;
      if(_ca){e.preventDefault();certOpen(_ca.getAttribute('data-certadd'));return;}
      var _cd=e.target&&e.target.closest?e.target.closest('[data-certdel]'):null;
      if(_cd){e.preventDefault();certDelete(_cd.getAttribute('data-certdel'),_cd.getAttribute('data-certg'));return;}
      var _rq=e.target&&e.target.closest?e.target.closest('[data-req]'):null;
      if(_rq){e.preventDefault();openReq(_rq.getAttribute('data-req'));return;}
      var _rqa=e.target&&e.target.closest?e.target.closest('[data-reqadd]'):null;
      if(_rqa){e.preventDefault();reqStartAdd(_rqa.getAttribute('data-reqadd'));return;}
      var _rqt=e.target&&e.target.closest?e.target.closest('[data-reqattach]'):null;
      if(_rqt){e.preventDefault();reqEvOpen(REQG);return;}
      var pp=e.target&&e.target.closest?e.target.closest('[data-passport]'):null;
      if(pp){e.preventDefault();openPassport(pp.getAttribute('data-passport'));return;}
      var _rtb=e.target&&e.target.closest?e.target.closest('[data-retail]'):null;
      if(_rtb){e.preventDefault();openRetail(_rtb.getAttribute('data-retail'));return;}
      var _rdb=e.target&&e.target.closest?e.target.closest('[data-radar]'):null;
      if(_rdb){e.preventDefault();openRadar(_rdb.getAttribute('data-radar'));return;}
      var _csb=e.target&&e.target.closest?e.target.closest('[data-consumer]'):null;
      if(_csb){e.preventDefault();openConsumer(_csb.getAttribute('data-consumer'));return;}
      var v=e.target&&e.target.closest?e.target.closest('[data-modal]'):null;
      if(v){e.preventDefault();openModal(v.getAttribute('data-modal'),v.getAttribute('data-title'));return;}
      if(e.target.closest&&(e.target.closest('.out')||e.target.closest('.ftag')||e.target.closest('.oa')||e.target.closest('.view-pass')))return;
      var c=e.target.closest&&e.target.closest('.pcard');
       
      if(c){openDetail('product',c.getAttribute('data-g'));}
    });
    var _mx=el('hmX');if(_mx)_mx.onclick=closeModal;
    var _mm=el('hubModal');if(_mm)_mm.addEventListener('click',function(e){if(e.target===_mm)closeModal();});
    var _px=el('pmX');if(_px)_px.onclick=closeProd;
    var _pm=el('hubProd');if(_pm)_pm.addEventListener('click',function(e){if(e.target===_pm)closeProd();});
    var _ax=el('paX');if(_ax)_ax.onclick=closePass;
    var _pa=el('hubPass');if(_pa)_pa.addEventListener('click',function(e){if(e.target===_pa)closePass();});
    var _rx=el('rtX');if(_rx)_rx.onclick=closeRetail;
    var _rr=el('hubRetail');if(_rr)_rr.addEventListener('click',function(e){if(e.target===_rr)closeRetail();});
    var _cx=el('crX');if(_cx)_cx.onclick=closeRadar;
    var _cc=el('hubRadar');if(_cc)_cc.addEventListener('click',function(e){if(e.target===_cc)closeRadar();});
    var _adx=el('adX');if(_adx)_adx.onclick=closeAdd;
     
    document.addEventListener('click',function(e){
      var go=e.target.closest&&e.target.closest('[data-go-upload]');
      if(go){e.preventDefault();closeAdd();addmOpen(go.getAttribute('data-go-upload')||null);return;}
      if(!(e.target.closest&&e.target.closest('#rmAdd')))return;
      e.stopPropagation();
      addmOpen(null);
    });
    var _ada=el('hubAdd');if(_ada)_ada.addEventListener('click',function(e){if(e.target===_ada)closeAdd();});
    var _adl=el('adLookup');if(_adl)_adl.onclick=adLookup;
    var _adg=el('adGtin');if(_adg)_adg.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();adLookup();}});
    var _rqx=el('rqX');if(_rqx)_rqx.onclick=closeReq;
    var _rqm=el('hubReq');if(_rqm)_rqm.addEventListener('click',function(e){if(e.target===_rqm)closeReq();});
     
    (function(){
      if(window.__wsModals)return;
      var STACK=[];
      function vis(el){return el && !el.classList.contains('hide');}
      function top(){return STACK.length?STACK[STACK.length-1]:null;}
      function focusables(root){
        return [].slice.call(root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])'))
          .filter(function(n){return n.tagName==='IFRAME'||n.offsetWidth>0||n.offsetHeight>0||n===document.activeElement;});
      }
      function bgInert(on){
        var o=document.getElementById('osx'); if(o){on?o.setAttribute('inert',''):o.removeAttribute('inert');}
        var h=document.querySelector('.sig-hdr'); if(h){on?h.setAttribute('inert',''):h.removeAttribute('inert');}
      }
      function applyInert(){
        bgInert(STACK.length>0);
        STACK.forEach(function(s,i){ if(i===STACK.length-1)s.el.removeAttribute('inert'); else s.el.setAttribute('inert',''); });
      }
      function onOpen(el){
        if(STACK.some(function(s){return s.el===el;}))return;
        var opener=(document.activeElement&&document.activeElement!==document.body)?document.activeElement:null;
        STACK.push({el:el,opener:opener}); applyInert();
        setTimeout(function(){ if(!vis(el))return; var f=focusables(el);
          var pref=el.querySelector('input:not([type=hidden]),textarea')||f[0];
          if(pref){try{pref.focus();}catch(e){}} else { try{el.setAttribute('tabindex','-1');el.focus();}catch(e){} }
        },50);
      }
      function onClose(el){
        var idx=-1; for(var i=STACK.length-1;i>=0;i--){if(STACK[i].el===el){idx=i;break;}}
        if(idx<0)return; var rec=STACK.splice(idx,1)[0]; applyInert();
        setTimeout(function(){ var op=rec.opener; if(op&&document.contains(op)){try{op.focus();}catch(e){}} },0);
      }
      function watch(el){
        if(!el||el.__wsWatched)return; el.__wsWatched=1;
        var was=vis(el);
        new MutationObserver(function(){ var now=vis(el); if(now&&!was)onOpen(el); else if(!now&&was)onClose(el); was=now; })
          .observe(el,{attributes:true,attributeFilter:['class']});
        if(was)onOpen(el);
      }
      document.addEventListener('keydown',function(e){
        if(e.key!=='Tab')return; var t=top(); if(!t||!vis(t.el))return;
        var f=focusables(t.el); if(!f.length){e.preventDefault();return;}
        var first=f[0], last=f[f.length-1], a=document.activeElement;
        if(e.shiftKey){ if(a===first||!t.el.contains(a)){e.preventDefault();try{last.focus();}catch(_){}} }
        else { if(a===last||!t.el.contains(a)){e.preventDefault();try{first.focus();}catch(_){}} }
      },true);
      window.__wsModals={watch:watch};
    })();
    Array.prototype.forEach.call(document.querySelectorAll('.hm'),function(mm){mm.setAttribute('role','dialog');mm.setAttribute('aria-modal','true');window.__wsModals.watch(mm);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();closeProd();closePass();closeRetail();closeRadar();closeAdd();closeReq();}});
    var gs=el('gateSignin');if(gs)gs.onclick=function(){if(window.SignalAuth)SignalAuth.signIn();};
    Array.prototype.forEach.call(document.querySelectorAll('#locked [data-choice]'),function(b){
      b.addEventListener('click',function(){estTrack('workspace_preview_choice',{choice:b.getAttribute('data-choice')});});});
     
    if(document.documentElement.classList.contains('ws-out-early')&&!UID){showLocked();}
    if(window.SignalAuth){
      if(window.ADComponents)ADComponents.bindAuth(SignalAuth,function(){renderSide();});
      SignalAuth.onChange(estateAuth);SignalAuth.onChange(onAuth);
    }
    if(window.SignalTextiles&&SignalTextiles.onChange)SignalTextiles.onChange(engineMoved());
    if(window.SignalBatteries&&SignalBatteries.onChange)SignalBatteries.onChange(engineMoved());
    if(window.SignalBatteries&&SignalBatteries.onProblem)SignalBatteries.onProblem(function(){if(LOADED)repaint();});
    
     
    setTimeout(function(){if(!UID && el('gate') && !el('gate').classList.contains('hide')){showLocked();}},6000);
  }
  function waitForAuth(){ if(window.SignalAuth){begin();} else if(waitForAuth._n=(waitForAuth._n||0)+1, waitForAuth._n<80){setTimeout(waitForAuth,80);} else {begin();} }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',waitForAuth); else waitForAuth();
})();
