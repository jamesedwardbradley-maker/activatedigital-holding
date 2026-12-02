 
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.classList.contains('ui-v2')) return;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

   
  function gate() {
    var A = window.SignalAuth;
    if (!A || !A.onChange) { setTimeout(gate, 150); return; }
    A.onChange(function (u) {
      if (!u && window.ADIsStartupNull && window.ADIsStartupNull(u)) return;  
      root.classList.toggle('ui-v2', !!u);
      try { if (u) localStorage.setItem('ad_v2_member', '1'); else localStorage.removeItem('ad_v2_member'); } catch (e) { }
    });
  }
  gate();

   
  function chrome() {
    var inn = $('.sig-hdr-in');
    if (!inn || inn.getAttribute('data-v2')) return;
    inn.setAttribute('data-v2', '1');
    var t = $('.sig-find-t', inn);
    if (t) t.textContent = 'Search or jump to…';
    var auth = $('.sig-auth-wrap', inn);
    var name = document.createElement('span');
    name.className = 'v2-ws-name';
    name.id = 'v2WsName';
     
    var find = $('.sig-find', inn);
    if (find) inn.insertBefore(name, find); else inn.appendChild(name);
    syncName();
  }
  function syncName() {
    var n = $('#v2WsName'), s = $('#wsTitle');
    if (n && s && n.textContent !== s.textContent) n.textContent = s.textContent;
  }
  function openPalette() { var b = $('#navCmdk'); if (b) b.click(); }
  document.addEventListener('click', function (e) {
    var f = e.target.closest && e.target.closest('.sig-find');
    if (f) { e.preventDefault(); e.stopImmediatePropagation(); openPalette(); }
  }, true);
  window.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      var o = $('#cmdk');
      if (o && !o.classList.contains('hide')) return;
      e.preventDefault(); e.stopImmediatePropagation(); openPalette();
    }
  }, true);

   
   
  var TOP = ['home', 'dashboard', 'portfolio', 'packs'];
  var TOOLS = ['activity', 'protect', 'labels'];
  var MORE = ['bin', 'integrations', 'imports', 'branding', 'apikeys', 'webhooks', 'apidocs', 'settings'];
  var busy = false;
  function box(cls, keys, items) {
    var d = document.createElement('div');
    d.className = cls + ' grp-items';
    keys.forEach(function (k) { if (items[k]) d.appendChild(items[k]); });
    return d;
  }
  function rail() {
    var s = $('#side');
    if (!s || busy) return;
    if ($('.v2-more', s)) return;
    busy = true;
    try {
      var items = {};
      $$('.nav-i', s).forEach(function (n) { var k = n.getAttribute('data-t'); if (k) items[k] = n; });
      if (!items.dashboard) return;
      var top = box('v2-primary', TOP, items), tools = box('v2-tools', TOOLS, items);
      var more = document.createElement('details');
      more.className = 'v2-more';
      var sm = document.createElement('summary');
      sm.textContent = 'More';
      more.appendChild(sm);
      more.appendChild(box('grp-items', MORE, items));
      var foot = box('v2-foot', [], items);
      var acct = $('.nav-link', s), help = $('.side-help', s), home = $('.side-link', s);
       
      if (acct) more.lastChild.appendChild(acct);
      [help, home].forEach(function (n) { if (n) foot.appendChild(n); });
      $$('.nav-i', s).filter(function (n) { return !n.closest('.v2-primary,.v2-tools,.v2-more,.v2-foot'); })
        .forEach(function (n) { more.lastChild.appendChild(n); });
      $$('.grp-items,.side-grp', s).forEach(function (g) {
        if (!g.closest('.v2-primary,.v2-tools,.v2-more,.v2-foot') && !g.querySelector('.v2-primary,.v2-tools,.v2-more,.v2-foot') && !g.querySelector('.addp')) g.hidden = true;
      });
       
      var site = document.createElement('div');
      site.className = 'v2-site';
      site.innerHTML = '<a href="/knowledge">Knowledge</a><a href="/products">Products &amp; Tools</a>';
      foot.appendChild(site);
      var addw = $('.addp-w', s), anchor = addw && addw.nextSibling;
      [top, tools, more, foot].forEach(function (n, i) {
        if (i === 1 || i === 3) {
          var dv = document.createElement('div');
          dv.className = 'v2-div';
          dv.setAttribute('role', 'separator');
          if (anchor) s.insertBefore(dv, anchor); else s.appendChild(dv);
        }
        if (anchor) s.insertBefore(n, anchor); else s.appendChild(n);
      });
      if ($('.nav-i.on', more)) more.open = true;
    } finally { busy = false; }
  }

   
  function cats() {
    var tags = $$('#rm-rows .ctag');
    var one = tags.length > 0 && tags.every(function (t) { return t.textContent === tags[0].textContent; });
    root.classList.toggle('v2-one-cat', one);
    $$('.rm-tab .n').forEach(function (n) { n.classList.toggle('v2-zero', n.textContent.trim() === '0'); });
  }

   
  var peek = null, peeked = null, bypass = false;
  function build() {
    if (peek) return peek;
    peek = document.createElement('aside');
    peek.className = 'v2-peek';
    peek.setAttribute('aria-label', 'Product');
    peek.setAttribute('role', 'complementary');
    peek.innerHTML = '<button type="button" class="v2-x" aria-label="Close">✕</button><div class="v2-cover"><div class="v2-k">Product</div><div class="v2-id"></div><h3></h3><div class="v2-maker"></div><div class="v2-qr" hidden></div></div><dl></dl><button type="button" class="v2-open">Open full page</button>';
    document.body.appendChild(peek);
    $('.v2-x', peek).addEventListener('click', close);
    $('.v2-open', peek).addEventListener('click', function () {
      var r = peeked;
      close();
      if (!r) return;
      bypass = true;
      var o = $('.rm-open', r) || r;
      o.click();
      bypass = false;
    });
    return peek;
  }
   
  function qr(ident) {
    var box = $('.v2-qr', peek);
    box.hidden = true;
    box.innerHTML = '';
     
    var battery = window.SignalBatteries && SignalBatteries.isBattery(ident) && SignalBatteries.row(ident);
    var link = battery ? String(battery.address || '') : /^\d{8,14}$/.test(ident) ? 'https://dppcode.org/01/' + ('00000000000000' + ident).slice(-14) : '';
    if (!/^https:\/\/[^\s"<>]+$/.test(link)) return;
    function draw() {
      try {
        var q = window.qrcode(0, 'M');
        q.addData(link);
        q.make();
        var n = q.getModuleCount(), c = 2, sz = n + 2 * c, cells = '';
        for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) cells += '<rect x="' + (k + c) + '" y="' + (r + c) + '" width="1" height="1"/>';
        box.innerHTML = '<svg viewBox="0 0 ' + sz + ' ' + sz + '" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="' + sz + '" height="' + sz + '" fill="#fff"/><g fill="#15171c">' + cells + '</g></svg><small>' + esc(link.replace('https://', '')) + '</small>';
        box.hidden = false;
      } catch (e) { box.hidden = true; }
    }
    if (window.qrcode) { draw(); return; }
    var s = document.createElement('script');
    s.src = '/assets/vendor/qrcode.js?v=43eff182';
    s.onload = function () { if (peeked && window.qrcode) draw(); };
    document.head.appendChild(s);
  }
  function text(r, s) { var e = $(s, r); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function esc(x) { return String(x).replace(/[<>&"]/g, ''); }
  function show(r) {
    build();
    if (peeked) peeked.classList.remove('v2-peeked');
    peeked = r;
    r.classList.add('v2-peeked');
    $('h3', peek).textContent = text(r, '.rm-open');
    $('.v2-maker', peek).textContent = text(r, '.rm-sub');
    var g = $('.rm-g', r), ident = g && g.firstChild ? g.firstChild.textContent : '';
    var battery = window.SignalBatteries && SignalBatteries.isBattery(ident) && SignalBatteries.row(ident);
    $('.v2-id', peek).textContent = battery && battery.serial || ident;
    var st = text(r, '.rm-s'), cls = /need/i.test(st) ? 'is-need' : (/approved|live|published/i.test(st) ? 'is-ok' : '');
    var rows = [['Status', '<span class="v2-mark ' + cls + '"></span>' + esc(st)], ['Updated', esc(text(r, '.rm-u'))]];
    $('dl', peek).innerHTML = rows.filter(function (x) { return x[1]; }).map(function (x) {
      return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>';
    }).join('');
    qr(ident);
    peek.classList.add('is-open');
    $('.v2-x', peek).focus({ preventScroll: true });
  }
  function close() {
    if (!peek) return;
    peek.classList.remove('is-open');
    if (peeked) {
      var o = $('.rm-open', peeked);
      peeked.classList.remove('v2-peeked');
      if (o) o.focus({ preventScroll: true });
      peeked = null;
    }
  }
  document.addEventListener('click', function (e) {
    if (bypass) return;
    var r = e.target.closest && e.target.closest('.rm-row');
    if (!r || !r.closest('#rm-rows')) return;
    if (e.target.closest('.rm-pick,.rm-k,.rm-print,.rm-l,input,a')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
    e.preventDefault(); e.stopImmediatePropagation(); show(r);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && peek && peek.classList.contains('is-open')) { e.stopPropagation(); close(); }
  }, true);

   
  function cards() {
    $$('.intg .foot').forEach(function (f) {
      if (f.getAttribute('data-v2')) return;
      f.setAttribute('data-v2', '1');
      var b = $$('.btn', f);
      b.forEach(function (x, i) { x.classList.add(i === b.length - 1 ? 'v2-pri' : 'v2-txt'); });
       
      var rest = b.slice(0, -1), pill = $('.pill', f);
      var links = document.createElement('div');
      links.className = 'v2-links';
      if (pill) links.appendChild(pill);
      rest.forEach(function (x) { links.appendChild(x); });
      f.insertBefore(links, f.firstChild);
    });
  }

   
  function sectionHeader() {
    var m = $('#main');
    if (!m) return;
    var t = $('h1,h2', m);
    if (!t || t.getAttribute('data-v2-title') !== null) return;
    if (t.closest('.v2h')) return;  
    t.setAttribute('data-v2-title', '');
    var head = t.closest('.rm-head,.ph-head,.pk-h,.bin-head,.dv-head,.main-h,.lp-hero') || t.parentElement;
    if (head && head !== m) head.setAttribute('data-v2-head', '');
    var intro = t.nextElementSibling;
    if (!intro || intro.tagName !== 'P') {
      var up = t.parentElement && t.parentElement.nextElementSibling;
      intro = up && up.tagName === 'P' ? up : null;
    }
    if (intro) intro.setAttribute('data-v2-intro', '');
  }
   
  var queued = false;
  function tick() { queued = false; chrome(); syncName(); rail(); cats(); cards(); sectionHeader(); }
  function queue() { if (queued) return; queued = true; (window.requestAnimationFrame || setTimeout)(tick); }
   
  function retitle() {
    var map = { 'Products': 'Passports', 'Passport Readiness': 'Readiness', 'Product Packs': 'Partner Packs', 'Connections': 'Integrations' };
    var m = /^(.*?) \u00b7 Workspace$/.exec(document.title);
    if (m && map[m[1]]) document.title = map[m[1]] + ' \u00b7 Workspace';
  }
  function start() {
    retitle();
    tick();
    var mo = new MutationObserver(queue);
    ['#side', '#main', '#wsTitle'].forEach(function (s) {
      var n = $(s);
      if (n) mo.observe(n, { childList: true, subtree: true, characterData: true });
    });
    var h = $('.sig-hdr');
    if (h) mo.observe(h, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
