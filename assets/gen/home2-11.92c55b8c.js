
(function(){var h=document.documentElement;if(!h.classList.contains('sl-anim'))return;var done=false;function reveal(){if(done)return;done=true;h.classList.remove('sl-anim');}function go(){setTimeout(reveal,600);}if(document.readyState==='complete')go();else window.addEventListener('load',go);setTimeout(reveal,2500);})();
 
(function(){
  "use strict";
  var GTIN="5060000000000";
  var gEl=document.getElementById('sl-gtin'),
      fx=document.getElementById('sl-flyxls'), fi=document.getElementById('sl-flyimg'),
      term=document.getElementById('sl-term'),
      steps=[].slice.call(document.querySelectorAll('#sl-pipe .slstep')),
      ocs=[document.getElementById('sl-ocpass'),document.getElementById('sl-ocretail'),document.getElementById('sl-occonsumer')],
      outwait=document.getElementById('sl-outwait');
  if(!gEl||!fx||!fi||!term||!ocs[0])return;
  var timers=[];
  function clear(){timers.forEach(clearTimeout);timers=[];}
  function at(ms,fn){timers.push(setTimeout(fn,ms*1.5));}
  function reset(){
    gEl.textContent=''; term.classList.remove('slshow');
    [fx,fi].forEach(function(f){f.classList.remove('slfly-in','slfly-out');});
    steps.forEach(function(s){s.classList.remove('slon');});
    ocs.forEach(function(c){c.classList.remove('slup','slaway');});
    if(outwait)outwait.style.opacity='1';
  }
  function type(str,i){ if(i>str.length)return; gEl.textContent=str.slice(0,i); at(80,function(){type(str,i+1);}); }
  function fly(f,inAt,outAt){ at(inAt,function(){f.classList.add('slfly-in');}); at(outAt,function(){f.classList.remove('slfly-in');f.classList.add('slfly-out');}); }
  function roll(card,upAt,awayAt){ at(upAt,function(){ card.classList.remove('slaway'); card.classList.add('slup'); if(outwait)outwait.style.opacity='0'; }); at(awayAt,function(){ card.classList.remove('slup'); card.classList.add('slaway'); }); }
  function cycle(){
    clear(); reset();
    fly(fx,300,1300);
    fly(fi,1550,2550);
    at(2800,function(){term.classList.add('slshow');type(GTIN,1);});
    steps.forEach(function(s,i){ at(1300+i*520,function(){s.classList.add('slon');}); });
    roll(ocs[0],1300,2350);
    roll(ocs[1],2550,3600);
    roll(ocs[2],3900,4950);
    at(6400,cycle);
  }
  cycle();

  
  var hub=document.getElementById('sl-hub');
  if(hub && window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    var raf=null;
    hub.addEventListener('mousemove',function(e){
      var r=hub.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-0.5, y=(e.clientY-r.top)/r.height-0.5;
      if(raf)cancelAnimationFrame(raf);
      raf=requestAnimationFrame(function(){ hub.style.transform='rotateX('+(-y*4).toFixed(2)+'deg) rotateY('+(x*5).toFixed(2)+'deg)'; });
    });
    hub.addEventListener('mouseleave',function(){ hub.style.transform='rotateX(0) rotateY(0)'; });
  }

  
  (function(){
    var svg=document.getElementById('sl-qr'); if(!svg)return; var N=25, seed=7, cells='';
    function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
    function finder(x,y){ for(var i=0;i<7;i++)for(var j=0;j<7;j++){var on=(i===0||i===6||j===0||j===6||(i>=2&&i<=4&&j>=2&&j<=4));if(on)cells+='<rect x="'+(x+i)+'" y="'+(y+j)+'" width="1" height="1" fill="#0A1A30"/>';} }
    for(var y=0;y<N;y++)for(var x=0;x<N;x++){ var inF=((x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9)); if(inF)continue; if(rnd()>0.55)cells+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="#0A1A30"/>'; }
    finder(0,0);finder(N-7,0);finder(0,N-7);
    svg.innerHTML=cells;
  })();

  
  function animateBadges(){
    var bb=document.querySelector('.slbadges'); if(bb)bb.classList.add('slgo');
    document.querySelectorAll('.slbadges [data-count]').forEach(function(el){
      var to=parseFloat(el.getAttribute('data-count')), suf=el.getAttribute('data-suffix')||'';
      var t0=null, dur=1400;
      function step(ts){ if(!t0)t0=ts; var p=Math.min(1,(ts-t0)/dur); el.textContent=Math.round(to*p)+suf; if(p<1)requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }
  var fired=false;
  var bt=document.querySelector('.slbadges');
  if(bt && 'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting&&!fired){fired=true;animateBadges();} }); },{threshold:.4});
    io.observe(bt);
  } else { animateBadges(); }
})();
