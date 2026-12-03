 
(function () {
  'use strict';

   
  function syncExpanded(open) {
    var cs = document.querySelectorAll('[aria-controls="ad-consent"]');
    for (var i = 0; i < cs.length; i++) {
      cs[i].setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  var A = window.adAnalytics;
  if (!A || !A.setConsent) { return; }

  var PRIVACY = '/privacypolicy#cookies';
  var panel, first, opener;

  
  if (!document.querySelector('link[href^="/assets/consent.css?v=3af98acf"]')) {
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/assets/consent.css?v=3af98acf';
    (document.head || document.documentElement).appendChild(css);
  }

  function decided() { return A.state().recorded; }

  function close(returnFocus) {
    if (!panel) { return; }
    panel.hidden = true;
    document.body.classList.remove('ad-consent-open');
    document.body.style.removeProperty('--ad-consent-clearance');
    syncExpanded(false);
    if (returnFocus && opener) { try { opener.focus(); } catch (e) {} }
    opener = null;
  }

  function choose(ok) {
    A.setConsent(ok);
     
    try { A.track('consent_decision', { decision: ok ? 'granted' : 'denied', surface: surface }); }
    catch (e) {}
    close(true);
    sync();
  }

  function build() {
     
    var have = document.getElementById('ad-consent');
    if (have) {
      panel = have;
      first = panel.querySelector('.ad-ck-no');
      first.addEventListener('click', function () { choose(false); });
      panel.querySelector('.ad-ck-yes').addEventListener('click', function () { choose(true); });
      if (decided()) { panel.hidden = true; document.body.classList.remove('ad-consent-open'); }
      syncExpanded(false);
      watch();
      return;
    }
    panel = document.createElement('section');
    panel.className = 'ad-ck';
    panel.id = 'ad-consent';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-labelledby', 'ad-ck-h');
    panel.setAttribute('aria-describedby', 'ad-ck-p');
    panel.hidden = true;
    syncExpanded(false);

    var h = document.createElement('p');
    h.className = 'ad-ck-h'; h.id = 'ad-ck-h';
    h.appendChild(document.createTextNode('Analytics and advertising cookies'));

    var p = document.createElement('p');
    p.className = 'ad-ck-p'; p.id = 'ad-ck-p';
    p.appendChild(document.createTextNode(
      'We use analytics to understand how people use ActivateDigital and improve the site. ' +
      'If you accept, Google may also use this data to measure and personalise advertising.'));

    var row = document.createElement('div');
    row.className = 'ad-ck-r';

    var no = document.createElement('button');
    no.type = 'button'; no.className = 'ad-ck-b ad-ck-no';
    no.appendChild(document.createTextNode('Reject'));
    no.addEventListener('click', function () { choose(false); });

    var yes = document.createElement('button');
    yes.type = 'button'; yes.className = 'ad-ck-b ad-ck-yes';
    yes.appendChild(document.createTextNode('Accept'));
    yes.addEventListener('click', function () { choose(true); });

    var pv = document.createElement('a');
    pv.className = 'ad-ck-pv'; pv.href = PRIVACY;
    pv.target = '_blank'; pv.rel = 'noopener';
    pv.appendChild(document.createTextNode('Privacy'));

    row.appendChild(no); row.appendChild(yes); row.appendChild(pv);
    panel.appendChild(h); panel.appendChild(p); panel.appendChild(row);
    first = no;
    document.body.appendChild(panel);
    watch();
  }

  function watch() {
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        if (!panel.hidden) {
          document.body.style.setProperty('--ad-consent-clearance', panel.getBoundingClientRect().height + 'px');
        }
      }).observe(panel);
    }
    window.addEventListener('resize', function () {
      if (!panel.hidden) {
        document.body.style.setProperty('--ad-consent-clearance', panel.getBoundingClientRect().height + 'px');
      }
    }, { passive: true });
  }

   
   
  var surface = 'first_visit';

  function open(fromControl) {
    surface = fromControl ? 'footer' : 'first_visit';
    if (!panel) { build(); }
    panel.hidden = false;
    document.body.classList.add('ad-consent-open');
    requestAnimationFrame(function () {
      document.body.style.setProperty('--ad-consent-clearance', panel.getBoundingClientRect().height + 'px');
    });
    syncExpanded(true);
    if (fromControl) {
      opener = fromControl;
      try { first.focus(); } catch (e) {}
    }
  }

   
  function label() {
    var s = A.state();
    return s.recorded ? (s.consent === 'granted' ? 'Cookie settings, analytics on'
                                                 : 'Cookie settings, analytics off')
                      : 'Cookie settings';
  }
  function sync() {
    [].forEach.call(document.querySelectorAll('.ad-ck-link'), function (b) {
      b.textContent = label();
    });
  }
  function footer() {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ad-ck-link';
    b.setAttribute('aria-haspopup', 'dialog');
    b.setAttribute('aria-controls', 'ad-consent');
     
    b.setAttribute('aria-expanded', 'false');
    b.textContent = label();
    b.addEventListener('click', function () { open(b); });

    var commercial = document.querySelector('.sg-foot-in');
    if (commercial) {
      var sep = document.createElement('span');
      sep.className = 'sep'; sep.setAttribute('aria-hidden', 'true');
      commercial.appendChild(sep); commercial.appendChild(b);
      return;
    }
     
    var k = document.querySelector('.kx-foot-in') || document.querySelector('.k-ft-in');
    if (k) {
      var row = k.querySelector('.k-ft-ck');
      if (!row) { row = document.createElement('p'); row.className = 'k-ft-ck'; k.appendChild(row); }
      row.appendChild(b);
      return;
    }
    var any = document.querySelector('footer');
    if (any) { any.appendChild(b); }
  }

  function start() {
    build();
    footer();
    if (!decided()) { open(null); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else { start(); }
})();
