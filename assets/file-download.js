(function () {
  'use strict';
  var form = document.querySelector('[data-partner-code]');
  if (!form) { return; }
  var err = document.querySelector('.nf-code-err'), go = form.querySelector('button');
  var slug = location.pathname.split('/').filter(Boolean)[1] || '';
  var HUB = '/hub/battery-feasibility';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id) { return document.getElementById(id); }
  function say(t) { err.textContent = t; err.hidden = !t; }
  function save(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
  }
  function size(n) { return n < 1e6 ? Math.max(1, Math.round(n / 1000)) + '\u00a0KB' : (n / 1e6).toFixed(1) + '\u00a0MB'; }
  function when(iso) {
    var d = new Date(iso + 'T12:00:00Z');
    return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  fetch('/api/files/' + encodeURIComponent(slug) + '/info', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (f) {
      if (!f) { throw new Error('File details unavailable'); }
      $('fd-status').hidden = true;
      if (f.download === '/api/files/' + encodeURIComponent(slug) + '/download') {
        $('fd-shared-title').textContent = f.title;
        $('fd-download').href = f.download;
        $('fd-shared').hidden = false;
        $('fd-next').hidden = true;
      } else {
        $('fd-ready').hidden = false;
      }
      $('fd-by').textContent = 'Shared with you by ' + f.shared_by;
      $('fd-title').textContent = f.title;
      Array.prototype.forEach.call(document.querySelectorAll('[data-title]'), function (t) { t.textContent = f.title; });
      $('fd-file').textContent = f.name + ' · ' + size(f.size) + ' · Shared ' + when(f.shared);
      $('fd-inside').textContent = 'Inside: ' + f.inside;
      $('fd-notice').textContent = f.notice;
      $('fd-doc').hidden = false;
      document.title = f.title + ' | ActivateDigital.ai';
    }).catch(function () {
      $('fd-status').textContent = 'Could not load this file. Refresh the page to try again.';
      $('fd-status').hidden = false;
    });
  function enter(code) { location.assign(HUB + '#' + code); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = (form.elements.code.value || '').replace(/\s+/g, '').toUpperCase();
    if (!/^AD-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { say('That does not look like a partner code. They read AD-XXXX-XXXX.'); return; }
    say(''); go.disabled = true;
    fetch('/api/files/' + encodeURIComponent(slug), {
      method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: code })
    }).then(function (r) {
      if (r.status === 403) { throw new Error('We do not recognise that code. Check it and try again.'); }
      if (r.status === 429) { throw new Error('Too many tries. Please wait a minute and try again.'); }
      if (!r.ok) { throw new Error('Something went wrong. Please try again in a moment.'); }
      var m = /filename="([^"]+)"/.exec(r.headers.get('Content-Disposition') || '');
      return r.blob().then(function (b) { save(b, m ? m[1] : 'download.zip'); });
    }).then(function () {
      form.elements.code.value = '';
      $('fd-ready').hidden = true; $('fd-done').hidden = false;
      $('fd-go').addEventListener('click', function (e2) { e2.preventDefault(); enter(code); });
      setTimeout(function () { enter(code); }, 4000);
    }).catch(function (x) {
      say(x.message || 'Could not reach the server. Check your connection and try again.');
      go.disabled = false;
    });
  });
}());
