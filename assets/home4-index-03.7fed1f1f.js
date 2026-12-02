
(function(){
var S=document.getElementById('h5s');if(!S)return;
var fit=document.getElementById('h5fit'),pin=document.getElementById('h5pin');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){var m=innerWidth<=860,base=m?880:1320,s=Math.min(m?1:1.14,fit.clientWidth/base);S.style.setProperty('--h5s',s);fit.style.setProperty('--h5h',Math.round((m?600:660)*s)+'px');pin.style.setProperty('--h5h',Math.round((m?600:660)*s)+'px')}
size();addEventListener('resize',size);
function sc(){if(still||innerWidth<=860){S.style.setProperty('--p',1);return}var r=pin.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*0.7-r.top)/(innerHeight*0.4)));S.style.setProperty('--p',p.toFixed(3))}
addEventListener('scroll',sc,{passive:true});sc();
var a=document.getElementById('h5plat');if(a){var ps=a.querySelectorAll('.pl'),pi=0,hold=false;a.onmouseenter=function(){hold=true};a.onmouseleave=function(){hold=false};if(!still)setInterval(function(){if(hold)return;ps[pi].classList.remove('on');pi=(pi+1)%ps.length;ps[pi].classList.add('on');a.href=ps[pi].dataset.href},3200)}
var $=function(q){return S.querySelector(q)},$$=function(q){return S.querySelectorAll(q)};
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function type(el,t,sp){el.textContent='';for(var i=0;i<t.length;i++){el.textContent+=t[i];await sleep(sp)}}
function scene(n,crumb){$$('.h5-sc').forEach(function(e){e.classList.toggle('on',e.dataset.s===n)});$$('.h5-side p').forEach(function(p){p.classList.toggle('on',(n==='home'&&p.dataset.r==='home')||(n!=='home'&&p.dataset.r==='pass'))});$('#h5crumb').innerHTML=crumb}
function cue(n,t){var c=$('#h5cue');c.querySelector('b').textContent=n;c.querySelector('span').textContent=t;c.classList.add('on')}
var ki=0;function imp(){$$('.h5-c2').forEach(function(e){e.classList.toggle('on',+e.dataset.k===ki%3)});if(ki%3===0)$$('.h5-mp span').forEach(function(s,j){s.classList.remove('on');setTimeout(function(){s.classList.add('on')},180*j+250)});ki++}
var ci=0;function cap(){$$('.h5-cap').forEach(function(e){e.classList.toggle('on',+e.dataset.c===ci%3)});if(ci%3===0)$$('.h5-lab div').forEach(function(d,k){d.classList.remove('on');setTimeout(function(){d.classList.add('on')},240*k+300)});ci++}
var TB=$('#h5tb'),SPN='⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';
function tl(html,cls){var p=document.createElement('p');if(cls)p.className=cls;p.innerHTML=html;TB.appendChild(p);while(TB.children.length>15)TB.removeChild(TB.firstChild);return p}
async function spin(p,label,ms){var t0=Date.now(),i=0;while(Date.now()-t0<ms){p.innerHTML='<span class="h5-sp">'+SPN[i++%10]+'</span> '+label;await sleep(80)}}
var stream=[
 ['<span class="pr">$</span> activate resolve <span class="ac">--gtin</span> 09506000134352 <span class="ac">--category</span> textiles',0],
 ['<span class="dim">loading sources</span>  shopify:product.json  pdf:declaration.pdf  img:care_label.jpg  gs1:registry',650],
 ['extract  <span class="dim">............................</span>  <span class="ok">41 facts</span>',700],
 ['reconcile fibre      <span class="mg">"Cotton 100%"</span> shopify == <span class="mg">"100% CO"</span> pdf  <span class="ok">✓ agree</span>',550],
 ['reconcile origin     <span class="mg">"EU"</span> shopify vs <span class="mg">"PT"</span> pdf  <span class="wr">→ PT</span> <span class="dim">(specific wins)</span>',550],
 ['ocr      care_label  <span class="mg">40°C · no tumble</span>  <span class="dim">conf 0.97</span>',450],
 ['model    carbon      <span class="ac">18.6 kg CO2e</span>  <span class="dim">[cotton·twill·PT·v3]</span>',500],
 ['model    water       <span class="ac">2,410 L</span>',350],
 ['gs1      09506000134352  <span class="ok">✓ valid · brand owner match</span>',450],
 ['test     ESPR textiles  <span class="ok">17 pass</span>  <span class="wr">5 owner-only</span>  <span class="dim">0 fail</span>',600],
 ['seal     evidence chain  <span class="dim">sha256:9f2c…e41a</span>',400],
 ['<span class="ok">✔ resolved 17/22 in 1.8s</span> · <span class="wr">5 questions for the owner</span>',0]];
