(function () {
  'use strict';
  document.querySelectorAll('[data-partner-code]').forEach(function (form) {
  var err = form.parentNode.querySelector('.nf-code-err');
  var HUBS = ['battery-feasibility', 'textile-readiness'];
  function say(t) { err.textContent = t; err.hidden = !t; }
  function sha(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }
  function owns(slug, code) {
    return fetch('/hub/' + slug + '.html', { credentials: 'omit' }).then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (page) {
        var m = /data-salt="([^"]+)"/.exec(page);
        if (!m) { return false; }
        return sha(m[1] + code).then(function (h) {
          return fetch('/hub/' + slug + '/' + h.slice(0, 32) + '/manifest.json', { credentials: 'omit' })
            .then(function (r) { return r.ok; });
        });
      }).catch(function () { return false; });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = (form.elements.code.value || '').replace(/\s+/g, '').toUpperCase();
    if (!/^AD-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { say('That does not look like a partner code. They read AD-XXXX-XXXX.'); return; }
    say('');
    owns(HUBS[0], code).then(function (a) { return a ? HUBS[0] : owns(HUBS[1], code).then(function (b) { return b ? HUBS[1] : ''; }); })
      .then(function (slug) {
        if (!slug) { say('We do not recognise that code. No code? Request access below.'); return; }
        location.assign((form.getAttribute('data-partner-destination') || '/hub/' + slug) + '#' + code);
      });
  });
  });
}());
