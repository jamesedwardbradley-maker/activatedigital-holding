
 
(function(){
  function adEsc(v){return String(v==null?"":v).replace(/[&<>"]/g,function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});}
   
  window.adEsc=adEsc;
  var hiEsc=adEsc;

(function(){
   
  var h=document.querySelector(".sig-hdr");
  if(!h)return;
  var v=Math.round(h.getBoundingClientRect().height);
  if(v>0)document.documentElement.style.setProperty("--ad-hdr-h",v+"px");
})();
   
  var MK_MON={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
  var MK_ABBR=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var MK_ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '+
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M12.5 6l6 6-6 6"/></svg>';
  var mkNext=null, mkTimer=0;
  function mkDates(v){
    var re=/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/g,m,out=[];
    while((m=re.exec(v))){
      var mo=MK_MON[m[2].toLowerCase()];
      if(mo!=null)out.push(new Date(+m[3],mo,+m[1]).getTime());
    }
    return out;
  }
  function mkTone(r){
    var u=(r.st||"").toUpperCase();
    if(r.now)return "is-now";
    if(u.indexOf("ADOPTED")>-1||u.indexOf("TRANSPOSITION")>-1)return "is-soon";
    return "";
  }
  function mkKind(dt){
     
    var i2=dt.indexOf("-");
    var k=(i2>-1?dt.slice(i2+1):dt).replace(/^[\s–—-]+/,"").split(";")[0].trim();
    return k.charAt(0).toUpperCase()+k.slice(1);
  }
  function mkAct(v){
     
    var t=(v||"").replace(/^[A-Z][A-Z\- ]{2,}:\s*/,"");
    t=t.split(/\s(?=[A-Z][A-Z\- ]{2,}:)/)[0].trim().replace(/[.;,]+$/,"");
    return t?t.charAt(0).toUpperCase()+t.slice(1)+".":"";
  }
  function mkParse(txt){
    var doc=new DOMParser().parseFromString(txt,"text/html");
    var out={rows:[],verified:""};
    var t=doc.querySelector(".k-dates time[datetime]");
    if(t)out.verified=t.getAttribute("datetime")||"";
    [].forEach.call(doc.querySelectorAll("table tr"),function(tr){
      var th=tr.querySelector('th[scope="row"]'); if(!th)return;
      function cell(h){
        var n=tr.querySelector('td[data-kc-h="'+h+'"]');
        return n?(n.textContent||"").replace(/\s+/g," ").trim():"";
      }
      var a=tr.querySelector('td[data-kc-h="Specialist owner"] a');
      var href=a?(a.getAttribute("href")||""):"";
      out.rows.push({
        n:(th.textContent||"").replace(/\s+/g," ").trim(),
        st:cell("Status"), dt:cell("Exact date and date type"),
        act:mkAct(cell("Business action")),
        href:(href.charAt(0)==="/")?href:""
      });
    });
    return out;
  }
   
  function mkRank(d){
    if(!d||!d.rows||!d.rows.length)return null;
    var today=new Date(); today.setHours(0,0,0,0);
    var rows=d.rows.map(function(r){
      var ds=mkDates(r.dt), up=null, past=null;
      for(var i2=0;i2<ds.length;i2++){
        if(ds[i2]>=today.getTime()){ if(up===null||ds[i2]<up)up=ds[i2]; }
        else if(past===null||ds[i2]>past)past=ds[i2];
      }
      r.at=(up!==null)?up:past; r.up=(up!==null); r.tone=mkTone(r); return r;
    }).filter(function(r){return r.at!=null;});
    if(!rows.length)return null;
    rows.sort(function(a,b){
      if(a.up!==b.up)return a.up?-1:1;
      return a.up?(a.at-b.at):(b.at-a.at);
    });
    var soon=rows.filter(function(r){return r.up;});
    return {rows:rows, next:(soon.length?soon[0].at:null), total:d.total==null?d.rows.length:d.total,
            live:d.live==null?d.rows.filter(function(r){return mkTone(r)==="is-now";}).length:d.live,
            verified:d.verified||""};
  }
  function mkDays(at){return Math.max(0,Math.ceil((at-Date.now())/86400000));}
  function mkGap(r){
     
    if(r.up){
      var g=mkDays(r.at);
      return g===0?"today":(g<400?g+"d":Math.round(g/365)+"y");
    }
    var u=(r.st||"").toUpperCase();
    if(r.now)return "in force";
    if(u.indexOf("PROPOSED")>-1)return "proposed";
    if(u.indexOf("PENDING")>-1)return "pending";
    if(u.indexOf("TRANSPOSITION")>-1)return "national";
    if(u.indexOf("ADOPTED")>-1)return "adopted";
    return "";
  }
  function mkVerified(v){
    if(!v)return "";
    var d=new Date(v+"T00:00:00");
    return isNaN(d)?"":("Verified "+d.getDate()+" "+MK_ABBR[d.getMonth()]+" "+d.getFullYear());
  }

  var MK_VIEW, MK_SUBS=[], MK_ASKED=false;
  function mkOn(fn){
    MK_SUBS.push(fn);
    if(MK_VIEW!==undefined)fn(MK_VIEW);
    mkAsk();
  }
  function mkTell(v){
    MK_VIEW=v;
    MK_SUBS.forEach(function(fn){try{fn(v);}catch(e){}});
  }
  function mkAsk(){
    if(MK_ASKED)return; MK_ASKED=true;
     
    try{
      var node=document.getElementById("adMarketFeedData");
      var c=node?JSON.parse(node.textContent||"null"):null;
      if(c&&c.rows&&c.rows.length){mkTell(mkRank(c));return;}
    }catch(e){}
     
    mkTell(null);
  }

   
  function mkTickOn(){
    var el2=document.getElementById("mkTick");
    if(!el2||!mkNext)return;
    var left=mkNext-Date.now();
    if(left<0){el2.textContent="applies now";return;}
    if(left>172800000){
      var t=new Date(mkNext);
      el2.textContent="to "+t.getDate()+" "+MK_ABBR[t.getMonth()];
      return;
    }
    var h=Math.floor(left/3600000), mi=Math.floor(left/60000)%60, se=Math.floor(left/1000)%60;
    function pad(v){return v<10?"0"+v:""+v;}
    el2.textContent=pad(h)+":"+pad(mi)+":"+pad(se);
  }
  function mkPaint(v){
    var list=document.getElementById("mkList");
    if(!list)return false;
    if(!v){
      if(list.querySelector(".mk-sk")){
        list.innerHTML='<p class="mk-err">The radar could not be read just now. Open the Action Radar below for the current dates.</p>';
        list.removeAttribute("aria-busy");
      }
      return false;
    }
    function put(id,val){var n=document.getElementById(id);if(n)n.textContent=val;}
    put("mkTot",String(v.total));
    put("mkLive",String(v.live));
    mkNext=v.next;
    if(mkNext){
      put("mkDays",mkDays(mkNext)+"d");
      mkTickOn();
      if(!mkTimer&&(mkNext-Date.now())<=172800000)mkTimer=setInterval(mkTickOn,1000);
    }else{
      put("mkDays",String(v.live));
      put("mkTick","in force now");
    }
    list.innerHTML=v.rows.slice(0,3).map(function(r,i2){
      var dd=new Date(r.at);
      var tag=r.up?(mkDays(r.at)<=60?"is-soon":""):r.tone;
      var open=r.href?("<a class=\"mk-r\" title=\""+hiEsc(r.n)+"\" href=\""+hiEsc(r.href)+"\">"):
        ('<span class="mk-r" title="'+hiEsc(r.n)+'">');
      return open+
        '<span class="mk-d" aria-hidden="true"><b>'+dd.getDate()+"</b><i>"+MK_ABBR[dd.getMonth()]+"</i></span>"+
        '<span class="mk-m"><b><span class="mk-dot '+r.tone+'"></span><em>'+hiEsc(r.n)+"</em></b>"+
          "<span>"+hiEsc(mkKind(r.dt)||r.st)+"</span></span>"+
        '<span class="mk-g '+tag+'">'+mkGap(r)+"</span>"+
        (r.href?"</a>":"</span>");
    }).join("");
    list.removeAttribute("aria-busy");
    var until=document.getElementById("mkUntil"), first=v.rows[0];
    if(until&&first){
      until.textContent="until "+first.n;
      if(first.href)until.setAttribute("href",first.href);
    }
    [].forEach.call(list.querySelectorAll(".mk-r"),function(r,i2){r.style.animationDelay=(i2*70)+"ms";});
    return true;
  }
   
  var MK_SHOT_TOP=0.207;
  function mkFit(){
    var card=document.querySelector(".mk-card"), shot=document.querySelector(".sa-shot"),
        list=document.getElementById("mkList");
    if(!card||!list)return;
    var n=list.querySelectorAll(".mk-r").length;
    if(!n)return;
    list.removeAttribute("data-fit");
    if(!shot)return;
    var c=card.getBoundingClientRect(), p=shot.getBoundingClientRect();
    if(!p.height||c.right<=p.left)return;
    var limit=p.top+p.height*MK_SHOT_TOP;
    for(var keep=n;keep>1;keep--){
      if(card.getBoundingClientRect().bottom<=limit)break;
      list.setAttribute("data-fit",String(keep-1));
    }
  }
  var mkFitT=0;
  window.addEventListener("resize",function(){
    clearTimeout(mkFitT); mkFitT=setTimeout(mkFit,140);
  });
  var mkHeroOn=false;
  function mkHero(){
    if(mkHeroOn||!document.getElementById("mkList"))return;
    mkHeroOn=true;
    mkOn(function(v){ if(mkPaint(v))mkFit(); });
  }

   
  function khPaint(v){
    var rows=document.getElementById("khRows");
    if(!rows)return;
    rows.removeAttribute("aria-busy");
    if(!v){
      rows.innerHTML='<p class="kh-fall">The market feed could not be read just now. The Action Radar has the current dates and the action each one creates.</p>';
      return;
    }
    function put(id,val){var n=document.getElementById(id);if(n)n.textContent=val;}
    put("khTot",String(v.total));
    put("khLive",String(v.live));
    put("khNext",v.next?(mkDays(v.next)+"d"):"—");
    put("khVf",mkVerified(v.verified));
    var bar=document.getElementById("khBar");
    if(bar)bar.removeAttribute("hidden");
    rows.innerHTML=v.rows.slice(0,3).map(function(r){
      var dd=new Date(r.at);
      var tag=r.up?(mkDays(r.at)<=60?"is-soon":""):r.tone;
      var body=r.act||mkKind(r.dt)||r.st;
      var open=r.href?('<a class="kh-r" href="'+hiEsc(r.href)+'">'):'<div class="kh-r">';
      var read=r.href?(' <em class="kh-read">Read on'+MK_ARROW+"</em>"):"";
      return open+
        '<span class="kh-d" aria-hidden="true"><b>'+dd.getDate()+"</b><i>"+MK_ABBR[dd.getMonth()]+"</i></span>"+
        '<span class="kh-m"><b><span class="kh-dot '+r.tone+'"></span>'+hiEsc(r.n)+"</b>"+
          "<span>"+hiEsc(body)+read+"</span></span>"+
        '<span class="kh-g '+tag+'">'+mkGap(r)+"</span>"+
        (r.href?"</a>":"</div>");
    }).join("");
  }
  if(document.getElementById("khRows"))mkOn(khPaint);

   
  (function(){
    var host=document.getElementById("khAsk"); if(!host)return;
    var rows=[].map.call(host.querySelectorAll(".kh-qs"),function(g){
      var cards=[].slice.call(g.querySelectorAll(".kh-q"));
      var pool=cards.map(function(a){
        return {href:a.getAttribute("href"),
                q:a.querySelector(".kh-m>b").textContent,
                d:a.querySelector(".kh-m>span").firstChild.nodeValue};
      });
      cards.slice(1).forEach(function(a){a.parentNode.removeChild(a);});
      return {el:cards[0], pool:pool, at:0};
    }).filter(function(r){return r.pool.length>1;});
    if(!rows.length)return;
    try{ if(matchMedia("(prefers-reduced-motion:reduce)").matches)return; }catch(e){}
    var n=0, held=false;
    function hold(v){return function(){held=v;};}
    host.addEventListener("mouseenter",hold(true));
    host.addEventListener("mouseleave",hold(false));
    host.addEventListener("focusin",hold(true));
    host.addEventListener("focusout",hold(false));
    function turn(){
      if(!held&&!document.hidden){
        var r=rows[n%rows.length];
        r.at=(r.at+1)%r.pool.length;
        var next=r.pool[r.at], el=r.el;
        el.classList.add("is-swap");
        setTimeout(function(){
          el.setAttribute("href",next.href);
          el.querySelector(".kh-m>b").textContent=next.q;
          el.querySelector(".kh-m>span").firstChild.nodeValue=next.d+" ";
          el.classList.remove("is-swap");
        },170);
        n++;
      }
      setTimeout(turn,3600);
    }
    setTimeout(turn,3600);
  })();
   
  var authWrap=document.querySelector(".sig-auth-wrap");
  function signedIn(){
    if(window.AUTHUSER)return true;
    return !!(authWrap&&authWrap.getAttribute("data-signed")==="in");
  }
  window.adSignedIn=signedIn;
   
  document.addEventListener("click",function(e){
    if(signedIn()||!e.target.closest)return;
    if(!e.target.closest("#uploadNow,[data-start-now]"))return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.href="/workspace";
  },true);
   
  var hi=document.getElementById("adHome");

  function hiGreet(){
    var h;try{h=new Date().getHours();}catch(e){h=null;}
    if(h===null)return "Welcome back";
    return h<12?"Good morning":(h<18?"Good afternoon":"Good evening");
  }
  function hiName(){
    var u=window.AUTHUSER;
    var n=(u&&(u.displayName||u.email))||"";
    if(!n)return "";
    n=String(n).split("@")[0].split(/\s+/)[0];
    return n?n.charAt(0).toUpperCase()+n.slice(1):"";
  }
  function hiWhen(t){
    var ms=Date.parse(t||"");if(!ms)return "";
    var d=Math.floor((Date.now()-ms)/1000);
    if(d<90)return "Updated just now";
    if(d<3600)return "Updated "+Math.round(d/60)+"m ago";
    if(d<86400)return "Updated "+Math.round(d/3600)+"h ago";
    if(d<2592000)return "Updated "+Math.round(d/86400)+"d ago";
    try{return "Updated "+new Date(ms).toLocaleDateString(undefined,{day:"numeric",month:"short"});}catch(e){return "";}
  }
  function hiIni(p2){
    var t=(p2.brand||p2.name||"").replace(/[^A-Za-z0-9 ]/g," ").trim().split(/\s+/);
    return ((t[0]||"?").charAt(0)+((t[1]||"").charAt(0)||"")).toUpperCase();
  }
   
  var hiLoaded=false, hiAt=0;
  function hiKpi(m){
    var k=document.getElementById("adHiKpi");
    if(!k||!m)return;
    var cells=[];
    if(m.products!=null)cells.push(['<b>'+m.products+"</b>","products"]);
    if(m.avg_completeness!=null)cells.push(['<b>'+m.avg_completeness+"<small>%</small></b>","complete"]);
    if(m.avg_retail_readiness!=null)cells.push(['<b>'+m.avg_retail_readiness+"<small>%</small></b>","retail ready"]);
    if(m.alerts)cells.push(['<b>'+m.alerts+"</b>","open alerts",1]);
    else if(m.certs_expiring_90)cells.push(['<b>'+m.certs_expiring_90+"</b>","certs expiring",1]);
    if(!cells.length)return;
    k.innerHTML=cells.slice(0,3).map(function(c){
      return '<div class="ad-hi-k'+(c[2]?" is-warn":"")+'">'+c[0]+"<span>"+c[1]+"</span></div>";
    }).join("");
    k.hidden=false;
  }
  function hiRow(x,pct,note){
    var g=x.gtin||"";
    var meter=(pct==null)?"":'<span class="ad-hi-mt" aria-hidden="true"><i class="'+(pct<60?"is-low":"")+
      '" style="width:'+Math.max(3,Math.min(100,pct))+'%"></i></span>';
    return '<a class="ad-hi-r" href="/workspace?gtin='+encodeURIComponent(g)+'">'+
      '<span class="ad-hi-ini" aria-hidden="true">'+hiEsc(hiIni(x))+"</span>"+
      '<span class="ad-hi-m"><b>'+hiEsc(x.name||"Unnamed product")+"</b>"+
        "<span>"+hiEsc(x.brand||"")+(x.brand?" \u00b7 ":"")+"GTIN "+hiEsc(g)+"</span></span>"+
      meter+
      (note?'<span class="ad-hi-w">'+hiEsc(note)+"</span>":"")+
      '<span class="ad-hi-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>'+
    "</a>";
  }
  function hiLoadRadar(force){
    if(!hi)return;
    if(hiLoaded&&!force)return;
    if(force&&Date.now()-hiAt<90000)return;
    hiLoaded=true; hiAt=Date.now();
    var sec=document.getElementById("adHiResume"), rows=document.getElementById("adHiRows");
    if(!sec||!rows)return;
    if(!(window.SignalAuth&&window.SignalAuth.token))return;
     
    var svcBase=(window.AD_API_BASE||"");
    function get(path,tk){
      return (window.ADFetch||window.fetch)(svcBase+path,{headers:{Authorization:"Bearer "+tk}})
        .then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});
    }
    window.SignalAuth.token().then(function(tk){
      if(!tk)return null;
      return Promise.all([get("/api/my/products",tk),get("/api/my/analytics",tk)]);
    }).then(function(res){
      if(!res)return;
      var list=((res[0]&&res[0].products)||[]).slice();
      var m=(res[1]&&res[1].snapshot&&res[1].snapshot.metrics)||null;
      hiKpi(m);
      var weak=(m&&m.weakest)||[];
      var html="";
      if(weak.length){
         
        html=weak.slice().sort(function(a,b){
          return (a.percent==null?101:a.percent)-(b.percent==null?101:b.percent);
        }).slice(0,4).map(function(x){
          return hiRow(x,x.percent,x.percent!=null?(x.percent+"% complete"):"not built yet");
        }).join("");
      }else if(list.length){
        html=list.sort(function(x,y){
          return (Date.parse(y.updated||y.at||"")||0)-(Date.parse(x.updated||x.at||"")||0);
        }).slice(0,4).map(function(x){return hiRow(x,null,hiWhen(x.updated||x.at));}).join("");
      }
      rows.innerHTML=html||'<p class="ad-hi-empty">Nothing on the radar yet. Add your first product with one of the actions above.</p>';
      [].forEach.call(rows.querySelectorAll(".ad-hi-r"),function(r,i2){
        r.style.animationDelay=(i2*55)+"ms";
      });
      sec.hidden=false;
    }).catch(function(){ hiLoaded=false; });
  }
   
  var authReported=false;
  function authKnown(){return authReported;}
  function hiApply(){
    var known=authKnown();
    var on=signedIn();
    if(!known)on=document.documentElement.classList.contains("ad-signed");
     
    if(!on && window.ADHasSession && window.ADHasSession())on=true;
    document.documentElement.classList.toggle("ad-signed",on);
    if(!hi)return;
    hi.hidden=!on;
    if(!on)return;
    var h=document.getElementById("adHiH");
    if(h){
      var n=hiName()||((window.__adSess&&window.__adSess.n)||"");
      if(n||h.textContent==="Welcome back")h.textContent=n?(hiGreet()+", "+n):hiGreet();
    }
    if(known)hiLoadRadar(false);
    if(window.mkHero)window.mkHero();
  }
  function hiBind(){
    if(!(window.SignalAuth&&typeof window.SignalAuth.onChange==="function"))return false;
    window.SignalAuth.onChange(function(){authReported=true;hiApply();});
    return true;
  }

  if(hi){
    hiApply();
    if(authWrap&&window.MutationObserver){
      try{new MutationObserver(hiApply).observe(authWrap,{attributes:true,attributeFilter:["data-signed"]});}catch(e){}
    }
    try{
      var cfg2=window.SignalAuthConfig||(window.SignalAuthConfig={});
      var prev2=cfg2.onChange;
      cfg2.onChange=function(u){
        if(typeof prev2==="function"){try{prev2(u);}catch(e){}}
        authReported=true; hiApply();
      };
    }catch(e){}
    if(!hiBind())document.addEventListener("DOMContentLoaded",hiBind);
    document.addEventListener("visibilitychange",function(){
      if(document.hidden||hi.hidden)return;
      hiLoadRadar(true); mkTickOn();
    });
  }

   
  mkHero();
  window.mkHero=function(){mkHero();mkFit();};
})();