async function term(){TB.innerHTML='';$('#h5tm').textContent='running';for(var i=0;i<stream.length;i++){if(i===2||i===6||i===9){var p=tl('');await spin(p,stream[i][0].split('<')[0].trim()||'working',520);p.innerHTML=stream[i][0]}else tl(stream[i][0]);await sleep(stream[i][1])}$('#h5tm').textContent='done · 1.8s'}
async function term2(){tl('');tl('<span class="pr">$</span> activate publish <span class="ac">--gtin</span> 09506000134352');await sleep(500);var p=tl('');await spin(p,'signing edition 1',700);p.innerHTML='sign     edition 1  <span class="ok">✓</span>';await sleep(250);tl('resolve  dppcode.org/01/09506000134352  <span class="ok">200</span>');await sleep(250);tl('<span class="ok">✔ live</span> · QR ready');$('#h5tm').textContent='live'}
function reset(){$('#h5type').textContent='';TB.innerHTML='<p class="dim">engine ready · textiles v3 · 41 extractors loaded</p><p><span class="pr">$</span> <span class="h5-cur"></span></p>';$('#h5tm').textContent='ready';$$('.h5-src div').forEach(function(e){e.className=''});$$('#h5rows .h5-row').forEach(function(e){e.classList.remove('on','wk')});$$('.h5-q').forEach(function(q){q.classList.remove('ok')});$('#h5c').textContent='0';$('#h5pb').style.width='0';$('#h5t2').textContent='0 of 22';$('#h5c2').textContent='17';$('#h5live').classList.remove('on');$('#h5ph').classList.remove('on');$('#h5n').textContent='412'}
var Q=getComputedStyle($('.h5-live .qr')).getPropertyValue('--qr');
function finalState(){scene('pub','<span>Passports</span> › <b>Organic Cotton Crew Tee</b>');$('#h5live').classList.add('on');$('#h5ph').classList.add('on');imp();cap();stream.forEach(function(l){tl(l[0])})}
if(still){finalState();return}
async function run(){
 reset();imp();cap();
 scene('home','<b>Home</b>');cue(1,'Bring what you have');await sleep(600);
 await type($('#h5type'),'{Activate} a passport for the Organic Cotton Crew Tee',40);await sleep(500);
 scene('build','<span>Passports</span> › <b>Organic Cotton Crew Tee</b>');cue(2,'The engine resolves it');imp();
 term();
 var src=$$('#h5src div');for(var i=0;i<src.length;i++){src[i].classList.add('on');await sleep(200)}
 var rows=$$('#h5rows .h5-row'),n=0;
 for(var j=0;j<rows.length;j++){var r=rows[j],si=+r.dataset.s;src.forEach(function(s){s.classList.remove('hot')});if(si>=0)src[si].classList.add('hot');r.classList.add('wk');await sleep(si<0?300:520);r.classList.remove('wk');r.classList.add('on');n=Math.min(17,n+(+r.dataset.n));$('#h5c').textContent=n;$('#h5pb').style.width=(n/22*100)+'%';$('#h5t2').textContent=n+' of 22';await sleep(120)}
 src.forEach(function(s){s.classList.remove('hot')});await sleep(1300);
 scene('ask','<span>Passports</span> › <b>Organic Cotton Crew Tee</b>');cue(3,'You confirm what only you know');cap();await sleep(700);
 var qs=$$('.h5-q');for(var k=0;k<qs.length;k++){qs[k].classList.add('ok');$('#h5c2').textContent=18+k;await sleep(420)}
 await sleep(700);
 scene('pub','<span>Passports</span> › <b>Organic Cotton Crew Tee</b>');cue(4,'{Activate}: live on dppcode.org');await sleep(800);
 $('#h5go').classList.add('pr');await sleep(170);$('#h5go').classList.remove('pr');term2();await sleep(500);
 $('#h5live').classList.add('on');await sleep(500);
 await sleep(2600);
 scene('list','<b>Passports</b>');$('#h5n').textContent='413';cap();
 var top=$('#h5list .h5-row');top.classList.remove('nw');void top.offsetWidth;top.classList.add('nw');await sleep(3800);
 $('#h5cue').classList.remove('on');await sleep(400);run();
}
(function(){var sc=document.getElementById('h5psc');if(!sc||still)return;var go=false;function loop(){sc.classList.remove('run');sc.style.transform='none';void sc.offsetWidth;sc.classList.add('run');sc.style.transform='translateY(-'+Math.max(0,sc.scrollHeight-330)+'px)';setTimeout(loop,8800)}function chk(){if(go)return;var p=parseFloat(getComputedStyle(S).getPropertyValue('--p'))||0;if(p>.6){go=true;loop()}}addEventListener('scroll',chk,{passive:true});chk()})();
var started=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!started){started=true;run()}}).observe(fit);
})();


