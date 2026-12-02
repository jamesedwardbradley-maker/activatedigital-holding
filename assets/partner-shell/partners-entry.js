 
(()=>{
const HOME='/partners/home',HUBS=['battery-feasibility','textile-readiness'];
const normalise=v=>{const s=String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length>2?s.slice(0,2)+'-'+s.slice(2,6)+(s.length>6?'-'+s.slice(6,10):''):s;};
const valid=c=>/^AD-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c);
const nextRaw=new URLSearchParams(location.search).get('next');
const next=nextRaw&&/^\/partners(\/[a-z0-9][a-z0-9\/_.-]{0,200})?$/.test(nextRaw)&&!nextRaw.includes('..')&&!nextRaw.includes('//')?nextRaw:HOME;
const say=(form,text)=>{const p=form.parentNode.querySelector('.pc-err');if(p){p.textContent=text||'';p.hidden=!text;}};
const arrive=r=>location.assign(r&&r.destination&&r.destination!=='/partners'?r.destination:HOME);
async function exchange(payload){
  let r;try{r=await fetch('/partners/_api/session',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',body:JSON.stringify({...payload,next})});}
  catch(e){return {ok:false,text:'Could not reach the hub. Check your connection and try again.'};}
  if(r.ok){return {ok:true,body:await r.json()};}
  if(r.status===403)return {ok:false,text:'That code was not recognised.'};
  if(r.status===429)return {ok:false,text:'Too many tries. Please wait a minute and try again.'};
  return {ok:false,text:'Please try again.'};
}
async function enter(form,code){
  const button=form.querySelector('button');if(button)button.disabled=true;say(form,'');
  const res=await exchange({code});
  if(res.ok){arrive(res.body);return;}
  say(form,res.text);if(button)button.disabled=false;
}
document.querySelectorAll('[data-partner-code]').forEach(form=>{
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const code=normalise(form.elements.code.value);
    if(!valid(code)){say(form,'That code was not recognised.');return;}
    enter(form,code);
  });
  form.elements.code.addEventListener('input',e=>{const v=normalise(e.target.value);if(e.target.value!==v)e.target.value=v;});
});
const form=document.querySelector('[data-partner-code]');
if(form){
  
  let raw=location.hash.slice(1);try{raw=decodeURIComponent(raw);}catch(e){}
  const fromHash=normalise(raw.replace(/^code=/i,''));
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  if(valid(fromHash)){enter(form,fromHash);return;}
  
  fetch('/partners/_api/me',{credentials:'same-origin',cache:'no-store'}).then(async me=>{
    if(me.ok){location.replace(next);return;}
    
    for(const hub of HUBS){
      let saved=null;try{saved=JSON.parse(localStorage.getItem('ph-receipt-'+hub));}catch(e){}
      if(!saved||!saved.token)continue;
      const res=await exchange({receipt:saved.token});
      if(res.ok){try{localStorage.removeItem('ph-receipt-'+hub);}catch(e){}arrive(res.body);return;}
    }
  }).catch(()=>{});
}
})();
