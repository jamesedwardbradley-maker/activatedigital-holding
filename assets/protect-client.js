(function (root) {
  'use strict';
  function create(env) {
    var reads = ['', 'products', 'job', 'history', 'review', 'print', 'activity-evidence', 'activity-item', 'projects', 'project', 'project-jobs', 'project-activity'];
    var writes = ['jobs', 'bind', 'prints', 'reconcile', 'commission', 'observations', 'reviews', 'review-actions', 'projects'];
    var listeners = [], subscribed = null, owner = null, generation = 0;
    function error(code, status) { var e = new Error(code); e.code = code; e.status = status || 0; return e; }
    function scope() { return env.SignalAuth && env.SignalAuth.user && env.SignalAuth.user.uid || ''; }
    function changed() {
      var current = scope();
      if (owner !== current) {
        owner = current; generation++;
        listeners.slice().forEach(function (fn) { fn(current); });
      }
    }
    function watch() {
      var auth = env.SignalAuth;
      if (auth && auth !== subscribed) {
        subscribed = auth;
        auth.onChange(changed);
      }
      changed();
    }
    function onChange(fn) {
      watch(); listeners.push(fn);
      return function () { listeners = listeners.filter(function (held) { return held !== fn; }); };
    }
    function check(context) {
      changed();
      if (context.uid !== scope() || context.generation !== generation) throw error('account_changed', 401);
    }
    async function context() {
      watch();
      var auth = env.SignalAuth, uid = scope(), held = {uid: uid, generation: generation};
      if (!auth || !uid) throw error('sign_in_required', 401);
      held.token = await auth.token();
      check(held);
      if (!held.token) throw error('sign_in_required', 401);
      return held;
    }
    async function request(context, url, options) {
      check(context);
      var abort = new env.AbortController(), timer = env.setTimeout(function () { abort.abort(); }, 30000);
      try {
        var response = await env.fetch(url, Object.assign({}, options, {
          credentials: 'same-origin', signal: abort.signal,
          headers: Object.assign({Accept: 'application/json', Authorization: 'Bearer ' + context.token}, options.headers)
        }));
        check(context);
        return {response: response, release: function () { env.clearTimeout(timer); }};
      } catch (e) {
        env.clearTimeout(timer);
        check(context);
        if (typeof e.code === 'string') throw e;
        throw error('outcome_unconfirmed');
      }
    }
    async function json(held, context) {
      var response = held.response, body;
      try {
        try { body = await response.json(); } catch (e) {
          check(context);
          throw error(e.name === 'AbortError' ? 'outcome_unconfirmed' : 'invalid_response', e.name === 'AbortError' ? 0 : response.status);
        }
        check(context);
        if (!response.ok) {
          var failed = error(body.reason || body.code || 'operation_failed', response.status);
          failed.says = body.says || ''; failed.words = body.words || {}; failed.word_gaps = body.word_gaps || []; throw failed;
        }
        return body;
      } finally { held.release(); }
    }
    async function get(name, params) {
      if (reads.indexOf(name) < 0) throw error('route_not_allowed');
      var held = await context(), query = new URLSearchParams(params || {}).toString();
      return json(await request(held, '/textiles/protect' + (name ? '/' + name : '') + (query ? '?' + query : ''), {}), held);
    }
    async function labels(path, params) {
      var held = await context(), query = new URLSearchParams(params || {}).toString();
      return json(await request(held, path + (query ? '?' + query : ''), {cache:'no-store'}), held);
    }
    function stable(value) {
      if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
      if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(function (k) {
        return JSON.stringify(k) + ':' + stable(value[k]);
      }).join(',') + '}';
      return JSON.stringify(value);
    }
    function newIntent() { return env.crypto.randomUUID(); }
    async function keyFor(held, name, payload, explicit) {
      if (explicit) return explicit;
      var bytes = new TextEncoder().encode(stable([held.uid, name, payload]));
      var digest = await env.crypto.subtle.digest('SHA-256', bytes);
      check(held);
      var hash = Array.from(new Uint8Array(digest)).map(function (n) { return n.toString(16).padStart(2, '0'); }).join('');
      
      return 'protect-' + hash;
    }
    async function post(name, payload, intent) {
      if (writes.indexOf(name) < 0) throw error('route_not_allowed');
      var held = await context(), key = await keyFor(held, name, payload, intent);
      var session = await json(await request(held, '/textiles/session', {}), held);
      if (!session.csrf) throw error('session_unavailable', 401);
      var body = new URLSearchParams({csrf_token: session.csrf, payload: JSON.stringify(payload)}).toString();
      return json(await request(held, '/textiles/protect/' + name, {
        method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded', 'Idempotency-Key': key}, body: body
      }), held);
    }
    async function artifact(id, format) {
      if (['json', 'csv', 'svg', 'pdf'].indexOf(format) < 0) throw error('format_not_allowed');
      var held = await context();
      var transfer = await request(held, '/textiles/protect/export?' + new URLSearchParams({id: id, format: format}), {});
      if (!transfer.response.ok) return json(transfer, held);
      var blob;
      try { blob = await transfer.response.blob(); check(held); }
      catch (e) { check(held); throw typeof e.code === 'string' ? e : error('outcome_unconfirmed'); }
      finally { transfer.release(); }
      return blob;
    }
    async function download(id, format) {
      watch(); var owner = {uid:scope(), generation:generation};
      var blob = await artifact(id, format);
      check(owner);
      var url = env.URL.createObjectURL(blob), a = env.document.createElement('a');
      a.href = url; a.download = 'activateprotect-labels.' + format; a.rel = 'noopener';
      env.document.body.appendChild(a); a.click(); a.remove();
      env.setTimeout(function () { env.URL.revokeObjectURL(url); }, 1000);
      return {downloaded: true};
    }
    return {status: function () { return get(''); }, get: get, post: post, export: download,
      artifact: artifact,
      labelWords: function () { return labels('/textiles/session'); },
      labelProducts: function (params) { return labels('/textiles/packs/products', Object.assign({}, params, {labels:'1'})); },
      batteryLabels: function (params) { return labels('/batteries/api/labels', params); },
      scope: scope, onChange: onChange, newIntent: newIntent};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {create: create};
  else root.ADProtectClient = create(root);
})(typeof window !== 'undefined' ? window : globalThis);
