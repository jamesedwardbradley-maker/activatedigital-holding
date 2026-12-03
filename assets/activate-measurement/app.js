 
(function () {
  'use strict';
  var ROOT = '/textiles', M = ROOT + '/measurement';
  var embedded = new URLSearchParams(location.search).get('embedded') === '1';
  if (embedded) document.body.classList.add('embedded');
  
  
  if (embedded) document.documentElement.classList.add('m-neutral');
  
  
  
  
  
  if (embedded && window.parent !== window) {
    var syncPad = function () {
      try {
        var pd = window.parent.document, pm = pd.getElementById('main');
        var padded = !!pm && parseFloat(window.parent.getComputedStyle(pm).paddingLeft) >= 12;
        document.documentElement.classList.toggle('in-v2', padded);
        if (window.frameElement && window.frameElement.style) window.frameElement.style.background = 'transparent';
      } catch (e) {}
    };
    syncPad();
    try {
      var pd0 = window.parent.document, mo = new MutationObserver(syncPad);
      mo.observe(pd0.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
      var pm0 = pd0.getElementById('main');
      if (pm0) mo.observe(pm0, { attributes: true, attributeFilter: ['class', 'style'] });
      window.addEventListener('resize', syncPad);
    } catch (e) {}
  }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; }); }

  var S = {status: null, run: null, mode: 'live', preset: 'last_month', busy: '', previews: {}, files: {}, accounts: null, flash: ''};
  window.AM = {state: S, esc: esc};

   
  var signedAt = 0;
  function authority() { return window.SignalAuth || (window.parent && window.parent.SignalAuth) || null; }
  function bearer(t) { return t ? {Authorization: 'Bearer ' + t} : {}; }
  function signIn() {
    var a = authority();
    if (!a) return Promise.reject(new Error('Open Activate&Measure from your Workspace to sign in.'));
    return a.token().then(function (token) {
      if (!token) throw new Error('Sign in to your Workspace to use Activate&Measure.');
      if (Date.now() - signedAt < 600000) return token;
      return fetch(ROOT + '/session', {credentials: 'same-origin', headers: bearer(token)}).then(function (r) {
        if (!r.ok) throw new Error(r.status === 401 ? 'Sign in to your Workspace to use Activate&Measure.' : 'The Workspace service is not answering. Try again shortly.');
        signedAt = Date.now();
        return a.token();
      });
    });
  }
  function fail(r, body) {
    var message = body && body.message || (body && body.says) || '';
    if (r.status === 401 || r.status === 403) { signedAt = 0; message = message || 'Please sign in again.'; }
    return new Error(message || 'That did not work (' + r.status + '). Nothing was changed.');
  }
  function get(path, asText) {
    return signIn().then(function (token) {
      return fetch(M + path, {credentials: 'same-origin', headers: Object.assign({Accept: asText ? '*/*' : 'application/json'}, bearer(token))});
    }).then(function (r) {
      if (r.ok) return asText === 'blob' ? r.blob() : asText ? r.text() : r.json();
      return r.json().catch(function () { return {}; }).then(function (b) { throw fail(r, b); });
    });
  }
  function post(path, fields, file) {
    return signIn().then(function (token) {
      return fetch(ROOT + '/session', {credentials: 'same-origin', headers: bearer(token)}).then(function (r) { return r.json(); }).then(function (held) {
        var form = Object.assign({csrf_token: held.csrf || ''}, fields || {}), body, headers = Object.assign({Accept: 'application/json'}, bearer(token));
        if (file) { body = new FormData(); Object.keys(form).forEach(function (k) { body.append(k, form[k]); }); body.append('file', file, file.name); }
        else { body = new URLSearchParams(form).toString(); headers['Content-Type'] = 'application/x-www-form-urlencoded'; }
        return fetch(M + path, {method: 'POST', credentials: 'same-origin', headers: headers, body: body});
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (b) { if (!r.ok) throw fail(r, b); return b; });
    });
  }

   
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function rangeFor(preset) {
    var t = new Date(), y = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1);
    function month(offset) { return [iso(new Date(t.getFullYear(), t.getMonth() + offset, 1)), iso(new Date(t.getFullYear(), t.getMonth() + offset + 1, 0))]; }
    var fixed = {m7: ['2026-07-01', '2026-07-31'], m8: ['2026-08-01', '2026-08-31'], m9: ['2026-09-01', '2026-09-30'], q3: ['2026-07-01', '2026-09-30']};
    if (fixed[preset]) return fixed[preset];
    if (preset === 'last_month') return month(-1);
    if (preset === 'prev_month') return month(-2);
    if (preset === 'last_30') return [iso(new Date(y.getFullYear(), y.getMonth(), y.getDate() - 29)), iso(y)];
    if (preset === 'last_90') return [iso(new Date(y.getFullYear(), y.getMonth(), y.getDate() - 89)), iso(y)];
    return [$('#from').value, $('#to').value];
  }
  function presets() {
    if (S.mode === 'synthetic') return [['q3', 'Jul to Sep 2026 (sample)'], ['m7', 'July 2026 (sample)'], ['m8', 'August 2026 (sample)'], ['m9', 'September 2026 (sample)']];
    return [['last_month', 'Last full month'], ['prev_month', 'The month before'], ['last_30', 'Last 30 complete days'], ['last_90', 'Last 90 complete days'], ['custom', 'Choose dates…']];
  }
  function range() { return rangeFor(S.preset); }

   
  function currency() {
    if (S.run) return S.run.inputs.context.currency;
    var sel = S.status && S.status.selection[S.mode] || {}, src = (S.status && S.status.sources || []).filter(function (s) { return s.source_id === sel.sales || s.source_id === sel.ads; })[0];
    return src ? src.currency : '';
  }
  function money(v, cur) {
    if (v == null) return '—';
    try { return new Intl.NumberFormat('en-GB', {style: 'currency', currency: cur || 'GBP'}).format(Number(v)); } catch (e) { return v; }
  }
  function show(m, cur) { return m.value == null ? '—' : m.unit === 'ratio' ? Number(m.value).toFixed(2) + '×' : money(m.value, cur); }
  function reason(r, labels) {
    var what = (labels && labels[r.input]) || r.input || '';
    if (r.code === 'missing_input') return 'Not provided: ' + what;
    if (r.code === 'partial_coverage') return r.detail || ('Partial coverage: ' + what);
    if (r.code === 'zero_denominator') return 'Cannot divide: ' + what + ' is zero';
    if (r.code === 'currency_mismatch') return r.detail || 'Currencies differ';
    return r.detail || r.code;
  }
  function reasons(m, labels) { var seen = {}, out = []; (m.reasons || []).forEach(function (r) { var t = reason(r, labels); if (!seen[t]) { seen[t] = 1; out.push(t); } }); return out; }
  function labelsOf(run) { var out = {}; Object.keys(run.result.inputs).forEach(function (k) { out[k] = run.result.inputs[k].label; }); return out; }
  function when(t) { try { return new Date(t).toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'}); } catch (e) { return t || ''; } }
  var DATA_LABEL = {live: 'Live data', provider_test: 'Test data', synthetic: 'Sample data (synthetic)'};
  window.AM.fmt = {money: money, show: show, reasons: reasons, labelsOf: labelsOf, when: when, DATA_LABEL: DATA_LABEL};

   
  function load() {
    return get('').then(function (st) {
      S.status = st;
      return st;
    });
  }
  function refresh(keepRun) {
    return load().then(function () {
      if (keepRun) return;
      var mine = S.status.runs.filter(function (r) { return r.dataset === S.mode; })[0];
      if (!mine) { S.run = null; return; }
      return get('/run?id=' + encodeURIComponent(mine.run_id)).then(function (run) { S.run = run; });
    }).then(render, function (e) { setNotice(e.message, false); });
  }
  function busy(text) { S.busy = text || ''; if (text) setNotice(text, false); }
  function setNotice(text, sample) { var n = $('#notice'); n.textContent = text; n.classList.toggle('sample', !!sample); }

   
  function sourcesOf(family) { return (S.status.sources || []).filter(function (s) { return s.family === family && s.dataset === S.mode; }); }
  function selected() { return S.status.selection[S.mode] || {}; }
  function chooseSources(sales, ads) {
    busy('Saving your choice…');
    return post('/select', {dataset: S.mode, sales: sales || '', ads: ads || ''}).then(function () { S.run = null; busy(''); return refresh(); }, function (e) { busy(''); setNotice(e.message, false); });
  }
  function renderPickers() {
    var sel = selected();
    ['sales', 'ads'].forEach(function (f) {
      var el = $('#pick-' + f), list = sourcesOf(f);
      el.innerHTML = '<option value="">' + (f === 'sales' ? 'No sales source' : 'No advertising source') + '</option>' + list.map(function (s) { return '<option value="' + esc(s.source_id) + '"' + (sel[f] === s.source_id ? ' selected' : '') + '>' + esc(s.label) + '</option>'; }).join('');
      el.onchange = function () { chooseSources($('#pick-sales').value, $('#pick-ads').value); };
    });
    $('#included-note').textContent = 'Showing ' + DATA_LABEL[S.mode].toLowerCase() + ' only. Live, test and sample data are never combined.';
  }

   
  function badge(t, cls) { return '<span class="badge ' + (cls || '') + '">' + esc(t) + '</span>'; }
  function sourceLine(s) {
    var cov = (s.coverage || []).map(function (c) { return c.start + ' to ' + c.end; }).join(', ') || 'no dates covered yet';
    var picked = s.selected;
    var kind = s.family === 'sales' ? 'sales' : 'ad costs';
    return '<div class="srcline"><div><b>' + esc(s.label) + '</b><small>' + s.records + ' records · covers ' + esc(cov) + (s.last_success ? ' · last read ' + esc(when(s.last_success)) : '') + (s.detail ? '<br>' + esc(s.detail) : '') + (s.last_error ? '<br><span class="bad">Last attempt failed: ' + esc(s.last_error) + '</span>' : '') + '</small></div>' +
      '<button class="secondary" data-use="' + esc(s.source_id) + '" data-family="' + s.family + '"' + (picked ? ' disabled' : '') + '>' + (picked ? 'Used for ' + kind : 'Use for ' + kind) + '</button></div>';
  }
  function ranges(mine) {
    var spans = [];
    mine.forEach(function (s) { (s.coverage || []).forEach(function (c) { spans.push(c); }); });
    if (!spans.length) return '<small>No orders read yet.</small>';
    var from = spans.map(function (c) { return c.start; }).sort()[0], to = spans.map(function (c) { return c.end; }).sort().pop();
    return '<small>Orders read: ' + esc(from) + ' to ' + esc(to) + '</small>';
  }
  function appLink() { return '<p class="muted"><a target="_blank" rel="noopener" href="'+APP_STORE+'">Make passports in Shopify: install the app</a></p>'; }
  function connectForm(shop) {
    return '<div class="source-actions"><input type="text" data-shopname placeholder="your-store or your-store.myshopify.com" aria-label="Shopify store address" value="' + esc(shop) + '"><button class="primary" data-sconnect="1">Connect Shopify</button></div>';
  }
  function shopifyCard() {
    var sh = S.status.shopify || {available: false, stores: []}, h = '';
    if (!sh.available) h = '<p>Shopify is not available in this deployment.</p>' + badge('Not available');
    else if (!sh.stores.length) h = '<p>' + badge('Not connected') + '</p><p>Connect your store to see its sales and return on ad spend here. You approve order access in Shopify. Only sales figures are read and no products are imported.</p>' + connectForm('') + appLink();
    else h = sh.stores.map(function (st) {
      var mine = S.status.sources.filter(function (s) { return s.kind === 'shopify' && s.external && s.external.shop === st.shop; });
      var label = {ready: 'Connected', approval_required: 'Needs order access', needs_reconnect: 'Reconnect needed', disconnected: 'Disconnected'}[st.state] || st.state;
      var actions = '';
      if (st.state === 'ready') {
        var sync = shopifySyncEntry(st.shop), waiting = sync.busy || (sync.operation && sync.state !== 'complete');
        actions = '<button class="primary" data-sync="' + esc(st.shop) + '"' + (waiting ? ' disabled' : '') + '>' + (mine.length || sync.state === 'complete' ? 'Read new orders' : 'Read orders') + '</button>' +
          '<button class="secondary" data-sync-check="' + esc(st.shop) + '"' + (sync.busy ? ' disabled' : '') + '>Refresh</button>';
        if (sync.operation && (['unknown', 'failed', 'interrupted', 'idle'].indexOf(sync.state) >= 0 || (sync.checked && ['queued', 'running'].indexOf(sync.state) >= 0))) actions += '<button class="secondary" data-sync-retry="' + esc(st.shop) + '"' + (sync.busy ? ' disabled' : '') + '>Try again</button>';
        if (sync.message) actions += '<small>' + esc(sync.message) + '</small>';
      }
      else if (st.state === 'approval_required') actions = '<a class="primary btn" target="_blank" rel="noopener" href="' + esc(st.approval_url) + '">Approve order access in Shopify</a><button class="secondary" data-recheck="1">I have approved, check again</button>';
      else actions = connectForm(st.shop);
      return '<div class="store"><div class="srcline"><div><b>Connected: ' + esc(st.shop) + '</b>' + ranges(mine) + '<small>Money and product ids only. No customer names, emails or addresses are read.' + (st.message ? '<br>' + esc(st.message) : '') + (st.state === 'ready' && !st.all_orders ? '<br>Shopify shows apps only the last 60 days of orders. Refunds on older orders are not visible.' : '') + '</small></div>' + badge(label, st.state === 'ready' ? 'green-badge' : '') + '</div>' + mine.map(sourceLine).join('') + '<div class="source-actions">' + actions + '</div></div>';
    }).join('');
    return '<article class="source-card"><div class="source-title"><span class="provider">S</span><div><h2>Shopify</h2><small>Sales and refunds · one store at a time</small></div></div>' + h + '</article>';
  }
  function googleCard() {
    var g = S.status.google || {available: false}, h = '';
    var mine = S.status.sources.filter(function (s) { return s.kind === 'google_ads'; });
    var ask = '<a href="mailto:hi@activatedigital.ai?subject=Activate%26Measure%20Google%20Ads%20access">Ask us to add you</a>';
    var connect = '<div class="source-actions"><a class="primary btn" target="_top" href="' + M + '/google/start">Connect Google Ads</a></div>';
    var disclosure = '<p>Read your selected account\'s campaign costs, clicks, impressions and Google-reported conversions. We do not change your campaigns. <a href="/privacy#google-user-data" target="_top">How we use Google data</a>.</p>';
    if (!g.available) h = '<p>Google Ads is coming soon. ' + ask + ' for early access. You can upload an ad costs CSV below.</p>' + badge('Coming soon');
    else if (!g.connected) {
      h = '<p>Sign in with Google, then choose the advertising account to measure. Manager accounts help you find it.</p>' + disclosure;
      if (g.oauth_status === 'verified') h += connect;
      else if (g.oauth_status === 'verification_pending') h += '<p>Google verification is pending. ' + ask + ' for early access. Google may show a warning or limit access.</p><details><summary>I have arranged early access</summary>' + connect + '</details>';
      else h += '<p>Google Ads is in test-user mode. ' + ask + ' before connecting, using the Google email that has access to your ad account. Test connections expire after seven days.</p><details><summary>I have been added as a test user</summary>' + connect + '</details>';
    }
    else {
      h = mine.map(sourceLine).join('');
      if (S.accounts) h += '<div class="accounts">' + (S.accounts.length ? S.accounts.map(function (a) {
        return '<div class="srcline"><div><b>' + esc(a.name || a.customer_id) + '</b><small>' + esc(a.customer_id) + (a.currency ? ' · ' + esc(a.currency) : '') + (a.manager ? ' · via manager ' + esc(a.manager) : '') + (a.test_account ? ' · TEST ACCOUNT (serves no ads)' : '') + (a.reason ? '<br>' + esc(a.reason) : '') + '</small></div><button class="secondary" data-gchoose="' + esc(a.customer_id) + '"' + (a.usable ? '' : ' disabled') + '>Use this account</button></div>';
      }).join('') : '<p>This Google login can reach no advertising accounts.</p>') + '</div>';
      h += '<div class="source-actions"><button class="secondary" data-gaccounts="1">' + (S.accounts ? 'Refresh account list' : 'Choose an account') + '</button>' + mine.map(function (s) { return '<button class="primary" data-gsync="' + esc(s.external.customer_id) + '">Read spend: ' + esc(s.external.customer_id) + '</button>'; }).join('') + '<button class="text-button" data-gdisconnect="1">Disconnect</button></div>';
    }
    return '<article class="source-card"><div class="source-title"><span class="provider">G</span><div><h2>Google Ads</h2><small>Advertising costs · one client account</small></div></div>' + h + '</article>';
  }
  function pendingCard(icon, name, type, text) {
    return '<article class="source-card"><div class="source-title"><span class="provider">' + icon + '</span><div><h2>' + name + '</h2><small>' + type + '</small></div></div><p>' + text + '</p><div class="source-actions">' + badge('Pending') + '</div></article>';
  }
  var ZONES = ['Europe/London', 'UTC', 'Europe/Dublin', 'Europe/Paris', 'Europe/Berlin', 'America/New_York', 'America/Los_Angeles', 'Australia/Sydney'];
  function csvCard(kind) {
    var sales = kind === 'sales', p = S.previews[kind], file = S.files[kind];
    var hist = S.status.sources.filter(function (s) { return s.kind === 'csv' && s.family === (sales ? 'sales' : 'ads'); });
    var out = '<article class="source-card csv" data-kind="' + kind + '"><div class="source-title"><span class="provider">↥</span><div><h2>' + (sales ? 'Sales CSV' : 'Ad costs CSV') + '</h2><small>' + (sales ? 'Sales and refunds' : 'Advertising costs') + ' · checked before anything is kept</small></div></div>' +
      '<p>' + (sales ? 'One row per sale or refund and amount basis.' : 'One row per account or campaign per day.') + ' <a href="#" data-template="' + kind + '">Download the template</a>. Its rows are synthetic examples: delete them.</p>' +
      '<div class="csvform"><label>File <input type="file" accept=".csv,text/csv" data-file="' + kind + '"></label>' +
      '<label>Data <select data-field="dataset"><option value="live">Real data</option><option value="synthetic">Synthetic example</option></select></label>' +
      '<label>Dates are in <select data-field="timezone">' + ZONES.map(function (z) { return '<option>' + z + '</option>'; }).join('') + '</select></label>' +
      '<label>Covers from <input type="date" data-field="coverage_start"></label><label>to <input type="date" data-field="coverage_end"></label>' +
      '<label>If dates were imported before <select data-field="mode"><option value="add_or_update">Add and update rows</option><option value="replace_window">Replace every row in these dates</option></select></label></div>' +
      '<div class="source-actions"><button class="secondary" data-preview="' + kind + '">Check file</button>' + (p && p.ok && !p.already_committed ? '<button class="primary" data-commit="' + kind + '">Import ' + p.accepted + ' rows</button>' : '') + '</div>';
    if (p) {
      out += '<div class="preview ' + (p.ok ? 'ok' : 'bad') + '"><b>' + (p.ok ? 'Ready to import' : 'Nothing imported: ' + p.rejected + ' problem' + (p.rejected === 1 ? '' : 's')) + '</b> ' + p.rows_read + ' rows read, ' + p.valid_rows + ' valid' + (p.already_committed ? ' (this exact file is already imported)' : '') +
        (p.coverage ? '<br>Covers ' + esc(p.coverage.start) + ' to ' + esc(p.coverage.end) + (p.currency ? ' · ' + esc(p.currency) : '') : '') +
        (p.errors.length ? '<ul>' + p.errors.map(function (e) { return '<li>' + (e.row ? 'Row ' + e.row + ': ' : '') + esc(e.says) + '</li>'; }).join('') + '</ul>' + (p.errors_truncated ? '<small>More problems exist beyond these.</small>' : '') : '') + '</div>';
    }
    hist.forEach(function (s) {
      out += '<div class="hist"><b>' + esc(s.label) + '</b>' + s.history.map(function (b) { return '<div class="srcline"><small>' + esc(b.filename || 'file') + ' · ' + b.records + ' rows · ' + esc(when(b.committed_at)) + '</small><button class="text-button" data-undo="' + esc(s.source_id) + '|' + esc(b.batch_id) + '">Undo import</button></div>'; }).join('') + sourceLine(s) + '</div>';
    });
    return out + '</article>';
  }
  var APP_STORE = 'https://apps.shopify.com/activatedigital-dpp';
  function renderCards() {
    var grid = $('#source-grid');
    var keep = {};
    $$('#source-grid [data-field]').forEach(function (el) { keep[el.closest('[data-kind]').dataset.kind + '.' + el.dataset.field] = el.value; });
    grid.innerHTML = shopifyCard() + googleCard() + csvCard('sales') + csvCard('ads') +
      pendingCard('W', 'WooCommerce', 'Sales and refunds', 'Your WooCommerce connection stays in Connections. Measurement does not read its orders yet.') +
      pendingCard('∞', 'Meta Ads', 'Advertising costs', 'Not connected yet. Use an ad costs CSV in the meantime.');
    $$('#source-grid [data-field]').forEach(function (el) { var k = el.closest('[data-kind]').dataset.kind + '.' + el.dataset.field; if (keep[k] != null) el.value = keep[k]; });
    $$('#source-grid [data-file]').forEach(function (el) { if (S.files[el.dataset.file]) { var l = document.createElement('small'); l.textContent = S.files[el.dataset.file].name; el.parentNode.appendChild(l); } });
    wireCards();
  }
  function fields(kind) {
    var card = $('#source-grid [data-kind="' + kind + '"]'), out = {kind: kind};
    $$('#source-grid [data-kind="' + kind + '"] [data-field]').forEach(function (el) { out[el.dataset.field] = el.value; });
    return out;
  }
  var previewRequests = {}, previewNotice = null;
  function clearPreview(kind) {
    var pending = previewRequests[kind];
    delete S.previews[kind];
    delete previewRequests[kind];
    if (pending && previewNotice === pending) {
      previewNotice = null; busy(''); setNotice('', false);
    }
  }
  function checkCsv(kind) {
    var file = S.files[kind];
    if (!file) { setNotice('Choose a CSV file first.', false); return; }
    clearPreview(kind);
    var request = {}, options = fields(kind);
    previewRequests[kind] = request;
    previewNotice = request;
    busy('Checking ' + file.name + '…');
    renderCards();
    post('/csv/preview', options, file).then(function (result) {
      if (previewRequests[kind] !== request) return;
      delete previewRequests[kind];
      S.previews[kind] = result;
      renderCards();
      if (previewNotice === request) {
        previewNotice = null; busy('');
        setNotice(result.ok ? 'File checked. Nothing is imported until you confirm.' : 'The file has problems. Nothing was imported.', false);
      }
    }, function (error) {
      if (previewRequests[kind] !== request) return;
      delete previewRequests[kind];
      if (previewNotice === request) {
        previewNotice = null; busy(''); setNotice(error.message, false);
      }
    });
  }
  function wireCards() {
    $$('[data-use]').forEach(function (b) { b.onclick = function () { var sel = selected(); chooseSources(b.dataset.family === 'sales' ? b.dataset.use : sel.sales, b.dataset.family === 'ads' ? b.dataset.use : sel.ads); }; });
    $$('[data-sconnect]').forEach(function (b) { b.onclick = function () { var box = b.parentNode.querySelector('[data-shopname]'), name = box ? box.value.trim() : ''; if (!name) { setNotice('Type the address of your Shopify store first.', false); return; } busy('Opening Shopify…'); post('/shopify/connect', {shop: name}).then(function (r) { (window.top || window).location.href = r.redirect; }, function (e) { busy(''); setNotice(e.message, false); }); }; });
    $$('[data-recheck]').forEach(function (b) { b.onclick = function () { refresh(true); }; });
    $$('[data-sync]').forEach(function (b) { b.onclick = function () { syncShopify(b.dataset.sync); }; });
    $$('[data-sync-check]').forEach(function (b) { b.onclick = function () { checkShopify(b.dataset.syncCheck); }; });
    $$('[data-sync-retry]').forEach(function (b) { b.onclick = function () { syncShopify(b.dataset.syncRetry, true); }; });
    $$('[data-gaccounts]').forEach(function (b) { b.onclick = function () { busy('Asking Google for your accounts…'); post('/google/accounts').then(function (r) { S.accounts = r.accounts; busy(''); render(); setNotice('Choose the advertising account to measure.', false); }, function (e) { busy(''); setNotice(e.message, false); }); }; });
    $$('[data-gchoose]').forEach(function (b) { b.onclick = function () { busy('Checking that account…'); post('/google/choose', {customer_id: b.dataset.gchoose}).then(function () { busy(''); S.accounts = null; return refresh(true); }, function (e) { busy(''); setNotice(e.message, false); }); }; });
    $$('[data-gsync]').forEach(function (b) { b.onclick = function () { busy('Reading advertising spend…'); post('/google/sync', {customer_id: b.dataset.gsync}).then(function (r) { busy(''); S.flash = 'Read ' + r.rows + ' campaign days from Google Ads.'; return refresh(true); }, function (e) { busy(''); load().then(render); setNotice(e.message, false); }); }; });
    $$('[data-gdisconnect]').forEach(function (b) { b.onclick = function () { post('/google/disconnect').then(function () { S.accounts = null; return refresh(true); }, function (e) { setNotice(e.message, false); }); }; });
    $$('[data-template]').forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); get('/template?kind=' + a.dataset.template, 'blob').then(function (blob) { AM.save(blob, 'activate-measurement-' + a.dataset.template + '-template.csv'); }, function (e) { setNotice(e.message, false); }); }; });
    $$('[data-file]').forEach(function (el) { el.onchange = function () { S.files[el.dataset.file] = el.files[0] || null; clearPreview(el.dataset.file); renderCards(); }; });
    $$('#source-grid [data-field]').forEach(function (el) { el.onchange = function () { clearPreview(el.closest('[data-kind]').dataset.kind); renderCards(); }; });
    $$('[data-preview]').forEach(function (b) { b.onclick = function () { checkCsv(b.dataset.preview); }; });
    $$('[data-commit]').forEach(function (b) { b.onclick = function () { var k = b.dataset.commit, f = S.files[k], p = S.previews[k]; busy('Importing…'); post('/csv/commit', Object.assign(fields(k), {expect_sha256: p.file_sha256}), f).then(function (r) { delete S.previews[k]; S.files[k] = null; S.flash = 'Imported ' + r.records + ' rows' + (r.already_committed ? ' (already imported)' : '') + '. Choose it above to include it.'; busy(''); return refresh(true); }, function (e) { busy(''); setNotice(e.message, false); }); }; });
    $$('[data-undo]').forEach(function (b) { b.onclick = function () { var parts = b.dataset.undo.split('|'); post('/csv/reverse', {source_id: parts[0], batch_id: parts[1], reason: 'Undone by the merchant'}).then(function () { S.run = null; return refresh(); }, function (e) { setNotice(e.message, false); }); }; });
  }
  
  
  var shopifySyncs = {};
  function shopifySyncKey(shop) {
    var user = authority() && authority().user;
    return user && user.uid ? 'ad-measure-sync:' + ROOT + ':' + encodeURIComponent(user.uid) + ':' + encodeURIComponent(shop) : '';
  }
  function shopifySyncEntry(shop) {
    var key = shopifySyncKey(shop);
    if (!shopifySyncs[key]) {
      var operation = '';
      try { operation = key && sessionStorage.getItem(key) || ''; } catch (e) {}
      if (!/^[a-f0-9]{24,64}$/.test(operation)) operation = '';
      shopifySyncs[key] = {operation: operation, state: operation ? 'unknown' : 'idle', busy: false, result: null, message: ''};
    }
    return shopifySyncs[key];
  }
  function saveShopifyIdentity(key, operation) {
    if (!key) throw new Error('Sign in to your Workspace to use Activate&Measure.');
    sessionStorage.setItem(key, operation);
    if (sessionStorage.getItem(key) !== operation) throw new Error('That did not work (0). Nothing was changed.');
  }
  function newShopifyIdentity() {
    var bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    return Array.prototype.map.call(bytes, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function shopifySyncMessage(shop, result) {
    if (result.state === 'complete' && result.done) return result.orders_read ? 'Read ' + result.orders_read + ' orders. Choose the store above to include it.' : 'Shopify has no orders for ' + shop + ' in the last 60 days, so nothing is included yet. Place an order or try again later.';
    if (result.state === 'failed' || result.state === 'interrupted') return result.message || 'Try again';
    if (result.state === 'queued' || result.state === 'running') return 'Reading orders from Shopify…';
    return '';
  }
  function showShopifyResult(shop, key, held, result) {
    held.busy = false;
    if (shopifySyncKey(shop) !== key) return;
    if (result.operation) {
      if (!/^[a-f0-9]{24,64}$/.test(result.operation)) throw new Error('That did not work (0). Nothing was changed.');
      saveShopifyIdentity(key, result.operation);
      held.operation = result.operation;
    }
    held.state = result.state || 'unknown'; held.result = result; held.busy = false;
    held.message = shopifySyncMessage(shop, result);
    busy(''); renderCards(); setNotice(held.message, false);
    
    
    if (result.state === 'complete' && result.done) { S.flash = held.message; return refresh(true); }
  }
  function shopifySyncFailed(shop, key, held, error) {
    held.busy = false;
    if (shopifySyncKey(shop) !== key) return;
    held.message = error.message;
    busy(''); renderCards(); setNotice(held.message, false);
  }
  function syncShopify(shop, retry) {
    var key = shopifySyncKey(shop), held = shopifySyncEntry(shop);
    if (held.busy || (!retry && held.operation && held.state !== 'complete')) return;
    var operation, resume = retry && (held.state === 'failed' || held.state === 'interrupted' || held.state === 'queued' || held.state === 'running');
    try {
      operation = retry ? held.operation : newShopifyIdentity();
      if (!operation) return;
      saveShopifyIdentity(key, operation); 
    } catch (e) {
      return shopifySyncFailed(shop, key, held, new Error(key ? 'That did not work (0). Nothing was changed.' : 'Sign in to your Workspace to use Activate&Measure.'));
    }
    held.operation = operation; held.state = 'unknown'; held.result = null; held.busy = true; held.checked = false;
    held.message = 'Reading orders from Shopify…'; busy(held.message); renderCards();
    var fields = {shop: shop, operation: operation};
    if (resume) fields.resume = '1';
    return post('/shopify/sync', fields).then(function (result) {
      return showShopifyResult(shop, key, held, result);
    }).catch(function (error) { shopifySyncFailed(shop, key, held, error); });
  }
  function checkShopify(shop) {
    var key = shopifySyncKey(shop), held = shopifySyncEntry(shop);
    if (held.busy) return;
    if (held.result && held.state === 'complete' && held.result.done) { setNotice(held.message, false); return; }
    held.busy = true; held.checked = true; renderCards();
    return get('/shopify/sync?shop=' + encodeURIComponent(shop) + (held.operation ? '&operation=' + encodeURIComponent(held.operation) : '')).then(function (result) {
      return showShopifyResult(shop, key, held, result);
    }).catch(function (error) { shopifySyncFailed(shop, key, held, error); });
  }

   
  var COSTS = [['product_cost', 'Product cost'], ['fulfilment_cost', 'Fulfilment cost'], ['payment_fees', 'Payment fees']];
  function renderCosts() {
    var r = range(), cur = currency() || 'GBP', held = {};
    (S.status.costs || []).forEach(function (c) { if (c.period_start === r[0] && c.period_end === r[1] && (c.dataset || 'live') === S.mode) held[c.name] = c.withdrawn ? null : c; });
    $('#costs-form').innerHTML = '<p>Period ' + esc(r[0] || '?') + ' to ' + esc(r[1] || '?') + ' · ' + esc(cur) + '. These figures cover exactly this period.</p>' + COSTS.map(function (c) { var h = held[c[0]]; return '<label>' + c[1] + ' <input type="text" inputmode="decimal" data-cost="' + c[0] + '" value="' + esc(h ? h.amount : '') + '" placeholder="not provided"></label>'; }).join('') + '<button class="primary" type="submit">Save costs for this period</button>';
    $('#costs-form').onsubmit = function (ev) {
      ev.preventDefault();
      var jobs = $$('#costs-form [data-cost]').filter(function (el) { return el.value.trim() !== ''; }).map(function (el) { return post('/costs', {name: el.dataset.cost, amount: el.value.trim(), currency: cur, period_start: r[0], period_end: r[1], dataset: S.mode}); });
      if (!jobs.length) { setNotice('Enter at least one cost to save.', false); return; }
      Promise.all(jobs).then(function () { S.flash = 'Costs saved for ' + r[0] + ' to ' + r[1] + '. Calculate to use them.'; return refresh(true); }, function (e) { setNotice(e.message, false); });
    };
  }

   
  function metric(run, name) { return run && run.result.metrics[name]; }
  function renderOverview() {
    var run = S.run, cur = currency();
    var net = metric(run, 'net_sales_ex_tax'), cont = metric(run, 'contribution_after_ads'), ad = run && run.result.inputs.ad_spend;
    $('#sales').textContent = net ? show(net, cur) : '—';
    $('#spend').textContent = ad ? (ad.value == null ? '—' : money(ad.value, cur)) : '—';
    $('#contribution').textContent = cont ? show(cont, cur) : '—';
    var labels = run ? labelsOf(run) : {};
    $('#sales-note').textContent = net && net.value == null ? reasons(net, labels)[0] || 'Unavailable' : 'Excludes tax · after refunds';
    $('#spend-note').textContent = ad && ad.value == null ? reasons(ad, labels)[0] || 'Unavailable' : 'Selected ad account only';
    $('#contribution-note').textContent = cont && cont.value == null ? reasons(cont, labels)[0] || 'Unavailable' : 'After product, fulfilment and payment costs';
    $('#flow-sales').textContent = net ? show(net, cur) : '—';
    $('#flow-profit').textContent = cont ? show(cont, cur) : '—';
    $('#flow-cost').textContent = net && net.value != null && cont && cont.value != null ? money(String(Number(net.value) - Number(cont.value)), cur) : '—';
    $('#run-line').textContent = run ? 'Saved ' + when(run.created_at) + ' for ' + run.period.start + ' to ' + run.period.end + ' · ' + DATA_LABEL[run.dataset] + ' · specification ' + run.specification.version : 'No calculation has been saved for this period yet.';
    var sel = selected(), r = range();
    var inputs = run ? run.result.inputs : {};
    function ok(names) { return run && names.every(function (n) { return inputs[n] && inputs[n].status === 'available'; }); }
    var checks = [
      ['sales', !!sel.sales, run ? ok(['net_sales_ex_tax_gross']) || ok(['received']) : !!sel.sales, sel.sales ? 'Source chosen' : 'Choose a store or upload a sales CSV'],
      ['ads', !!sel.ads, ok(['ad_spend']), sel.ads ? (run ? 'Spend covers the period' : 'Source chosen') : 'Choose an ad account or upload a cost CSV'],
      ['costs', true, ok(['product_cost', 'fulfilment_cost', 'payment_fees']), run ? 'All three costs entered' : 'Required for contribution calculations']];
    var done = 0;
    checks.forEach(function (c) { var good = run ? c[2] : (c[0] === 'costs' ? false : c[1]); if (good) done++; $('#check-' + c[0]).textContent = good ? '✓' : '○'; $('#check-' + c[0] + '-note').textContent = c[3]; });
    $('#coverage').textContent = done + ' / 3';
    $('#inputs-used').innerHTML = run ? Object.keys(run.evidence.sources).map(function (id) { var s = run.evidence.sources[id]; return '<p><b>' + esc(s.label) + '</b> · ' + s.records_in_period + ' records in the period · covers ' + esc(s.coverage.map(function (c) { return c.start + ' to ' + c.end; }).join(', ') || 'nothing') + ' · ' + esc(s.currency) + ', dates in ' + esc(s.timezone) + '</p>'; }).join('') + (run.evidence.notes || []).map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') : 'Calculate a period to see its sources.';
    $('#calculate').disabled = !(sel.sales || sel.ads) || !!S.busy;
    $('#calculate').title = (sel.sales || sel.ads) ? '' : 'Choose a source in Inputs first';
  }
  function renderResults() {
    var run = S.run, rows = $('#result-rows');
    if (!run) { rows.innerHTML = '<tr><td colspan="3">No saved run for this data type yet. Choose sources in Inputs, then calculate.</td></tr>'; $('#result-badge').textContent = 'Awaiting a run'; $('#evidence').textContent = 'Calculate a period to record its evidence.'; renderRuns(); return; }
    var cur = run.inputs.context.currency, labels = labelsOf(run), res = run.result;
    function row(label, m, meaning) { return '<tr><td>' + esc(label) + '</td><td>' + esc(show(m, cur)) + '</td><td>' + esc(meaning) + (m.status === 'unavailable' ? '<br><b>Unavailable:</b> ' + esc(reasons(m, labels).join('; ')) : '') + '</td></tr>'; }
    rows.innerHTML = Object.keys(res.metrics).map(function (k) { var m = res.metrics[k]; return row(m.label, m, m.definition); }).join('') +
      '<tr><td colspan="3"><b>Inputs behind these figures</b></td></tr>' + Object.keys(res.inputs).map(function (k) { var m = res.inputs[k]; return row(m.label, {value: m.value, unit: 'currency', status: m.status, reasons: m.reasons}, ''); }).join('') +
      '<tr><td>Incremental marketing ROI</td><td>Not estimated</td><td>Requires a completed, reviewed Meridian run. None has been run.</td></tr>';
    $('#result-badge').textContent = DATA_LABEL[run.dataset] + ' · ' + run.period.start + ' to ' + run.period.end;
    $('#evidence').innerHTML = '<table class="kv"><tbody>' + [
      ['Run', run.run_id], ['Saved', when(run.created_at)], ['Data', DATA_LABEL[run.dataset]], ['Period', run.period.start + ' to ' + run.period.end + ' (' + run.inputs.context.timezone + ')'],
      ['Currency', cur], ['Specification', run.specification.version + ' · sha256 ' + run.specification.sha256], ['Input hash', res.input_sha256], ['Evidence hash', run.evidence_sha256], ['Engine', 'v' + res.engine_version + ' · commit ' + run.application_commit],
      ['Meridian', res.meridian.note]].map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>' +
      Object.keys(run.evidence.sources).map(function (id) { var s = run.evidence.sources[id]; return '<p>Source: ' + esc(s.label) + ' · ' + s.records_in_period + ' records in the period · covers ' + esc(s.coverage.map(function (c) { return c.start + ' to ' + c.end; }).join(', ') || 'nothing') + (s.reported ? ' · the platform reports ' + esc(s.reported.platform_conversions) + ' conversions, which are its own claim and are not added to sales' : '') + '</p>'; }).join('');
    renderRuns();
  }
  function renderRuns() {
    var list = S.status.runs.filter(function (r) { return r.dataset === S.mode; });
    $('#runs').innerHTML = list.length ? '<table><tbody>' + list.map(function (r) { return '<tr><td>' + esc(when(r.created_at)) + '</td><td>' + esc(r.period.start + ' to ' + r.period.end) + '</td><td>' + esc(r.available + ' of ' + r.metrics + ' measures available') + '</td><td><button class="text-button" data-open="' + esc(r.run_id) + '">Open</button></td></tr>'; }).join('') + '</tbody></table>' : 'None yet.';
    $$('[data-open]').forEach(function (b) { b.onclick = function () { get('/run?id=' + encodeURIComponent(b.dataset.open)).then(function (run) { S.run = run; render(); tab('results'); }, function (e) { setNotice(e.message, false); }); }; });
  }

   
  function renderNotice() {
    if (S.busy) return;
    var sel = selected(), by = {};
    S.status.sources.forEach(function (s) { by[s.source_id] = s; });
    if (S.flash) { setNotice(S.flash, S.mode === 'synthetic'); S.flash = ''; return; }
    if (S.mode === 'synthetic') setNotice('SAMPLE DATA · Invented clothing-store figures for exploring the screens. They are not about your business and never mix with real data.', true);
    else if (S.mode === 'provider_test') setNotice('TEST DATA · Orders a store marks as test orders and Google test accounts. Not real trading.' + (sel.sales || sel.ads ? '' : ' Choose a source in Inputs.'), false);
    else if (!sel.sales && !sel.ads) setNotice('Your measurement workspace is ready to connect. Nothing is counted until a source is selected.', false);
    else setNotice('LIVE DATA · ' + [sel.sales && by[sel.sales] && by[sel.sales].label, sel.ads && by[sel.ads] && by[sel.ads].label].filter(Boolean).join(' · '), false);
  }
  function renderPeriod() {
    var p = $('#period'); p.innerHTML = presets().map(function (x) { return '<option value="' + x[0] + '"' + (S.preset === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('');
    $('#custom').hidden = S.preset !== 'custom';
    $('#dataset').hidden = !S.status.sources.some(function (s) { return s.dataset === 'provider_test'; }) || S.mode === 'synthetic';
    $('#dataset').value = S.mode === 'synthetic' ? 'live' : S.mode;
    $('#currency').textContent = currency() || '—';
    $('#mode').textContent = S.mode === 'synthetic' ? 'Exit sample data' : 'Test with sample data';
  }
   
  function renderChannels() {
    var st = S.status, sh = st.shopify || {available: false, stores: []}, g = st.google || {available: false};
    var shopify = !sh.available ? ['Not available', ''] : (sh.stores || []).some(function (x) { return x.state === 'ready'; }) ? ['Connected', 'green-badge'] : (sh.stores || []).length ? ['Needs attention', ''] : ['Connect', ''];
    var google = !g.available ? ['Coming soon', ''] : g.connected ? ['Connected', 'green-badge'] : ['Connect', ''];
    var rows = [['Shopify', 'Sales and refunds', shopify], ['Google Ads', 'Advertising costs', google], ['Marketplaces and other ad spend', 'Sales or ad costs by file', ['Upload a CSV', '']]];
    $('#channels').innerHTML = rows.map(function (r) { return '<button type="button" class="channel" data-channel><span><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span>' + badge(r[2][0], r[2][1]) + '</button>'; }).join('');
    $$('#channels [data-channel]').forEach(function (b) { b.onclick = function () { tab('sources'); window.scrollTo(0, 0); }; });
  }
  function render() {
    if (!S.status) return;
    renderPeriod(); renderNotice(); renderPickers(); renderCards(); renderCosts(); renderOverview(); renderResults();
    renderChannels();
    $('#onboarding').hidden = S.status.sources.length > 0 || S.mode === 'synthetic';
  }
  function tab(name) {
    if (['overview', 'sources', 'model', 'results'].indexOf(name) < 0) name = 'overview';
    $$('.page').forEach(function (e) { e.hidden = e.id !== name; });
    $$('[data-tab]').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === name); });
    if (name === 'model' && !S.yaml) get('/specification', true).then(function (t) { S.yaml = t; $('#yaml').textContent = t; }, function (e) { $('#yaml').textContent = e.message; });
  }

   
  (function () {
    var wrap = $('.roi-wrap'), btn = $('#roi'), pop = $('#roi-pop'), pinned = false;
    if (!wrap) return;
    function show(on) { pop.hidden = !on; btn.setAttribute('aria-expanded', on ? 'true' : 'false'); if (!on) pinned = false; }
    wrap.addEventListener('mouseenter', function () { show(true); });
    wrap.addEventListener('mouseleave', function () { if (!pinned) show(false); });
    btn.addEventListener('focus', function () { show(true); });
    btn.addEventListener('click', function () { if (pop.hidden || !pinned) { show(true); pinned = true; } else show(false); });
    wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) show(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { show(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) show(false); });
    $('#roi-model').addEventListener('click', function (e) { e.preventDefault(); show(false); tab('model'); });
  })();
  AM.tab = tab;
  AM.save = function (blob, name) { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); };
  AM.get = get; AM.post = post; AM.setNotice = setNotice;

  function calculate() {
    var r = range();
    if (!r[0] || !r[1]) { setNotice('Choose the dates first.', false); return; }
    busy('Calculating on the server…');
    post('/run', {dataset: S.mode, period_start: r[0], period_end: r[1]}).then(function (run) { S.run = run; busy(''); return load().then(function () { S.flash = 'Saved run for ' + r[0] + ' to ' + r[1] + '.'; render(); }); }, function (e) { busy(''); setNotice(e.message, false); });
  }
  document.addEventListener('click', function (ev) { var b = ev.target.closest && ev.target.closest('[data-tab]'); if (b) tab(b.dataset.tab); });
  $('#calculate').onclick = calculate;
  $('#period').onchange = function () { S.preset = this.value; if (S.preset === 'custom') { var r = rangeFor('last_month'); $('#from').value = $('#from').value || r[0]; $('#to').value = $('#to').value || r[1]; } S.run = null; render(); };
  ['#from', '#to'].forEach(function (id) { $(id).onchange = function () { S.run = null; render(); }; });
  $('#dataset').onchange = function () { S.mode = this.value; S.run = null; S.preset = 'last_month'; refresh(); };
  $('#mode').onclick = function () {
    if (S.mode === 'synthetic') { S.mode = 'live'; S.preset = 'last_month'; S.run = null; refresh(); return; }
    busy('Preparing the sample…');
    post('/sample').then(function () { S.mode = 'synthetic'; S.preset = 'q3'; S.run = null; busy(''); return refresh(); }, function (e) { busy(''); setNotice(e.message, false); });
  };
  $('#reproduce').onclick = function () { if (!S.run) return; post('/reproduce', {id: S.run.run_id}).then(function (r) { setNotice(r.reproduced ? 'Reproduced exactly from the recorded evidence: same inputs, same specification, same figures.' : 'This run could NOT be reproduced from its recorded evidence. Do not rely on it.', false); }, function (e) { setNotice(e.message, false); }); };
  $('#download').onclick = function () { get('/specification', 'blob').then(function (b) { AM.save(b, 'activate-measurement.yaml'); }, function (e) { setNotice(e.message, false); }); };

  var step = new URLSearchParams(location.search).get('step');
  var googleResult = new URLSearchParams(location.search).get('google');
  var googleReturned = googleResult === 'connected' || googleResult === 'refused';
  tab(step === 'shopify' || googleReturned ? 'sources' : location.hash.slice(1));
  refresh().then(function () {
    if (!S.status) return;  
    if (googleReturned) {
      if (googleResult === 'connected' && (S.status.google || {}).connected) {
        post('/google/accounts').then(function (r) { S.accounts = r.accounts; S.flash = 'Google Ads connected. Choose the account to measure.'; render(); }, function (e) { setNotice(e.message, false); });
      } else setNotice('Google Ads was not connected. If you have not been added for early access, ask us to add you at hi@activatedigital.ai. Otherwise try Connect Google Ads again and review the permissions.', false);
    }
    if (step === 'shopify') { var box = $('[data-shopname]'), card = box || $('#source-grid .source-card'); if (card && card.scrollIntoView) card.scrollIntoView({block: 'center'}); if (box) box.focus(); }
  });
})();
