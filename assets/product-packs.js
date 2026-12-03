 
(function(){
  var S={packs:null,origin:'https://dppcode.org',q:'',status:'',mode:'list',err:'',confirm:'',made:null,
         pending:null,pick:{},brand:'',find:'',target:'new',host:null,ctx:null};
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function api(){return window.SignalTextiles&&window.SignalTextiles.packs;}
  function say(m){if(S.ctx&&S.ctx.toast)S.ctx.toast(m);}
  function plural(n,w){return n+' '+w+(n===1?'':'s');}

  function opened(p){var t=Object.keys(p.requests||{});var asked=t.length?(' · Asked to connect: '+t.join(', ')):'';return (p.opens?('Opened '+plural(p.opens,'time')):'Not yet')+asked;}
  function endLabel(p){
    if(!p.ends_at)return 'Until stopped';
    var d=new Date(p.ends_at+'T00:00:00');
    return isNaN(d)?p.ends_at:d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  }
  function access(p){return p.state==='live'?'Anyone with the link':p.state==='stopped'?'Stopped':'Ended';}
  function chip(p){return '<span class="pk-chip '+esc(p.state)+'">'+(p.state==='live'?'Live':p.state==='stopped'?'Stopped':'Ended')+'</span>';}

  function draw(){
    var m=S.host;if(!m)return;
    m.classList.add('packs-workspace');
    if(S.mode==='detail')return drawDetail(m);
    if(S.mode==='build')return drawBuild(m);
    if(S.mode==='made')return drawMade(m);
    drawList(m);
  }

   
  var FOUND=null, FINDING=null;
  function picked(){return Object.keys(S.pick).filter(function(g){return S.pick[g];});}
  function words(){return (S.find||'').trim().toLowerCase();}
  function find(m){
    var asked=S.find;
    if(!words()){FOUND=null;return body(m);}
    api().products({q:asked,offset:'0',limit:'20'}).then(function(d){
      if(asked!==S.find)return;
      FOUND={rows:d.products||[],total:d.total||0};
      FOUND.rows.forEach(function(p){NAMES[p.code]=p.name||'';});
      body(m);
    },function(){if(asked===S.find){FOUND={rows:[],total:0,failed:true};body(m);}});
  }
   
  function notReady(){
    var q=words(),have={};if(!q||!S.ctx||!S.ctx.products)return [];
    (FOUND?FOUND.rows:[]).forEach(function(p){have[(p.name||'').toLowerCase()]=1;});
    return S.ctx.products().filter(function(p){
      return !p.published&&!have[(p.name||'').toLowerCase()]&&((p.name||'')+' '+(p.brand||'')+' '+(p.identifier||'')).toLowerCase().indexOf(q)>=0;}).slice(0,5);
  }
  function mailFor(p){
    var to=(S.to||'').trim(),who=(S.toName||'').trim(),me=S.ctx&&S.ctx.name||'';
    var text=(who?'Hi '+who+',':'Hello,')+'\n\nHere are the product passports for '+p.name+': '+plural(p.count||0,'product')+', each with its public passport on dppcode.org.\n\n'+p.link+
      '\n\nThe link always shows the latest approved version, so there is nothing to download again when something changes.'+(me?'\n\n'+me:'');
    return 'mailto:'+to.replace(/[^\w.+@-]/g,'')+'?subject='+encodeURIComponent(p.name+': product passports')+'&body='+encodeURIComponent(text);
  }
  function shareHTML(p){
    return '<tr class="pk-share"><td colspan="6"><div class="pk-share-in"><div><b>Share “'+esc(p.name)+'”</b><div class="pk-link"><span>'+esc(p.link)+'</span><button type="button" class="btn" data-copy>Copy link</button>'+
      '<a class="btn" href="'+esc(p.link)+'?preview=1" target="_blank" rel="noopener noreferrer">See what they see ↗</a></div></div>'+
      '<div><b>Or email it</b><div class="pk-send"><input id="pkToName" placeholder="Their name" aria-label="Their name" value="'+esc(S.toName||'')+'"><input id="pkTo" type="email" placeholder="name@company.com" aria-label="Their email address" value="'+esc(S.to||'')+'">'+
      '<a class="btn btn-primary" id="pkSend" href="'+esc(mailFor(p))+'">Write the email</a></div>'+
      '<p class="pk-note">Opens your own email app with the message written for them. You press send.</p></div></div></td></tr>';
  }
  function bodyHTML(){
    var q=words(),sel=picked(),h='';
    if(q){
      var rows=FOUND?FOUND.rows:null,off=notReady();
      h+='<div class="pk-results" role="listbox" aria-label="Passports found">'+(rows===null?'<p class="pk-note">Searching.</p>':'')+
        (rows||[]).map(function(p){var on=!!S.pick[p.code];
          return '<button type="button" class="pk-hit'+(on?' on':'')+'" role="option" aria-selected="'+on+'" data-pick="'+esc(p.code)+'"><span class="pk-tick" aria-hidden="true">'+(on?'✓':'+')+'</span><span><b>'+esc(p.name||'Unnamed product')+'</b><small>'+esc([p.brand,p.code].filter(Boolean).join(' · '))+'</small></span><em>Published</em></button>';}).join('')+
        off.map(function(p){return '<div class="pk-hit off"><span class="pk-tick" aria-hidden="true">&#8211;</span><span><b>'+esc(p.name||'Unnamed product')+'</b><small>Not published yet, so it cannot be shared</small></span><button type="button" class="btn" data-open="'+esc(p.gtin)+'">Open passport</button></div>';}).join('')+
        (rows&&!rows.length&&!off.length?'<p class="pk-note">'+(FOUND.failed?'Your passports did not load. Try again in a moment.':'No passport matches that.')+'</p>':'')+
        (rows&&FOUND.total>rows.length?'<p class="pk-note">Showing '+rows.length+' of '+FOUND.total+'. Keep typing to narrow it.</p>':'')+'</div>';
    }
    if(sel.length){
      h+='<div class="pk-save"><div class="pk-picked">'+sel.map(function(g){return '<button type="button" class="pk-pill" data-drop="'+esc(g)+'" aria-label="Remove '+esc(NAMES[g]||g)+'">'+esc(NAMES[g]||g)+' ×</button>';}).join('')+'</div>'+
        '<div class="pk-save-row"><input id="pkName" placeholder="Name this pack, for example Spring range for Selfridges" aria-label="Pack name" value="'+esc(S.name||'')+'">'+
        '<button type="button" class="btn btn-primary" id="pkSave">Save Partner Pack · '+plural(sel.length,'passport')+'</button></div></div>';
    }
    if(S.err)h+='<div class="pk-err" role="alert">'+esc(S.err)+'</div>';
    h+='<h3 class="pk-sec">Your packs</h3>';
    if(S.packs===null)return h+'<div class="pk-card"><div class="pk-empty">Loading your packs.</div></div>';
    if(!S.packs.length)return h+'<div class="pk-card"><div class="pk-empty"><p>No packs yet. Search for a passport above, choose one or more and save them as a pack.</p></div></div>';
    var rows2=S.packs.filter(function(p){return !S.status||p.state===S.status;});
    h+='<div class="pk-chips" id="pkStatus">'+[['','All'],['live','Live'],['stopped','Stopped'],['ended','Ended']].map(function(x){return '<button type="button" data-status="'+x[0]+'" aria-pressed="'+(S.status===x[0])+'" class="'+(S.status===x[0]?'on':'')+'">'+x[1]+' · '+S.packs.filter(function(p){return !x[0]||p.state===x[0];}).length+'</button>';}).join('')+'</div>';
    h+='<div class="pk-card" style="padding:6px 10px"><table class="pk-tbl"><thead><tr><th>Pack</th><th>Passports</th><th>Opened</th><th>Access</th><th>Ends</th><th></th></tr></thead><tbody>'+
      rows2.map(function(p){
        var confirming=S.confirm===p.id,live=p.state==='live';
        return '<tr data-id="'+esc(p.id)+'"><td><button type="button" class="pk-name" data-manage>'+esc(p.name)+'</button>'+(p.for?'<span class="pk-sub">for '+esc(p.for)+'</span>':'')+'</td><td>'+p.count+'</td><td>'+opened(p)+'</td>'+
          '<td>'+chip(p)+'</td><td>'+endLabel(p)+'</td><td><div class="pk-acts">'+
          (confirming?'<span class="pk-confirm">Stop sharing this pack? <button type="button" class="btn" data-stop-yes>Yes, stop</button><button type="button" class="btn" data-stop-no>Keep it</button></span>'
            :'<button type="button" class="btn btn-primary" data-share'+(live?'':' disabled title="This pack is '+esc(p.state)+'. Duplicate it to share again."')+'>Share</button><button type="button" class="btn" data-dup>Duplicate</button>'+(live?'<button type="button" class="btn" data-stop>Stop</button>':''))+
          '</div></td></tr>'+(S.share===p.id&&live?shareHTML(p):'');}).join('')+'</tbody></table></div>';
    return h;
  }
  function body(m){
    var host=m.querySelector('#pkBody');if(!host)return;
    var held=document.activeElement&&document.activeElement.id,pos=held&&document.activeElement.selectionStart;
    host.innerHTML=bodyHTML();wireList(m);
    var back=held&&host.querySelector('#'+held);if(back){back.focus();try{back.setSelectionRange(pos,pos);}catch(e){}}
  }
  function drawList(m){
    m.innerHTML='<div class="pk-h"><div><div class="main-h"><h2>'+(window.__WS_NAMES?'Partner Packs':'Product Packs')+'</h2></div>'+
      '<p class="pk-intro">Bring your published passports together and send them to a retailer or partner as one link. They always see the latest approved version.</p></div></div>'+
      '<div class="pk-find"><input type="search" id="pkFind" placeholder="Search your passports by name, brand or barcode" aria-label="Search your passports" autocomplete="off" value="'+esc(S.find||'')+'"></div><div id="pkBody"></div>';
    var f=m.querySelector('#pkFind');
    f.oninput=function(){S.find=f.value;FOUND=words()?null:FOUND;clearTimeout(FINDING);body(m);FINDING=setTimeout(function(){find(m);},250);};
    body(m);
  }
  function wireList(m){
    var host=m.querySelector('#pkBody');if(!host)return;
    function keep(){var n=host.querySelector('#pkName');if(n)S.name=n.value;var a=host.querySelector('#pkTo');if(a)S.to=a.value;var b=host.querySelector('#pkToName');if(b)S.toName=b.value;}
    host.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(){keep();var g=b.dataset.pick;S.pick[g]=S.pick[g]?0:1;S.err='';body(m);};});
    host.querySelectorAll('[data-drop]').forEach(function(b){b.onclick=function(){keep();S.pick[b.dataset.drop]=0;body(m);};});
    host.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){if(S.ctx&&S.ctx.open)S.ctx.open(b.dataset.open);};});
    host.querySelectorAll('[data-status]').forEach(function(b){b.onclick=function(){keep();S.status=b.dataset.status;body(m);};});
    var save=host.querySelector('#pkSave');
    if(save)save.onclick=function(){
      keep();var gtins=picked(),name=(S.name||'').trim();
      if(!name){S.err='Give the pack a name first.';body(m);var n=host.querySelector('#pkName');if(n)n.focus();return;}
      save.disabled=true;save.textContent='Saving';S.err='';
      api().create({name:name,for:'',gtins:gtins.join('\n'),show_data:'1',show_passport:'1',show_images:'1',show_sources:'0',show_prices:'0',access:'link',ends:'90'}).then(function(r){
        var made=r.pack||{},left=(r.skipped||[]).length;
        S.pick={};S.name='';S.find='';FOUND=null;S.share=made.id||'';S.status='';
        say('Saved'+(left?'. '+plural(left,'passport')+' left out because '+(left===1?'it is':'they are')+' not published.':'. Share it below.'));
        api().list().then(function(d){S.packs=d.packs||[];drawList(m);},function(){drawList(m);});
      },function(e){S.err=e.says||'The pack could not be saved. Nothing was changed. Try again in a moment.';body(m);});
    };
    var to=host.querySelector('#pkTo'),toName=host.querySelector('#pkToName'),send=host.querySelector('#pkSend');
    function address(){keep();var p=S.packs.filter(function(x){return x.id===S.share;})[0];if(p&&send)send.href=mailFor(p);}
    if(to)to.oninput=address;if(toName)toName.oninput=address;
    Array.prototype.forEach.call(host.querySelectorAll('tr[data-id]'),function(tr){
      var id=tr.getAttribute('data-id'),p=S.packs.filter(function(x){return x.id===id;})[0];
      function b(sel,fn,from){var e=(from||tr).querySelector(sel);if(e)e.onclick=fn;}
      b('[data-manage]',function(){S.detail=p;S.mode='detail';S.err='';draw();});
      b('[data-share]',function(){keep();S.share=S.share===id?'':id;body(m);});
      if(tr.nextElementSibling&&tr.nextElementSibling.classList.contains('pk-share'))b('[data-copy]',function(){copy(p.link);},tr.nextElementSibling);
      b('[data-dup]',function(){api().duplicate(id).then(function(){say('Duplicated. The copy has its own link.');load(true);},function(e){S.err=e.says||'The pack could not be duplicated. Try again.';body(m);});});
      b('[data-stop]',function(){S.confirm=id;body(m);});
      b('[data-stop-no]',function(){S.confirm='';body(m);});
      b('[data-stop-yes]',function(){S.confirm='';api().stop(id).then(function(){say('Stopped. The link no longer opens the pack.');load(true);},function(e){S.err=e.says||'The pack could not be stopped. Try again.';body(m);});});
    });
  }
  function drawDetail(m){
    var p=S.detail;
    m.innerHTML='<button type="button" class="btn" id="pkDetailBack">← All packs</button><div class="pk-h"><div><h2>'+esc(p.name)+'</h2><p class="pk-intro">'+plural(p.count,'product')+' · '+access(p)+' · '+endLabel(p)+'</p></div>'+chip(p)+'</div>'+
      '<div class="pk-grid"><form class="pk-card" id="pkEdit"><h3>Pack settings</h3><div class="pk-f"><label for="pkEditName">Name</label><input type="text" id="pkEditName" name="name" required maxlength="120" value="'+esc(p.name)+'"></div>'+
      '<div class="pk-f"><label for="pkEditFor">Intended recipient</label><input type="text" id="pkEditFor" name="for" maxlength="120" value="'+esc(p.for)+'"><p class="pk-note">A label for you. Anyone holding the link can open this pack.</p></div>'+
      '<div class="pk-f"><h3>Products in this pack</h3><div id="pkMembers"></div><button type="button" class="btn" id="pkAddMembers"'+(p.state==='live'?'':' disabled')+'>Add products</button><details><summary>Edit product codes</summary><label for="pkEditProducts">One barcode or product code per line</label><textarea id="pkEditProducts" name="gtins" rows="8">'+esc(p.gtins.join('\n'))+'</textarea><p class="pk-note">Add or remove codes here. Only your published products can be shared.</p></details></div>'+
      '<div class="pk-f"><span class="l">Included in this pack</span><div class="pk-checks">'+[['data','Product data'],['passport','Passport link'],['images','Images and labels'],['sources','Sources and files'],['prices','Prices']].map(function(x){return '<label><input type="checkbox" name="show_'+x[0]+'" '+(p.show[x[0]]?'checked':'')+'>'+x[1]+'</label>';}).join('')+'</div></div>'+
      '<div class="pk-f"><label for="pkEditEnds">Expiry</label><select id="pkEditEnds" name="ends"><option value="keep">Keep current expiry</option><option value="30">30 days from today</option><option value="90">90 days from today</option><option value="never">Until stopped</option></select></div>'+
      '<p class="pk-err" role="alert">'+esc(S.err)+'</p><button class="btn btn-primary" type="submit">Save changes</button><p class="pk-note">The shared link stays the same. Saving does not restart a stopped pack.</p></form>'+
      '<section class="pk-card"><h3>Share and preview</h3><p class="pk-note">'+opened(p)+'. Opens are visits, not unique people.</p>'+
      (p.state==='live'?'<div class="pk-acts"><a class="btn btn-primary" href="'+esc(p.link)+'?preview=1" target="_blank" rel="noopener noreferrer">Preview recipient view ↗</a><button class="btn" id="pkDetailCopy">Copy link</button></div><h3>Download</h3><div class="pk-acts">'+[['data.xlsx','Excel'],['data.csv','CSV'],['data.json','JSON'],['gs1.jsonld','GS1 JSON-LD']].map(function(x){return '<a class="btn" href="'+esc(p.link+'/'+x[0])+'">'+x[1]+'</a>';}).join('')+'</div><details><summary>Live feed addresses</summary><div class="pk-f"><label>CSV<input readonly value="'+esc(p.link+'/feed.csv')+'"></label></div><div class="pk-f"><label>JSON<input readonly value="'+esc(p.link+'/feed.json')+'"></label></div></details>':'<p>This shared link is no longer active. Duplicate the pack from the list to make a new link.</p>')+
      '<p class="pk-note">Stopping a pack closes its shared link. It does not remove public passports or recall downloaded files.</p></section></div>';
    function members(products){
      var host=m.querySelector('#pkMembers');if(!host||S.mode!=='detail'||S.detail.id!==p.id)return;
      host.innerHTML='<table class="pk-tbl"><thead><tr><th>Product</th><th>Barcode</th><th></th></tr></thead><tbody>'+m.querySelector('#pkEditProducts').value.split(/[\s,;]+/).filter(Boolean).map(function(g){var product=products.filter(function(x){return x.barcode===g||x.gtin===g;})[0];return '<tr><td>'+esc(product?product.name:'Published product')+'</td><td><code>'+esc(g)+'</code></td><td><button type="button" class="btn" data-remove="'+esc(g)+'" aria-label="Remove '+esc(product?product.name:g)+'">Remove</button></td></tr>';}).join('')+'</tbody></table>';
      host.querySelectorAll('[data-remove]').forEach(function(b){b.onclick=function(){var field=m.querySelector('#pkEditProducts');field.value=field.value.split(/[\s,;]+/).filter(function(g){return g!==b.dataset.remove;}).join('\n');b.closest('tr').remove();};});
    }
    members([]);
    window.SignalTextiles.products().then(members,function(){});
    m.querySelector('#pkAddMembers').onclick=function(){var f=m.querySelector('#pkEdit');var changed=f.elements.name.value!==p.name||f.elements.for.value!==p.for||f.elements.gtins.value!==p.gtins.join('\n')||f.elements.ends.value!=='keep'||['data','passport','images','sources','prices'].some(function(k){return f.elements['show_'+k].checked!==p.show[k];});if(changed){f.querySelector('[role="alert"]').textContent='Save your changes before adding more products.';return;}startBuild(null);S.target=p.id;};
    m.querySelector('#pkDetailBack').onclick=function(){S.mode='list';S.err='';draw();};
    var cp=m.querySelector('#pkDetailCopy');if(cp)cp.onclick=function(){copy(p.link);};
    m.querySelector('#pkEdit').onsubmit=function(e){
      e.preventDefault();var form=e.target, fields={id:p.id,access:'link'};
      ['name','for','gtins','ends'].forEach(function(k){fields[k]=form.elements[k].value;});
      ['data','passport','images','sources','prices'].forEach(function(k){fields['show_'+k]=form.elements['show_'+k].checked?'1':'0';});
      form.querySelector('[type="submit"]').disabled=true;
      api().update(fields).then(function(r){S.detail=r.pack;S.err='';say('Pack updated. The shared link is unchanged.');if(r.skipped&&r.skipped.length)S.err=r.skipped.map(function(x){return (NAMES[x.gtin]||x.gtin)+': '+x.says;}).join(' ');load(true,true);draw();},function(e){S.err=e.says||'Could not save. Your entries have been kept; try again.';form.querySelector('[role="alert"]').textContent=S.err;form.querySelector('[type="submit"]').disabled=false;});
    };
  }

  function copy(text){
    function done(){say('Link copied');}
    function fallback(){var t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');done();}catch(e){say('Copy failed. Select the link and copy it.');}document.body.removeChild(t);}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,fallback);else fallback();
  }

   
   
  var ALL=null,PAGE={total:0,next:null,busy:false},SEARCH=null,NAMES={};
  function startBuild(preselect){
    S.mode='build';S.err='';S.pick={};S.brand='';S.find='';S.target='new';S.form=null;
    ALL=null;PAGE={total:0,next:null,busy:false};draw();
    var packsIn=api()?api().list().then(function(d){S.packs=d.packs||[];},function(){}):Promise.resolve();
     
    var chosen=(preselect&&preselect.length)?window.SignalTextiles.products().then(function(list){
      var byId={};list.forEach(function(p){byId[p.gtin]=p;});
      preselect.forEach(function(g){var p=byId[g];if(p&&p.published&&p.barcode)S.pick[p.barcode]=1;});
    },function(){}):Promise.resolve();
    Promise.all([packsIn,chosen]).then(function(){return fetchPage(0);}).then(function(){if(S.mode==='build')draw();});
  }
  function fetchPage(offset){
    var asked=S.find;PAGE.busy=true;
    return api().products({q:asked,offset:String(offset),limit:'50'}).then(function(d){
      if(asked!==S.find)return;
      (d.products||[]).forEach(function(p){NAMES[p.code]=p.name||'';});
      ALL=(offset?ALL||[]:[]).concat(d.products||[]);
      PAGE={total:d.total||0,next:d.next_offset,busy:false,complete:d.complete!==false};
    },function(){if(asked===S.find){ALL=ALL||[];PAGE.busy=false;S.err='Your products did not load. Try again in a moment.';}});
  }
  function keyOf(p){return p.code||'';}
  function drawBuild(m){
    var f=S.form||{name:'',for:'',paste:'',data:1,passport:1,images:1,sources:0,prices:0,ends:'90'};
    S.form=f;
    var h='<div class="pk-h"><div><div class="main-h"><h2>Create Product Pack</h2></div><p class="pk-intro">Pick the products, say who it is for and what they see.</p></div></div>';
    if(ALL===null){m.innerHTML=h+'<div class="pk-card"><div class="pk-empty">Loading your products.</div></div>';return;}
    var shown=ALL;
    var ticked=Object.keys(S.pick).filter(function(g){return S.pick[g];});
    var existing=(S.packs||[]).filter(function(p){return p.state==='live';});
    h+='<div class="pk-grid"><div class="pk-card"><b>1 · Products</b>'+
      '<div class="pk-bar"><input type="search" id="pkFind" placeholder="Find by name, brand or barcode" aria-label="Find a product" value="'+esc(S.find)+'"><button type="button" class="btn" id="pkAllShown"'+(PAGE.total?'':' disabled')+'>Add all '+(PAGE.total||'')+' matching</button></div>'+
      (shown.length?'<div class="pk-pick" id="pkPick">'+shown.map(function(p){
        var g=keyOf(p),no=p.packable===false;
        return '<label class="pk-pc'+(S.pick[g]&&!no?' on':'')+(no?' off':'')+'"><b><input type="checkbox" data-g="'+esc(g)+'"'+(no?' disabled':(S.pick[g]?' checked':''))+'>'+esc(p.name||'Unnamed product')+'</b>'+
          '<code>'+(no?'Not published yet, so it cannot go in a pack':esc(g)+(p.brand?' · '+esc(p.brand):''))+'</code></label>';}).join('')+'</div>'+
        '<div class="pk-note">'+(PAGE.total>shown.length?'Showing '+shown.length+' of '+PAGE.total+'. ':'')+(PAGE.complete===false?'Still reading names, search again in a moment. ':'')+
        (PAGE.next!=null?'<button type="button" class="btn" id="pkMore"'+(PAGE.busy?' disabled':'')+'>Show more</button>':'')+'</div>'
        :'<div class="pk-note">'+(PAGE.busy?'Searching.':'No product matches. Only published products can go in a pack.')+'</div>')+
      '<div class="pk-f"><label for="pkPaste">Or paste barcodes (GTINs), one per line or separated by commas</label><textarea id="pkPaste" placeholder="9506000200064">'+esc(f.paste)+'</textarea></div>'+
      '<div class="pk-note" id="pkCount"></div></div>'+
      '<div class="pk-card"><b>2 · Who and what</b>'+
      (existing.length?'<div class="pk-f"><span class="l">Where do they go?</span><select id="pkTarget"><option value="new">A new pack</option>'+existing.map(function(p){return '<option value="'+esc(p.id)+'"'+(S.target===p.id?' selected':'')+'>Add to: '+esc(p.name)+'</option>';}).join('')+'</select></div>':'')+
      '<div id="pkNewOnly"'+(S.target==='new'?'':' hidden')+'>'+
      '<div class="pk-f"><label for="pkName">Pack name</label><input type="text" id="pkName" value="'+esc(f.name)+'" placeholder="Autumn launch"></div>'+
      '<div class="pk-f"><label for="pkFor">For</label><input type="text" id="pkFor" value="'+esc(f.for)+'" placeholder="Retail buyer"></div>'+
      '<div class="pk-f"><span class="l">They can see</span><div class="pk-checks">'+
        [['data','Product data'],['passport','Passport link'],['images','Images and labels'],['sources','Sources and files'],['prices','Prices']].map(function(c){
          return '<label><input type="checkbox" data-show="'+c[0]+'"'+(f[c[0]]?' checked':'')+'>'+c[1]+'</label>';}).join('')+'</div></div>'+
      '<div class="pk-f"><span class="l">Access</span><div class="pk-checks">'+
        '<label><input type="radio" name="pkAccess" checked>Anyone with the link <span class="pk-note" style="margin:0">(long link nobody can guess)</span></label>'+
        '<label style="opacity:.6"><input type="radio" name="pkAccess" disabled>Only people I invite<span class="pk-soon">Coming soon</span></label></div></div>'+
      '<div class="pk-f"><label for="pkEnds">Ends</label><select id="pkEnds"><option value="30"'+(f.ends==='30'?' selected':'')+'>In 30 days</option><option value="90"'+(f.ends==='90'?' selected':'')+'>In 90 days</option><option value="never"'+(f.ends==='never'?' selected':'')+'>When I stop it</option></select></div>'+
      '</div>'+
      (S.err?'<div class="pk-err" role="alert">'+esc(S.err)+'</div>':'')+
      '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px"><button type="button" class="btn" id="pkCancel">Cancel</button><button type="button" class="btn btn-primary" id="pkCreate">'+(S.target==='new'?'Create pack':'Add to pack')+'</button></div></div></div>';
    m.innerHTML=h;wireBuild(m);count(m);
  }
  function pasted(m){
    return (m.querySelector('#pkPaste').value||'').split(/[\s,;]+/).filter(Boolean);
  }
  function chosen(m){
    var out=Object.keys(S.pick).filter(function(g){return S.pick[g];});
    pasted(m).forEach(function(c){if(out.indexOf(c)<0)out.push(c);});
    return out;
  }
  function count(m){var n=chosen(m).length,e=m.querySelector('#pkCount');if(e)e.textContent=n?plural(n,'product')+' in this pack.':'Tick products or paste barcodes.';}
  function readForm(m){
    var f=S.form;
    function v(id){var e=m.querySelector('#'+id);return e?e.value:'';}
    f.name=v('pkName')||f.name;f.for=v('pkFor')||f.for;f.paste=v('pkPaste');f.ends=v('pkEnds')||f.ends;
    Array.prototype.forEach.call(m.querySelectorAll('[data-show]'),function(c){f[c.getAttribute('data-show')]=c.checked?1:0;});
    if(m.querySelector('#pkName')){f.name=m.querySelector('#pkName').value;f.for=m.querySelector('#pkFor').value;}
  }
  function wireBuild(m){
    var find=m.querySelector('#pkFind');
    if(find)find.oninput=function(){
      readForm(m);S.find=find.value;clearTimeout(SEARCH);
      SEARCH=setTimeout(function(){fetchPage(0).then(function(){if(S.mode!=='build')return;var pos=find.selectionStart;draw();var n=m.querySelector('#pkFind');if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}});},300);
    };
    var more=m.querySelector('#pkMore');
    if(more)more.onclick=function(){readForm(m);fetchPage(PAGE.next).then(function(){if(S.mode==='build')draw();});draw();};
    var all=m.querySelector('#pkAllShown');
    if(all)all.onclick=function(){readForm(m);all.disabled=true;api().codes({q:S.find}).then(function(d){(d.codes||[]).forEach(function(g){S.pick[g]=1;});draw();},function(){S.err='Could not add them all. Try again in a moment.';draw();});};
    Array.prototype.forEach.call(m.querySelectorAll('#pkPick input'),function(c){c.onchange=function(){S.pick[c.getAttribute('data-g')]=c.checked?1:0;c.closest('.pk-pc').classList.toggle('on',c.checked);count(m);};});
    var pa=m.querySelector('#pkPaste');if(pa)pa.oninput=function(){count(m);};
    var tg=m.querySelector('#pkTarget');if(tg)tg.onchange=function(){readForm(m);S.target=tg.value;draw();};
    m.querySelector('#pkCancel').onclick=function(){S.mode='list';S.err='';draw();};
    var go=m.querySelector('#pkCreate');
    go.onclick=function(){
      readForm(m);var f=S.form,gtins=chosen(m);S.err='';
      if(!gtins.length){S.err='Tick at least one published product or paste a barcode.';return draw();}
      if(S.target==='new'&&!f.name.trim()){S.err='Give the pack a name.';return draw();}
      go.disabled=true;go.textContent='Working';
      var call=S.target==='new'?api().create({name:f.name.trim(),for:f.for.trim(),gtins:gtins.join('\n'),
          show_data:f.data?'1':'0',show_passport:f.passport?'1':'0',show_images:f.images?'1':'0',show_sources:f.sources?'1':'0',show_prices:f.prices?'1':'0',
          access:'link',ends:f.ends}):api().add({id:S.target,gtins:gtins.join('\n')});
      call.then(function(r){S.made=r;S.mode='made';S.form=null;load(true,true);draw();},
        function(e){S.err=e.says||'The pack could not be made. Nothing was changed. Try again in a moment.';draw();});
    };
  }

   
  function drawMade(m){
    var r=S.made||{},p=r.pack||{},skipped=r.skipped||[];
    var body='Here is the Product Pack "'+p.name+'". It always shows the latest approved version of each product.\n\n'+p.link;
    var mail='mailto:?subject='+encodeURIComponent('Product Pack: '+p.name)+'&body='+encodeURIComponent(body);
    m.innerHTML='<div class="pk-h"><div><div class="main-h"><h2>'+esc(p.name)+' is live</h2></div><p class="pk-intro">'+plural(p.count||0,'product')+(p.for?' · for '+esc(p.for):'')+' · '+(p.ends_at?'ends '+endLabel(p):'until you stop it')+'</p></div></div>'+
      '<div class="pk-card"><b>Send this link</b><div class="pk-link" style="margin-top:10px"><span>'+esc(p.link)+'</span>'+
      '<button type="button" class="btn" id="pkCopy">Copy</button><a class="btn btn-primary" id="pkMail" href="'+esc(mail)+'">Email it</a></div>'+
      '<p class="pk-note">Anyone with the link can open it. You can stop it at any time and every open is counted.</p></div>'+
      (skipped.length?'<div class="pk-card"><b>Left out</b><ul class="pk-note">'+skipped.map(function(s){return '<li>'+esc(NAMES[s.gtin]?NAMES[s.gtin]+' ('+s.gtin+')':s.gtin)+': '+esc(s.says||'Not published yet')+'</li>';}).join('')+'</ul></div>':'')+
      '<button type="button" class="btn" id="pkBack">Back to '+(window.__WS_NAMES?'Partner Packs':'Product Packs')+'</button>';
    m.querySelector('#pkCopy').onclick=function(){copy(p.link);};
    m.querySelector('#pkBack').onclick=function(){S.mode='list';draw();};
  }

  function load(force,quiet){
    if(!api()){S.err='Product Packs are not available right now.';return draw();}
    if(!force&&S.packs)return;
    api().list().then(function(d){S.packs=d.packs||[];S.origin=d.origin||S.origin;S.err='';if(S.mode==='list')draw();},
      function(){if(S.packs===null){S.err='Your Product Packs did not load. Nothing is lost.';}else if(!quiet){S.err='The list could not be refreshed. Try again in a moment.';}if(S.mode==='list')draw();});
  }

  window.SignalPacks={
    render:function(m,ctx){
      S.host=m;S.ctx=ctx||S.ctx;
      if(S.pending){var g=S.pending;S.pending=null;m.innerHTML='';load(true,true);startBuild(g);return;}
      if(S.mode==='build'||S.mode==='made')S.mode='list';
      draw();load(true,true);
    },
     
    addRows:function(gs){S.pending=gs.slice();}
  };
})();
