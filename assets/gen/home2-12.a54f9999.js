
(function(){
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  document.querySelectorAll('svg[data-qr]').forEach(function(svg){
    var n=25,seed=20250608,mods=[],i,j;
    function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
    for(i=0;i<n;i++){mods[i]=[];for(j=0;j<n;j++)mods[i][j]=rnd()>.52?1:0;}
    function finder(r,c){
      for(i=-1;i<8;i++)for(j=-1;j<8;j++){
        var y=r+i,x=c+j;if(y<0||x<0||y>=n||x>=n)continue;
        var on=(i>=0&&i<7&&j>=0&&j<7)&&(i===0||i===6||j===0||j===6||(i>=2&&i<=4&&j>=2&&j<=4));
        mods[y][x]=on?1:0;
      }
    }
    finder(0,0);finder(0,n-7);finder(n-7,0);
    var d='';
    for(i=0;i<n;i++)for(j=0;j<n;j++)if(mods[i][j])d+='M'+j+' '+i+'h1v1h-1z';
    svg.innerHTML='<path fill="#0A1A30" d="'+d+'"/>';
  });

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('sk-in');io.unobserve(e.target);}});
  },{threshold:.16,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.sk-reveal').forEach(function(el){io.observe(el);});

   
  (function(){
    var figs=[].slice.call(document.querySelectorAll('.sa-fig[data-count]'));
    if(!figs.length)return;
    var calm=false; try{calm=matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){}
    if(calm)return;
    figs.forEach(function(el){el.textContent='0';});
    var DUR=1100, t0=null;
    function step(ts){
      if(t0===null)t0=ts;
      var p=Math.min(1,(ts-t0)/DUR), e=1-Math.pow(1-p,3);
      figs.forEach(function(el){
        el.textContent=String(Math.round((+el.getAttribute('data-count'))*e));
      });
      if(p<1)requestAnimationFrame(step);
    }
    setTimeout(function(){requestAnimationFrame(step);},150);
  })();



  var panes=[].slice.call(document.querySelectorAll('.sk-pane')),
      pills=[].slice.call(document.querySelectorAll('#osPills span')),
      rails=[].slice.call(document.querySelectorAll('.sk-osico')),
      spine=document.getElementById('checks'),
      spineFill=document.getElementById('spineFill'),
      spineHead=document.getElementById('spineHead'),
      checks=[].slice.call(document.querySelectorAll('#checks .sk-chk')),
      typeEl=document.getElementById('gtinType'),
      prog=document.getElementById('osProg'),
      ringBar=document.getElementById('ringBar'),
      ringPct=document.getElementById('ringPct'),
      code='05060000000000',
      TOTAL=23250,stage=-1,timers=[],progTimer=null;

  var MAP=[0,1,2,3];

  var fchips=[].slice.call(document.querySelectorAll('.sk-fchip'));

  function makeFlyer(el){
    var sr=stageEl.getBoundingClientRect(),r=el.getBoundingClientRect();
    var f=document.createElement('div');
    f.className='sk-flyer';
    f.style.cssText='left:'+(r.left-sr.left)+'px;top:'+(r.top-sr.top)+'px;width:'+r.width+'px;height:'+r.height+'px';
    var c=el.cloneNode(true);
    c.removeAttribute('id');
    [].forEach.call(c.querySelectorAll('[id]'),function(n){n.removeAttribute('id');});
    f.appendChild(c);
    stageEl.appendChild(f);
    return {f:f,sw:sr.width,x:r.left-sr.left,w:r.width};
  }
  function nextFrame(fn){requestAnimationFrame(function(){requestAnimationFrame(fn);});}

  function flyIn(el,at){
    later(function(){
      var o=makeFlyer(el);
      o.f.style.opacity='0';
      o.f.style.transform='translate('+(-(o.x+o.w+110))+'px,-64px) rotate(-7deg) scale(.86)';
      nextFrame(function(){
        o.f.style.transition='transform 1.15s cubic-bezier(.19,.86,.28,1),opacity .28s linear';
        o.f.style.opacity='1';
        o.f.style.transform='none';
      });
      later(function(){el.classList.add('sk-landed');o.f.remove();},1180);
    },at);
  }

  function flyOut(el,at){
    later(function(){
      var o=makeFlyer(el);
      el.classList.add('sk-sent');
      nextFrame(function(){
        o.f.style.transition='transform .82s cubic-bezier(.45,0,.85,.4),opacity .58s ease-in .2s';
        o.f.style.transform='translate('+(o.sw-o.x+80)+'px,-18px) rotate(3deg) scale(.94)';
        o.f.style.opacity='0';
      });
      later(function(){o.f.remove();},960);
    },at);
  }

  function clearFlyers(){
    [].forEach.call(stageEl.querySelectorAll('.sk-flyer'),function(n){n.remove();});
    fchips.forEach(function(c){c.classList.remove('sk-landed');});
  }

  function clear(){timers.forEach(function(t){typeof t==='function'?t():clearTimeout(t);});timers=[];}
  function later(fn,ms){timers.push(setTimeout(fn,ms));}

  function show(i){
    stage=i;
    panes.forEach(function(p,k){p.classList.toggle('sk-on',k===i);});
    pills.forEach(function(p,k){p.classList.toggle('sk-on',k===MAP[i]);});
    rails.forEach(function(r,k){r.classList.toggle('sk-on',k===MAP[i]);});
  }

  function typeCode(k){
    if(stage!==0)return;
    typeEl.textContent=code.slice(0,k);
    if(k<code.length)later(function(){typeCode(k+1);},80);
  }

  var stageEl=document.getElementById('stage'),
      dash=document.querySelector('.sk-dash'),
      dCursor=document.getElementById('dCursor'),
      cTip=document.getElementById('cTip'),
      aiRet=document.getElementById('aiRet'),
      aiFlag=document.getElementById('aiFlag'),
      aiVerdict=document.getElementById('aiVerdict'),
      aiSteps=[].slice.call(document.querySelectorAll('#aiSteps .sk-st')),

      outCards=[].slice.call(document.querySelectorAll('.sk-outs .sk-ocard')),
      seals=[].slice.call(document.querySelectorAll('.sk-outs .sk-seal')),
      sentMsg=document.getElementById('sentMsg');

  function at(el){
    var r=dash.getBoundingClientRect(),o=el.getBoundingClientRect();
    return [o.left-r.left+o.width/2,o.top-r.top+o.height/2];
  }
  function park(x,y){dCursor.style.transform='translate('+x+'px,'+y+'px)';}
  function moveTo(id){var el=document.getElementById(id);if(el){var p=at(el);park(p[0],p[1]);}}
  function tap(){dCursor.classList.remove('sk-tap');void dCursor.offsetWidth;dCursor.classList.add('sk-tap');}

  function resetDash(){
    dCursor.classList.remove('sk-on','sk-tap');
    cTip.classList.remove('sk-on');
    aiRet.classList.remove('sk-on');
    aiFlag.classList.remove('sk-on');
    aiVerdict.classList.remove('sk-on');
    aiSteps.forEach(function(el){el.classList.remove('sk-in','sk-run','sk-done');});
    clearFlyers();
    outCards.forEach(function(c){c.classList.remove('sk-sent');});
    seals.forEach(function(x){x.classList.remove('sk-stamped');});
    sentMsg.classList.remove('sk-on');
  }

  function runCursor(){
    aiSteps.forEach(function(el,i){
      later(function(){el.classList.add('sk-in','sk-run');},260+i*680);
      later(function(){el.classList.remove('sk-run');el.classList.add('sk-done');},860+i*680);
    });
    park(30,dash.offsetHeight-26);
    later(function(){dCursor.classList.add('sk-on');},1500);
    later(function(){moveTo('anNode');},1800);
    later(function(){cTip.classList.add('sk-on');},2650);
    later(function(){cTip.classList.remove('sk-on');moveTo('anOut');},3400);
    later(function(){tap();aiRet.classList.add('sk-on');},4250);
    later(function(){aiFlag.classList.add('sk-on');},4550);
    later(function(){aiVerdict.classList.add('sk-on');},4900);
    later(function(){moveTo('anAct');},5500);
  }

  var dashNum=document.getElementById('dashNum');
  function runDash(){
    if(calm){dashNum.textContent='12,480';return;}
    var v=0,t=setInterval(function(){
      v+=480;
      if(v>=12480){v=12480;clearInterval(t);}
      dashNum.textContent=v.toLocaleString();
    },26);
    timers.push(function(){clearInterval(t);});
  }

  function ring(pct){
    ringBar.style.strokeDashoffset=245-245*pct/100;
    ringPct.textContent=Math.round(pct)+'%';
  }

  function run(){
    clear();
    clearInterval(progTimer);
    show(0);
    typeEl.textContent='';
    checks.forEach(function(c){c.classList.remove('sk-in','sk-busy','sk-done');});
    spine.classList.remove('sk-live');
    spineFill.style.height='0px';
    spineHead.style.top='0px';
    resetDash();
    ring(0);

    var t0=Date.now();
    prog.style.width='0%';
    progTimer=setInterval(function(){
      var f=Math.min(1,(Date.now()-t0)/TOTAL);
      prog.style.width=(f*100).toFixed(1)+'%';
    },90);

    fchips.forEach(function(c,i){flyIn(c,520+i*470);});
    later(function(){typeCode(1);},2800);

    later(function(){
      show(1);
      spine.classList.add('sk-live');
      checks.forEach(function(c,i){
        later(function(){
          c.classList.add('sk-in','sk-busy');
          var y=c.offsetTop+c.offsetHeight/2-26;
          spineFill.style.height=y+'px';
          spineHead.style.top=y+'px';
        },196+i*842);
        later(function(){
          c.classList.remove('sk-busy');
          c.classList.add('sk-done');
          ring(Math.round(83*(i+1)/checks.length));
        },787+i*842);
      });
    },4800);

    later(function(){show(2);runDash();runCursor();},10350);
    later(function(){show(3);},17150);
    seals.forEach(function(x,i){later(function(){x.classList.add('sk-stamped');},18300+i*320);});
    outCards.forEach(function(c,i){flyOut(c,19950+i*430);});
    later(function(){sentMsg.classList.add('sk-on');},21150);
    later(run,TOTAL);
  }

  if(!stageEl){}else{
  if(calm){
    stageEl.classList.add('sk-in');
    show(3);
    runDash();
    aiRet.classList.add('sk-on');
    aiFlag.classList.add('sk-on');
    aiVerdict.classList.add('sk-on');
    aiSteps.forEach(function(el){el.classList.add('sk-in','sk-done');});
    typeEl.textContent=code;
    fchips.forEach(function(c){c.classList.add('sk-landed');});
    checks.forEach(function(c){c.classList.add('sk-in','sk-done');});
    spine.classList.add('sk-live');
    ring(83);
    prog.style.width='100%';
  }else{
    setTimeout(function(){stageEl.classList.add('sk-in');},680);
    setTimeout(run,1600);
  }
  }
})();