(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(b){var n=+b.dataset.n,s=b.dataset.s||'',t0=performance.now();function f(t){var p=Math.min(1,(t-t0)/1200);b.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)}if(still){b.textContent=n+s}else requestAnimationFrame(f)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target)})},{threshold:.2});
document.querySelectorAll('.h4-rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
var tabs=document.querySelectorAll('#h4tabs button'),pans=document.querySelectorAll('.h4-pan'),k=0,tm;
function go(i){k=i;tabs.forEach(function(b,j){b.classList.toggle('on',j===i)});pans.forEach(function(p,j){p.classList.toggle('on',j===i)})}
tabs.forEach(function(b,i){b.onclick=function(){clearInterval(tm);go(i)}});
if(!still)tm=setInterval(function(){go((k+1)%tabs.length)},3500);
var q=document.querySelector('.h3-live .qr');var d=document.querySelector('[data-qr]');if(q&&d)d.style.backgroundImage=getComputedStyle(q).backgroundImage;
var sl=document.getElementById("h4slide");if(sl){document.querySelectorAll(".h4-arr").forEach(function(b){b.onclick=function(){sl.scrollBy({left:(b.classList.contains("l")?-1:1)*sl.clientWidth/3*1.02,behavior:"smooth"})}})}
var pin=document.getElementById('h3pin'),st=document.getElementById('h3s');
if(pin&&st&&!still){function sc(){var r=pin.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*0.7-r.top)/(innerHeight*0.4)));st.style.setProperty('--p',p.toFixed(3))}addEventListener('scroll',sc,{passive:true});sc()}else if(st)st.style.setProperty('--p',1);
})();

(function(){
var D=document.getElementById('m5demo');if(!D)return;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mq=matchMedia('(max-width:860px)');
var a=document.getElementById('m5plat');
if(a&&!still){var ps=a.querySelectorAll('.pl'),pi=0;setInterval(function(){ps[pi].classList.remove('on');pi=(pi+1)%ps.length;ps[pi].classList.add('on');a.href=ps[pi].dataset.href},3200)}
var dock=document.getElementById('m5dock'),top=document.querySelector('.m5-top'),end=document.querySelector('.h4-end');
function dk(){if(!mq.matches){dock.classList.remove('on');return}var t=top.getBoundingClientRect().bottom<0,e=end&&end.getBoundingClientRect().top<innerHeight;dock.classList.toggle('on',t&&!e)}
addEventListener('scroll',dk,{passive:true});dk();
var chs=D.querySelectorAll('.m5-ch'),bars=D.querySelectorAll('.m5-bars b'),cap=document.getElementById('m5cap');
var caps=['Bring what you have','The engine resolves it','You confirm only what you know','{Activate}: live on dppcode.org'];
var lines=['<span class="pr">$</span> activate resolve <span class="ac">--gtin</span> 09506000134352','<span class="dim">loading 4 sources</span>','extract <span class="ok">41 facts</span>','reconcile fibre <span class="ok">✓ agree</span>','reconcile origin EU vs PT <span class="wr">→ PT</span>','model carbon <span class="ac">18.6 kg CO2e</span>','gs1 09506000134352 <span class="ok">✓ valid</span>','test ESPR <span class="ok">17 pass</span> <span class="wr">5 owner-only</span>','<span class="ok">✔ resolved 17/22 in 1.8s</span>'];
var DUR=[3600,4600,5200,5600],cur=-1,tm=null,ran=false;
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
var tok=0;
async function play(i){var my=++tok;cur=i;chs.forEach(function(c,k){c.classList.toggle('on',k===i)});cap.innerHTML='<span>'+(i+1)+'</span> '+caps[i];
 bars.forEach(function(b,k){b.style.transition='none';b.style.width=k<i?'100%':'0';});void D.offsetWidth;bars[i].style.transition='width '+DUR[i]+'ms linear';bars[i].style.width='100%';
 clearTimeout(tm);tm=setTimeout(function(){play((i+1)%4)},DUR[i]);
 if(i===0){var s=D.querySelectorAll('.m5-srcs span');s.forEach(function(e){e.classList.remove('on')});for(var k=0;k<s.length;k++){await sleep(320);if(my!==tok)return;s[k].classList.add('on')}}
 if(i===1){var T=document.getElementById('m5term');T.innerHTML='';for(var k=0;k<lines.length;k++){if(my!==tok)return;var p=document.createElement('p');p.innerHTML=lines[k];T.appendChild(p);await sleep(430)}}
 if(i===2){var r=D.querySelectorAll('.m5-rows li'),n=document.getElementById('m5n'),pb=document.getElementById('m5pb');r.forEach(function(e){e.classList.remove('on')});n.textContent='17';pb.style.width='77%';for(var k=0;k<r.length;k++){await sleep(520);if(my!==tok)return;r[k].classList.add('on');if(r[k].classList.contains('cf')){var v=+n.textContent+(k===r.length-1?4:1);n.textContent=Math.min(22,v);pb.style.width=(Math.min(22,v)/22*100)+'%'}}}
 if(i===3){var sc=document.getElementById('m5sc');sc.classList.remove('run');sc.style.transform='none';void sc.offsetWidth;sc.classList.add('run');sc.style.transform='translateY(-'+Math.max(0,sc.scrollHeight-300)+'px)'}
}
D.addEventListener('click',function(){play((cur+1)%4)});
function fin(){chs.forEach(function(c,k){c.classList.toggle('on',k===3)});bars.forEach(function(b){b.style.width='100%'});cap.innerHTML='<span>4</span> '+caps[3]}
if(still){fin();return}
new IntersectionObserver(function(e){if(e[0].isIntersecting&&!ran&&mq.matches){ran=true;play(0)}},{threshold:.3}).observe(D);
})();
(function(){var e=document.querySelectorAll('[data-bg]');function s(n){n.style.backgroundImage='url('+n.dataset.bg+')';n.removeAttribute('data-bg')}if(!('IntersectionObserver'in window)){e.forEach(s);return}var o=new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){s(i.target);o.unobserve(i.target)}})},{rootMargin:'300px'});e.forEach(function(n){o.observe(n)})})();

