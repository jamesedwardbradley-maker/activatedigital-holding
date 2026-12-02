 
(function (global) {
  'use strict';
  var DELAY = 450, GAP = 10, popover = null, timer = 0, current = null, serial = 0;

  function line(id) {
    var t = global.AD_EXPLAIN && global.AD_EXPLAIN[id];
    return t && (t.does || t.gets) ? t : null;
  }

  function make() {
    if (popover) return popover;
    popover = document.createElement('div');
    popover.className = 'ad-explain';
    popover.setAttribute('role', 'tooltip');
    popover.id = 'ad-explain-pop';
    document.body.appendChild(popover);
    return popover;
  }

  function place(el) {
    var r = el.getBoundingClientRect(), p = popover, vw = document.documentElement.clientWidth, vh = global.innerHeight;
    p.style.left = '0px'; p.style.top = '0px';
    var w = p.offsetWidth, h = p.offsetHeight;
    var left = Math.min(Math.max(8, r.left), Math.max(8, vw - w - 8));
    var below = r.bottom + GAP + h <= vh - 8 || r.top - GAP - h < 8;
    p.toggleAttribute('data-above', !below);
    p.style.left = left + 'px';
    p.style.top = (below ? r.bottom + GAP : r.top - GAP - h) + 'px';
    p.style.setProperty('--ad-arrow', Math.max(12, Math.min(w - 24, r.left + Math.min(r.width / 2, 40) - left - 5)) + 'px');
  }

  function show(el) {
    var id = el.getAttribute('data-explain'), t = line(id);
    if (!t) return;
    hide();
    var p = make();
    p.textContent = '';
    [t.does, t.gets].forEach(function (s) { if (s) { var q = document.createElement('p'); q.textContent = s; p.appendChild(q); } });
    current = el;
    p.removeAttribute('data-on');
    place(el);
    global.requestAnimationFrame(function () { if (current === el) p.setAttribute('data-on', ''); });
    el.setAttribute('aria-describedby', 'ad-explain-pop');
    if (el.hasAttribute('title')) { el.setAttribute('data-explain-title', el.getAttribute('title')); el.removeAttribute('title'); }
  }

  function hide() {
    clearTimeout(timer);
    if (popover) popover.removeAttribute('data-on');
    if (current) { current.removeAttribute('aria-describedby'); if (current.hasAttribute('data-explain-title')) { current.setAttribute('title', current.getAttribute('data-explain-title')); current.removeAttribute('data-explain-title'); } }
    current = null;
  }

  function host(e) { return e.target && e.target.closest ? e.target.closest('[data-explain]') : null; }

  document.addEventListener('mouseover', function (e) {
    var el = host(e);
    if (!el || el === current || (e.relatedTarget && el.contains(e.relatedTarget))) return;
     
    if (document.querySelector('#osx.nav-open') && el.closest('#side')) return;
    clearTimeout(timer);
    timer = setTimeout(function () { show(el); }, DELAY);
  });
  document.addEventListener('mouseout', function (e) {
    var el = host(e);
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    hide();
  });
  document.addEventListener('focusin', function (e) { var el = host(e); if (el && e.target.matches(':focus-visible')) show(el); });
  document.addEventListener('focusout', function (e) { if (host(e)) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && current) hide(); });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.ad-explain-i') && !host(e)) hide(); }, true);
  global.addEventListener('scroll', function () { if (current) place(current); }, { passive: true, capture: true });
  global.addEventListener('resize', hide);

   
  function touch() { return global.matchMedia && global.matchMedia('(hover: none), (pointer: coarse)').matches; }
  function wire(root) {
    if (!touch()) return;
    (root || document).querySelectorAll('[data-explain]:not([data-explain-wired])').forEach(function (el) {
      if (!line(el.getAttribute('data-explain'))) return;
      el.setAttribute('data-explain-wired', '');
      var b = document.createElement('button'), s = document.createElement('span');
      b.type = 'button'; b.className = 'ad-explain-i';
      var name = el.id || ('ad-explain-item-' + (++serial)); el.id = name;
      b.setAttribute('aria-labelledby', name);
      s.setAttribute('aria-hidden', 'true'); s.textContent = 'i'; b.appendChild(s);
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); current === el ? hide() : show(el); });
      el.insertAdjacentElement('afterend', b);
    });
  }
   
  var maps = [], pending = 0;
  function apply() {
    pending = 0;
    maps.forEach(function (map) {
      Object.keys(map).forEach(function (sel) {
        var id = map[sel];
        document.querySelectorAll(sel).forEach(function (el) { if (!el.hasAttribute('data-explain')) el.setAttribute('data-explain', id); });
      });
    });
    wire();
  }
  function attach(map) {
    maps.push(map);
    apply();
    if (!attach.watch && global.MutationObserver) {
      attach.watch = new MutationObserver(function () { if (!pending) pending = global.requestAnimationFrame(apply); });
      attach.watch.observe(document.body, { childList: true, subtree: true });
    }
  }
   
  var named = {};
  var SAYS = 'button, a, [role="tab"], [role="button"], summary, .nav-i, .rm-tab';
  function says(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function applyNames() {
    var want = {};
    Object.keys(named).forEach(function (id) { want[named[id].toLowerCase()] = id; });
    document.querySelectorAll(SAYS).forEach(function (el) {
      if (el.hasAttribute('data-explain') || el.closest('.ad-explain')) return;
      var id = want[says(el)];
      if (id) el.setAttribute('data-explain', id);
    });
  }
  function byName(map) {
    Object.keys(map).forEach(function (id) { named[id] = map[id]; });
    applyNames();
    if (!byName.watch && global.MutationObserver) {
      byName.watch = new MutationObserver(function () { if (!byName.due) byName.due = global.requestAnimationFrame(function () { byName.due = 0; applyNames(); wire(); }); });
      byName.watch.observe(document.body, { childList: true, subtree: true });
    }
  }
  global.ADExplain = { wire: wire, attach: attach, byName: byName, hide: hide, show: show };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { wire(); }); else wire();
})(window);
