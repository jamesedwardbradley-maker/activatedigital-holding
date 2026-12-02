 
(function(){
  var ROOT='/textiles',csrf='',state=null,started='';
  var css='.sa-bar{position:sticky;top:0;z-index:2147483000;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;'+
    'justify-content:center;padding:10px 16px;font:600 14px/1.4 Inter,system-ui,sans-serif;color:#3d2a00;background:#ffe08a;'+
    'border-bottom:2px solid #b07a00}.sa-bar.sa-act{color:#5a0b0b;background:#ffc9c9;border-bottom-color:#b3261e}'+
    '.sa-bar button,.sa-btn{font:600 13px/1 Inter,system-ui,sans-serif;padding:8px 12px;border-radius:8px;cursor:pointer;'+
    'border:1px solid currentColor;background:#fff;color:inherit;min-height:36px}.sa-btn{margin-right:10px}'+
    '.sa-menu{position:fixed;z-index:2147483001;top:60px;right:12px;width:min(360px,calc(100vw - 24px));max-height:70vh;'+
    'overflow:auto;background:#fff;color:#101623;border:1px solid #cfd6e2;border-radius:12px;padding:12px;'+
    'box-shadow:0 12px 36px rgba(16,22,35,.22);font:14px/1.4 Inter,system-ui,sans-serif}.sa-menu input{width:100%;'+
    'box-sizing:border-box;padding:9px 10px;border:1px solid #cfd6e2;border-radius:8px;font:inherit;margin-bottom:8px}'+
    '.sa-menu ul{list-style:none;margin:0;padding:0}.sa-menu li button{width:100%;text-align:left;border:0;background:none;'+
    'padding:9px 8px;border-radius:8px;cursor:pointer;font:inherit;color:inherit}.sa-menu li button:hover,'+
    '.sa-menu li button:focus-visible{background:#eef2f9}.sa-menu small{display:block;color:#5b6577}'+
    '.sa-log li{padding:8px 0;border-bottom:1px solid #e4eaf2}.sa-log time{color:#5b6577}';

  function call(method,path,form){
    var auth=window.SignalAuth;
    return (auth?auth.token():Promise.resolve(null)).then(function(token){
      if(!token)throw new Error('signed out');
      var options={method:method,credentials:'same-origin',headers:{Authorization:'Bearer '+token,Accept:'application/json'}};
      if(form){var body=new URLSearchParams(form);body.set('csrf_token',csrf);options.body=body;}
      return fetch(ROOT+path,options).then(function(r){
        return r.json().then(function(j){if(!r.ok)throw new Error(j.says||'That was refused.');return j;});
      });
    });
  }
  function el(tag,attrs,text){
    var e=document.createElement(tag),k;
    for(k in attrs||{})e.setAttribute(k,attrs[k]);
    if(text!=null)e.textContent=text;
    return e;
  }
  function styled(){
    if(document.getElementById('sa-css'))return;
    var s=el('style',{id:'sa-css'});s.textContent=css;document.head.appendChild(s);
  }
  function again(){location.reload();}
  function send(path,form){return call('POST',path,form||{}).then(again,function(e){window.alert(e.message);});}

  function banner(open){
    var old=document.getElementById('sa-bar');if(old)old.remove();
    if(!open)return;
    var bar=el('div',{id:'sa-bar',class:'sa-bar'+(open.acting?' sa-act':''),role:'status'});
    bar.appendChild(el('span',null,open.acting
      ?'Acting as '+open.name+' (ActivateDigital staff). Every change is logged.'
      :'Viewing '+open.name+' as ActivateDigital staff. View only.'));
    if(!open.acting){
      var act=el('button',{type:'button'},'Act as');
      act.onclick=function(){if(window.confirm('Act as '+open.name+'? Changes you make will be logged and shown to them.'))send('/staff/act');};
      bar.appendChild(act);
    }
    var back=el('button',{type:'button'},'Switch back');
    back.onclick=function(){send('/staff/back');};
    bar.appendChild(back);
    document.body.insertBefore(bar,document.body.firstChild);
  }

  function menu(){
    var box=el('div',{class:'sa-menu',role:'dialog','aria-label':'Accounts'});
    var field=el('input',{type:'search',placeholder:'Search by brand name','aria-label':'Search workspaces'});
    var list=el('ul');
    box.appendChild(field);box.appendChild(list);
    function fill(q){
      call('GET','/staff/accounts?q='+encodeURIComponent(q)).then(function(d){
        list.textContent='';
        d.accounts.forEach(function(a){
          var li=el('li'),b=el('button',{type:'button'},a.name);
          b.appendChild(el('small',null,a.reachable_at));
          b.onclick=function(){send('/staff/switch',{account_id:a.account_id});};
          li.appendChild(b);list.appendChild(li);
        });
        if(!d.accounts.length)list.appendChild(el('li',null,'No workspace matches.'));
      },function(e){list.textContent=e.message;});
    }
    var wait=null;
    field.oninput=function(){clearTimeout(wait);wait=setTimeout(function(){fill(field.value);},250);};
    document.addEventListener('keydown',function close(e){if(e.key==='Escape'){box.remove();document.removeEventListener('keydown',close);}});
    document.body.appendChild(box);field.focus();fill('');
  }

  function button(){
    var b=el('button',{type:'button',class:'sa-btn','aria-haspopup':'dialog'},'Accounts');
    b.onclick=function(){var open=document.querySelector('.sa-menu');if(open)open.remove();else menu();};
    var slot=document.querySelector('.sig-auth-wrap');
    if(slot&&slot.parentNode)slot.parentNode.insertBefore(b,slot);else{b.style.cssText='position:fixed;top:12px;right:12px;z-index:2147483001';document.body.appendChild(b);}
  }

   
  function log(){
    var home=document.getElementById('staff-access');
    if(!home)return;
    call('GET','/account/staff-access').then(function(d){
      if(!d.access.length){home.hidden=true;return;}
      home.hidden=false;home.textContent='';
      home.appendChild(el('h2',null,'Staff access'));
      home.appendChild(el('p',null,'ActivateDigital staff can open your workspace to give support. This is when they did.'));
      var ul=el('ul',{class:'sa-log'});
      d.access.slice(0,20).forEach(function(a){
        var li=el('li'),t=el('time',{datetime:a.at},new Date(a.at).toLocaleString());
        li.appendChild(t);li.appendChild(document.createTextNode(' · '+a.what));ul.appendChild(li);
      });
      home.appendChild(ul);
    },function(){});
  }

  function start(user){
    if(!user||started===user.uid)return;
    started=user.uid;
    call('GET','/session').then(function(d){
      csrf=d.csrf;styled();log();
      if(!d.staff)return;
      state=d.staff;button();banner(state.open);
    },function(){});
  }
  function ready(){
    if(window.SignalAuth)window.SignalAuth.onChange(start);else document.addEventListener('DOMContentLoaded',ready,{once:true});
  }
  ready();
})();
