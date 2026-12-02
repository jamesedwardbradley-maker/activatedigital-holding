
 
(function () {
  "use strict";
  var API = window.SERVER_API || (window.AD_API_BASE || "");
  var specCache = {};   
  var MODEL = null;     
  var placed = false, inflight = null, loadedGtin = null;

  var RR_CSS = "" +
    "#rr-card{width:320px;flex:none;position:sticky;top:20px;background:linear-gradient(180deg,#f3f8fe,#fff);border:1px solid #cfe0f6;border-radius:16px;padding:16px 17px}" +
    ".rr-row{display:flex;gap:22px;align-items:flex-start}.rr-main{flex:1 1 auto;min-width:0}" +
    "#rr-card .rh{display:flex;align-items:center;gap:8px}" +
    "#rr-card .cmp{width:22px;height:22px;display:inline-flex}#rr-card .cmp img{width:100%;height:100%;object-fit:contain}" +
    "#rr-card .rl{font-size:11px;font-weight:750;letter-spacing:.06em;text-transform:uppercase;color:#0B67D0}" +
    "#rr-card .big{font-size:29px;font-weight:800;letter-spacing:-.02em;margin:11px 0 0;color:#14181f}#rr-card .big small{font-size:15px;color:#8b929b;font-weight:600}" +
    "#rr-card .bl{font-size:12px;color:#5b6169;margin-top:1px}" +
    "#rr-card .med{margin-top:11px;font-size:19px;font-weight:750;color:#14181f}#rr-card .med span{font-size:12px;color:#5b6169;font-weight:400;margin-left:6px}" +
    "#rr-card .mover{margin-top:13px;background:#fff;border:1px dashed #cfe0f6;border-radius:10px;padding:9px 11px;font-size:12px;color:#5b6169}#rr-card .mover b{color:#14181f}" +
    "#rr-card .cta{margin-top:13px;width:100%;border:0;background:#0B67D0;color:#fff;font-weight:700;font-size:13px;border-radius:10px;padding:11px;cursor:pointer}#rr-card .cta:hover{background:#095bb9}#rr-card .pmt{font-size:12.5px;color:#5b6169;margin:11px 0 2px;line-height:1.5}#rr-card .cta[disabled]{opacity:.7}" +
    ".rr-bd{position:fixed;inset:0;background:rgba(20,24,31,.5);display:none;align-items:flex-start;justify-content:center;padding:5vh 16px;z-index:6000}.rr-bd.on{display:flex}" +
    ".rr-modal{background:#fff;border-radius:18px;max-width:660px;width:100%;max-height:90vh;overflow:auto;box-shadow:0 30px 80px -20px rgba(20,24,31,.5)}" +
    ".rr-mh{display:flex;align-items:center;gap:11px;padding:18px 22px 14px;border-bottom:1px solid #e7ebf0;position:sticky;top:0;background:#fff;z-index:2}" +
    ".rr-mh .cmp{width:22px;height:22px}.rr-mh .cmp img{width:100%;height:100%;border-radius:50%}" +
    ".rr-mh h2{margin:0;font-size:19px}.rr-mh .msub{font-size:12px;color:#8b929b;margin-top:1px}" +
    ".rr-mh .x{margin-left:auto;border:0;background:#f4f6f9;width:30px;height:30px;border-radius:8px;font-size:16px;color:#5b6169;cursor:pointer}" +
    ".rr-mh .back{border:0;background:#f4f6f9;width:30px;height:30px;border-radius:8px;font-size:16px;color:#5b6169;cursor:pointer;display:none}.rr-mh.sub .back{display:block}" +
    ".rr-mb{padding:18px 22px 22px}" +
    ".rr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.rr-s{background:#f5f7fb;border:1px solid #e7ebf0;border-radius:12px;padding:11px 12px}.rr-s .v{font-size:20px;font-weight:750;color:#0B67D0}.rr-s .v small{font-size:12px;color:#8b929b;font-weight:600}.rr-s .l{font-size:10.5px;color:#8b929b;text-transform:uppercase;letter-spacing:.04em;margin-top:1px}" +
    ".rr-t{font-size:11px;font-weight:750;letter-spacing:.06em;color:#8b929b;text-transform:uppercase;margin:20px 0 8px}" +
    ".rr-mv{display:flex;align-items:center;gap:11px;background:linear-gradient(180deg,#f2f7fe,#fff);border:1px solid #d5e4f7;border-radius:11px;padding:10px 12px;cursor:pointer;margin-bottom:8px}.rr-mv:hover{border-color:#0B67D0}.rr-mv .plus{font-weight:800;color:#0B67D0;font-size:15px;width:30px;flex:none}.rr-mv .mvt{font-size:13px;font-weight:600}.rr-mv .mvr{font-size:11px;color:#8b929b;margin-top:1px}.rr-mv .chev{margin-left:auto;color:#c7ccd3;font-weight:700}" +
    ".rr-rows{border:1px solid #e7ebf0;border-radius:12px;overflow:hidden}.rr-row2{display:flex;align-items:center;gap:12px;padding:10px 13px;border-top:1px solid #e7ebf0;font-size:13px;cursor:pointer}.rr-row2:first-child{border-top:0}.rr-row2:hover{background:#f7faff}.rr-row2 .nm{font-weight:600;width:150px;flex:none}.rr-row2 .mini{flex:1;height:6px;background:#eef1f5;border-radius:100px;overflow:hidden}.rr-row2 .mini i{display:block;height:100%;border-radius:100px}.rr-row2 .pc{width:38px;text-align:right;font-weight:700;font-size:12.5px}.rr-row2 .rt{font-size:10px;font-weight:700;color:#0B7A3B;background:#e8f6ee;border:1px solid #bfe5cd;border-radius:100px;padding:2px 7px;text-transform:uppercase;width:52px;text-align:center;flex:none}.rr-row2 .gp{font-size:11px;color:#8b929b;width:52px;text-align:center;flex:none}.rr-row2 .chev{color:#c7ccd3;font-weight:700;width:12px;flex:none}" +
    ".rr-foot{font-size:11px;color:#8b929b;margin-top:14px;line-height:1.6}" +
    ".rr-dh{display:flex;align-items:center;gap:16px;margin-bottom:6px}.rr-donut{width:60px;height:60px;border-radius:50%;flex:none;display:grid;place-items:center}.rr-donut i{width:45px;height:45px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-weight:750;font-size:13px}.rr-dh .dn{font-size:18px;font-weight:700}.rr-dh .ds{font-size:12px;color:#8b929b;text-transform:capitalize}" +
    ".rr-req{display:flex;align-items:center;gap:10px;padding:9px 2px;border-top:1px solid #e7ebf0;font-size:13.5px}.rr-req:first-child{border-top:0}.rr-req .st{width:18px;text-align:center;font-weight:800;flex:none}.rr-req.met .st{color:#0B7A3B}.rr-req.miss .st{color:#8A6D00}.rr-req.conf .st{color:#0B67D0}.rr-req .lbl{flex:1}.rr-req .rtag{font-size:10px;color:#8b929b;text-transform:uppercase;letter-spacing:.04em}" +
    ".rr-grp{font-size:11px;font-weight:750;letter-spacing:.05em;color:#8b929b;text-transform:uppercase;margin:16px 0 4px}" +
    ".rr-explain{background:#f7faff;border:1px solid #d5e4f7;border-radius:12px;padding:15px 16px;font-size:13.5px;color:#14181f}.rr-explain p{margin:0 0 10px}.rr-kv{display:flex;gap:8px;font-size:12.5px;margin-top:8px}.rr-kv b{color:#5b6169;min-width:120px;flex:none}" +
    ".rr-chiplist{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.rr-rchip{font-size:11.5px;background:#eef4fb;border:1px solid #d5e4f7;color:#5b6169;border-radius:100px;padding:3px 9px}" +
    "@media(max-width:820px){.rr-row{flex-direction:column}#rr-card{width:100%;position:static}}";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function gtin() { return window.PRODUCT_GTIN || ""; }
  function mark() { return "/assets/signal-mark.svg"; }
  function col(p) { return p >= 100 ? "#0B7A3B" : (p >= 50 ? "#0B67D0" : "#8A6D00"); }

  function apiGET(path) {
    var F = window.__FIXTURE || {};
    var c = new AbortController(); var id = setTimeout(function () { c.abort(); }, 12000);
    return (window.ADFetch||window.fetch)(API + path, { cache: "no-store", signal: c.signal }).then(function (r) { clearTimeout(id); if (!r.ok) throw 0; return r.json(); }).catch(function () {
      clearTimeout(id);
      if (path.indexOf("/api/destinations") === 0) return F.destinations || [];
      if (path.indexOf("/api/destination_spec") === 0) { var d = (path.match(/dest=([^&]+)/) || [])[1] || ""; return (F.specs || {})[decodeURIComponent(d)] || null; }
      return null;
    });
  }
  function injectCSS() { if (document.getElementById("rr-css")) return; var s = document.createElement("style"); s.id = "rr-css"; s.textContent = RR_CSS; document.head.appendChild(s); }

  function localVals(orgId) { return (window.__wsValues || {})[orgId] || {}; }
  function evalSpec(orgId, spec) {
    var loc = localVals(orgId), met = 0, total = 0, gaps = [], confirms = [], mets = [];
    (spec.groups || []).forEach(function (g) {
      (g.fields || []).forEach(function (f) {
        var k = f.key || f.label, st = f.status;
        if (Object.prototype.hasOwnProperty.call(loc, k)) st = "met";
        if (st === "met") { met++; total++; mets.push(f.label); }
        else if (st === "gap") { total++; gaps.push({ label: f.label, why: (f.gap || {}).why, where: (f.gap || {}).where }); }
        else if (st === "confirm") { total++; confirms.push({ label: f.label }); }
      });
    });
    var pct = total ? Math.round(100 * met / total) : 100;
    return { pct: pct, ready: (gaps.length === 0 && confirms.length === 0), mets: mets, gaps: gaps, confirms: confirms, met: met, total: total };
  }
  function compute(orgs) {
    var rows = [];
    orgs.forEach(function (o) {
      var spec = specCache[o.id]; if (!spec) return;
      var e = evalSpec(o.id, spec);
      var kind = (spec.destination && spec.destination.kind) || o.kind || "";
      rows.push({ id: o.id, name: (spec.destination && spec.destination.name) || o.name || o.id, kind: kind, e: e });
    });
    rows.sort(function (a, b) { return b.e.pct - a.e.pct || (a.name < b.name ? -1 : 1); });
    var mv = {};
    rows.forEach(function (r) { r.e.gaps.forEach(function (g) { var m = mv[g.label] || (mv[g.label] = { label: g.label, why: g.why, where: g.where, orgs: [] }); if (!m.why && g.why) m.why = g.why; if (!m.where && g.where) m.where = g.where; m.orgs.push(r.name); }); });
    var movers = Object.keys(mv).map(function (k) { return mv[k]; }).sort(function (a, b) { return b.orgs.length - a.orgs.length; });
    var pcts = rows.map(function (r) { return r.e.pct; }).sort(function (a, b) { return a - b; });
    var median = pcts.length ? pcts[Math.floor(pcts.length / 2)] : 0;
    return { rows: rows, ready: rows.filter(function (r) { return r.e.ready; }), movers: movers, median: median };
  }

  function kind1(k) { return Array.isArray(k) ? (k[0] || "") : (k || ""); }

  function renderPrompt() {
    var host = document.getElementById("rr-card"); if (!host) return;
    if (MODEL) { renderCard(); return; }
    host.style.display = "";
    var m = mark();
    host.innerHTML =
      '<div class="rh">' + (m ? '<span class="cmp"><img src="' + esc(m) + '" alt=""></span>' : '') + '<span class="rl">Retail readiness</span></div>' +
      '<div class="pmt">See how ready your product is across every retailer, and the single fix that unlocks the most.</div>' +
      '<button class="cta">Check readiness &#8594;</button>';
    host.querySelector(".cta").onclick = onSee;
  }
  function onSee() {
    if (MODEL && loadedGtin === gtin()) { openModal(); return; }
    var host = document.getElementById("rr-card"); var btn = host ? host.querySelector(".cta") : null;
    if (btn) { btn.textContent = "Checking\u2026"; btn.disabled = true; }
    load().then(function () { if (MODEL) openModal(); else renderPrompt(); });
  }
  function renderCard() {
    var host = document.getElementById("rr-card"); if (!host || !MODEL) return;
    if (!MODEL.rows.length) { host.style.display = "none"; return; }
    host.style.display = "";
    var readyN = MODEL.ready.length, total = MODEL.rows.length, top = MODEL.movers[0];
    var m = mark();
    var moverLine = top ? ('Top mover &middot; <b>' + esc(top.label) + '</b> unlocks ' + top.orgs.length + ' more.') : 'Fill the gaps below to raise your readiness.';
    host.innerHTML =
      '<div class="rh">' + (m ? '<span class="cmp"><img src="' + esc(m) + '" alt=""></span>' : '') + '<span class="rl">Retail readiness</span></div>' +
      '<div class="big">' + readyN + ' <small>/ ' + total + ' ready</small></div>' +
      '<div class="bl">retailers you could submit to today</div>' +
      '<div class="med">' + MODEL.median + '%<span>median readiness</span></div>' +
      '<div class="mover">' + moverLine + '</div>' +
      '<button class="cta">See what moves the dial &#8594;</button>';
    host.querySelector(".cta").onclick = openModal;
  }

   
  var bd = null;
  function ensureModal() {
    if (bd) return;
    bd = document.createElement("div"); bd.className = "rr-bd";
    bd.innerHTML = '<div class="rr-modal"><div class="rr-mh"><button class="back">&#8592;</button><span class="cmp"></span><div><h2 class="rr-title">Retail readiness</h2><div class="msub"></div></div><button class="x">&times;</button></div><div class="rr-mb"></div></div>';
    document.body.appendChild(bd);
    bd.addEventListener("click", function (e) { if (e.target === bd) closeModal(); });
    bd.querySelector(".x").onclick = closeModal;
    bd.querySelector(".back").onclick = showOverview;
    var m = mark(); if (m) bd.querySelector(".rr-mh .cmp").innerHTML = '<img src="' + esc(m) + '" alt="">';
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }
  function setHead(title, sub, isSub) {
    bd.querySelector(".rr-title").textContent = title;
    bd.querySelector(".rr-mh .msub").innerHTML = sub;
    bd.querySelector(".rr-mh").classList.toggle("sub", !!isSub);
  }
  function body() { return bd.querySelector(".rr-mb"); }

  function showOverview() {
    setHead("Retail readiness", "Across every destination", false);
    var readyN = MODEL.ready.length, total = MODEL.rows.length, best = MODEL.rows[0];
    var mv = MODEL.movers.slice(0, 4).map(function (m) {
      var shown = m.orgs.slice(0, 3).join(", ") + (m.orgs.length > 3 ? " and " + (m.orgs.length - 3) + " more" : "");
      return '<div class="rr-mv" data-mv="' + esc(m.label) + '"><div class="plus">+' + m.orgs.length + '</div><div style="flex:1"><div class="mvt">' + esc(m.label) + '</div><div class="mvr">' + esc(shown) + '</div></div><div class="chev">&#8250;</div></div>';
    }).join("");
    var rows = MODEL.rows.map(function (r) {
      var right = r.e.ready ? '<span class="rt">Ready</span>' : '<span class="gp">' + (r.e.gaps.length ? r.e.gaps.length + (r.e.gaps.length === 1 ? " gap" : " gaps") : "review") + '</span>';
      return '<div class="rr-row2" data-org="' + esc(r.id) + '"><span class="nm">' + esc(r.name) + '</span><span class="mini"><i style="width:' + r.e.pct + '%;background:' + col(r.e.pct) + '"></i></span><span class="pc" style="color:' + col(r.e.pct) + '">' + r.e.pct + '%</span>' + right + '<span class="chev">&#8250;</span></div>';
    }).join("");
    body().innerHTML =
      '<div class="rr-stats"><div class="rr-s"><div class="v">' + readyN + '<small> / ' + total + '</small></div><div class="l">Ready now</div></div>' +
      '<div class="rr-s"><div class="v">' + (best ? best.e.pct : 0) + '%</div><div class="l">Best' + (best ? ' &middot; ' + esc(best.name) : '') + '</div></div>' +
      '<div class="rr-s"><div class="v">' + MODEL.median + '%</div><div class="l">Median</div></div></div>' +
      (mv ? '<div class="rr-t">What moves the dial &middot; tap to learn more</div>' + mv : '') +
      '<div class="rr-t">Across your retailers &middot; tap any for detail</div><div class="rr-rows">' + rows + '</div>' +
      '<div class="rr-foot">Filled once from your master record, then scored against every retailer’s held requirements. This is the state of your real data, nothing is modelled.</div>';
    body().querySelectorAll(".rr-mv").forEach(function (el) { el.onclick = function () { showMover(el.getAttribute("data-mv")); }; });
    body().querySelectorAll(".rr-row2").forEach(function (el) { el.onclick = function () { showRetailer(el.getAttribute("data-org")); }; });
  }
  function showMover(label) {
    var m = null; MODEL.movers.forEach(function (x) { if (x.label === label) m = x; }); if (!m) return;
    setHead(m.label, "Requirement &middot; unlocks " + m.orgs.length + " retailers", true);
    body().innerHTML =
      '<div class="rr-explain">' + (m.why ? '<p>' + esc(m.why) + '</p>' : '<p>Required by these retailers before they will list the product.</p>') +
      (m.where ? '<div class="rr-kv"><b>Where it comes from</b><span>' + esc(m.where) + '</span></div>' : '') + '</div>' +
      '<div class="rr-t">Providing this satisfies</div><div class="rr-chiplist">' + m.orgs.map(function (n) { return '<span class="rr-rchip">' + esc(n) + '</span>'; }).join("") + '</div>' +
      '<div class="rr-foot">Add this once to your master record and it is reused across every retailer that asks for it, so one action clears the gap for all ' + m.orgs.length + '.</div>';
  }
  function showRetailer(orgId) {
    var r = null; MODEL.rows.forEach(function (x) { if (x.id === orgId) r = x; }); if (!r) return;
    setHead(r.name, esc(kind1(r.kind)), true);
    function blk(title, arr, cls, mk, tag) { if (!arr.length) return ""; return '<div class="rr-grp">' + title + " &middot; " + arr.length + '</div>' + arr.map(function (x) { return '<div class="rr-req ' + cls + '"><div class="st">' + mk + '</div><div class="lbl">' + esc(x.label || x) + '</div><div class="rtag">' + tag + '</div></div>'; }).join(""); }
    var note = r.e.ready ? "Ready to submit. Anything below is a confirmation step, not a data gap." : "Close the missing fields below. Many are shared with other retailers, so one fix helps several.";
    body().innerHTML =
      '<div class="rr-dh"><div class="rr-donut" style="background:conic-gradient(' + col(r.e.pct) + ' ' + r.e.pct + '%,#eef1f5 0)"><i>' + r.e.pct + '%</i></div><div><div class="dn">' + esc(r.name) + '</div><div class="ds">' + esc(kind1(r.kind)) + '</div></div></div>' +
      '<div class="rr-foot" style="margin:2px 0 10px">' + note + '</div>' +
      blk("Ticked", r.e.mets, "met", "&#10003;", "held") +
      blk("Missing", r.e.gaps, "miss", "!", "needed") +
      blk("To confirm", r.e.confirms, "conf", "&#9711;", "confirm");
  }
  function openModal() { if (!MODEL) return; ensureModal(); showOverview(); bd.classList.add("on"); document.body.style.overflow = "hidden"; }
  function closeModal() { if (bd) { bd.classList.remove("on"); document.body.style.overflow = ""; } }

   
  function place() {
    if (placed) return true;
    var s2 = document.getElementById("s2"); if (!s2) return false;
    var host = s2.querySelector("#ws-host"); if (!host) return false;
    injectCSS();
    var row = document.createElement("div"); row.className = "rr-row";
    host.parentNode.insertBefore(row, host);
    var main = document.createElement("div"); main.className = "rr-main";
    main.appendChild(host); row.appendChild(main);
    var card = document.createElement("div"); card.id = "rr-card"; card.style.display = "none"; row.appendChild(card);
    placed = true; return true;
  }
  function load() {
    if (!place()) return Promise.resolve();
    var g = gtin(); if (!g) return Promise.resolve();
    if (loadedGtin === g && MODEL) { renderCard(); return Promise.resolve(); }
    if (inflight) return inflight;
    inflight = apiGET("/api/destinations").then(function (dests) {
      var orgs = (dests || []).filter(function (d) { return d && d.id && d.id !== "general"; });
      if (!orgs.length) return;
      return Promise.all(orgs.map(function (o) {
        return apiGET("/api/destination_spec?gtin=" + encodeURIComponent(g) + "&dest=" + encodeURIComponent(o.id)).then(function (spec) { if (spec) specCache[o.id] = spec; });
      })).then(function () { MODEL = compute(orgs); loadedGtin = g; renderCard(); });
    }).catch(function () {}).then(function () { inflight = null; });
    return inflight;
  }
  function recompute() {
    if (!MODEL || !loadedGtin) return;
    var orgs = MODEL.rows.map(function (r) { return { id: r.id, name: r.name, kind: r.kind }; });
    MODEL = compute(orgs); renderCard();
    if (bd && bd.classList.contains("on") && !bd.querySelector(".rr-mh").classList.contains("sub")) showOverview();
  }

  document.addEventListener("signal:mounted", function () { try { place(); renderPrompt(); } catch (e) {} });
  document.addEventListener("signal:values-changed", function () { try { recompute(); } catch (e) {} });
  window.SignalReadiness = { load: load, recompute: recompute };
})();