(function(){var sl=document.getElementById('h4slide');if(!sl||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var hold=false,seen=false,box=sl.parentNode,t;
function step(){if(hold||!seen||document.hidden)return;var c=sl.querySelector('.h4-sl');if(!c)return;var w=c.getBoundingClientRect().width+(parseFloat(getComputedStyle(sl).columnGap)||0);if(sl.scrollLeft+sl.clientWidth>=sl.scrollWidth-4)sl.scrollTo({left:0,behavior:'smooth'});else sl.scrollBy({left:w,behavior:'smooth'})}
box.addEventListener('mouseenter',function(){hold=true});box.addEventListener('mouseleave',function(){hold=false});box.addEventListener('focusin',function(){hold=true});box.addEventListener('focusout',function(){hold=false});
box.addEventListener('touchstart',function(){hold=true;clearTimeout(t)},{passive:true});box.addEventListener('touchend',function(){t=setTimeout(function(){hold=false},6000)},{passive:true});
new IntersectionObserver(function(x){seen=x[0].isIntersecting}).observe(sl);setInterval(step,3500)})();

(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var WOO='https://wordpress.org/plugins/activatedigital-digital-product-passports-for-woocommerce/';
var wooHtml='<svg viewBox="0 0 32 20" width="26" height="18" aria-hidden="true" focusable="false"><rect width="32" height="20" rx="5" fill="#fff"/><text x="16" y="14" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#7f54b3">Woo</text></svg><span>{Activate} on WooCommerce</span><span class="ad-shopify-flag" aria-hidden="true">Textiles app</span>';
['h5plat','m5plat'].forEach(function(id){var a=document.getElementById(id);if(!a||!a.classList.contains('ad-shopify-install'))return;
a.innerHTML=a.innerHTML.replace('Install on Shopify','{Activate} on Shopify');a.setAttribute('aria-label','{Activate} on Shopify, for textile passports');
var shop={href:a.href,html:a.innerHTML,label:a.getAttribute('aria-label'),bg:a.style.background},woo=false,hold=false,w=0;

var row=a.parentNode,inRow=getComputedStyle(row).flexDirection==='row';
a.style.transition='opacity .25s';a.addEventListener('mouseenter',function(){hold=true});a.addEventListener('mouseleave',function(){hold=false});a.addEventListener('focus',function(){hold=true});a.addEventListener('blur',function(){hold=false});
setInterval(function(){if(hold||document.hidden)return;woo=!woo;a.style.opacity=0;setTimeout(function(){if(!w)w=a.offsetWidth;a.innerHTML=woo?wooHtml:shop.html;a.href=woo?WOO:shop.href;a.setAttribute('aria-label',woo?'{Activate} on WooCommerce, for textile passports':shop.label);a.style.background=woo?'#7f54b3':shop.bg;a.style.marginRight=woo&&inRow?(w-a.offsetWidth)+'px':'';a.style.opacity=1},250)},3200)})})();
