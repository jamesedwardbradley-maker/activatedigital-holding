 
(function () {
  'use strict';
  var active = null;
  
  
  var ICONS = {
    megaphone: '<path d="M4 10v4h3l7 4V6L7 10H4z"/><path d="M17.5 9.5a4 4 0 0 1 0 5"/><path d="M7.5 14.2 9 19h2.4l-1.2-4.4"/>',
    store: '<path d="M4 9.5 5.5 5h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12.6V19h13v-6.4"/><path d="M10 19v-4h4v4"/>',
    boxes: '<path d="M3.5 13.5h8v6h-8z"/><path d="M12.5 13.5h8v6h-8z"/><path d="M8 7.5h8v6H8z"/>',
    truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    unit: '<path d="M12 3 4 7.2v9.6L12 21l8-4.2V7.2z"/><path d="M4 7.2 12 11.5l8-4.3M12 11.5V21"/>',
    label: '<path d="M4 5.5h9.2l6.8 6.8-6.2 6.2L7 11.7V5.5z" transform="translate(0 0)"/><circle cx="8.6" cy="9.1" r="1.2"/>',
    review: '<path d="M12 3.2 4.5 6v5.6c0 4.2 3 7.4 7.5 9.2 4.5-1.8 7.5-5 7.5-9.2V6z"/><path d="m8.8 12.2 2.3 2.3 4.2-4.6"/>'
  };
  function iconTile(name) {
    var d = ICONS[name]; if (!d) return '';
    return '<span class="pt-icon-tile" aria-hidden="true"><svg viewBox="2.5 2.5 19 19" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+d+'</svg></span>';
  }
  window.ADProtectIcons = { tile: iconTile, names: Object.keys(ICONS) };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
    });
  }
  function render(host, options) {
    options = options || {};
    var client = options.client || window.ADProtectClient;
    if (active && active.host === host && active.alive() && active.client === client && active.owner===active.scope()) return active;
    if (active) active.destroy();
    var root = document.createElement('div');
    root.className = 'pt-workspace';
    host.replaceChildren(root);
    var s = {host:host, root:root, client:client, words:{}, gaps:new Set(), status:null,
      page:'products', busy:false, error:'', draft:{product:'', mode:'import', serials:'', quantity:'1', intent:'', intentBody:'', saved:''}, forms:{}};
    var generation = 0, dead = false, unsubscribe = null;
    s.alive = function () { return !dead && root.parentNode === host; };
    s.destroy = function () {
      if (scope && scope!==s.scope()) { try {sessionStorage.removeItem(storageKey());} catch (_) {} }
      dead=true; generation++; if (unsubscribe) unsubscribe();
    };
    s.esc = esc;
    s.word = function (key) {
      var value = s.words[key];
      if (typeof value === 'string' && value.length) return value;
      s.gaps.add(key); return '';
    };
    s.icon = function (name) { return iconTile(name); };
    s.text = function (tag, key, cls) {
      var value = s.word(key);
      return value ? '<'+tag+(cls?' class="'+cls+'"':'')+'>'+esc(value)+'</'+tag+'>' : '';
    };
    s.button = function (key, action, primary, disabled, extra) {
      var value = s.word(key);
      return value ? '<button type="button" class="btn pt-button'+(primary?' btn-primary':'')+'" data-pt="'+
        action+'"'+(disabled || s.busy?' disabled':'')+(extra || '')+'>'+esc(value)+'</button>' : '';
    };
    s.field = function (key, control) {
      var value = s.word(key);
      return value ? '<label class="pt-field"><span>'+esc(value)+'</span>'+control+'</label>' : '';
    };
    s.panel = function (key, content) {
      return '<section class="pt-panel">'+s.text('h3', key)+content+'</section>';
    };
    s.permitted = function (key) {
      var c = s.status && s.status.capabilities;
      return Array.isArray(c) ? c.indexOf(key) >= 0 : !!(c && c[key] === true);
    };
    s.scope = function () {
      return client && client.scope ? client.scope() : (window.SignalAuth && SignalAuth.user || {}).uid || '';
    };
    var scope = s.scope();s.owner=scope;
    function storageKey() { return 'ad.protect.draft:' + scope; }
    function save() {
      if (!scope) return;
      try { sessionStorage.setItem(storageKey(), JSON.stringify(s.draft)); } catch (_) {}
    }
    function restore() {
      if (!scope) return;
      try {
        var d = JSON.parse(sessionStorage.getItem(storageKey()));
        if (d && ['import','generate'].indexOf(d.mode) >= 0)
          ['product','mode','serials','quantity','intent','intentBody','saved'].forEach(function (k) { if (typeof d[k] === 'string') s.draft[k] = d[k]; });
        if (s.draft.saved) s.forms=JSON.parse(s.draft.saved);
      } catch (_) {}
    }
    s.remember=function () { s.draft.saved=JSON.stringify(s.forms); save(); };
    s.newIntent=function (form,body) {
      var encoded=JSON.stringify(body);
      if (!form.intent || form.intentBody!==encoded) { form.intent=client.newIntent(); form.intentBody=encoded; s.remember(); }
      return form.intent;
    };
    s.run = async function (operation, accept) {
      if (s.busy || !s.alive()) return;
      retry=function () { return s.run(operation,accept); };
      var request = ++generation, owner = s.scope();
      s.busy = true; s.error = ''; s.errorSays=''; s.draw();
      try {
        var data = await operation();
        if (!s.alive() || request !== generation || owner !== s.scope()) return;
        accept(data);
      } catch (e) {
        if (!s.alive() || request !== generation || owner !== s.scope()) return;
        if (e && e.words && typeof e.words==='object') Object.keys(e.words).forEach(function (k) {if(typeof e.words[k]==='string')s.words[k]=e.words[k];});
        s.errorSays=e && typeof e.says==='string'?e.says:'';s.refusalGaps=e && (e.word_gaps || e.gaps);
        s.error = e && (e.status===503 || e.code==='service_unavailable') ? 'service_unavailable' :
          e && (e.status===401 || e.status===403) ? 'permission_denied' :
          e && ['version_conflict','stale_version','prior_copy_conflict'].indexOf(e.code)>=0 ? 'stale_version' : 'operation_failed';
        root.dataset.error = e && e.code || 'operation_failed';
      } finally {
        if (s.alive() && request === generation && owner === s.scope()) { s.busy = false; s.draw(); }
      }
    };
    s.load = function () {
      var initial=s.status===null;
      return s.run(function () {
        if (!client || !client.status) return Promise.reject({code:'service_unavailable'});
        return client.status().then(function (d) {if(!d || !Array.isArray(d.products))throw {status:503,code:'invalid_response'};return d;});
      }, function (data) {
        s.status=data;s.words=data.words || {};s.error='';
        if(s.page==='products' && s.draft.intent && s.product())s.page='review-job';
        else if(initial && Object.keys(data.project_setups || {}).length && window.ADProtectActions) {
          s.page=s.forms.project && s.forms.project.intent?'project-edit':'projects';
        }
      }).then(function () {
        if(initial && s.alive() && !s.error && s.page==='projects')return ADProtectActions['projects-home'](s);
      });
    };
    s.refKey=function (ref) {return JSON.stringify([ref.engine,ref.category,ref.native_id]);};
    s.product = function () {
      return (s.status && s.status.products || []).find(function (p) { return s.refKey(p.product_ref) === s.draft.product; });
    };
    s.serials = function () { return s.draft.serials.split(/\r?\n/).filter(function (v) { return v !== ''; }); };
    function heading() {
      var title=s.word('title');
       
      var mark=esc(title).replace(/Activate(&amp;Track|&amp;Measure|Protect|Measurement)/, function (m,x) { return '<span class="adb">Activate<i>'+x+'</i></span>'; });
      return '<header class="pt-heading wsh">'+(title?'<h2 class="wsh-t">'+mark+'</h2>':'')+
        s.text('p','intro','pt-intro wsh-d')+(s.status && s.status.synthetic===true?s.text('span','synthetic','pt-synthetic wsh-tag'):'')+'</header>';
    }
    function navigation() {
      if (!s.status) return '';
      var tabs=[['products','units'],['jobs','jobs'],['reviews','reviews']];
      if(Object.keys(s.status.project_setups || {}).length)tabs.unshift(['projects','projects']);
      return '<nav class="pt-tabs wsh-tabs">'+tabs.map(function (t) {
        return s.button(t[1],'tab',false,false,' data-page="'+t[0]+'" aria-current="'+((t[0]==='projects'?['projects','project','project-edit','project-members','project-activity']:t[0]==='products'?['products','prepare','review-job']:t[0]==='jobs'?['jobs','job','printing','print','commission','history','observation']:['reviews','review','create-review']).indexOf(s.page)>=0?'page':'false')+'"');
      }).join('')+'</nav>';
    }
    function products() {
      var rows = s.status.products || [], options = '<option value="">'+esc(s.word('choose_product'))+'</option>';
      rows.forEach(function (p) { var value=s.refKey(p.product_ref); options+='<option value="'+esc(value)+'"'+(value===s.draft.product?' selected':'')+'>'+esc(p.name)+'</option>'; });
      return (rows.length ? '' : '<div class="pt-empty-icon">'+s.icon('unit')+'</div>')+s.panel('choose_product', rows.length ? s.field('product','<select name="product" required>'+options+'</select>')+
        '<div class="pt-actions">'+s.button('continue','prepare',true,!s.product())+s.button('anomaly_title','product-activity',false,!s.product() || !s.permitted('review'))+(s.status.products_cursor?s.button('more_products','more-products'):'')+'</div>' : s.text('p','empty_products','pt-empty'));
    }
    function prepare() {
      var imported=s.draft.mode==='import', p=s.product();
      if (!p) { s.page='products'; return products(); }
      var modes=['import','generate'].map(function (mode) {
        var key=mode==='import'?'import_serials':'generate', label=s.word(key);
        return label?'<label class="pt-choice"><input type="radio" name="mode" value="'+mode+'"'+(s.draft.mode===mode?' checked':'')+'><span>'+esc(label)+'</span></label>':'';
      }).join('');
      return s.panel('prepare_units','<p class="pt-product">'+esc(p.name)+'</p><div class="pt-mode">'+modes+'</div>'+
        s.text('p',imported?'import_help':'generate_help','pt-help')+
        (imported?s.field('serials','<textarea name="serials" rows="7" spellcheck="false">'+esc(s.draft.serials)+'</textarea>'):
          s.field('quantity','<input name="quantity" type="number" min="1" step="1" inputmode="numeric" required value="'+esc(s.draft.quantity)+'">'))+
        '<div class="pt-actions">'+s.button('back','products')+s.button('continue','review-job',true,!valid())+'</div>');
    }
    function valid() { return !!s.product() && (s.draft.mode==='import'?s.serials().length>0:/^[1-9]\d*$/.test(s.draft.quantity)); }
    function reviewJob() {
      var p=s.product(); if (!p) { s.page='products'; return products(); }
      return s.panel('review_job',s.text('p','review_help','pt-help')+'<dl class="pt-facts"><div><dt>'+esc(s.word('product'))+'</dt><dd>'+esc(p.name)+'</dd></div><div><dt>'+esc(s.word('quantity'))+'</dt><dd>'+
        (s.draft.mode==='import'?s.serials().length:esc(s.draft.quantity))+'</dd></div></dl>'+
        (s.draft.mode==='import'?'<details><summary>'+esc(s.word('serials'))+'</summary><pre>'+esc(s.draft.serials)+'</pre></details>':'')+
        '<div class="pt-actions">'+s.button('back','prepare',false,!!s.draft.intent)+s.button(s.draft.intent?'retry':'create_job','create',true,!valid() || !s.permitted('issue'))+'</div>');
    }
    s.draw = function () {
      if (!s.alive()) return;
      s.gaps.clear(); var content='';
      if (s.status) {
        if (s.page==='products') content=products();
        else if (s.page==='prepare') content=prepare();
        else if (s.page==='review-job') content=reviewJob();
        else if (window.ADProtectViews && ADProtectViews[s.page]) content=ADProtectViews[s.page](s);
        else content=s.panel('jobs',s.text('p','no_jobs','pt-empty'));
      }
      var recover=s.error==='stale_version'?({review:'refresh-review',print:'refresh-print',printing:'prepare-print',job:'refresh-job','project-edit':'refresh-project'}[s.page] || 'refresh'):(s.status?'retry':'refresh');
      root.innerHTML=(s.status?heading():'<header class="pt-heading wsh"><h2>Activate&amp;Track</h2></header>')+navigation()+(s.error?'<div class="pt-error" role="alert"><p>'+esc(s.errorSays||s.words[s.error]||'Tracking could not load. Please try again.')+'</p>'+(s.button(s.error==='stale_version'?'refresh':'retry',recover)||'<button type="button" class="btn pt-button" data-pt="'+recover+'">Try again</button>')+'</div>':'')+
        (s.projectReturn && s.project?'<div class="pt-actions"><b>'+esc(s.project.name)+'</b>'+s.button('open_project','back-project')+'</div>':'')+
        (s.busy?'<div class="'+(s.status?'pt-loading':'ad-wait')+'"><span class="ad-spinner ad-spinner--said'+(s.status?' ad-spinner--sm':'')+'" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">'+esc(s.words.loading||'Loading your tracking workspace…')+'</span></span></div>':'')+content;
      root.setAttribute('aria-busy',String(s.busy));
      root.dataset.wordGaps=JSON.stringify(Array.from(s.gaps));
      if (s.refusalGaps || s.status && (s.status.word_gaps || s.status.gaps)) root.dataset.serverWordGaps=JSON.stringify(s.refusalGaps || s.status.word_gaps || s.status.gaps);
      if (s.bindingActive) root.querySelectorAll('[data-pt="tab"]').forEach(function (b) {b.disabled=false;});
      root.querySelectorAll('input,select,textarea').forEach(function (el) { el.disabled=s.busy; });
      if (options.onGaps) options.onGaps(Array.from(s.gaps));
    };
    var retry = null;
    s.submit = function (route, body, accept, intent) {
      retry=function () { return s.run(function () { var mine=generation, owner=s.scope(); return client.post(route,body,intent).catch(function (e) {
        
        return e && e.code==='outcome_unconfirmed' && s.alive() && generation===mine && s.scope()===owner ? client.post(route,body,intent) : Promise.reject(e);
      }).catch(function (e) {
        var refused=e.status===400 || e.status===422 || e.status===409 && ['version_conflict','prior_copy_conflict','duplicate_serial','identity_conflict','serial_allocation_conflict','binding_required'].indexOf(e.code)>=0;
        if (intent && refused) {
          if (s.draft.intent===intent) s.draft.intent='';
          Object.values(s.forms).forEach(function (f) {if(f.intent===intent)f.intent='';});s.remember();
        }
        throw e;
      }); },accept); };
      return retry();
    };
    s.open = function (page, route, params, key) {
      return s.run(function () { return client.get(route,params); },function (data) { s[key]=data[key] || data; s.page=page; });
    };
    s.redrawField=function (el) {
      var opened=Array.from(root.querySelectorAll('details')).map(function (d) { return d.open; });
      var name=el.name, start=el.selectionStart, end=el.selectionEnd, selector=name?'[name="'+name+'"]':el.dataset.unit?'[data-unit="'+el.dataset.unit+'"]':'[data-copy="'+el.dataset.copy+'"]';
      s.draw(); root.querySelectorAll('details').forEach(function (d,i) {d.open=!!opened[i];}); var replacement=root.querySelector(selector);
      if (replacement) { replacement.focus(); if (start!==null && replacement.setSelectionRange) replacement.setSelectionRange(start,end); }
    };
    root.oninput=function (event) {
      var el=event.target;
      if (Object.prototype.hasOwnProperty.call(s.draft,el.name)) { s.draft[el.name]=el.value; save();
        root.querySelectorAll('[data-pt="prepare"],[data-pt="review-job"]').forEach(function (b) { b.disabled=el.name==='product'?!s.product():!valid(); }); }
      else if (window.ADProtectViewInput && el.tagName!=='SELECT' && el.type!=='checkbox') ADProtectViewInput(s,el);
    };
    root.onchange=function (event) {
      var el=event.target;
      if (el.name==='mode' || el.name==='product') { s.draft[el.name]=el.value; save(); s.draw(); var field=root.querySelector('[name="'+el.name+'"]'+(el.name==='mode'?'[value="'+el.value+'"]':'')); if (field) field.focus(); }
      else if (window.ADProtectViewInput) ADProtectViewInput(s,el);
    };
    function focusPanel() { var h=root.querySelector('h3'); if (h) { h.tabIndex=-1; h.focus(); } }
    root.onsubmit=function (event) { event.preventDefault(); var primary=event.target.querySelector('.btn-primary'); if (primary && !primary.disabled) primary.click(); };
    root.onclick=function (event) {
      var b=event.target.closest('[data-pt]'); if (!b || b.disabled) return;
      var action=b.dataset.pt;
      if (s.busy && s.bindingActive && action==='tab') {s.bindingActive=false;s.bindingToken=(s.bindingToken || 0)+1;generation++;s.busy=false;}
      else if(s.busy)return;
      if (action==='tab') { s.page=b.dataset.page; s.error='';s.projectReturn=null;if(s.page==='projects') ADProtectActions['projects-home'](s);else if (s.page==='jobs' || s.page==='reviews') s.load(); else s.draw(); focusPanel(); }
      else if (['products','prepare','review-job'].indexOf(action)>=0) { s.page=action; s.error=''; s.draw(); focusPanel(); }
      else if (action==='more-products') s.run(function () {return client.get('products',{cursor:s.status.products_cursor});},function (d) {
        if (!Array.isArray(d.products)) throw {status:503,code:'invalid_response'};
        var seen=new Set(s.status.products.map(function (p) {return s.refKey(p.product_ref);}));
        s.status.products=s.status.products.concat(d.products.filter(function (p) {return !seen.has(s.refKey(p.product_ref));}));s.status.products_cursor=d.cursor;
      });
      else if (action==='refresh') s.load();
      else if (action==='retry' && retry) retry();
      else if (action==='create' && valid()) {
        var body={product_ref:s.product().product_ref,mode:s.draft.mode,quantity:s.draft.mode==='import'?s.serials().length:Number(s.draft.quantity),serials:s.draft.mode==='import'?s.serials():[]};
        if (s.draft.intent && s.draft.intentBody) body=JSON.parse(s.draft.intentBody);
        var encoded=JSON.stringify(body);
        if (!s.draft.intent || s.draft.intentBody!==encoded) { s.draft.intent=client.newIntent(); s.draft.intentBody=encoded; save(); }
        s.submit('jobs',body,function (data) { s.job=data.job || data; s.page='job'; s.draft.serials=''; s.draft.intent=''; save(); },s.draft.intent);
      }
      else if (window.ADProtectActions && ADProtectActions[action]) ADProtectActions[action](s,b);
    };
    if (client && client.onChange) unsubscribe=client.onChange(function () {
      if (!s.alive()) return;
      try { sessionStorage.removeItem(storageKey()); } catch (_) {}
      s.destroy(); root.replaceChildren(); active=null;
      if (s.scope()) render(host,options);
    });
    active=s; restore(); s.load(); return s;
  }
  window.ADProtect={render:render, destroy:function () { if (active) active.destroy(); active=null; }};
})();
