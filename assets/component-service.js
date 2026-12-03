(function () {
  'use strict';
  var client, auth, context, host, current, draft, generation = 0, notice = '', receipt, history, compared, locationRead, opened, entryTarget, options, review, batteries, focus, kids = [], notHeld, homeTurn = 0, renderKey = '';
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function deviceDraft() { return draft && (draft.mode === 'bind_device' || draft.mode === 'unbind_device'); }
  function w(key) { return context && context.words[key] || window.ADComponentRegistrationWords && window.ADComponentRegistrationWords[key] || ''; }
  function available(operation) { return context && context.can_write && Array.isArray(context.operation_kinds) && context.operation_kinds.indexOf(operation) >= 0; }
  function P() { return window.ADServicePage; }
  
  var cacheKey = '';
  function cachedTitle() { try { return cacheKey && localStorage.getItem(cacheKey) || ''; } catch (_) { return ''; } }
  function remember(title) { try { if (cacheKey) { if (title) localStorage.setItem(cacheKey, title); else localStorage.removeItem(cacheKey); } } catch (_) {   } }
  function button(action, key, primary) { return '<button type="button" data-cs="' + action + '"' + (primary ? ' class="cs-primary"' : '') + '>' + esc(w(key)) + '</button>'; }
  function field(name, key, value, type, required) { return '<label>' + esc(w(key)) + '<input name="' + name + '" type="' + (type || 'text') + '" value="' + esc(value) + '"' + (required ? ' required' : '') + '></label>'; }
  function row(key, value) { return '<dt>' + esc(w(key)) + '</dt><dd>' + esc(value) + '</dd>'; }
  function identity(record) { return record.cell_batch ? record.cell_batch.batch_identifier + ' · ' + record.cell_batch.manufacturer_namespace : record.identity.serial + ' · ' + record.identity.namespace; }
  function serialLabel(record) { return record.cell_batch ? identity(record) + ' · ' + w('service_cell_count') + ': ' + record.cell_batch.quantity : record.identity.serial; }
  function batchFields(count) {
    return field('manufacturer_namespace', 'service_manufacturer_identifier', draft.manufacturer_namespace, 'text', true) + field('batch_identifier', 'service_batch_identifier', draft.batch_identifier, 'text', true) + (count ? field('quantity', 'service_cell_count', draft.quantity, 'number', true) : '');
  }
  function incomingFields() {
    return (available('register_battery_batch') ? '<label><span><input type="checkbox" name="batch_lookup" style="width:auto"' + (draft.batch_lookup ? ' checked' : '') + '> ' + esc(w('service_cell_batch')) + '</span></label>' : '') + (draft.batch_lookup ? batchFields(false) : identityFields());
  }
  function card(record, key) {
    if (!record) return '';
    return '<section><h3>' + esc(w(key)) + '</h3><dl>' + (record.cell_batch ? row('service_manufacturer_identifier', record.cell_batch.manufacturer_namespace) + row('service_batch_identifier', record.cell_batch.batch_identifier) : row('serial', identity(record))) +
      row('service_kind', w('service_' + record.kind)) + (record.cell_batch ? row('service_cell_count', record.cell_batch.quantity) : '') + (record.manufacturer_identifier ? row('service_manufacturer_identifier', record.manufacturer_identifier) : '') +
      (record.disposition ? row('service_destination', w('service_' + record.disposition.destination)) : '') +
      (record.revision == null ? '' : row('service_revision', record.revision)) + '</dl></section>';
  }
  function formValue(name) { var node = host && host.querySelector('[name="' + name + '"]'); return node ? node.value : ''; }
  function fail(error) { notice = error.says || w(error.status === 409 ? 'stale_version' : error.status === 401 || error.status === 403 ? 'permission_denied' : 'operation_failed'); }
  function active(turn, element) { return turn === generation && element === host && element && element.isConnected; }
  async function still(promise) { var turn = generation, result = await promise; if (turn !== generation) throw {status: 401}; return result; }
  async function get(operation, query) {
    var result = await still(client.get(operation, query)), batch = result.asset && result.asset.cell_batch;
    
    if (batch && !Number.isSafeInteger(batch.quantity)) throw {};
    return result;
  }
  async function task(work) {
    var turn = generation, element = host;
    if (!element) return;
    element.querySelectorAll('button,input,select').forEach(function (node) { node.disabled = true; });
    try { await work(); } catch (error) {
      if (active(turn, element)) {
        fail(error);
        if (error.status === 401 || error.status === 403) {
          var message = notice; clear(); element.innerHTML = '<p role="status">' + esc(message) + '</p>'; return;
        }
      }
    }
    if (active(turn, element)) paint();
  }
  function batteryFocus(held) {
    var b = held.battery, id = b && b.identity;
    if (!id) return null;
    return {name: options && options.name || '', serial: id.serial, gtin: id.scheme === 'gtin14' ? id.namespace : '',
      uid: id.scheme === 'uid' ? id.namespace : '', session: b.session_id};
  }
  async function ownerBattery(session) {
    acceptContext(await still(client.current({session_id: session})));
    focus = batteryFocus(context);
    if (context.registered) return (await get('asset', {id: context.battery_unit_id})).asset;
    if (!context.can_register) throw {status: 403};
    return {unit_id: null, kind: 'pack', identity: context.battery.identity, revision: 0, memberships: []};
  }
  async function asset(value) {
    var found;
    if (typeof value === 'string' && current && current.identity && /^\d{14}$/.test(current.identity.namespace || '') && value.indexOf('://') < 0) {
      try { found = await get('lookup', {gtin: current.identity.namespace, serial: value}); } catch (error) { if (error.status !== 404) throw error; }
    }
    if (!found) found = await get('lookup', typeof value === 'object' ? value : {value: value});
    if (!context || context.battery_unit_id !== found.battery_unit_id) {
      if (context && context.battery_unit_id) throw {status: 403};
      if (!found.battery_unit_id) throw {status: 404};
      acceptContext(await still(client.current({battery_unit_id: found.battery_unit_id})));
      focus = batteryFocus(context);
    }
    return (await get('asset', {id: found.identity.unit_id})).asset;
  }
  function newDraft(mode) {
    return {key: crypto.randomUUID(), mode: mode, phase: 'editing', parent: current,
      session: context.battery && context.battery.session_id, scope: context.draft_scope,
      occurred: '', outgoing: '', incoming: '', scheme: 'uid', namespace: '', serial: '', destination: '', manufacturer_namespace: '', batch_identifier: '', quantity: '', batch_lookup: false, install: true, files: {}, uploads: {}, payload: null};
  }
  function capture() {
    if (!host || !draft || draft.phase !== 'editing') return;
    ['occurred', 'outgoing', 'incoming', 'kind', 'manufacturer', 'provider', 'device_id', 'scheme', 'namespace', 'serial', 'destination', 'manufacturer_namespace', 'batch_identifier', 'quantity'].forEach(function (key) {
      var node = host.querySelector('[name="' + key + '"]'); if (node) draft[key] = node.value;
    });
    var batchLookup = host.querySelector('[name=batch_lookup]'); if (batchLookup) draft.batch_lookup = batchLookup.checked;
    var installed = host.querySelector('[name=install]'); if (installed) draft.install = installed.checked;
  }
  function fileField(name, key) {
    var held = draft.files[name];
    return '<label>' + esc(w(key)) + '<input type="file" name="' + name + '"></label>' +
      (held ? '<p>' + esc(held.name) + '</p>' : '');
  }
  function identityFields() {
    return '<p>' + esc(w('service_identity_help')) + '</p><label>' + esc(w('service_identity_type')) + '<select name="scheme">' +
      ['uid', 'gtin14'].map(function (scheme) { return '<option value="' + scheme + '"' + (draft.scheme === scheme ? ' selected' : '') + '>' + esc(w(scheme === 'uid' ? 'service_identity_uid' : 'service_identity_gtin')) + '</option>'; }).join('') + '</select></label>' +
      field('namespace', 'service_code', draft.namespace, 'text', true) + field('serial', 'serial', draft.serial, 'text', true);
  }
  function editor() {
    if (!draft) return '';
    var html = '<section><h3>' + esc(w('service_draft')) + '</h3>';
    if (draft.phase === 'editing') {
      if (draft.mode === 'batches') {
        html += batchFields(true) + '<label><span><input type="checkbox" name="install" style="width:auto"' + (draft.install ? ' checked' : '') + '> ' + esc(w('service_incoming')) + '</span></label>';
      } else if (draft.mode === 'parts') {
        html += identityFields();
        html += '<label>' + esc(w('service_kind')) + '<select name="kind">' + context.asset_kinds.filter(function (kind) { return kind !== 'pack'; }).map(function (kind) {
          return '<option value="' + esc(kind) + '"' + (draft.kind === kind ? ' selected' : '') + '>' + esc(w('service_' + kind)) + '</option>';
        }).join('') + '</select></label>' + field('manufacturer', 'service_manufacturer_identifier', draft.manufacturer, 'text', true) +
          '<label><span><input type="checkbox" name="install" style="width:auto"' + (draft.install ? ' checked' : '') + '> ' + esc(w('service_incoming')) + '</span></label>';
      } else if (deviceDraft()) {
        html += field('provider', 'service_provider', draft.provider) + field('device_id', 'service_device', draft.device_id);
      } else if (draft.mode !== 'register') {
        if (draft.mode === 'replace' || draft.mode === 'remove') html += '<label>' + esc(w('service_outgoing')) + '<select name="outgoing"><option value=""></option>' +
          (draft.parent.memberships || []).map(function (m) { return '<option value="' + esc(m.child_unit_id) + '"' +
            (draft.outgoing === m.child_unit_id ? ' selected' : '') + '>' + esc((kids.find(function (k) { return k.unit_id === m.child_unit_id; }) || {}).serial || m.child_identity.serial) + '</option>'; }).join('') + '</select></label>';
        if (draft.mode === 'remove') html += '<label>' + esc(w('service_destination')) + '<select name="destination"><option value=""></option>' + ['stock', 'quarantine'].map(function (value) { return '<option value="' + value + '"' + (draft.destination === value ? ' selected' : '') + '>' + esc(w('service_' + value)) + '</option>'; }).join('') + '</select></label>';
        else html += '<h4>' + esc(w('service_incoming')) + '</h4>' + incomingFields();
      }
      html += field('occurred', 'service_occurred_at', draft.occurred, 'datetime-local', true);
      if (draft.mode !== 'register') html += fileField('evidence', 'service_evidence');
      if (draft.mode !== 'register' && !deviceDraft()) html += fileField('procedure', 'service_procedure');
      html += '<div class="cs-actions">' + button('prepare', 'service_review_change', true) + button('save', 'service_save_draft') + button('load', 'service_load_draft') +
        '<span class="cs-end">' + button('delete', 'service_delete_draft') + '</span></div>';
    } else {
      if (deviceDraft()) html += '<dl>' + row('service_provider', draft.provider) + row('service_device', draft.device_id) + '</dl>';
      html += '<div class="cs-pair">' + card(draft.old, 'service_outgoing') + card(draft.next, (draft.mode === 'parts' || draft.mode === 'batches') && !draft.payload.install ? 'service_register_asset' : 'service_incoming') + '</div>';
      html += '<dl>' + row('service_occurred_at', draft.payload.occurred_at) + (draft.mode === 'remove' ? row('service_destination', w('service_' + draft.payload.destination)) : '') + (draft.files.evidence ? row('service_evidence', draft.files.evidence.name) : '') + '</dl>';
      if (draft.phase === 'prepared') html += button('commit', draft.mode === 'batches' ? 'service_register_cell_batch' : draft.mode === 'remove' ? 'service_remove' : draft.mode === 'replace' ? 'service_replace' : draft.mode === 'register' || draft.mode === 'parts' ? 'service_register' : deviceDraft() ? (draft.mode === 'bind_device' ? 'service_bind' : 'service_unbind') : 'service_membership', true);
      if (draft.phase === 'attempted') html += button('commit', 'service_retry', true);
      if (draft.phase === 'conflict') html += button('compare', 'service_compare');
      if (compared) html += '<h3>' + esc(w('service_current_records')) + '</h3><div class="cs-pair">' + card(compared.parent, 'service_parent') +
        card(compared.old, 'service_outgoing') + card(compared.next, 'service_incoming') + '</div>';
      if (draft.phase !== 'attempted') html += '<div class="cs-actions">' + button('restart', 'service_restart') + '</div>';
    }
    
    html += (draft.phase === 'editing' ? '' : '<div class="cs-actions">' + button('delete', 'service_delete_draft') + '</div>') + '</section>';
    return html;
  }
  function kindOf(record) { return record && record.kind ? w('service_' + record.kind) : w('units'); }
  async function view(keepReview) {
    kids = []; history = history || null; var turn = generation;
    if (!current || !current.revision) return;
    kids = await Promise.all((current.memberships || []).map(async function (m) {
      var child = (await get('asset', {id: m.child_unit_id})).asset;
      return {unit_id: m.child_unit_id, kind: child.kind, label: w('service_' + child.kind), serial: serialLabel(child)};
    }));
    history = await get('history', {id: current.unit_id, limit: '20'});
    if (!keepReview && !review && options && options.session && turn === generation) {
      try {
        var r = await fetch('/batteries/api/session/' + encodeURIComponent(options.session) + '/service-review', {credentials: 'same-origin'});
        var found = r.ok ? await r.json() : null;
        if (turn === generation && found && found.receipt) review = found;
      } catch (_) {}
    }
  }
  async function summarise(row) {
    try {
      var reader = window.ADServiceClient.create(auth, {session_id: row.session}, {handleErrors: true}), held = await reader.current();
      if (!held.registered) { row.summary = {parts: 0, last: ''}; return; }
      var asset = (await reader.get('asset', {id: held.battery_unit_id})).asset;
      var last = asset.revision ? (await reader.get('history', {id: asset.unit_id, limit: '1'})).events : [];
      row.summary = {parts: (asset.memberships || []).length, last: last[0] && last[0].event ? last[0].event.occurred_at : ''};
    } catch (error) { row.summary = {unavailable: true, message: error.says || w('lookup_unavailable')}; }
  }
  function batteryIdentity(row) {
    return row.gtin ? {gtin: row.gtin, serial: row.serial} : {issued: row.uid, serial: row.serial};
  }
  async function loadHome() {
    var turn = generation, mine = ++homeTurn, element = host;
    if (!window.SignalBatteries) return;
    if (!batteries) {
      var all = await window.SignalBatteries.products();
      if (!active(turn, element) || mine !== homeTurn) return;
      batteries = all.filter(function (p) { return p.battery; }).map(function (p) {
        return {name: p.name, serial: p.serial, gtin: p.batteryGtin, uid: p.batteryUid, session: decodeURIComponent(String(p.gtin).slice(3)), summary: null};
      });
    }
    updateHome();
    for (var row of batteries.slice(0, 20)) {
      if (row.summary) continue;
      try { await summarise(row); } catch (_) { return; }
      if (turn !== generation || mine !== homeTurn || !active(turn, element)) return;
      updateHome();
    }
  }
  function emptyHome() {
    return batteries && batteries.every(function(r){return r.summary && r.summary.parts === 0;}) ?
      '<section class="cs-card cs-empty"><h3>'+esc(P().T.empty_title)+'</h3><p class="cs-sub">'+esc(P().T.empty_line)+'</p></section>' : '';
  }
  function updateHome() {
    var list=host&&host.querySelector('[data-cs-batteries]');
    if(!list||!batteries)return;
    
    if(!list.hasAttribute('data-cs-loaded')){list.innerHTML=P().list(batteries,false);list.setAttribute('data-cs-loaded','');}
    batteries.forEach(function(row,i){P().updateSummary(list.querySelector('[data-cs-row="'+i+'"]'),row);});
    var empty=host.querySelector('[data-cs-empty]'),html=emptyHome();
    if(empty&&empty.innerHTML!==html)empty.innerHTML=html;
  }
  function head(title, sub, back) {
    return (back ? '<p><button type="button" data-cs="back">' + P().esc(P().T.back) + '</button></p>' : '') + '<h2>' + P().esc(title) + '</h2>' + (sub ? '<p class="cs-lead">' + sub + '</p>' : '');
  }
  function paintHome() {
    var html = '<div class="cs-workspace cs-page">' + head(w('service_title'), P().esc(P().T.intro)) + P().visual();
    var message = notice || (draft && draft.phase === 'conflict' ? w('stale_version') : '');
    if (message) html += '<p class="cs-notice" role="status">' + esc(message) + '</p>';
    html += '<div data-cs-batteries'+(batteries?' data-cs-loaded':'')+'>'+P().list(batteries || [], !batteries)+'</div>';
    html += '<section class="cs-card"><h3>' + esc(P().T.another_title) + '</h3><p class="cs-sub">' + esc(P().T.another_line) + '</p>' + field('identity', 'service_identity', current && current.unit_id) +
      '<div class="cs-actions">' + button('open', 'service_open', true) + button('scan', 'service_scan') + button('load', 'service_load_draft') + '</div></section>';
    html += '<div data-cs-empty>'+emptyHome()+'</div>';
    return html + '</div>';
  }
  function paintBattery() {
    var T = P().T, fromBattery = !!(options && options.session), title = (focus && focus.name) || (current ? kindOf(current) : w('service_title'));
    var sub = current ? esc(serialLabel(current)) + (current.revision ? ' · <span class="cs-pill">' + esc(kids.length === 1 ? T.part_1 : T.parts_n.replace('{n}', kids.length)) + '</span>' : '') : '';
    var html = '<div class="cs-workspace cs-page">' + head(title, sub, !fromBattery || (options && options.fromList));
    if (options && options.historyUrl) html += '<p><a href="' + esc(options.historyUrl) + '">Back to passport history</a></p>';
    var message = notice || (draft && draft.phase === 'conflict' ? w('stale_version') : '');
    if (message) html += '<p class="cs-notice" role="status">' + esc(message) + '</p>';
    if (!current) {
      html += '<section class="cs-card cs-empty"><h3>' + esc(T.empty_title) + '</h3><p class="cs-sub">' + esc(T.not_held) + '</p><p class="cs-sub">' + esc(T.empty_line) + '</p></section>';
      return html + '</div>';
    }
    if (current.revision && current.kind !== 'cell_batch' && context.can_write && !draft) {
      html += '<section class="cs-card cs-main"><div><h3>' + esc(T.record_title) + '</h3><p class="cs-sub">' + esc(T.record_line) + '</p></div><div class="cs-actions">' +
        '<button type="button" data-cs="replace" class="cs-primary">' + esc(T.record_title) + '</button>' + (available('remove') && kids.length ? button('remove', 'service_remove') : '') + (available('establish_membership') ? button('install', 'service_incoming') : '') + '</div></section>';
    } else if (!current.revision && context.can_register && !draft) html += '<section class="cs-card cs-main"><div><h3>' + esc(T.add_parts) + '</h3><p class="cs-sub">' + esc(T.empty_line) + '</p></div><div class="cs-actions"><button type="button" class="cs-primary" data-cs="register">' + esc(T.add_parts) + '</button></div></section>';
    if (current.disposition) html += '<dl>' + row('service_destination', w('service_' + current.disposition.destination)) + '</dl>';
    html += editor();
    if (!draft && context.draft_scope) html += '<div class="cs-actions">' + button('load', 'service_load_draft') + '</div>';
    if (current.revision) {
      html += '<div class="cs-cols"><div>' + P().tree({label: kindOf(current), kind: current.kind, serial: serialLabel(current)}, kids) + '</div><div>' +
        P().timeline(context.words, (history && history.events) || [], history && history.cursor ? button('more', 'more_history') : '');
      if (review && window.ADServiceReview) html += ADServiceReview.html(review, context.words, !!(options && options.openPassport));
      html += '</div></div>';
      html += '<section class="cs-card"><div class="cs-actions">' + (context.can_write && !draft ?
        (current.unit_id === context.battery_unit_id ? '<button type="button" data-cs="membership">' + esc(T.add_parts) + '</button>' + (available('register_battery_batch') ? button('batch', 'service_register_cell_batch') : '') : '') +
        (current.kind === 'cell_batch' ? '' : button('bind', 'service_bind') + button('unbind', 'service_unbind')) : '') +
        button('location', 'service_location') + (current.kind === 'cell_batch' ? '' : '<button type="button" data-cs="print">Print labels</button>') + (current.parent_unit_id && !draft ? '<button type="button" data-cs="member" data-unit="' + esc(current.parent_unit_id) + '">' + esc(w('service_parent')) + '</button>' : '') + '</div></section>';
    }
    if (window.ADServiceViews) html += ADServiceViews.location(context.words, locationRead);
    if (receipt) html += '<section class="cs-card"><h3>' + esc(w('service_receipt')) + '</h3><dl>' + row('service_receipt', receipt.event.id) +
      row('received_at', receipt.event.recorded_at) + row('service_actor', receipt.event.subject) + '</dl></section>';
    return html + '</div>';
  }
  function paint() {
    if (!host || !host.isConnected || !context) return;
    var battery = current || entryTarget || notHeld || (focus && true);
    host.innerHTML = battery ? paintBattery() : paintHome();
    if (draft) { host.querySelectorAll('[data-cs="member"]').forEach(function (node) { node.disabled = true; }); }
    host.onclick = function (event) {
      var target = event.target.closest('[data-cs]'); if (!target || target.disabled) return;
      var action = target.dataset.cs; capture(); notice = '';
      task(function () { return actions[action](target); });
    };
    host.onchange = function (event) {
      if (draft && draft.phase === 'editing' && event.target.name === 'batch_lookup') { capture(); paint(); return; }
      if (draft && draft.phase === 'editing' && event.target.type === 'file' && event.target.files[0]) {
        draft.files[event.target.name] = event.target.files[0];
      }
    };
    host.onkeydown = function (event) {
      if (event.key === 'Enter' && event.target.name === 'identity' && !draft) {
        event.preventDefault(); host.querySelector('[data-cs="open"]').click();
      }
    };
  }
  async function retainFile(name, ids) {
    var file = draft.files[name], bytes = await still(file.arrayBuffer());
    var digest = await still(crypto.subtle.digest('SHA-256', bytes));
    var sha = Array.from(new Uint8Array(digest)).map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
    var fingerprint = JSON.stringify([file.name, ids, sha]);
    draft.uploads = draft.uploads || {};
    var held = draft.uploads[name];
    if (!held || held.fingerprint !== fingerprint) {
      held = draft.uploads[name] = {key: crypto.randomUUID(), fingerprint: fingerprint};
    }
    await still(window.ADServiceDrafts.save(context.draft_scope, draft));
    return still(client.upload(file, ids, context.draft_scope, held.key));
  }
  async function prepare() {
    if (!draft.occurred || draft.scope !== context.draft_scope) throw {};
    if (draft.mode !== 'register' && !draft.files.evidence) throw {};
    var occurred = new Date(draft.occurred).toISOString(), ids, records, payload;
    if (draft.mode === 'register') {
      payload = {session_id: draft.session, occurred_at: occurred};
    } else if (draft.mode === 'batches') {
      var quantity = Number(draft.quantity);
      if (!available('register_battery_batch') || draft.parent.unit_id !== context.battery_unit_id || !draft.manufacturer_namespace || !draft.batch_identifier || draft.manufacturer_namespace.length > 128 || draft.batch_identifier.length > 128 || !Number.isSafeInteger(quantity) || quantity <= 0 || draft.install && !draft.files.procedure) throw {};
      payload = {manufacturer_namespace: draft.manufacturer_namespace, batch_identifier: draft.batch_identifier, quantity: quantity, occurred_at: occurred, expected_revision: draft.parent.revision, install: draft.install, evidence: await still(client.fileData(draft.files.evidence))};
      if (draft.files.procedure) payload.procedure_evidence = await still(client.fileData(draft.files.procedure));
      draft.next = {kind: 'cell_batch', cell_batch: {manufacturer_namespace: draft.manufacturer_namespace, batch_identifier: draft.batch_identifier, quantity: quantity}};
    } else if (draft.mode === 'parts') {
      if (!draft.namespace || !draft.serial || !draft.manufacturer || !draft.kind || !w('service_identity_type')) throw {};
      if (draft.kind === 'cell' && !draft.files.procedure) throw {};
      payload = {identity: {scheme: draft.scheme, namespace: draft.namespace, serial: draft.serial}, kind: draft.kind,
        manufacturer_identifier: draft.manufacturer, occurred_at: occurred, expected_revision: draft.parent.revision, install: draft.install,
        evidence: await still(client.fileData(draft.files.evidence))};
      if (draft.files.procedure) payload.procedure_evidence = await still(client.fileData(draft.files.procedure));
      draft.next = {kind: draft.kind, manufacturer_identifier: draft.manufacturer, identity: {namespace: draft.namespace, serial: draft.serial}};
    } else if (deviceDraft()) {
      ids = [draft.parent.unit_id];
      payload = {operation: draft.mode, unit_id: ids[0], provider: draft.provider, device_id: draft.device_id, occurred_at: occurred, expected_revisions: {}};
      payload.expected_revisions[ids[0]] = draft.parent.revision;
    } else {
      var next = null;
      if (draft.mode !== 'remove') {
        if (draft.batch_lookup ? !draft.manufacturer_namespace || !draft.batch_identifier : !draft.namespace || !draft.serial) throw {};
        next = await asset(draft.batch_lookup ? {manufacturer_namespace: draft.manufacturer_namespace, batch_identifier: draft.batch_identifier} : draft.scheme === 'gtin14' ? {gtin: draft.namespace, serial: draft.serial} : {issued: draft.namespace, serial: draft.serial});
        if (!next.revision) throw {};
        if (next.disposition && next.disposition.destination === 'quarantine') throw {says: w('service_quarantine')};
      }
      records = [draft.parent];
      if (next) records.push(next);
      if (draft.mode === 'replace' || draft.mode === 'remove') {
        if (!draft.outgoing || !(draft.parent.memberships || []).some(function (m) { return m.child_unit_id === draft.outgoing; })) throw {};
        draft.old = (await get('asset', {id: draft.outgoing})).asset;
        records.push(draft.old);
      }
      draft.next = next; ids = records.map(function (r) { return r.unit_id; });
      payload = {parent_unit_id: draft.parent.unit_id, occurred_at: occurred, expected_revisions: {}};
      records.forEach(function (r) { payload.expected_revisions[r.unit_id] = r.revision; });
      if (draft.mode === 'remove') {
        if (!available('remove') || ['stock', 'quarantine'].indexOf(draft.destination) < 0) throw {};
        payload.outgoing_unit_id = draft.old.unit_id; payload.destination = draft.destination;
      } else if (draft.mode === 'replace') { payload.outgoing_unit_id = draft.old.unit_id; payload.incoming_unit_id = next.unit_id; }
      else { if (!available('establish_membership')) throw {}; payload.child_unit_id = next.unit_id; }
      var cells = records.filter(function (r) { return r.kind === 'cell' || r.kind === 'cell_batch'; }).map(function (r) { return r.unit_id; });
      if (cells.length && !draft.files.procedure) throw {};
      if (draft.files.procedure) payload.procedure_evidence = await retainFile('procedure', cells.length ? cells : ids);
    }
    if (draft.mode !== 'register' && draft.mode !== 'parts' && draft.mode !== 'batches') payload.evidence = await retainFile('evidence', ids);
    draft.payload = payload; draft.phase = 'prepared';
    await still(window.ADServiceDrafts.save(context.draft_scope, draft));
  }
  async function commit() {
    var sent = draft, scope = context.draft_scope, turn = generation;
    sent.phase = 'attempted';
    await still(window.ADServiceDrafts.save(scope, sent));
    try {
      var result = await client.post(deviceDraft() ? 'replace' : sent.mode, sent.payload, sent.key, scope);
      if (turn !== generation) return;
      receipt = result; review = null;
      try { review = await still(window.ADServiceReview.open(options, sent.mode === 'parts' && sent.payload.install ? 'membership' : sent.mode, (sent.old || sent.parent || {}).kind, result.event.id)); } catch (_) { review = null; }
      await still(window.ADServiceDrafts.remove(scope));
      draft = null; compared = null; history = null; locationRead = null;
      acceptContext(await still(client.current()));
      current = (await get('asset', {id: sent.mode === 'register' ? result.battery_unit_id : sent.parent.unit_id})).asset;
      await view(true);
      if (sent.mode === 'register' && w('service_identity_type')) draft = newDraft('parts');
    } catch (error) {
      if (turn !== generation) return;
      if (error.status === 409) { sent.phase = 'conflict'; await window.ADServiceDrafts.save(scope, sent); }
      throw error;
    }
  }
  var actions = {
    open: async function () { var turn = generation, value = formValue('identity'); current = history = receipt = locationRead = opened = review = focus = null; notHeld = false; entryTarget = null; var record = await asset(value); if (turn !== generation) return; current = record; await view(); },
    battery: async function (target) {
      var row = batteries[Number(target.dataset.i)]; if (!row) return;
      focus = row; options = {session: row.session, name: row.name, fromList: true, openPassport: function () { location.assign('/workspace/product/' + encodeURIComponent('BT-' + row.session)); }};
      current = history = receipt = locationRead = opened = review = null; notHeld = false; entryTarget = batteryIdentity(row);
      try { current = await ownerBattery(row.session); }
      catch (error) {
        row.summary = {unavailable: true, message: error.says || w('lookup_unavailable')};
        focus = options = entryTarget = null;
        throw error;
      }
      await view();
      
      if (target.dataset.add && current && (context.can_write || context.can_register) && !draft) {
        if (context.registered && !w('service_identity_type')) throw {};
        draft = newDraft(context.registered ? 'parts' : 'register');
      }
    },
    back: async function () { current = history = receipt = locationRead = opened = review = focus = entryTarget = options = draft = compared = batteries = null; notHeld = false; kids = []; notice = ''; acceptContext(await still(client.current(null))); return loadHome(); },
    print: function () {
      var battery = batteryFocus(context);
      if (battery && current) {
        var target = {gtin: battery.gtin, issued: battery.uid, serial: battery.serial, owner: auth && auth.user && auth.user.uid};
        if (current.unit_id !== context.battery_unit_id) target.unit_ids = [current.unit_id];
        try { sessionStorage.setItem('ad_label_preselect', JSON.stringify(target)); } catch (_) {}
      }
      if (window.SignalHub) window.SignalHub.go('labels');
    },
    scan: function () { ADCodeScanner.open({words: context.words, onValue: function (value) { var input = host && host.querySelector('[name=identity]'); if (input) { input.value = value; task(actions.open); } }}); },
    member: async function (target) { current = (await get('asset', {id: target.dataset.unit})).asset; opened = null; history = receipt = locationRead = null; await view(true); },
    location: async function () { locationRead = null; locationRead = await get('location', {id: current.unit_id}); },
    evidence: async function (target) {
      var turn = generation, element = host, heldHistory = history, unit = current && current.unit_id;
      var key = target.dataset.kind;
      if (!heldHistory || !unit || !/^(evidence|procedure_evidence)$/.test(key) ||
          !/^\d+$/.test(target.dataset.entry) || !/^\d+$/.test(target.dataset.ref)) throw {};
      var entry = heldHistory.events[Number(target.dataset.entry)], event = entry && entry.event;
      var refs = event && event.request && event.request[key], ref = Array.isArray(refs) && refs[Number(target.dataset.ref)];
      if (!event || !event.id || !ref || typeof ref.family !== 'string' || typeof ref.sha256 !== 'string') throw {};
      
      var file = await still(client.evidenceFile(event.id, ref, context.draft_scope));
      if (!active(turn, element) || history !== heldHistory || !current || current.unit_id !== unit) return;
      var url = URL.createObjectURL(file.blob), link = document.createElement('a');
      try {
        link.href = url; link.download = file.filename; link.rel = 'noopener'; link.hidden = true;
        document.body.appendChild(link); link.click();
      } finally {
        link.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      }
    },
    bind: function () { draft = newDraft('bind_device'); },
    unbind: function () { draft = newDraft('unbind_device'); },
    register: function () { draft = newDraft('register'); },
    batch: function () { if (!available('register_battery_batch') || current.unit_id !== context.battery_unit_id) throw {}; draft = newDraft('batches'); },
    remove: function () { if (!available('remove') || !kids.length) throw {}; draft = newDraft('remove'); },
    install: function () { if (!available('establish_membership') || current.kind === 'cell_batch') throw {}; draft = newDraft('membership'); },
    replace: function () { draft = newDraft('replace'); },
    membership: function () { if (!w('service_identity_type') || !context.battery_unit_id || !current || current.unit_id !== context.battery_unit_id) throw {}; draft = newDraft('parts'); },
    save: async function () { await still(window.ADServiceDrafts.save(context.draft_scope, draft)); },
    load: async function () {
      var turn = generation, found = await window.ADServiceDrafts.load(context.draft_scope);
      if (turn !== generation || !found) return;
      var registration = found.mode === 'register' && context.battery && found.session === context.battery.session_id;
      if (found.scope !== context.draft_scope || entryTarget && (!current || found.parent.unit_id !== current.unit_id) && !registration) throw {says: P().T.not_held};
      draft = found; current = found.parent; compared = null; await view(true);
    },
    delete: async function () { await still(window.ADServiceDrafts.remove(context.draft_scope)); draft = null; compared = null; },
    prepare: prepare, commit: commit,
    compare: async function () {
      if (draft.mode === 'register') { var selected = await still(client.current()); context = selected; }
      var ids = draft.payload, parent = (await get('asset', {id: draft.parent.unit_id || context.battery_unit_id})).asset;
      var next = ids.incoming_unit_id || ids.child_unit_id;
      compared = {parent: parent, next: next ? (await get('asset', {id: next})).asset : null,
        old: ids.outgoing_unit_id ? (await get('asset', {id: ids.outgoing_unit_id})).asset : null};
    },
    restart: async function () {
      if (draft.phase === 'attempted') return;
      var mode = draft.mode;
      current = mode === 'register' ? await ownerBattery(draft.session) : (await get('asset', {id: draft.parent.unit_id})).asset;
      if (mode === 'register' && context.registered) { if (!w('service_identity_type')) throw {}; mode = 'parts'; }
      draft = newDraft(mode); compared = null;
    },
    passport: function () { if (options && options.openPassport) options.openPassport(); },
    more: async function () { var page = await get('history', {id: current.unit_id, limit: '20', cursor: history.cursor}); history.events.push.apply(history.events, page.events); history.cursor = page.cursor; }
  };
  function clear() {
    generation++; if (client) client.reset();
    context = current = draft = receipt = history = compared = locationRead = opened = batteries = focus = notHeld = null; kids = [];
    if (window.ADCodeScanner) ADCodeScanner.close();
    notice = '';
    if (host) { host.innerHTML = ''; host.onclick = host.onchange = host.onkeydown = null; } host = null;
  }
  function acceptContext(held) {
    if (!context || context.draft_scope !== held.draft_scope) {
      current = draft = receipt = history = compared = locationRead = opened = null; notice = '';
    }
    context = held;
    remember(held && held.words && held.words.service_title);
  }
  window.ADComponents = {
    title: function () { return w('service_title') || cachedTitle(); },
    words: function () { return context && context.words; },
    bindAuth: function (provider, changed) {
      auth = provider; client = window.ADServiceClient.create(auth, null, {handleErrors: true});
      var who;
      auth.onChange(async function (user) {
        var next = user && user.uid; if (next === who) return; who = next; cacheKey = next ? 'ad_cs_title:' + next : ''; clear(); changed();
        var turn = generation;
        if (!next) return;
        try { var held = await client.current(); if (turn === generation) { acceptContext(held); changed(); } } catch (error) { if (error && (error.status === 403 || error.status === 404 || error.status === 503)) { remember(''); changed(); } }
      });
    },
    
    
    parts: async function (gtin, serial) {
      if (!client) throw {status: 401};
      var identity = gtin && typeof gtin === 'object' ? gtin : {gtin: gtin, serial: serial};
      var code = identity.gtin || identity.issued || identity.uid;
      if (typeof code !== 'string' || !code || typeof identity.serial !== 'string' || !identity.serial) throw {status: 400};
      var query = identity.gtin ? {gtin: code, serial: identity.serial} : {issued: code, serial: identity.serial};
      var reader = window.ADServiceClient.create(auth), base = await still(reader.current()), found;
      found = await still(reader.get('lookup', query));
      await still(reader.current({battery_unit_id: found.battery_unit_id}));
      var held = (await still(reader.get('asset', {id: found.identity.unit_id}))).asset;
      var children = await Promise.all((held.memberships || []).map(async function (m) {
        var child = (await still(reader.get('asset', {id: m.child_unit_id}))).asset;
        return {unit_id: m.child_unit_id, kind: child.kind, serial: m.child_identity && m.child_identity.serial};
      }));
      children = children.filter(function (child) { return child.kind !== 'cell_batch'; });
      var seen = {};
      children.forEach(function (k) { seen[k.kind] = (seen[k.kind] || 0) + 1; k.ordinal = seen[k.kind]; });
      children.forEach(function (k) { k.count = seen[k.kind]; });
      return {words: base.words, parts: children};
    },
    leave: function () { capture(); if (window.ADCodeScanner) ADCodeScanner.close(); if (host) { generation++; client.reset(); host.onclick = host.onchange = host.onkeydown = null; host = null; } },
    render: async function (element, target, extra) {
      if (!target && !extra && location.pathname.replace(/\/$/, '') === '/workspace/components') {
        var session = new URLSearchParams(location.search).get('battery');
        if (session && /^J-[a-f0-9]{12}$/.test(session)) {
          var historyUrl = '/workspace/product/' + encodeURIComponent('BT-' + session) + '#history';
          var product = window.SignalBatteries && window.SignalBatteries.row('BT-' + session);
          target = {session: session};
          extra = {session: session, name: product && product.name, historyUrl: historyUrl,
            openPassport: function () { location.assign(historyUrl); }};
        }
      }
      var key=JSON.stringify([target||null,extra&&extra.session||null]);
      if(host===element&&renderKey===key&&element.querySelector('.cs-workspace'))return;
      renderKey=key;
      options = extra || null; review = null; notHeld = false;
      focus = options && options.session ? {name: options.name || '', serial: target && target.serial, gtin: target && target.gtin, uid: target && (target.issued || target.uid), session: options.session} : null;
      if (!target) batteries = null;
      if (!target && !draft) { current = history = receipt = locationRead = opened = focus = null; kids = []; }
      capture(); entryTarget = target && typeof target === 'object' ? target : (target ? {value: target} : null); host = element; var turn = ++generation;
      
      host.innerHTML = window.ADServicePage ? '<div class="cs-workspace cs-page"><h2>' + esc(w('service_title') || cachedTitle() || 'Component service') + '</h2><p class="cs-lead">' +
        esc(P().T.intro) + '</p>' + P().visual() + '<div class="ad-wait"><span class="ad-spinner ad-spinner--said" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">Loading your components…</span></span></div></div>' : '<div class="cs-workspace"><progress></progress></div>';
      if (!client) return;
      try { var held = await client.current(options && options.session ? {session_id: options.session} : null); if (!active(turn, element)) return; acceptContext(held);
        if (target && JSON.stringify(target) !== opened) {
          if (draft) await still(window.ADServiceDrafts.save(context.draft_scope, draft));
          current = draft = receipt = history = compared = locationRead = null;
          if (options && options.session) { focus = batteryFocus(context); current = context.registered ? (await get('asset', {id: context.battery_unit_id})).asset : context.can_register ? {unit_id: null, kind: 'pack', identity: context.battery.identity, revision: 0, memberships: []} : null; }
          else current = await asset(target);
          if (!current) throw {status: 403};
          opened = JSON.stringify(target); await view();
        }
        paint(); if (!target) loadHome(); }
      catch (error) { if (active(turn, element)) { fail(error); element.innerHTML = '<p role="status">' + esc(notice || error.says || '') + '</p>'; } }
    }
  };
})();
