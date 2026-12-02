(function () {
  'use strict';
  var ROOT = '/textiles/component-service/battery';
  function downloadName(disposition) {
    var extended = /(?:^|;)\s*filename\*\s*=\s*UTF-8''([^;]*)/i.exec(disposition), name = '';
    if (extended) { try { name = decodeURIComponent(extended[1].trim()); } catch (_) {} }
    if (!name) {
      var plain = /(?:^|;)\s*filename\s*=\s*(?:"((?:\\.|[^"\\])*)"|([^;]*))/i.exec(disposition);
      if (plain) name = plain[1] == null ? plain[2].trim() : plain[1].replace(/\\(["\\])/g, '$1');
    }
    name = name.split(/[\\/]/).pop().replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, '')
      .replace(/[<>:"|?*]/g, '_').replace(/^[.\s]+|[.\s]+$/g, '').slice(0, 180).replace(/[.\s]+$/g, '');
    if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name)) name = 'evidence-' + name;
    return name || 'evidence';
  }
  function create(auth, selected, settings) {
    var generation = 0, context = null, selection = selected || null;
    function reset() { generation++; context = null; }
    function select(value) { if (JSON.stringify(selection) !== JSON.stringify(value || null)) { reset(); selection = value || null; } }
    function identity() { return auth.user && auth.user.uid; }
    async function request(path, options, file) {
      var who = identity(), turn = generation, token = await auth.token();
      if (!who || !token || who !== identity() || turn !== generation) throw {status: 401};
      var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 30000);
      try {
        var response = await fetch(ROOT + path, Object.assign({credentials: 'same-origin', cache: 'no-store', activateHandlesFailure: !!(settings && settings.handleErrors)}, options, file ? {redirect: 'error'} : {}, {
          signal: stop.signal,
          headers: Object.assign({Accept: file ? 'application/octet-stream, application/json' : 'application/json', Authorization: 'Bearer ' + token}, options && options.headers)
        }));
        if (who !== identity() || turn !== generation) throw {status: 401};
        var type = (response.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
        if (file && response.ok && !response.redirected && type === 'application/octet-stream') {
          var disposition = response.headers.get('Content-Disposition') || '';
          if (!/^attachment(?:\s*;|\s*$)/i.test(disposition)) throw {status: response.status, reason: 'unexpected_response'};
          var blob = await response.blob();
          if (who !== identity() || turn !== generation) throw {status: 401};
          return {blob: blob, filename: downloadName(disposition)};
        }
        if (response.redirected || type !== 'application/json' || file && response.ok) {
          throw {status: response.status, reason: 'unexpected_response'};
        }
        var body = await response.json();
        if (who !== identity() || turn !== generation) throw {status: 401};
        if (!response.ok) throw Object.assign({}, body, {status: response.status});
        return body;
      } finally { clearTimeout(timer); }
    }
    async function current(value) {
      if (arguments.length) select(value);
      context = await request(selection ? '?' + new URLSearchParams(selection) : '');
      return context;
    }
    function get(operation, query) {
      var root = context && context.battery_unit_id || selection && selection.battery_unit_id;
      return request('/' + operation + '?' + new URLSearchParams(Object.assign({}, root ? {battery_unit_id: root} : {}, query)));
    }
    async function evidenceFile(eventId, reference, expectedScope) {
      var who = identity(), turn = generation, root = context && context.battery_unit_id;
      function check() {
        if (!who || who !== identity() || turn !== generation) throw {status: 401};
        if (!root || !expectedScope || !context || context.battery_unit_id !== root || context.draft_scope !== expectedScope) throw {status: 403};
      }
      check();
      await current(); check();
      var file = await request('/evidence-file?' + new URLSearchParams({battery_unit_id: root,
        event_id: eventId, family: reference.family, sha256: reference.sha256}), null, true);
      check();
      
      
      await current(); check();
      return file;
    }
    async function post(operation, payload, key, expectedScope) {
      var held = await current();
      if (!(operation === 'register' ? held.can_register || held.is_owner && held.registered : held.can_write) || held.draft_scope !== expectedScope) throw {status: 403};
      var body = payload;
      if (operation !== 'register') {
        body = {battery_unit_id: held.battery_unit_id};
        body[operation === 'batches' ? 'batch' : operation === 'parts' ? 'part' : operation === 'evidence' ? 'evidence' : 'service'] = payload;
      }
      return request('/' + operation, {method: 'POST', headers: {
        'Content-Type': 'application/x-www-form-urlencoded', 'Idempotency-Key': key,
        'X-Service-Draft-Scope': expectedScope
      }, body: new URLSearchParams({csrf_token: held.csrf_token, payload: JSON.stringify(body)})});
    }
    async function fileData(file) {
      var who = identity(), turn = generation, bytes = new Uint8Array(await file.arrayBuffer()), binary = '';
      if (!who || who !== identity() || turn !== generation) throw {status: 401};
      for (var i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
      return {filename: file.name, content_base64: btoa(binary)};
    }
    async function upload(file, ids, expectedScope, key) {
      var evidence = Object.assign(await fileData(file), {unit_ids: ids});
      return (await post('evidence', evidence, key, expectedScope)).evidence;
    }
    return {current: current, get: get, post: post, upload: upload, fileData: fileData, evidenceFile: evidenceFile, reset: reset};
  }
  window.ADServiceClient = {create: create};
})();
