 
(function () {
  'use strict';

   
  var toolsReady = null;
  function loadTools() {
    if (toolsReady) { return toolsReady; }
    toolsReady = new Promise(function (res, rej) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = '/assets/tools.css?v=fa742e78';
      (document.head || document.documentElement).appendChild(css);
      var js = document.createElement('script');
      js.src = '/assets/tools.js?v=77ee2772';
      js.onload = function () { window.ADTools ? res(window.ADTools) : rej(new Error('tools absent')); };
      js.onerror = function () { rej(new Error('tools failed to load')); };
      (document.head || document.documentElement).appendChild(js);
    });
    return toolsReady;
  }
  document.addEventListener('click', function (e) {
    var b = (e.target && e.target.closest) ? e.target.closest('[data-tool]') : null;
    if (!b) { return; }
     
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) { return; }
    e.preventDefault();
    var id = b.getAttribute('data-tool');
    [].forEach.call(document.querySelectorAll('details.sig-res'), function (d) { d.open = false; });
    try { if (window.adAnalytics) { window.adAnalytics.track('tools_dropdown_opened', { tool: id }); } }
    catch (x) {   }
    b.disabled = true;
    loadTools().then(function (T) { b.disabled = false; T.open(id); },
                     function () {
                       b.disabled = false;
                       
                       
                       var href = b.getAttribute('href') || '';
                       if (/^\/[a-z0-9\/_-]+(?:[?#][^\s]*)?$/i.test(href) &&
                           href.indexOf('//') !== 0) { window.location.assign(href); }
                     });
  });

   
  var res = [].slice.call(document.querySelectorAll('[data-ad-res]'));
  if (res.length) {
    var closeAll = function (returnFocus, except) {
      res.forEach(function (d) {
        if (d === except || !d.open) { return; }
        d.open = false;
        if (returnFocus) { var s = d.querySelector('summary'); if (s) { s.focus(); } }
      });
    };
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') { closeAll(true); }
    });
    document.addEventListener('click', function (e) {
      res.forEach(function (d) { if (d.open && !d.contains(e.target)) { d.open = false; } });
    });
    res.forEach(function (d) {
      var s = d.querySelector('summary');
      d.addEventListener('toggle', function () {
        if (s) { s.setAttribute('aria-expanded', d.open ? 'true' : 'false'); }
        if (d.open) { closeAll(false, d); }
      });
      if (s) { s.setAttribute('aria-expanded', d.open ? 'true' : 'false'); }
    });
  }

   
  var b = document.getElementById('sigBurger'),
      d = document.getElementById('sigDrawer'),
      s = document.getElementById('sigScrim'),
      x = document.getElementById('sigDrawerX');
  if (b && d && s) {
    if (d.parentNode !== document.body) { document.body.appendChild(d); }
    if (s.parentNode !== document.body) { document.body.appendChild(s); }
    var lastDrawerFocus = null;
    var inerted = [];
    var focusable = function () {
      return [].slice.call(d.querySelectorAll(
        'a[href],button:not([disabled]),summary,[tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    };
    var setBackgroundInert = function (on) {
      if (on) {
        inerted = [];
        [].forEach.call(document.body.children, function (el) {
          if (el === d || el === s || el.inert) { return; }
          inerted.push(el); el.inert = true;
        });
      } else {
        inerted.forEach(function (el) { el.inert = false; });
        inerted = [];
      }
    };
    d.inert = true;
    var open = function () {
      lastDrawerFocus = document.activeElement;
      d.classList.add('open'); s.hidden = false;
      requestAnimationFrame(function () { s.classList.add('show'); });
      b.setAttribute('aria-expanded', 'true'); d.setAttribute('aria-hidden', 'false');
      d.inert = false; setBackgroundInert(true);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () {
        var first = x || focusable()[0]; if (first) { first.focus(); }
      });
    };
    var close = function () {
      d.classList.remove('open'); s.classList.remove('show');
      b.setAttribute('aria-expanded', 'false'); d.setAttribute('aria-hidden', 'true');
      d.inert = true; setBackgroundInert(false);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.setTimeout(function () { if (!d.classList.contains('open')) { s.hidden = true; } }, 260);
      var back = lastDrawerFocus && document.contains(lastDrawerFocus) ? lastDrawerFocus : b;
      lastDrawerFocus = null;
      if (back) { back.focus(); }
    };
    b.addEventListener('click', open);
    s.addEventListener('click', close);
    if (x) { x.addEventListener('click', close); }
    document.addEventListener('keydown', function (e) {
      if (!d.classList.contains('open')) { return; }
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') { return; }
      var items = focusable();
      if (!items.length) { e.preventDefault(); return; }
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
    [].forEach.call(d.querySelectorAll('a'), function (a) { a.addEventListener('click', close); });
     
    d.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[data-tool]')) { close(); }
    });
  }

   
   
  function persistedSession() {
     
    try { if (/(?:^|;\s*)ad_signed=1(?:\s*;|\s*$)/.test(document.cookie)) { return true; } } catch (e) {}
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf('firebase:authUser:') !== 0) { continue; }
        var u = JSON.parse(localStorage.getItem(k) || 'null');
        if (u && u.uid) { return true; }
      }
    } catch (e) {   }
    return false;
  }
   
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.sig-logo, a[data-ad-home]') : null;
    if (!a) { return; }
    a.setAttribute('href', '/');
    try { sessionStorage.setItem('ad_home_v1', '1'); } catch (err) {}
  }, true);
  var authWrap = document.querySelector('.sig-auth-wrap'),
      authSlot = document.getElementById('signalAuth');
  if (!authWrap || !authSlot) {
    var st0 = persistedSession() ? 'in' : 'out';
    document.documentElement.setAttribute('data-ad-signed', st0);
  }
  if (authWrap && authSlot) {
    var readAuth = function () {
       
      var t = (authSlot.textContent || '').replace(/\s+/g, ' ').trim();
      var signedOut = !!authSlot.querySelector('#saSignin') || /sign\s*(in|up)|subscribe/i.test(t);
      var st = !t ? 'unknown' : (signedOut ? 'out' : 'in');
      authWrap.setAttribute('data-signed', st);
       
      document.documentElement.setAttribute('data-ad-signed', st);
    };
    readAuth();
    try {
      new MutationObserver(readAuth).observe(authSlot, { childList: true, subtree: true, characterData: true });
    } catch (e) {   }
  }

   
  var p = location.pathname.replace(/\/+$/, '') || '/';
   
  var menuOf = function (sm) {
    if (sm.getAttribute('data-nav') === 'knowledge') {
      return p.indexOf('/knowledge') === 0 || p === '/methodology';
    }
    return [].some.call(sm.parentNode.querySelectorAll('a[href]'), function (a) {
      return a.getAttribute('href').replace(/\/+$/, '') === p;
    });
  };
  var current = p === '/' ? 'activate'
              : p.indexOf('/workspace') === 0 ? 'workspace'
              : 'menus';
  if (current) {
    [].forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.getAttribute('data-nav') === current) {
        a.classList.add('on');
         
        a.setAttribute('aria-current', 'page');
      } else { a.classList.remove('on'); a.removeAttribute('aria-current'); }
    });
    [].forEach.call(document.querySelectorAll('[data-ad-res] > summary'), function (sm) {
      if (current === 'menus' && menuOf(sm)) {
        sm.classList.add('on'); sm.setAttribute('aria-current', 'true');
      } else { sm.classList.remove('on'); sm.removeAttribute('aria-current'); }
    });
  }
   
  var CHROME = ['.sig-hdr', '.kx-bar', '.kx-ctx-fr', '.k-toc-inline'];
  var userMoved = false;

  function measureChrome() {
    var root = document.documentElement;
    var lowest = 0, headerHeight = null;
    CHROME.forEach(function (sel) {
      [].forEach.call(document.querySelectorAll(sel), function (el) {
        var cs = getComputedStyle(el);
        if (cs.display === 'none') { return; }
        if (cs.position !== 'sticky' && cs.position !== 'fixed') { return; }
        var h = el.getBoundingClientRect().height;
        if (h <= 0 || h > 200) { return; }
        if (sel === '.sig-hdr') {
          headerHeight = Math.round(h) + 'px';
        }
         
        var top = parseFloat(cs.top);
        if (isNaN(top)) { top = el.getBoundingClientRect().top; }
        if (top + h > lowest) { lowest = top + h; }
      });
    });
    
    if (headerHeight !== null && root.style.getPropertyValue('--ad-hdr-h') !== headerHeight) {
      root.style.setProperty('--ad-hdr-h', headerHeight);
    }
    var clearance = Math.round(lowest) + 'px';
    if (lowest > 0 && root.style.getPropertyValue('--ad-chrome-h') !== clearance) {
      root.style.setProperty('--ad-chrome-h', clearance);
    }
  }

   
  function reanchor() {
    if (userMoved || !location.hash || location.hash.length < 2) { return; }
    var el = null;
    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch (e) { el = null; }
    if (!el) { return; }
     
    try {
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
      var reserve = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      var y = window.scrollY + el.getBoundingClientRect().top - reserve;
      window.scrollTo({ top: Math.max(0, y), left: window.scrollX, behavior: 'instant' });
    } catch (e) {
       
      el.scrollIntoView();
    }
  }

   
  function anchorOff() {
    if (!location.hash || location.hash.length < 2) { return 0; }
    var el = null;
    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch (e) { return 0; }
    if (!el) { return 0; }
    var want = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    return Math.round(Math.abs(el.getBoundingClientRect().top - want));
  }

  function settleAnchor() {
    var until = Date.now() + 2500, lastY = null, stuck = 0;
    (function tick() {
      if (userMoved || Date.now() > until) { return; }
      if (anchorOff() > 2) {
        var before = window.scrollY;
        measureChrome();
        reanchor();
         
        stuck = (window.scrollY === before && before === lastY) ? stuck + 1 : 0;
        lastY = before;
        if (stuck > 3) { return; }
      }
      requestAnimationFrame(tick);
    })();
  }

  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) {
    window.addEventListener(t, function () { userMoved = true; }, { passive: true, once: true });
  });
  var chromeFrame = 0;
  function scheduleChrome() {
    if (chromeFrame) { return; }
    chromeFrame = requestAnimationFrame(function () {
      chromeFrame = 0;
      measureChrome(); reanchor();
    });
  }
  scheduleChrome();
  window.addEventListener('resize', scheduleChrome);
  window.addEventListener('load', function () { scheduleChrome(); settleAnchor(); });
  if (window.ResizeObserver) {
    var hdr = document.querySelector('.sig-hdr');
    if (hdr) { new ResizeObserver(scheduleChrome).observe(hdr); }
  }
})();

 
(function () {
  'use strict';
  var finds = document.querySelectorAll('[data-ad-find]');
  var act = document.querySelector('[data-ad-act]');

  function search() {
    var launch = document.querySelector('[data-kx-search-launch]');
    if (launch) { launch.click(); return; }
    var cmd = document.getElementById('navCmdk');
    if (cmd) { cmd.click(); return; }
    var input = document.querySelector('[data-kx-search] input');
    if (input) {
      input.scrollIntoView({ block: 'center' });
      input.focus({ preventScroll: true });
      return;
    }
    location.href = '/knowledge#search';
  }
  [].forEach.call(finds, function (f) {
    f.addEventListener('click', function (ev) {
      ev.preventDefault();
      var d = f.closest && f.closest('details'); if (d) { d.open = false; }
      var dr = document.getElementById('sigDrawerX'); if (dr && f.closest && f.closest('#sigDrawer')) { dr.click(); }
      search();
    });
  });
  document.addEventListener('keydown', function (e) {
    if (!(e.metaKey || e.ctrlKey) || (e.key !== 'k' && e.key !== 'K')) { return; }
    if (document.getElementById('navCmdk')) { return; }
    e.preventDefault();
    search();
  });

  if (act) {
    act.addEventListener('click', function (e) {
      var own = document.getElementById('navUpload') || document.getElementById('uploadNow');
      if (!own) {
         
        var w = document.querySelector('.sig-auth-wrap');
        var inside = (w && w.getAttribute('data-signed') === 'in') ||
          document.documentElement.getAttribute('data-ad-signed') === 'in';
        if (inside) { e.preventDefault(); location.href = '/workspace?upload=1'; }
        return;
      }
      e.preventDefault();
      own.scrollIntoView({ block: 'nearest' });
      own.click();
    });
  }
})();

 
(function () {
  'use strict';
  var BOX = 'hi', HOST = 'activatedigital.ai';
  var CHIPS = ['Just saying hi', 'Product question', 'Beta access', 'Partnership', 'Privacy and data'];
  var root = null, css = null, interest = CHIPS[0], back = null, held = '', sending = false;
  function addr() { return BOX + '@' + HOST; }
  function el(id) { return document.getElementById(id); }

  function build() {
    css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/contact.css?v=ac8dd889'; document.head.appendChild(css);
    root = document.createElement('div');
    root.className = 'sx-ct'; root.hidden = true;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'sxCtH');
    root.innerHTML =
      '<div class="sx-ct-bd" data-x></div><div class="sx-ct-dev"><div class="sx-ct-sc">' +
      '<button type="button" class="sx-ct-x" data-x aria-label="Close">&#10005;</button>' +
      '<form novalidate><h2 id="sxCtH">Ask us anything</h2>' +
      '<p class="sx-ct-sub">A question, a beta, a partnership or a diligence review. A person reads it and replies.</p>' +
      '<div class="sx-ct-chips">' + CHIPS.map(function (c) { return '<button type="button" class="sx-ct-chip" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<div class="sx-ct-f" id="sxF-n"><input id="sxIn-n" type="text" autocomplete="name" placeholder="Your name" aria-label="Your name"></div>' +
      '<div class="sx-ct-f" id="sxF-e"><input id="sxIn-e" type="email" autocomplete="email" placeholder="Your email" aria-label="Your email"></div>' +
      '<div class="sx-ct-f" id="sxF-m"><textarea id="sxIn-m" rows="4" placeholder="How can we help?" aria-label="Your message"></textarea></div>' +
      '<div class="sx-ct-hp" aria-hidden="true"><input id="sxIn-w" type="text" tabindex="-1" autocomplete="off"></div>' +
      '<button type="submit" class="sx-ct-send">Send</button><div class="sx-ct-fb" role="alert" hidden></div></form>' +
      '<div class="sx-ct-ok" role="status" tabindex="-1"><div class="sx-ct-tick">&#10003;</div><h2>Thanks, we will be in touch.</h2></div>' +
      '</div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-x]')) { close(); return; }
      var c = e.target.closest('.sx-ct-chip'); if (c) pick(c.getAttribute('data-v'));
    });
    root.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); send(); });
  }

  function pick(v) {
    interest = v;
    [].forEach.call(root.querySelectorAll('.sx-ct-chip'), function (c) { c.classList.toggle('on', c.getAttribute('data-v') === v); });
  }

  function trap(e) {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    var f = [].filter.call(root.querySelectorAll('button,input:not([tabindex="-1"]),textarea'), function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }

  function open(trigger) {
    if (!root) {
      build();
      
      css.addEventListener('load', function () { open(trigger); });
      css.addEventListener('error', function () { open(trigger); });
      return;
    }
    root.classList.remove('sent'); sending = false;
    var fb = root.querySelector('.sx-ct-fb'); fb.hidden = true; fb.innerHTML = '';
    root.querySelector('form').reset();
    root.querySelector('.sx-ct-send').disabled = false;
    var want = trigger && trigger.getAttribute('data-contact');
    pick(CHIPS.indexOf(want) > -1 ? want : (want ? (CHIPS.push(want), rechip(), want) : CHIPS[0]));
    var note = trigger && trigger.getAttribute('data-contact-msg'); if (note) el('sxIn-m').value = note + ' ';
    back = trigger; held = document.body.style.overflow; document.body.style.overflow = 'hidden';
    root.hidden = false; root.classList.add('on');
    document.addEventListener('keydown', trap, true);
    requestAnimationFrame(function () { root.classList.add('in'); try { el(trigger && trigger.getAttribute('data-contact-focus') === 'message' ? 'sxIn-m' : 'sxIn-n').focus({ preventScroll: true }); } catch (x) {} });
  }

  function rechip() {
    root.querySelector('.sx-ct-chips').innerHTML = CHIPS.map(function (c) { return '<button type="button" class="sx-ct-chip" data-v="' + c + '">' + c + '</button>'; }).join('');
  }

  function close() {
    root.classList.remove('on', 'in'); root.hidden = true;
    document.body.style.overflow = held;
    document.removeEventListener('keydown', trap, true);
    if (back) { try { back.focus({ preventScroll: true }); } catch (x) {} } back = null;
  }

  function send() {
    if (sending) return;
    var n = el('sxIn-n').value.trim(), e = el('sxIn-e').value.trim(), m = el('sxIn-m').value.trim();
    var okE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    el('sxF-n').classList.toggle('bad', !n); el('sxF-e').classList.toggle('bad', !okE); el('sxF-m').classList.toggle('bad', !m);
    if (!n || !okE || !m) return;
    if (el('sxIn-w').value) { root.classList.add('sent'); return; }
    sending = true; var btn = root.querySelector('.sx-ct-send'); btn.disabled = true; btn.textContent = 'Sending…';
    var api = window.SERVER_API || window.AD_API_BASE || '';
    var body = JSON.stringify({ email: e, name: n, interest: interest, message: m, src: 'contact:' + location.pathname, ua: navigator.userAgent });
    var done = function (ok) {
      sending = false; btn.disabled = false; btn.textContent = 'Send';
      if (ok) { root.classList.add('sent'); try { root.querySelector('.sx-ct-ok').focus(); } catch (x) {} return; }
      var fb = root.querySelector('.sx-ct-fb');
      fb.textContent = 'We could not send that just now, so nothing went. Please try again.';
      fb.hidden = false;
    };
    var mt = 'mailto:hi@activatedigital.ai?subject=' + encodeURIComponent('Website enquiry' + (interest ? ': ' + interest : ''))
      + '&body=' + encodeURIComponent(m + '\n\n' + n + '\n' + e);
    sending = false; btn.disabled = false; btn.textContent = 'Send';
    var fb = root.querySelector('.sx-ct-fb');
    fb.innerHTML = 'Your email app should open with this message to us. If it does not, email <a href="' + mt + '">hi@activatedigital.ai</a>.';
    fb.hidden = false;
    window.location.href = mt;
  }

  
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-contact],a[href*="#contact"]');
    if (!t || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey) return;
    if (!t.hasAttribute('data-contact')) {
      var m = /[?&]topic=([^&#]*)/.exec(t.getAttribute('href') || '');
      t.setAttribute('data-contact', m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '');
    }
    e.preventDefault(); open(t);
  });
  window.ADContact = { open: function (interest) { var a = document.createElement('a'); if (interest) a.setAttribute('data-contact', interest); open(a); } };
})();

 
(function () {
  [].forEach.call(document.querySelectorAll('video[data-rate]'), function (v) {
    var r = Number(v.getAttribute('data-rate'));
    if (!r) return;
    var set = function () { v.defaultPlaybackRate = r; v.playbackRate = r; };
    set();
    v.addEventListener('loadedmetadata', set);
    v.addEventListener('play', set);
  });
})();

 
(function () {
  var films = document.querySelectorAll('video[data-src]');
  if (!films.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var go = function (v) {
    if (!v.getAttribute('data-src')) return;
    v.src = v.getAttribute('data-src');
    v.removeAttribute('data-src');
    var p = v.play && v.play();
    if (p && p.catch) p.catch(function () {});
  };
  if (!('IntersectionObserver' in window)) { [].forEach.call(films, go); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); go(e.target); } });
  }, { rootMargin: '100% 0px' });
  [].forEach.call(films, function (v) { io.observe(v); });
})();

 
(function(){
  'use strict';
  var active=null;
  function close(){if(active){active.removeAttribute('data-tip-open');active=null;}}
  function open(a){
    if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
    var tip=a.querySelector('.ad-shopify-tooltip');if(!tip)return;
    close();
    var r=a.getBoundingClientRect(),width=tip.offsetWidth,height=tip.offsetHeight;
    var left=Math.max(14,Math.min(r.left,window.innerWidth-width-14));
    var top=r.top-height-17;
    
    
    var buttons=document.querySelectorAll('button,a.ad-passport-start,a.ad-wporg-install,a.ad-shopify-install');
    var moved=true,passes=0;
    while(moved&&passes++<buttons.length){
      moved=false;
      buttons.forEach(function(other){
        if(other===a)return;
        var b=other.getBoundingClientRect();
        if(b.width&&b.height&&left<b.right&&left+width>b.left&&top<b.bottom&&top+height>b.top){
          top=b.top-height-17;moved=true;
        }
      });
    }
    tip.style.left=left+'px';
    tip.style.top=Math.max(8,top)+'px';
    a.setAttribute('data-tip-open','');active=a;
  }
  document.querySelectorAll('a.ad-shopify-install').forEach(function(a){
    a.addEventListener('mouseenter',function(){open(a);});
    a.addEventListener('mouseleave',function(){if(document.activeElement!==a)close();});
    a.addEventListener('focus',function(){open(a);});
    a.addEventListener('blur',close);
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  window.addEventListener('resize',close);
  window.addEventListener('scroll',close,{passive:true});
}());
