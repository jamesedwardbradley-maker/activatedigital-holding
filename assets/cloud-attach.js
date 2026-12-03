 
(function(){
  'use strict';
  var CFG={
    msClientId:'fdef4943-927d-4951-a00b-db6257e11c07',
    msAuthority:'https://login.microsoftonline.com/common',
    msRedirect:'/microsoft-auth.html',
    msGraph:'https://graph.microsoft.com',
    msPersonalTenant:'9188040d-6c67-4c5b-b112-36a304b66dad',
     
    msGraphScopes:['User.Read','Files.Read.All'],
    msPersonalPicker:'https://onedrive.live.com/picker',
    maxBytes:25*1024*1024,
    types:['.pdf','.jpg','.jpeg','.png'],
    connectionsUrl:'/workspace/connections',
    msalSrc:'/assets/vendor/msal-browser.min.js?v=9dd25ad8',
    gapiSrc:'https://apis.google.com/js/api.js'
  };
   
  var W={drive:'Google Drive',ms:'SharePoint or OneDrive',upload:'Upload from computer',
    blocked:'The sign-in window was blocked. Allow pop-ups for this site, or connect from Connections.',
    approve:'Your company needs to approve this before it can connect. Ask your IT team, or connect from Connections.',
    failed:'Nothing was changed. Try again in a moment.'};
  var GOOGLE='/textiles/connections/google-drive';

  function loadScript(src){return new Promise(function(ok,no){
    var s=document.createElement('script');s.src=src;s.async=true;s.onload=ok;s.onerror=function(){no(new Error('script '+src));};document.head.appendChild(s);});}
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
  function b64(buf){var b=new Uint8Array(buf),s='',i,n=0x8000;for(i=0;i<b.length;i+=n)s+=String.fromCharCode.apply(null,b.subarray(i,i+n));return btoa(s);}
  function mediaOf(name,type){var l=(name||'').toLowerCase();if(/\.pdf$/.test(l))return 'application/pdf';if(/\.jpe?g$/.test(l))return 'image/jpeg';if(/\.png$/.test(l))return 'image/png';return type||'application/octet-stream';}

   
  function gcall(path,post,extra){
    var ws=window.SignalTextiles;
    function go(csrf){
      return fetch(GOOGLE+path,{method:post?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:post?{'Content-Type':'application/x-www-form-urlencoded',Accept:'application/json'}:{Accept:'application/json'},
        body:post?new URLSearchParams(Object.assign({csrf_token:csrf||''},post===true?{}:post,extra||{})).toString():undefined})
        .then(function(r){return r.json().catch(function(){return {};}).then(function(j){j.__status=r.status;return j;});});
    }
    if(!post)return go('');
    return fetch('/textiles/session',{credentials:'same-origin'}).then(function(r){return r.json();}).then(function(h){return go(h.csrf);},function(){return go('');});
  }
  function googleConnect(popup,onCheck){
     
    return gcall('/start',true,{popup:'1'}).then(function(r){
      if(!(r&&r.authorize_url&&/^https:\/\//.test(r.authorize_url)))throw {kind:'failed'};
      return new Promise(function(ok,no){
        var done=false,checking=null;
        function fin(good){if(done)return;done=true;window.removeEventListener('message',onMsg);if(onCheck)onCheck(null);try{popup.close();}catch(e){}good?ok():no({kind:'failed'});}
        function onMsg(e){if(e.origin!==location.origin||e.source!==popup||!e.data)return;if(e.data.type==='drive-auth')fin(e.data.drive==='connected');}
         
        function check(){
          if(done)return Promise.resolve();
          if(checking)return checking;
          checking=gcall('',false).then(function(s){
            if(done)return;
            if(!s||s.__status!==200||s.available===false)throw {kind:'failed'};
            if(s.connected)fin(true);else if(popup.closed)fin(false);
          }).then(function(){checking=null;},function(e){checking=null;throw e;});
          return checking;
        }
        window.addEventListener('message',onMsg);
        if(onCheck)onCheck(check);
        try{popup.location.href=r.authorize_url;}catch(e){fin(false);}
      });
    });
  }
  function googlePick(mimes){
    return gcall('/picker-token',true).then(function(t){
      if(!t||!t.access_token)throw {kind:'failed'};
      return (window.google&&window.google.picker?Promise.resolve():loadScript(CFG.gapiSrc).then(function(){return new Promise(function(r){window.gapi.load('picker',r);});}))
        .then(function(){return new Promise(function(ok){
          var view=new google.picker.DocsView().setIncludeFolders(false).setMimeTypes(mimes||'application/pdf,image/jpeg,image/png,application/vnd.google-apps.document,application/vnd.google-apps.spreadsheet,application/vnd.google-apps.presentation');
          new google.picker.PickerBuilder().addView(view).setOAuthToken(t.access_token).setDeveloperKey(t.picker_key).setAppId(t.app_id)
            .setCallback(function(d){if(d.action==='picked')ok(d.docs.map(function(x){return {id:x.id,name:x.name,url:x.url};}));else if(d.action==='cancel')ok([]);}).build().setVisible(true);
        });});
    });
  }
  function googleImport(docs){
    return gcall('/import',{file_ids:JSON.stringify(docs.map(function(d){return d.id;}))}).then(function(r){
      var by={};docs.forEach(function(d){by[d.id]=d;});
      return (r.files||[]).map(function(f){var d=by[f.file_id]||{};
        return Object.assign({},f.evidence,{source:'google_drive',source_name:d.name||f.evidence.filename,source_link:d.url||''});});
    });
  }
  function fromGoogle(popup,accept,onCheck){
    return gcall('',false).then(function(s){
      if(s.__status===401||!s.available)throw {kind:'failed'};
      return s.connected?null:googleConnect(popup,onCheck);
    }).then(function(){try{popup&&!popup.closed&&popup.close();}catch(e){}return googlePick(accept.mimes);})
      .then(function(docs){return docs.length?googleImport(docs):[];});
  }

   
  var msalApp=null;
  function msal(){
    if(msalApp)return msalApp;
    msalApp=(window.msal?Promise.resolve():loadScript(CFG.msalSrc)).then(function(){
      var a=new window.msal.PublicClientApplication({auth:{clientId:CFG.msClientId,authority:CFG.msAuthority,redirectUri:location.origin+CFG.msRedirect,navigateToLoginRequestUrl:false},
        cache:{cacheLocation:'localStorage'}});
      return a.initialize().then(function(){return a;});
    });
    return msalApp;
  }
  function msAccount(a){var l=a.getAllAccounts();return l&&l[0]||null;}
  function msToken(a,acc,scopes,popupOk){
    var req={scopes:scopes,account:acc};
    return a.acquireTokenSilent(req).catch(function(){if(!popupOk)throw {kind:'blocked'};return a.acquireTokenPopup(req);}).then(function(r){return r.accessToken;});
  }
  function msErr(e){
    var c=(e&&(e.errorCode||e.code))||'';
    if(/popup_window_error|empty_window_error/.test(c))return {kind:'blocked'};
    if(/consent_required|interaction_required|access_denied|AADSTS65001|AADSTS90094|AADSTS650/.test(c+' '+((e&&e.errorMessage)||'')))return {kind:'approve'};
    if(/user_cancelled/.test(c))return {kind:'cancel'};
    return e&&e.kind?e:{kind:'failed'};
  }
  function pickerBase(a,acc){
    if(acc.tenantId===CFG.msPersonalTenant)return Promise.resolve(CFG.msPersonalPicker);
    return msToken(a,acc,CFG.msGraphScopes,true).then(function(t){
      return fetch(CFG.msGraph+'/v1.0/me/drive?$select=webUrl',{headers:{Authorization:'Bearer '+t}}).then(function(r){return r.json();});
    }).then(function(d){var u=new URL(d.webUrl);return u.origin;});
  }
  function msPicker(a,acc,base,popup,accept){
    return new Promise(function(ok,no){
      var channel='cd'+Math.random().toString(36).slice(2),port=null,done=false;
      function fin(v,e){if(done)return;done=true;window.removeEventListener('message',onInit);clearInterval(iv);try{popup.close();}catch(x){}e?no(e):ok(v);}
      var options={sdk:'8.0',entry:{oneDrive:{files:{}}},authentication:{},messaging:{origin:location.origin,channelId:channel},
        selection:{mode:accept.single?'single':'multiple',enablePersistence:false},typesAndSources:{mode:'files',filters:accept.types||CFG.types,pivots:{oneDrive:true,recent:true}}};
      function onInit(ev){
        if(ev.source!==popup||!ev.data||ev.data.type!=='initialize'||ev.data.channelId!==channel)return;
        port=ev.ports[0];
        port.addEventListener('message',function(m){
          var d=m.data;if(!d)return;
          if(d.type==='notification'){return;}
          if(d.type!=='command')return;
          port.postMessage({type:'acknowledge',id:d.id});
          var c=d.data||{};
          if(c.command==='authenticate'){
            var res=c.resource||base,scopes=[res.replace(/\/$/,'')+'/.default'];
            msToken(a,acc,scopes,true).then(function(t){port.postMessage({type:'result',id:d.id,data:{result:'token',token:t}});},
              function(){port.postMessage({type:'result',id:d.id,data:{result:'error',error:{code:'unableToObtainToken',message:'no token'}}});});
          }else if(c.command==='pick'){
            port.postMessage({type:'result',id:d.id,data:{result:'success'}});fin(c.items||[]);
          }else if(c.command==='close'){
            port.postMessage({type:'result',id:d.id,data:{result:'success'}});fin([]);
          }else port.postMessage({type:'result',id:d.id,data:{result:'error',error:{code:'unsupportedCommand',message:c.command}}});
        });
        port.start();port.postMessage({type:'activate'});
      }
      window.addEventListener('message',onInit);
      var iv=setInterval(function(){if(popup.closed)fin([]);},700);
      msToken(a,acc,[base.replace(/\/$/,'')+'/.default'],true).then(function(t){
        var form=popup.document.createElement('form');form.method='POST';
        form.action=base.replace(/\/$/,'')+(base===CFG.msPersonalPicker?'':'/_layouts/15/FilePicker.aspx')+'?filePicker='+encodeURIComponent(JSON.stringify(options))+'&locale=en-GB';
        var i=popup.document.createElement('input');i.type='hidden';i.name='access_token';i.value=t;form.appendChild(i);popup.document.body.appendChild(form);form.submit();
      }).catch(function(e){fin(null,msErr(e));});
    });
  }
  function msDownload(a,acc,item){
    var drive=(item.parentReference&&item.parentReference.driveId)||'',url=CFG.msGraph+'/v1.0/drives/'+encodeURIComponent(drive)+'/items/'+encodeURIComponent(item.id);
    if((item.size||0)>CFG.maxBytes)return Promise.resolve(null);
    return msToken(a,acc,CFG.msGraphScopes,true).then(function(t){
      return fetch(url+'/content',{headers:{Authorization:'Bearer '+t}}).then(function(r){
        if(!r.ok)return null;
        return r.arrayBuffer().then(function(buf){
          if(buf.byteLength>CFG.maxBytes)return null;
          return {filename:item.name,media_type:mediaOf(item.name,item.file&&item.file.mimeType),content:b64(buf),source:'microsoft',source_name:item.name,source_link:item.webUrl||''};
        });
      });
    });
  }
  function fromMicrosoft(popup,accept){
    return msal().then(function(a){
      var acc=msAccount(a);
      var sign=acc?Promise.resolve(acc):a.loginPopup({scopes:CFG.msGraphScopes,prompt:'select_account'}).then(function(r){return r.account;});
      return sign.then(function(account){
        a.setActiveAccount(account);
        return pickerBase(a,account).then(function(base){return msPicker(a,account,base,popup,accept);}).then(function(items){
          return Promise.all(items.map(function(it){return msDownload(a,account,it);}));
        });
      });
    }).then(function(l){return l.filter(Boolean);},function(e){throw msErr(e);});
  }
   
  var ms={
    connected:function(){return msal().then(function(a){return !!msAccount(a);}).catch(function(){return false;});},
    connect:function(){return msal().then(function(a){return a.loginPopup({scopes:CFG.msGraphScopes,prompt:'select_account'});}).then(function(){return true;},function(e){throw msErr(e);});},
    disconnect:function(){return msal().then(function(a){var acc=msAccount(a);return a.clearCache(acc?{account:acc}:undefined);}).then(function(){return false;});}
  };

   
  function mount(box,opts){
    opts=opts||{};
    var accept=opts.accept||{};
    var row=document.createElement('div');row.className='cloud-attach';row.setAttribute('data-cloud-attach','');
    row.innerHTML='<button type="button" class="btn btn-ghost btn-sm" data-cloud-source="google">'+W.drive+'</button> <button type="button" class="btn btn-ghost btn-sm" data-cloud-source="microsoft">'+W.ms+'</button> <span class="cloud-attach-said" aria-live="polite"></span>';
    var said=row.querySelector('.cloud-attach-said'),googleCheck=null;
    function say(t){said.textContent=t||'';if(t){said.appendChild(document.createTextNode(' '));var a=document.createElement('a');a.href=CFG.connectionsUrl;a.textContent='Connections';said.appendChild(a);} if(opts.onMessage)opts.onMessage(t||'');}
    row.addEventListener('click',function(ev){
      var b=ev.target.closest&&ev.target.closest('[data-cloud-source]');if(!b||b.disabled)return;
      var src=b.getAttribute('data-cloud-source');
      if(src==='google'&&googleCheck){
        var check=googleCheck;b.disabled=true;say('');
        check().then(function(){if(googleCheck===check)b.disabled=false;},function(){
          if(googleCheck===check){b.disabled=false;say(W.failed);}
        });
        return;
      }
       
      var popup=window.open('about:blank','cloud_docs_'+src,'width=520,height=680');
      if(!popup){say(W.blocked);return;}
      try{popup.document.title='Connecting';}catch(e){}
      b.disabled=true;say('');
      (src==='google'?fromGoogle(popup,accept,function(check){googleCheck=check;b.disabled=!check;}):fromMicrosoft(popup,accept)).then(function(files){
        files.forEach(function(f){if(opts.onFile)opts.onFile(f);});
      },function(e){
        var k=(e&&e.kind)||'failed';
        if(k==='cancel')return;
        say(k==='blocked'?W.blocked:k==='approve'?W.approve:W.failed);
      }).then(function(){if(src==='google')googleCheck=null;b.disabled=false;try{popup.closed||popup.close();}catch(e){}});
    });
    msal().catch(function(){});
    box.appendChild(row);return row;
  }
  window.SignalCloudAttach={mount:mount,microsoft:ms,words:W,config:CFG,_google:{connect:googleConnect,pick:googlePick,imp:googleImport}};
})();
