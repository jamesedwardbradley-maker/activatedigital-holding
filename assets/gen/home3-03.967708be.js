(function(){
  var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  var CALM=RM||(window.matchMedia&&matchMedia("(max-width:820px)").matches);
  function $(id){return document.getElementById(id);}

  if(!CALM&&"IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target);}});},{threshold:.4});
    [].forEach.call(document.querySelectorAll(".adx-notes"),function(n){n.classList.add("is-armed");io.observe(n);});
  }

  var run=$("hxRun"),graph=$("hxGraph");
  if(run&&graph){
    var body=graph.querySelector(".hx-g-body"),svg=$("hxSvg"),core=$("hxCore"),n=$("hxN"),logEl=$("hxLog");
    var srcs=[].slice.call(graph.querySelectorAll(".hx-srcs li")),flds=[].slice.call(graph.querySelectorAll(".hx-flds li"));
    var tags=flds.map(function(f){return f.querySelector("em").textContent;});
    var timers=[];
    var K=.95;
    function at(ms,fn){timers.push(setTimeout(fn,ms*K));}
    function box(el){var r=el.getBoundingClientRect(),o=body.getBoundingClientRect();return{l:r.left-o.left,t:r.top-o.top,r:r.right-o.left,b:r.bottom-o.top,cx:(r.left+r.right)/2-o.left,cy:(r.top+r.bottom)/2-o.top};}
    function curve(a,b,down){
      if(down){var m=(a.y+b.y)/2;return"M"+a.x+" "+a.y+" C"+a.x+" "+m+","+b.x+" "+m+","+b.x+" "+b.y;}
      var mx=(a.x+b.x)/2;return"M"+a.x+" "+a.y+" C"+mx+" "+a.y+","+mx+" "+b.y+","+b.x+" "+b.y;
    }
    var drawn="";
    function draw(){
      var c=box(core),down=c.l<box(srcs[0]).r,h="";
      var sb=Math.max.apply(null,srcs.map(function(el){return box(el).b;})),ft=Math.min.apply(null,flds.map(function(el){return box(el).t;}));
      srcs.forEach(function(el,i){var s=box(el),p=down?{x:s.cx,y:sb}:{x:s.r,y:s.cy},q=down?{x:c.cx,y:c.t}:{x:c.l,y:c.cy},d=curve(p,q,down);h+='<path d="'+d+'"/><path class="f" pathLength="100" data-s="'+i+'" d="'+d+'"/>';});
      flds.forEach(function(el,i){var f=box(el),p=down?{x:c.cx,y:c.b}:{x:c.r,y:c.cy},q=down?{x:f.cx,y:ft}:{x:f.l,y:f.cy},d=curve(p,q,down);h+='<path d="'+d+'"/><path class="f" pathLength="100" data-f="'+i+'" d="'+d+'"/>';});
      
      if(h!==drawn){svg.innerHTML=h;drawn=h;}
    }
    function pulse(sel,warn){var p=svg.querySelector(sel);if(!p)return;p.classList.remove("go","w");void p.getBoundingClientRect();if(warn)p.classList.add("w");p.classList.add("go");}
    function count(to){
      var from=+n.textContent||0,t0=performance.now();
      (function step(t){var k=Math.min(1,(t-t0)/340);n.textContent=Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(step);})(t0);
    }
    function log(txt){var p=logEl.children;p[0].textContent=p[1].textContent;p[1].textContent=txt;}
    function field(i,cls,to,src,warn){
      if(src!=null)pulse('[data-s="'+src+'"]',warn);
      setTimeout(function(){pulse('[data-f="'+i+'"]',warn);},src!=null?320*K:0);
      setTimeout(function(){flds[i].classList.add.apply(flds[i].classList,cls);if(to)count(to);},(src!=null?760:440)*K);
    }
    function reset(){
      timers.forEach(clearTimeout);timers=[];
      run.className="hx-run";n.textContent="0";logEl.children[0].textContent="";logEl.children[1].textContent="";
      core.className="hx-core";srcs.forEach(function(s){s.className="";});
      flds.forEach(function(f,i){f.className="";f.querySelector("em").textContent=tags[i];});
    }
    function final(){
      reset();run.className="hx-run s1 s5";n.textContent="22";
      srcs.forEach(function(s){s.className="on";});
      flds.forEach(function(f){if(f.getAttribute("data-k")==="ask"){f.className="on done";f.querySelector("em").textContent="Answered";}else f.className="on";});
      flds[2].className="on ok";
      log("resolved on evidence, both values kept");log("published at dppcode.org/01/09506000134352");
    }
    function play(){
      reset();draw();
      at(90,function(){run.classList.add("s1");core.classList.add("busy");log("reading what you have");});
      srcs.forEach(function(s,i){at(200+i*230,function(){s.classList.add("on");pulse('[data-s="'+i+'"]');});});
      at(1300,function(){field(0,["on"],3,0);log("identifier read from your Shopify product");});
      at(1650,function(){field(1,["on"],6,1);});
      at(2000,function(){field(3,["on"],9,2);log("care read from the label photo");});
      at(2450,function(){
        core.classList.add("warn");srcs[0].classList.add("w");srcs[1].classList.add("w");
        pulse('[data-s="0"]',1);pulse('[data-s="1"]',1);
        setTimeout(function(){pulse('[data-f="2"]',1);},320*K);
        setTimeout(function(){flds[2].classList.add("conf");flds[2].querySelector("em").textContent="2 sources disagree";},760*K);
        log("fibre: store says 100% cotton, supplier says organic");
      });
      at(3600,function(){
        core.classList.remove("warn");srcs[0].classList.remove("w");srcs[1].classList.remove("w");
        flds[2].classList.remove("conf");flds[2].classList.add("on","ok");flds[2].querySelector("em").textContent="Resolved";
        count(12);log("resolved on evidence, both values kept");
      });
      at(4250,function(){field(4,["on"],14,null);log("carbon and water from the regulatory model");});
      at(4600,function(){field(5,["on"],16,null);});
      at(5250,function(){field(6,["on"],0,null);field(7,["on"],0,null);log("6 questions left for you");});
      at(6600,function(){
        [6,7].forEach(function(i){flds[i].classList.add("done");flds[i].querySelector("em").textContent="Answered";});
        count(22);core.classList.remove("busy");log("published at dppcode.org/01/09506000134352");
      });
      at(8100,function(){run.classList.add("s5");});
      at(22100,play);
    }
    var live=false;
    if(CALM||!("IntersectionObserver" in window))final();
    else new IntersectionObserver(function(es){
      var v=es[0].isIntersecting;
      if(v&&!live){live=true;play();}
      else if(!v&&live){live=false;final();}
    },{threshold:.35}).observe(run);
    if("ResizeObserver" in window)new ResizeObserver(function(){draw();}).observe(body);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
  }

  var vs=$("hxVs");
  if(vs){
    if(CALM||!("IntersectionObserver" in window))vs.classList.add("go");
    else new IntersectionObserver(function(es,o){if(es[0].isIntersecting){vs.classList.add("go");o.disconnect();}},{threshold:.3}).observe(vs);
  }

  var steps=$("hxSteps");
  if(steps){
    var li=[].slice.call(steps.children),cur=0,auto=null;
    var rec=$("hxRec"),recSt=$("hxRecSt"),rows=rec?[].slice.call(rec.querySelectorAll("li")):[],rt=[];
    function record(s){
      if(!rec)return;
      rt.forEach(clearTimeout);rt=[];rec.setAttribute("data-s",s);
      rows.forEach(function(r){r.className="";r.querySelector("em").textContent="";});
      recSt.textContent=["reading","resolving","confirmed","live"][s];
      if(s===0)return;
      rows.forEach(function(r,k){
        var ask=r.getAttribute("data-ask");
        function set(){
          if(ask&&s===1){r.className="ask";r.querySelector("em").textContent="to confirm";}
          else{r.className="on";r.querySelector("em").textContent=ask?"confirmed":r.getAttribute("data-n");}
        }
        if(s===1&&!CALM)rt.push(setTimeout(set,250+k*320));else set();
      });
    }
    function show(i){
      cur=i;
      li.forEach(function(l,k){l.classList.toggle("on",k===i);l.querySelector("button").setAttribute("aria-pressed",k===i?"true":"false");});
      record([0,1,3][i]);
    }
    if(CALM)show(2);else record(0);
    li.forEach(function(l,i){l.querySelector("button").addEventListener("click",function(){clearInterval(auto);auto=null;show(i);});});
    if(!CALM&&"IntersectionObserver" in window){
      new IntersectionObserver(function(es){
        if(es[0].isIntersecting&&auto===null)auto=setInterval(function(){show((cur+1)%li.length);},4200);
        else if(!es[0].isIntersecting&&auto){clearInterval(auto);auto=null;}
      },{threshold:.4}).observe(steps);
    }
  }

  if(!CALM&&"IntersectionObserver" in window){
    var rv=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target);}});
    },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
    [].forEach.call(document.querySelectorAll(".hx-sec .hx-head,.hx-cmp,.hx-ev,.hx-pcs,.hx-map"),function(el){el.classList.add("hx-rv");rv.observe(el);});
  }

  var dock=$("hxDock"),hero=document.querySelector(".hx-hero"),doSec=$("activate");
  if(dock&&hero&&"IntersectionObserver" in window){
    var pastHero=false,atDo=false,atEnd=false,end=document.querySelector(".hx-trust");
    function sync(){dock.classList.toggle("up",pastHero&&!atDo&&!atEnd);}
    new IntersectionObserver(function(es){pastHero=!es[0].isIntersecting;sync();}).observe(hero);
    if(doSec)new IntersectionObserver(function(es){atDo=es[0].isIntersecting;sync();}).observe(doSec);
    
    if(end)new IntersectionObserver(function(es){atEnd=es[0].isIntersecting||es[0].boundingClientRect.top<0;sync();}).observe(end);
  }

  var map=$("hxMap"),msvg=$("hxMapSvg"),mcore=$("hxCoreRec");
  if(map&&msvg&&mcore){
    function mdraw(){
      if(getComputedStyle(msvg).display==="none")return;
      var o=map.getBoundingClientRect(),c=mcore.getBoundingClientRect(),h="",k=0;
      [].forEach.call(map.querySelectorAll(".hx-nodes a"),function(a){
        var r=a.getBoundingClientRect(),left=r.right<c.left;
        var x1=(left?c.left:c.right)-o.left,y1=c.top+c.height/2-o.top,x2=(left?r.right:r.left)-o.left,y2=r.top+r.height/2-o.top,mx=(x1+x2)/2;
        var d="M"+x1+" "+y1+" C"+mx+" "+y1+","+mx+" "+y2+","+x2+" "+y2;
        h+='<path d="'+d+'"/>'+(CALM?"":'<path class="f" d="'+d+'"/>');k++;
      });
      msvg.innerHTML=h;
    }
    mdraw();
    if("ResizeObserver" in window)new ResizeObserver(mdraw).observe(map);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mdraw);
  }
})();
