(function (root) {
  'use strict';
  var active = null, pending = null, pendingParts = null;
  
  function batteryIdentity(row) { return row.gtin ? {gtin: row.gtin, serial: row.serial} : {issued: row.code, serial: row.serial}; }
  function partTarget(target, owner) {
    if (!target || !owner || typeof target.serial !== 'string' || !target.serial) return null;
    var gtin = target.gtin, issued = target.issued || target.uid;
    if (gtin != null && typeof gtin !== 'string' || issued != null && typeof issued !== 'string') return null;
    if (!gtin && !issued) return null;
    return {gtin: gtin || '', issued: issued || '', serial: target.serial, unit_ids: target.unit_ids || null, owner: owner};
  }
  
  function hint(owner) {
    var raw = null, h;
    try { raw = root.sessionStorage.getItem('ad_label_preselect'); root.sessionStorage.removeItem('ad_label_preselect'); } catch (_) { return null; }
    try { h = raw && JSON.parse(raw); } catch (_) { return null; }
    return h && h.owner === owner ? partTarget(h, owner) : null;
  }
  function render(host, options) {
    if (active) active.destroy();
    var f = root.ADLabelFiles, client = options && options.client || root.ADProtectClient;
    var box = document.createElement('section'); box.className = 'lp-workspace'; host.replaceChildren(box);
    var initial = root.ADLabelInitialWords || {};
    var s = {words:initial.label_printer_words || {}, gaps:new Set(), pick:new Map(), rows:[], next:null, bnext:null, query:'', busy:true,
      mode:'passport', method:'local', error:'', complete:true, prepared:null, print:null, printId:'',
      layout:'sheet', material:'adhesive', notes:''};
    var generation = 0, dead = false, stop = null, owner = client.scope(), frame = null;
    function alive() { return !dead && box.parentNode === host && client.scope() === owner; }
    function destroy() { dead = true; generation++; s.pick.clear(); s.prepared = null; s.print = null; if (stop) stop(); if (frame) frame.remove(); }
    active = {destroy:destroy};
    function word(key) { if (typeof s.words[key] === 'string') return s.words[key]; s.gaps.add(key); return ''; }
    function button(key, action, disabled, cls, extra) {
      var w = word(key); return w ? '<button type="button" data-lp="' + action + '" class="btn ' + (cls || '') + '"' +
        (disabled || s.busy ? ' disabled' : '') + (extra || '') + '>' + f.esc(w) + '</button>' : '';
    }
    function text(tag, key, cls) { return '<' + tag + (cls ? ' class="' + cls + '"' : '') + '>' + f.esc(word(key)) + '</' + tag + '>'; }
    function field(key, content) { return '<label class="lp-field">' + text('span', key) + content + '</label>'; }
    function total() { return Array.from(s.pick.values()).reduce(function (n, p) { return n + (f.quantity(p.quantity) || NaN); }, 0); }
    function hasParts() { return Array.from(s.pick.values()).some(function (p) { return p.source === 'component'; }); }
    function valid() { return s.pick.size > 0 && !(s.method === 'order' && hasParts()) && Number.isSafeInteger(total()) && (s.method === 'order' || total() <= 1000); }
    function requirements() { return {label_type:s.material, notes:s.notes}; }
    async function run(task) {
      var mine = ++generation; s.busy = true; s.error = ''; draw();
      try { var result = await task(); if (!alive() || generation !== mine) return; return result; }
      catch (e) { if (alive() && generation === mine) s.error = e.says || word(e.status === 401 || e.status === 403 ? 'permission_denied' : 'operation_failed'); }
      finally { if (alive() && generation === mine) { s.busy = false; draw(); } }
    }
    function batteries(params) {
      return client.batteryLabels(params).catch(function (e) { if (e && e.code === 'account_changed') throw e; return null; });
    }
    async function page(more) {
      var asked = s.query;
      return run(async function () {
        var got = await Promise.all([more && s.next == null ? null : client.labelProducts({q:asked, offset:String(more ? s.next : 0), limit:'25'}),
          more && s.bnext == null ? null : batteries({q:asked, offset:String(more ? s.bnext : 0), limit:'25'})]);
        if (!alive() || s.query !== asked) return;
        var cells = (got[1] && got[1].products || []).map(function (p) { return Object.assign({}, p, {source:'battery'}); });
        s.rows = (more ? s.rows : []).concat(got[0] && got[0].products || [], cells);
        if (got[0]) { s.next = got[0].next_offset; s.complete = got[0].complete !== false; }
        if (got[1] || !more) s.bnext = got[1] ? got[1].next_offset : null;
        if (!more && !got[1]) s.complete = false;
      });
    }
    async function fresh() {
      var picked = Array.from(s.pick.values()), found = new Map(), partRows = picked.filter(function (p) { return p.source === 'component'; });
      var wanted = picked.filter(function (p) { return p.source !== 'component'; });
      partRows.forEach(function (p) { if (!wanted.some(function (w) { return w.code === p.parent_code; })) wanted.push({code: p.parent_code, source: 'battery', quantity: 1, hidden: true}); });
      for (var source of [[client.labelProducts, null], [client.batteryLabels, 'battery']]) {
        var codes = wanted.filter(function (p) { return (p.source || null) === source[1]; }).map(function (p) { return p.code; });
        for (var offset = 0; codes.length && offset != null;) {
          var data = await source[0]({q:codes.join(',') + (source[1] ? ',' : ''), offset:String(offset), limit:'100'});
          if (!alive()) throw new Error('account_changed');
          (data.products || []).forEach(function (p) { found.set(p.code, Object.assign({}, p, source[1] ? {source:source[1]} : {})); });
          offset = data.next_offset;
        }
      }
      
      var held = new Map();
      for (var parent of new Set(partRows.map(function (p) { return p.parent_code; }))) {
        var now = found.get(parent);
        if (!f.usable(now)) throw new Error('artwork_unavailable');
        var live = root.ADComponents && await ADComponents.parts(batteryIdentity(now));
        if (!alive()) throw new Error('account_changed');
        if (!live || !f.usable(now)) throw new Error('artwork_unavailable');
        held.set(parent, {now: now, ids: new Set(live.parts.map(function (k) { return k.unit_id; }))});
      }
      return picked.map(function (p) {
        if (p.source === 'component') {
          var h = held.get(p.parent_code);
          if (!h || !h.ids.has(p.unit_id)) throw new Error('artwork_unavailable');
          return Object.assign({}, p, {label: h.now.label, quantity: 1});
        }
        var now = found.get(p.code);
        if (!f.usable(now) || !f.quantity(p.quantity)) throw new Error('artwork_unavailable');
        return Object.assign({}, now, {quantity:Number(p.quantity)});
      });
    }
    async function prepare() {
      await run(async function () { var rows = await fresh(); if (alive()) s.prepared = rows; });
      if (alive() && s.prepared && !s.error) dialog();
    }
    function previewCards() {
      return (s.prepared || []).map(function (p) { return '<article class="lp-preview-card"><img alt="" src="' + f.svgURL(p.label.svg) + '">' +
        '<div><b>' + f.esc(f.shownName(p)) + '</b><p>' + f.esc(f.shownCode(p)) + '</p><small>' + f.esc(word('quantity')) + ': ' + p.quantity +
        '</small><details><summary>' + f.esc(word('destination')) + '</summary><code>' + f.esc(p.label.target) + '</code></details></div></article>'; }).join('');
    }
    function closeDialog() { var d = box.querySelector('dialog'); if (d) { d.close(); d.remove(); } var b=box.querySelector('[data-lp="prepare"]');if(b)b.focus(); }
    function dialog() {
      closeDialog();
      var d = document.createElement('dialog'); d.className = 'lp-dialog';
      d.setAttribute('aria-labelledby', 'lpDialogTitle');
      d.innerHTML = '<div class="lp-dialog-head"><h2 id="lpDialogTitle">' + f.esc(word(s.method === 'order' ? 'quote' : 'preview')) +
        '</h2>' + button('close', 'close') + '</div><div class="lp-dialog-body">' + previewCards() +
        (s.method === 'order' ? field('material', '<select name="material">' + ['adhesive','fabric','hangtag','other'].map(function (k) {
          return '<option value="' + k + '"' + (s.material === k ? ' selected' : '') + '>' + f.esc(word(k)) + '</option>';
        }).join('') + '</select>') + field('notes', '<textarea name="notes" maxlength="2000" rows="3">' + f.esc(s.notes) + '</textarea>') :
        field('layout', '<select name="layout"><option value="sheet"' + (s.layout === 'sheet' ? ' selected' : '') + '>' + f.esc(word('sheet')) +
        '</option><option value="roll"' + (s.layout === 'roll' ? ' selected' : '') + '>' + f.esc(word('roll')) + '</option></select>') +
        text('p','scale','lp-muted') + text('p','printer_sample','lp-muted')) + '</div><div class="lp-dialog-foot"><p role="alert"></p>' +
        button(s.method === 'order' ? 'download' : 'print', 'produce', false, 'btn-primary') + '</div>';
      box.appendChild(d); d.showModal();
      d.oncancel = function (e) { e.preventDefault(); closeDialog(); };
    }
    async function produce() {
      var d = box.querySelector('dialog'), submit = d && d.querySelector('[data-lp="produce"]');
      if (!submit || submit.disabled) return;
      submit.disabled = true;
      try {
        var rows = await fresh(); if (!alive() || !d.isConnected) return;
        if (JSON.stringify(rows) !== JSON.stringify(s.prepared)) { s.prepared = rows; dialog(); return; }
        if (s.method === 'order') f.save(f.supplier(rows, requirements()), 'activate-label-quote.zip');
        else {
          if (frame) frame.remove(); frame = document.createElement('iframe'); frame.className = 'lp-print-frame'; frame.title = word('preview');
          var loaded = new Promise(function (resolve, reject) {
            var timer = setTimeout(function () { reject(new Error('print_timeout')); }, 15000);
            frame.onload = function () { clearTimeout(timer); resolve(); };
          });
          frame.srcdoc = f.sheet(rows, s.layout); box.appendChild(frame); await loaded;
          if (!alive() || !d.isConnected) return;
          var images = Array.from(frame.contentDocument.images);
          if (images.some(function (img) { return !img.complete || !img.naturalWidth; })) throw new Error('artwork_unavailable');
          frame.contentWindow.focus(); frame.contentWindow.print();
        }
      } catch (e) { if (alive() && d.isConnected) d.querySelector('[role="alert"]').textContent = word('operation_failed'); }
      finally { if (alive() && submit.isConnected) submit.disabled = false; }
    }
    async function openPrint() {
      if (!s.printId.trim()) return;
      await run(async function () {
        var data = await client.get('print', {id:s.printId.trim()});
        if (alive()) s.print = data.print || data;
      });
    }
    async function itemFiles(format) {
      return run(async function () {
        var id = s.print.id;
        if (format !== 'bundle') { await client.export(id,format); return; }
        var files = {};
        for (var name of ['pdf', 'csv', 'json']) {
          var blob = await client.artifact(id,name); if (!alive()) return;
          files['labels.'+name] = new Uint8Array(await blob.arrayBuffer());
        }
        if (alive()) { files['request.json'] = JSON.stringify({schema:'activate.label-quote-request/1', order_placed:false,
          print_id:id, requirements:requirements()},null,2); f.save(f.zip(files),'activate-item-label-quote.zip'); }
      });
    }
    function choices() {
      return '<div class="lp-choices">' + ['local','order'].map(function (k) {
        return '<button type="button" class="lp-choice' + (s.method === k ? ' is-active' : '') + '" data-lp="method" data-value="' + k +
          '" aria-pressed="' + (s.method === k) + '"><span class="lp-choice-icon" aria-hidden="true">' + (k === 'local' ? '↳' : '↗') +
          '</span><span><b>' + f.esc(word(k)) + '</b><small>' + f.esc(word(k === 'local' ? 'standard' : 'types')) + '</small></span></button>';
      }).join('') + '</div>';
    }
    function partsButton(p) {
      var w = root.ADComponents && ADComponents.words && ADComponents.words();
      if (!w || !w.service_members || p.source !== 'battery' || s.method !== 'local') return '';
      return '<button type="button" class="btn" data-lp="parts" data-code="' + f.esc(p.code) + '"' + (s.busy ? ' disabled' : '') + '>' + f.esc(w.service_members) + '</button>';
    }
    async function addParts(code, only) {
      var parent = s.pick.get(code); if (!parent) return;
      await run(async function () {
        var got = await ADComponents.parts(batteryIdentity(parent)); if (!alive()) return;
        Array.from(s.pick.keys()).forEach(function (k) { var r = s.pick.get(k); if (r.source === 'component' && r.parent_code === code) s.pick.delete(k); });
        var made = got.parts.filter(function (k) { return !only || only.indexOf(k.unit_id) >= 0; }).map(function (k) { return f.part(parent, k, got.words); }).filter(Boolean);
        if (!made.length) { s.error = got.words.lookup_not_found || word('operation_failed'); return; }
        made.forEach(function (r) { s.pick.set(r.code, r); }); s.prepared = null;
      });
    }
    function picker() {
      return '<div class="lp-grid"><section class="lp-panel">' + text('h3','select') +
        '<form data-label-search><label class="lp-search"><span class="sr-only">' + f.esc(word('search')) +
        '</span><input type="search" name="search" placeholder="' + f.esc(word('search')) + '" value="' + f.esc(s.query) + '"></label>' +
        button('search_action','search',false) + '</form><div class="lp-products">' + (s.rows.length ? s.rows.map(function (p) {
          var usable = f.usable(p); return '<label class="lp-product"><input type="checkbox" data-code="' + f.esc(p.code) + '"' +
            (s.pick.has(p.code) ? ' checked' : '') + (!usable || s.busy ? ' disabled' : '') + '><span><b>' + f.esc(p.name) +
            '</b><small>' + f.esc([p.brand,f.shownCode(p)].filter(Boolean).join(' · ')) + '</small>' +
            (!usable ? '<small>' + f.esc(word('unavailable')) + '</small>' : '') + '</span></label>';
        }).join('') : text('p',s.busy ? 'loading' : 'none','lp-muted')) + '</div><div class="lp-actions">' +
        (s.next != null ? button('more','more') : '') + (!s.complete ? button('partial','search') : '') + '</div></section>' +
        '<aside class="lp-panel lp-cart">' + text('h3','selected') + '<div class="lp-cart-rows">' + Array.from(s.pick.values()).map(function (p) {
          return '<div class="lp-cart-row"><b>' + f.esc(p.name) + '</b><div>' + field('quantity','<input type="number" min="1" step="1" data-quantity="' +
          f.esc(p.code) + '" value="' + f.esc(p.quantity) + '"' + (p.unique ? ' disabled' : '') + '>') + button('remove','remove',false,'',' data-code="'+f.esc(p.code)+'"') + partsButton(p) + '</div></div>';
        }).join('') + '</div><div class="lp-totals"><span>' + f.esc(word('selected_count')) + ' <b>' + s.pick.size + '</b></span><span>' +
        f.esc(word('label_count')) + ' <b>' + (Number.isSafeInteger(total()) ? total() : '—') + '</b></span></div>' + (s.method === 'local' ? '<p class="lp-muted">' + f.esc(word('batch_limit')) + ': 1,000</p>' : '') +
        button(s.method === 'order' ? 'quote' : 'preview','prepare',!valid(),'btn-primary') + (s.pick.size ? button('clear','clear') : '') + '</aside></div>';
    }
    function itemView() {
      var p = s.print;
      return '<section class="lp-panel">' + text('h3','item_labels') + text('p','model_reference','lp-muted') +
        text('p','reprint_help','lp-muted') + '<div class="lp-actions">' + button('protect','protect') + '</div>' +
        '<form data-print-search>' + field('print_job','<input name="printId" value="' + f.esc(s.printId) + '" required>') + button('open_print','open-print') + '</form>' +
        (p ? '<div class="lp-item-summary"><code>' + f.esc(p.id) + '</code><b>' + f.esc(word('label_count')) + ': ' + (p.copies || []).length + '</b></div>' +
          text('p','export_help','lp-muted') + (s.method === 'order' ? field('material','<select name="material">' + ['adhesive','fabric','hangtag','other'].map(function (k) {
            return '<option value="' + k + '"' + (s.material === k ? ' selected' : '') + '>' + f.esc(word(k)) + '</option>';
          }).join('') + '</select>') + field('notes','<textarea name="notes" maxlength="2000">' + f.esc(s.notes) + '</textarea>') +
          button('download','item-files',!p.export_available,'btn-primary',' data-format="bundle"') :
          '<div class="lp-actions">' + ['pdf','csv','svg','json'].map(function (k) { return button(k,'item-files',!p.export_available,k === 'pdf' ? 'btn-primary' : '', ' data-format="' + k + '"'); }).join('') + '</div>') : '') + '</section>';
    }
    function draw() {
      if (!alive()) return;
      box.setAttribute('aria-busy',String(s.busy));
      box.innerHTML = '<header class="lp-hero wsh-card wsh-card--pic"><div>' + text('p','eyebrow','lp-eyebrow') + text('h2','title') +
        '<p class="lp-hero-sub">' + f.esc(word('passport_labels')) + ' · ' + f.esc(word('item_labels')) + '</p></div>' +
        '<picture class="wsh-card-pic"><source type="image/webp" srcset="/assets/label-printer-hero-480.webp 480w, /assets/label-printer-hero-800.webp 800w" sizes="(max-width:760px) 32vw, 420px"><img src="/assets/label-printer-hero-800.jpg" srcset="/assets/label-printer-hero-480.jpg 480w, /assets/label-printer-hero-800.jpg 800w" sizes="(max-width:760px) 32vw, 420px" alt="" width="420" height="210" loading="lazy" decoding="async"></picture></header>' +
        choices() + '<nav class="lp-tabs" aria-label="' + f.esc(word('select')) + '">' + ['passport','item'].map(function (k) {
          return button(k === 'passport' ? 'passport_labels' : 'item_labels','mode',false,s.mode === k ? 'is-active' : '', ' data-value="' + k + '" aria-pressed="' + (s.mode === k) + '"');
        }).join('') + '</nav>' + (s.error ? '<div class="lp-error" role="alert">' + f.esc(s.error) + button('retry','retry') + '</div>' : '') +
        (s.mode === 'passport' ? picker() : itemView()) + '<details class="lp-setup"><summary>' + f.esc(word('setup')) + '</summary>' +
        text('p','printer_sample') + '<a href="https://techdocs.zebra.com/link-os/latest/demos/browser-print/" target="_blank" rel="noopener noreferrer">' +
        f.esc(word('zebra')) + '</a></details>';
      box.dataset.wordGaps = JSON.stringify(Array.from(s.gaps));
    }
    box.oninput = function (e) {
      var el = e.target;
      if (el.name === 'search') s.query = el.value;
      if (el.name === 'printId') s.printId = el.value;
      if (['material','notes','layout'].indexOf(el.name) >= 0) s[el.name] = el.value;
    };
    box.onchange = function (e) {
      var el=e.target;
      if (el.dataset.quantity) { var held=s.pick.get(el.dataset.quantity);if(held&&!held.unique)held.quantity=el.value; s.prepared=null;draw(); }
      else if (el.dataset.code && el.type === 'checkbox') {
        var p=s.rows.find(function (r) {return r.code===el.dataset.code;});
        if(el.checked && f.usable(p))s.pick.set(p.code,Object.assign({},p,{quantity:1}));else s.pick.delete(el.dataset.code);
        s.prepared=null;draw();
      }
    };
    box.onsubmit = function (e) { e.preventDefault(); if(s.busy)return; if(e.target.hasAttribute('data-label-search'))page(false);else openPrint(); };
    box.onclick = function (e) {
      var b=e.target.closest('[data-lp]'); if(!b || b.disabled || !alive())return;
      var action=b.dataset.lp;
      if(action==='close'){closeDialog();return;} if(action==='produce'){produce();return;}
      if(s.busy)return;
      if(action==='search')page(false); else if(action==='more')page(true);
      else if(action==='method'){s.method=b.dataset.value;draw();}
      else if(action==='mode'){s.mode=b.dataset.value;draw();}
      else if(action==='remove'){s.pick.delete(b.dataset.code);s.prepared=null;draw();}
      else if(action==='parts')addParts(b.dataset.code);
      else if(action==='clear'){s.pick.clear();s.prepared=null;draw();}
      else if(action==='prepare' && valid())prepare();
      else if(action==='open-print')openPrint();
      else if(action==='item-files')itemFiles(b.dataset.format);
      else if(action==='protect')root.SignalHub.go('protect');
      else if(action==='retry'){if(!Object.keys(s.words).length)start();else if(s.mode==='item')openPrint();else page(false);}
    };
    stop=client.onChange(function () {destroy();box.replaceChildren();});
    async function start() {
      try {
        var data=await client.labelWords(); if(!alive())return;
        s.words=data.label_printer_words || s.words;box.dataset.serverWordGaps=JSON.stringify(data.label_printer_word_gaps || []);
        if(!pendingParts)pendingParts=hint(owner);
        if(pending && pending.owner===owner){s.mode='item';s.printId=pending.id;pending=null;s.busy=false;await openPrint();}
        else if(pendingParts && pendingParts.owner===owner){
          var want=pendingParts; pendingParts=null; s.query=want.serial||''; await page(false); if(!alive())return;
          var matches=s.rows.filter(function (r) {return r.source==='battery' && r.serial===want.serial && (want.gtin ? r.gtin===want.gtin : !r.gtin && r.code===want.issued) && f.usable(r);});
          var hit=matches.length===1 && matches[0];
          if(hit){s.pick.set(hit.code,Object.assign({},hit,{quantity:1}));s.prepared=null;draw();await addParts(hit.code,want.unit_ids);}
          else{s.error=word('unavailable');draw();}
        }
        else {pending=null;pendingParts=null;await page(false);}
      } catch(e) {if(alive()){s.error=e.says || word('service_unavailable');s.busy=false;draw();}}
    }
    draw();start();return active;
  }
  root.ADLabelPrinter={render:render,
    
    
    openFor:function(target){pendingParts=partTarget(target,root.ADProtectClient.scope());root.SignalHub.go('labels');},
    openPrint:function(id){pending={id:id,owner:root.ADProtectClient.scope()};root.SignalHub.go('labels');}};
})(window);
