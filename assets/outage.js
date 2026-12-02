 
(function(){
var API=/^\/(api|textiles|batteries|partners\/(_api|reports|files)|roi|v1)(\/|$)/,f=window.fetch,shown=false;
if(!f)return;
function ours(u){try{var x=new URL(u,location.href);return x.origin===location.origin&&API.test(x.pathname)}catch(e){return false}}
function back(r){return r&&r.status<500}
function show(){
if(shown)return;shown=true;
var go=function(){if(!document.body)return setTimeout(go,50);
var s=document.createElement('style');s.textContent='.ad-oops{position:fixed;inset:64px 0 0;z-index:9000;display:grid;place-items:center;padding:20px;background:rgba(243,244,246,.94);font-family:Inter,system-ui,-apple-system,sans-serif}.ad-oops div{max-width:420px;background:#fff;border-radius:20px;box-shadow:0 20px 50px rgba(15,27,51,.14);padding:32px 28px;text-align:center;color:#0f1b33}.ad-oops svg{width:72px;height:72px}.ad-oops h2{font-size:22px;margin:14px 0 8px}.ad-oops p{margin:0 0 20px;font-size:15px;line-height:1.5;color:#5b6b85}.ad-oops button,.ad-oops a{display:inline-block;margin:0 4px;border-radius:10px;padding:10px 16px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}.ad-oops button{border:0;background:#2366e9;color:#fff}.ad-oops a{border:1px solid #e6eaf1;color:#0f1b33;background:#fff}.ad-oops small{display:block;margin-top:14px;font-size:12px;color:#8a95a8}';
document.head.appendChild(s);
var d=document.createElement('section');d.className='ad-oops';d.setAttribute('role','alert');
d.innerHTML='<div><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="33" fill="#eef3fd" stroke="#2366e9" stroke-width="3"/><path d="M21 25l8 8m0-8l-8 8" stroke="#0f1b33" stroke-width="3" stroke-linecap="round"/><circle cx="49" cy="29" r="3.5" fill="#0f1b33"/><path d="M24 50c5-4 9 2 13-1s8-4 12 0" fill="none" stroke="#0f1b33" stroke-width="3" stroke-linecap="round"/></svg><h2>Oops, a little hiccup</h2><p>This part of ActivateDigital is temporarily unavailable. Your passports and data are safe. We\'ll be back shortly.</p><button type="button">Try again</button><a href="/">Home page</a><small>We\'ll reconnect by ourselves as soon as we\'re back.</small></div>';
d.querySelector('button').onclick=function(){location.reload()};
document.body.appendChild(d);
var t=setInterval(function(){f('/api/health',{cache:'no-store'}).then(function(r){if(back(r)){clearInterval(t);location.reload()}},function(){})},30000);
};go();}
window.fetch=function(input,options){var u=typeof input==='string'?input:(input&&input.url)||'',p=f.apply(this,arguments);if(!ours(u)||options&&options.activateHandlesFailure===true)return p;
return p.then(function(r){if(r.status===502||r.status===503||r.status===504)show();return r},function(e){if(!e||e.name!=='AbortError')show();throw e})};
})();
