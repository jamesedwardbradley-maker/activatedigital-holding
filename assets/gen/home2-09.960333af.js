
 
(function () {
  "use strict";
  var SERVER_API = window.SERVER_API || (window.AD_API_BASE || "");
  var PRODUCT_GTIN = window.PRODUCT_GTIN || "5012345678900";
  var ICON = {
    dl: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    save: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
    file: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function titleize(s) {
    return String(s || "").split(/[\s._-]+/).filter(Boolean).map(function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1);
    }).join(" ");
  }
  function destName(d) {
    var id = (typeof d === "string") ? d : ((d && d.id) || "");
    var nm = (d && typeof d === "object") ? (d.name || "") : "";
    if (id === "general") return "General Submission";
    return nm || titleize(id);
  }
  function authToken() {
    return (window.AUTHUSER && window.AUTHUSER.getIdToken) ? window.AUTHUSER.getIdToken() : Promise.resolve(null);
  }
  function fixture(path) {
    var F = window.__FIXTURE || {};
    if (path.indexOf("/api/destinations") === 0) return F.destinations || [];
    if (path.indexOf("/api/destination_spec") === 0) {
      var d = (path.match(/dest=([^&]+)/) || [])[1] || "general";
      return (F.specs || {})[d] || null;
    }
    if (path.indexOf("/api/packages") === 0) return { packages: F.packages || [] };
    return null;
  }
  function apiFetch(path, opts) {
    opts = opts || {};
    var tries = opts.tries || 2, timeout = opts.timeout || 12000;
    function attempt(n) {
      var c = new AbortController();
      var id = setTimeout(function () { c.abort(); }, timeout);
      return (window.ADFetch||window.fetch)(SERVER_API + path, { cache: "no-store", signal: c.signal }).then(function (r) {
        clearTimeout(id);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r;
      }).catch(function (e) {
        clearTimeout(id);
        if (n < tries) return attempt(n + 1);
        throw e;
      });
    }
    return attempt(1);
  }
  
  function apiGET(path) {
    return apiFetch(path).then(function (r) { return r.json(); }).catch(function () { return fixture(path); });
  }
  function toast(m) {
    try {
      var t = document.getElementById("ws-toast");
      if (!t) { t = document.createElement("div"); t.id = "ws-toast"; t.className = "ws-toast"; document.body.appendChild(t); }
      t.textContent = m; t.classList.add("on");
      clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2800);
    } catch (e) {}
  }

   
  function statusPill(status) {
    var m = { "ready": ["ready", "&#9679; Ready"], "almost": ["almost", "&#9680; Almost ready"], "needs-info": ["needs", "&#9675; Needs information"] };
    var x = m[status] || m["needs-info"];
    return '<span class="statuspill ' + x[0] + '">' + x[1] + "</span>";
  }
  function ring(status) {
    if (status === "met") return '<div class="ring ok">&#10003;</div>';
    if (status === "confirm") return '<div class="ring confirm">!</div>';
    return '<div class="ring gap">+</div>';
  }
  function gstate(state) {
    var m = { "ready": ["ready", "&#10003; Ready"], "review": ["review", "&#9680; Needs review"], "needed": ["need", "&#9675; Still needed"] };
    var x = m[state] || m["needed"];
    return '<span class="gstate ' + x[0] + '">' + x[1] + "</span>";
  }
  function flatten(v) {
    if (v == null) return "";
    if (Array.isArray(v)) return v.map(function (i) {
      return (i && typeof i === "object") ? (i.fibre || i.name || Object.keys(i).map(function (k) { return i[k]; }).join(" ")) : i;
    }).join(", ");
    if (typeof v === "object") return Object.keys(v).map(function (k) { return v[k]; }).join(" ");
    return String(v);
  }
  function reqTag(req) {
    if (req === "mandatory") return '<span class="req">mandatory</span>';
    if (req === "recommended") return '<span class="req opt">recommended</span>';
    return '<span class="req opt">optional</span>';
  }
  function fKey(f) { return f.key || f.label; }
  function fieldRow(f) {
    var k = fKey(f);
    var right, body = '<div class="lab">' + esc(f.label) + " " + reqTag(f.requirement) + "</div>";
    if (f._editing) {
      body += '<div class="finrow"><input class="fin" type="text" data-k="' + esc(k) + '" placeholder="Enter ' + esc((f.label || "").toLowerCase()) + '" value="' + esc(flatten(f.value) || "") + '"></div>';
      right = '<div class="act two"><button class="mini" data-act="save-add" data-k="' + esc(k) + '">Save</button><button class="mini req" data-act="cancel" data-k="' + esc(k) + '">Cancel</button></div>';
    } else if (f._asking) {
      body += '<div class="finrow"><input class="fin" type="email" data-k="' + esc(k) + '" placeholder="Their email address"></div>';
      right = '<div class="act two"><button class="mini" data-act="send-request" data-k="' + esc(k) + '">Send</button><button class="mini req" data-act="cancel" data-k="' + esc(k) + '">Cancel</button></div>';
    } else if (f.status === "gap" && f.gap) {
      body += '<div class="why"><b>What is missing.</b> ' + esc(f.gap.why) + " <b>Where.</b> " + esc(f.gap.where) + ".</div>";
      var acts = '<button class="mini" data-act="add" data-k="' + esc(k) + '">Add</button>';
      if (((f.gap.actions || []).indexOf("request-supplier") >= 0) || ((f.gap.actions || []).indexOf("request-colleague") >= 0)) acts += '<button class="mini req" data-act="request" data-k="' + esc(k) + '">Request</button>';
      right = '<div class="act two">' + acts + "</div>";
    } else {
      var v = flatten(f.value);
      var src = (f.source && f.source.from) ? f.source.from : "";
      var srcCls = "src" + (f.source && f.source.tier === "inferred" ? " inf" : "");
      var srcHtml = src ? ' <span class="' + srcCls + '">' + esc(src) + "</span>" : "";
      if (v) body += '<div class="val">' + esc(v) + srcHtml + "</div>";
      else if (f.statement) body += '<div class="val">' + esc(f.statement) + srcHtml + "</div>";
      var btn = f.status === "confirm" ? '<button class="mini" data-act="confirm" data-k="' + esc(k) + '">Confirm</button>' : '<button class="mini done">Met</button>';
      right = '<div class="act">' + btn + "</div>";
    }
    return '<div class="fld" data-k="' + esc(k) + '"><div class="mk">' + ring(f.status) + "</div><div>" + body + "</div>" + right + "</div>";
  }
  function groupBlock(g) {
    return '<div class="grp"><div class="gh"><span class="gt">' + esc(g.title) + "</span>" + gstate(g.state) + "</div>" +
      g.fields.map(fieldRow).join("") + "</div>";
  }
  function needsBlock(needs) {
    if (!needs || !needs.length) return "";
    var items = needs.map(function (n) {
      var tail = (n.where === "confirm the details") ? "" : '<span class="frm">from ' + esc(n.where) + "</span>";
      var reuse = n.reuse ? '<span class="reuse">reused everywhere</span>' : "";
      return '<li><span class="o"></span><b>' + esc(n.label) + ".</b> " + reuse + tail + "</li>";
    }).join("");
    return '<div class="needs"><div class="nh">What ActivateDigital still needs from you &middot; ' + needs.length + " things</div><ul>" + items + "</ul>" +
      '<label class="evdrop" style="margin-top:12px"><input type="file" class="ws-evfile" accept=".pdf,image/*" style="display:none"><span class="evdrop-ic">' + ICON.dl + '</span><span class="evdrop-t">Have a certificate, spec sheet or LCA? Add it and ActivateDigital fills these for you</span><span class="evdrop-d">ActivateDigital reads the document and shows you what it found. Nothing is added until you confirm.</span></label>' +
      '<div id="ws-evpanel"></div></div>';
  }
  function wfoot(spec) {
    var g = spec.product.gtin, d = spec.destination.id;
    function dl(fmt, cls, label, icon) {
      return '<button class="' + cls + '" data-dl="' + fmt + '" data-g="' + esc(g) + '" data-dest="' + esc(d) + '">' + icon + " " + label + "</button>";
    }
    return '<div class="wfoot">' +
      dl("zip", "btn solid", "Download", ICON.dl) +
      '<button class="btn ghost" data-save="1" data-g="' + esc(g) + '" data-dest="' + esc(d) + '">' + ICON.save + " Save progress</button>" +
      '<div class="fmtrow"><span class="fl">as</span>' +
      dl("pdf", "fmt", "PDF", ICON.file) + dl("docx", "fmt", "Word", ICON.file) +
      dl("xlsx", "fmt", "Excel", ICON.file) + dl("csv", "fmt", "CSV", ICON.file) +
      "</div></div>";
  }
  function renderSpec(spec) {
    var d = spec.destination, ks = d.knowledge_source || {};
    var dn = destName(d);
    var badge = d.id === "general" ? "&#10022;" : esc(dn.charAt(0));
    var sub = d.id === "general" ? "Destination-agnostic, prepared from your Canonical Product"
      : (esc(titleize(d.kind)) + (d.market ? ", " + esc(d.market) : "") + ", prepared live from " + esc(dn) + "'s requirements");
    return '<div class="card ws"><div class="whd"><div class="badge"' +
      (d.id === "general" ? ' style="background:linear-gradient(135deg,var(--cobalt-400),var(--cobalt))"' : "") +
      ">" + badge + '</div><div><div class="t">' + esc(dn) + '</div><div class="s">' + sub + "</div></div>" +
      statusPill(spec.status) + "</div>" +
      '<div class="intro"><div class="sig"><img src="/assets/signal-mark.svg" alt=""></div><div class="tx">' + esc(d.intro) +
      '<div class="ksource' + (ks.verified ? " verified" : "") + '"><span class="lbl">Knowledge source</span> ' + esc(ks.label) + "</div></div></div>" +
      needsBlock(spec.needs) + spec.groups.map(groupBlock).join("") + wfoot(spec) + "</div>";
  }
  function renderPicker(dests, activeId) {
    var out = dests.map(function (x) {
      var xn = destName(x);
      var cls = "dpill" + (x.id === "general" ? " general" : "") + (x.id === activeId ? " on" : "");
      var logo = x.id === "general" ? "&#10022;" : esc(xn.charAt(0));
      return '<button class="' + cls + '" data-d="' + esc(x.id) + '"><span class="logo">' + logo + "</span> " + esc(xn) + "</button>";
    }).join("");
    return out + '<button class="dpill add" data-d="__custom"><span class="logo">+</span> Add your own</button>';
  }

   
  function statusWord(s) {
    var m = { "ready": ["ready", "g", "Ready"], "almost": ["attn", "a", "Almost ready"], "needs-info": ["attn", "a", "Needs information"], "complete": ["done", "", "Complete"] };
    var x = m[s] || m["needs-info"];
    var dot = x[1] ? '<span class="dot ' + x[1] + '"></span>' : '<span class="dot" style="background:var(--teal)"></span>';
    return '<span class="status ' + x[0] + '">' + dot + x[2] + "</span>";
  }
  function shortDate(iso) {
    if (!iso) return "";
    var m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return esc(iso);
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return parseInt(m[3], 10) + " " + months[parseInt(m[2], 10) - 1];
  }
  var IA = { open: "&#8599;", down: "&#8595;", dup: "&#9099;", del: "&#215;" };
  function renderPackages(pkgs) {
    if (!pkgs || !pkgs.length) {
      return '<div class="card" style="padding:22px;color:var(--ink-faint);font-size:13px">No packages yet. Prepare one above and it will appear here.</div>';
    }
    var rows = pkgs.map(function (p) {
      var name = p.destination_name || destName(p.destination);
      var upd = p.refresh_available ? '<span class="updchip">Update available</span>' : "";
      return "<tr><td><div class=\"dest\"><span class=\"logo\">" + esc(name.charAt(0)) + "</span>" + esc(name) + "</div></td>" +
        "<td>" + statusWord(p.status) + upd + "</td>" +
        '<td class="mono" style="color:var(--ink-faint)">' + esc(shortDate(p.saved_at)) + "</td>" +
        '<td class="mono" style="color:var(--ink-faint)">' + esc(shortDate(p.updated_at)) + "</td>" +
        '<td><div class="rowact">' +
        '<button class="ia" data-open="' + esc(p.destination) + '" data-g="' + esc(p.gtin) + '" title="Open">' + IA.open + "</button>" +
        '<button class="ia" data-dl="zip" data-g="' + esc(p.gtin) + '" data-dest="' + esc(p.destination) + '" title="Download">' + IA.down + "</button>" +
        '<button class="ia" data-pdup="' + esc(p.id) + '" title="Duplicate">' + IA.dup + "</button>" +
        '<button class="ia" data-pdel="' + esc(p.id) + '" title="Delete">' + IA.del + "</button>" +
        "</div></td></tr>";
    }).join("");
    return '<div class="card" style="padding:16px 6px"><table class="tbl"><thead><tr><th>Destination</th><th>Status</th><th>Saved</th><th>Last updated</th><th style="text-align:right">&nbsp;</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  }

   
  function encodeValues(dest) {
    var vals = (window.__wsValues || {})[dest] || {};
    if (!Object.keys(vals).length) return "";
    try { return "&v=" + encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(vals))))); } catch (e) { return ""; }
  }
  function download(g, dest, fmt) {
    var vparam = encodeValues(dest);
    var names = { pdf: "Prepared pack.pdf", docx: "Prepared pack.docx", xlsx: "Product data.xlsx", csv: "Product data.csv", zip: destName(dest) + " package.zip" };
    var pretty = { pdf: "PDF", docx: "Word", xlsx: "Excel", csv: "CSV", zip: "package" };
    toast("Preparing your " + (pretty[fmt] || fmt) + "…");
    authToken().then(function (t) {
      var url = SERVER_API + "/api/package/download?gtin=" + encodeURIComponent(g) + "&dest=" + encodeURIComponent(dest) + "&format=" + encodeURIComponent(fmt) + vparam;
      if (t) url += "&auth=" + encodeURIComponent(t);
      var c = new AbortController();
      var id = setTimeout(function () { c.abort(); }, 22000);
      fetch(url, { signal: c.signal, headers: t ? { "Authorization": "Bearer " + t } : {} }).then(function (r) {
        clearTimeout(id);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.blob();
      }).then(function (b) {
        var u = URL.createObjectURL(b);
        var a = document.createElement("a"); a.href = u; a.download = names[fmt] || ("package." + fmt);
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 1500);
        toast("Downloaded " + (names[fmt] || fmt));
      }).catch(function () {
        clearTimeout(id);
        toast("Download did not complete. The builder may be waking up, so try again in a moment.");
      });
    });
  }
  
  var LPKEY = "signal_packages_v1";
  function localPkgs() { try { return JSON.parse(localStorage.getItem(LPKEY) || "[]"); } catch (e) { return []; } }
  function saveLocalPkgs(a) { try { localStorage.setItem(LPKEY, JSON.stringify(a)); } catch (e) {} }
  function nowISO() { try { return new Date().toISOString(); } catch (e) { return ""; } }
  function localId(g, dest) { return "loc_" + g + "_" + dest; }

  function savePackage(g, dest) {
    var vals = (window.__wsValues || {})[dest] || {};
    var status = (curSpec && curSpec.status) || "needs-info";
    var arr = localPkgs();
    var id = localId(g, dest);
    var rec = arr.filter(function (p) { return p.id === id; })[0];
    var now = nowISO();
    if (!rec) { rec = { id: id, gtin: String(g), destination: dest, saved_at: now, local: true }; arr.unshift(rec); }
    rec.destination_name = destName(dest);
    rec.values = vals;
    rec.status = status;
    rec.updated_at = now;
    saveLocalPkgs(arr);
    toast("Saved to My Packages");
    loadPackages();
    var s3 = document.getElementById("s3"); if (s3) s3.scrollIntoView({ behavior: "smooth" });
    
    authToken().then(function (t) {
      if (!t) return;
      (window.ADFetch||window.fetch)(SERVER_API + "/api/package/save", {
        method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + t },
        body: JSON.stringify({ gtin: g, dest: dest, values: vals })
      }).catch(function () {});
    });
  }
  function packageAction(kind, id) {
    if (String(id).indexOf("loc_") === 0) {
      var arr = localPkgs();
      if (kind === "delete") { arr = arr.filter(function (p) { return p.id !== id; }); }
      else if (kind === "duplicate") {
        var src = arr.filter(function (p) { return p.id === id; })[0];
        if (src) { var c = JSON.parse(JSON.stringify(src)); c.id = id + "_copy_" + (localPkgs().length + 1); c.destination_name = (src.destination_name || destName(src.destination)) + " (copy)"; c.saved_at = c.updated_at = nowISO(); arr.unshift(c); }
      }
      saveLocalPkgs(arr); loadPackages(); return;
    }
    authToken().then(function (t) {
      if (!t) return;
      (window.ADFetch||window.fetch)(SERVER_API + "/api/package/" + kind, {
        method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + t },
        body: JSON.stringify({ id: id })
      }).then(function (r) { if (r.ok) loadPackages(); }).catch(function () {});
    });
  }

   
  var DESTS = [], curDest = "general", curSpec = null;
  window.__wsValues = window.__wsValues || {};

  function eachField(spec, fn) {
    (spec.groups || []).forEach(function (g) { (g.fields || []).forEach(function (f) { fn(f, g); }); });
  }
  function findField(key) {
    var hit = null;
    if (curSpec) eachField(curSpec, function (f, g) { if (!hit && fKey(f) === key) hit = { f: f, g: g }; });
    return hit;
  }
  function recomputeGroup(g) {
    var gap = 0, conf = 0;
    (g.fields || []).forEach(function (x) { if (x.status === "gap") gap++; else if (x.status === "confirm") conf++; });
    g.state = gap ? "needed" : (conf ? "review" : "ready");
  }
  function recomputeSpec(spec) {
    var gap = 0, conf = 0;
    (spec.groups || []).forEach(function (g) {
      recomputeGroup(g);
      (g.fields || []).forEach(function (x) { if (x.status === "gap") gap++; else if (x.status === "confirm") conf++; });
    });
    spec.status = gap ? "needs-info" : (conf ? "almost" : "ready");
  }
  function mergeLocal(spec, dest) {
    var loc = (window.__wsValues || {})[dest] || {};
    eachField(spec, function (f) {
      var k = fKey(f);
      if (Object.prototype.hasOwnProperty.call(loc, k)) {
        f.value = loc[k]; f.status = "met"; f.gap = null;
        f.source = { from: "your product", tier: "member", path: (f.source && f.source.path) || "" };
        f._editing = false; f._asking = false;
      }
    });
    if (spec.needs) {
      spec.needs = spec.needs.filter(function (n) {
        var still = false;
        eachField(spec, function (f) { if (f.status !== "met" && f.label === n.label) still = true; });
        return still;
      });
    }
    recomputeSpec(spec);
  }
  function rerender() {
    var host = document.getElementById("ws-host");
    if (host && curSpec) host.innerHTML = renderSpec(curSpec);
  }
  function setValue(key, value) {
    var hit = findField(key); if (!hit) return;
    hit.f.value = value; hit.f.status = "met"; hit.f.gap = null; hit.f._editing = false; hit.f._asking = false;
    hit.f.source = { from: "your product", tier: "member", path: (hit.f.source && hit.f.source.path) || "" };
    window.__wsValues[curDest] = window.__wsValues[curDest] || {};
    window.__wsValues[curDest][key] = value;
    if (curSpec.needs) curSpec.needs = curSpec.needs.filter(function (n) { return n.label !== hit.f.label; });
    recomputeSpec(curSpec);
    rerender();
    try { document.dispatchEvent(new CustomEvent("signal:values-changed")); } catch (e) {}
    toast("Added. It is now part of this package.");
  }
  
  var EV_SAVE_MAP = { "identity.net_content": "net_content", "net_content": "net_content", "composition.materials": "materials", "materials": "materials", "composition.ingredients": "ingredients_text", "ingredients": "ingredients_text", "packaging": "packaging_materials", "packaging.materials": "packaging_materials", "packaging.recyclability": "recyclability_label", "recyclability": "recyclability_label", "identity.origin": "origin", "origin": "origin", "name": "name", "brand": "brand", "category": "categories", "categories": "categories", "compliance.certificates": "certificates", "certifications": "certificates", "nutrition": "nutrition" };
  function evKeyLabel(k) {
    var m = { "compliance.certificates": "Certificate", "identity.net_content": "Net content", "identity.origin": "Origin", "composition.ingredients": "Ingredients", "composition.allergens": "Allergens", "name": "Product name", "brand": "Brand", "category": "Category", "packaging": "Packaging", "packaging.recyclability": "Recyclability", "nutrition": "Nutrition", "materials": "Material composition", "composition.materials": "Material composition" };
    if (m[k]) return m[k];
    var s = String(k).split(".").pop().replace(/_/g, " "); return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function wsReviewHTML(res, fname) {
    var keys = Object.keys(res.fields || {});
    var anyLow = false;
    var rows = keys.map(function (k) {
      var cell = res.fields[k] || {};
      var val = flatten(cell.value);
      var conf = (cell.confidence == null) ? null : cell.confidence;
      var low = (conf != null && conf < 0.7); if (low) anyLow = true;
      return '<div class="ev-frow' + (low ? " warn" : "") + '"><span class="ev-fk">' + esc(evKeyLabel(k)) + '</span><input class="ev-fv ws-evfv" data-k="' + esc(k) + '" value="' + esc(val) + '"><span class="ev-conf ' + (low ? "chk" : "hi") + '">' + (low ? "Check this" : "Found") + '</span></div>';
    }).join("");
    return '<div class="ev-rev ev-fade" style="margin-top:12px"><div class="ev-h"><span class="ev-ic">' + ICON.dl + '</span><b>ActivateDigital read ' + esc(fname || "your document") + ' and found these</b></div>' +
      rows +
      '<div class="ev-f"><div class="ev-prov">Read from <b>' + esc(fname || "your document") + '</b>. Nothing is added until you confirm' + (anyLow ? ', and low-confidence values are flagged for you to check.' : '.') + ' You can edit anything first.</div>' +
      '<div class="ev-acts"><button class="btn solid" style="font-size:13px;font-weight:700;padding:9px 14px;border-radius:10px;border:1px solid var(--cobalt);background:var(--cobalt);color:#fff;cursor:pointer" data-act="ev-commit">Add to my record</button><button class="btn" style="font-size:13px;font-weight:700;padding:9px 14px;border-radius:10px;border:1px solid var(--rule);background:#fff;color:var(--cobalt-dark);cursor:pointer" data-act="ev-discard">Discard</button></div></div></div>';
  }
  function wsExtract(file) {
    var host = document.getElementById("ws-evpanel"); if (!host) return;
    host.innerHTML = '<div class="ev-done" style="color:var(--ink-faint)"><span class="spin"></span> Reading ' + esc(file.name) + '&hellip;</div>';
    var rd = new FileReader();
    rd.onload = function () {
      var b64 = String(rd.result || "").split(",")[1] || "";
      var media = file.type || (/\.pdf$/i.test(file.name) ? "application/pdf" : "image/jpeg");
      try { (window.ADFetch||window.fetch)(SERVER_API + "/api/evidence", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gtin: PRODUCT_GTIN, type: "certificate", filename: file.name, content_base64: b64 }) }).catch(function () {}); } catch (e) {}
      (window.ADFetch||window.fetch)(SERVER_API + "/api/extract", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filename: file.name, media_type: media, content_base64: b64, doc_type: "certificate" }) })
        .then(function (r) { if (r.status === 503) { host.innerHTML = '<div class="ev-done" style="color:var(--ink-faint)">Reading is not switched on yet. The document is filed by name.</div>'; return null; } return r.ok ? r.json() : null; })
        .then(function (res) { if (!res) { if (host.innerHTML.indexOf("filed by name") < 0) host.innerHTML = '<div class="ev-done" style="color:var(--ink-faint)">Could not read that document right now.</div>'; return; } if (res.readable === false || !res.fields || !Object.keys(res.fields).length) { host.innerHTML = '<div class="ev-done" style="color:var(--ink-faint)">Could not read fields from ' + esc(file.name) + '. It is filed by name.</div>'; return; } host.innerHTML = wsReviewHTML(res, file.name); })
        .catch(function () { host.innerHTML = '<div class="ev-done" style="color:var(--ink-faint)">Could not read that document right now.</div>'; });
    };
    rd.readAsDataURL(file);
  }
  function wsCommitEvidence() {
    var host = document.getElementById("ws-evpanel"); if (!host) return;
    var fields = {}, n = 0;
    host.querySelectorAll(".ws-evfv").forEach(function (inp) { var k = inp.dataset.k; var v = String(inp.value || "").trim(); if (v) { fields[EV_SAVE_MAP[k] || k] = v; n++; } });
    if (!n) { wsDiscardEvidence(); return; }
    host.innerHTML = '<div class="ev-done"><span class="spin"></span> Adding ' + n + ' field' + (n === 1 ? "" : "s") + ' and updating your package&hellip;</div>';
    (window.ADFetch||window.fetch)(SERVER_API + "/api/member", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gtin: PRODUCT_GTIN, fields: fields }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function () { toast("Added from your document. Your package is updating."); selectDest(curDest); })
      .catch(function () { host.innerHTML = '<div class="ev-done" style="color:var(--ink-faint)">Could not save right now. Please try again.</div>'; });
  }
  function wsDiscardEvidence() { var host = document.getElementById("ws-evpanel"); if (host) host.innerHTML = ""; }
  function handleAct(act, key) {
    if (act === "retry-dest") { selectDest(key); return; }
    if (act === "ev-commit") { wsCommitEvidence(); return; }
    if (act === "ev-discard") { wsDiscardEvidence(); return; }
    var hit = findField(key); if (!hit && act !== "cancel") return;
    if (act === "add") {
      eachField(curSpec, function (f) { f._editing = false; f._asking = false; });
      hit.f._editing = true; rerender();
      var el = document.querySelector("#ws-host .fin"); if (el) { el.focus(); }
    } else if (act === "confirm") {
      setValue(key, flatten(hit.f.value));
    } else if (act === "save-add") {
      var inp = document.querySelector('#ws-host .fin[data-k="' + cssq(key) + '"]') || document.querySelector("#ws-host .fin");
      var val = inp ? String(inp.value || "").trim() : "";
      if (!val) { if (inp) inp.focus(); return; }
      setValue(key, val);
    } else if (act === "request") {
      eachField(curSpec, function (f) { f._editing = false; f._asking = false; });
      hit.f._asking = true; rerender();
      var e2 = document.querySelector("#ws-host .fin"); if (e2) { e2.focus(); }
    } else if (act === "send-request") {
      var inp2 = document.querySelector('#ws-host .fin[data-k="' + cssq(key) + '"]') || document.querySelector("#ws-host .fin");
      var email = inp2 ? String(inp2.value || "").trim() : "";
      if (!email) { if (inp2) inp2.focus(); return; }
      var where = (hit.f.gap && hit.f.gap.where) ? hit.f.gap.where : "";
      var subj = "Request for " + hit.f.label + " (" + destName(curDest) + " submission)";
      var bodyLines = ["Hi,", "", "For our product submission, could you provide the following:", "", hit.f.label + ":", where ? ("Usually found: " + where) : "", "", "Thanks"].filter(function (x) { return x !== undefined; });
      window.location.href = "mailto:" + encodeURIComponent(email) + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(bodyLines.join("\n"));
      hit.f._asking = false; rerender();
      toast("Opening an email to " + email);
    } else if (act === "cancel") {
      if (hit) { hit.f._editing = false; hit.f._asking = false; }
      rerender();
    }
  }
  function cssq(s) { return String(s).replace(/["\\]/g, "\\$&"); }
  function hostSection2() {
    var s2 = document.getElementById("s2"); if (!s2) return null;
    var pills = s2.querySelector(".dests");
    if (pills) pills.id = "dpills";
    var host = document.getElementById("ws-host");
    if (!host) {
      
      s2.querySelectorAll(".card.ws").forEach(function (n) { n.remove(); });
      host = document.createElement("div"); host.id = "ws-host";
      var hint = s2.querySelector(".hint");
      (hint && hint.parentNode) ? hint.parentNode.insertBefore(host, hint.nextSibling) : s2.querySelector(".pgwrap").appendChild(host);
    }
    return { pills: document.getElementById("dpills"), host: host };
  }
  function drawPicker() {
    var el = document.getElementById("dpills"); if (!el) return;
    el.innerHTML = renderPicker(DESTS, curDest);
    el.querySelectorAll(".dpill").forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.d === "__custom") { var i = document.getElementById("dsearch-input"); if (i) { i.focus(); if (window.__drawSearch) window.__drawSearch(); } return; }
        selectDest(b.dataset.d);
      };
    });
  }
  function selectDest(id) {
    curDest = id; drawPicker();
    var host = document.getElementById("ws-host"); if (!host) return;
    host.innerHTML = '<div class="card ws" style="padding:26px;color:var(--ink-faint);font-size:13px"><span class="spin"></span> Preparing your ' + esc(destName(id)) + " package&hellip;</div>";
    apiGET("/api/destination_spec?gtin=" + encodeURIComponent(PRODUCT_GTIN) + "&dest=" + encodeURIComponent(id)).then(function (spec) {
      if (id !== curDest) return;
      if (!spec) {
        curSpec = null;
        host.innerHTML = '<div class="card ws" style="padding:24px"><div style="font-weight:700;font-size:15px;margin-bottom:6px">Could not reach the builder</div><div style="font-size:13px;color:var(--ink-faint);margin-bottom:14px">The package service may be waking up. This takes a few seconds on the first request.</div><button class="btn solid" data-act="retry-dest" data-k="' + esc(id) + '">' + ICON.dl + ' Try again</button></div>';
        return;
      }
      mergeLocal(spec, id);
      curSpec = spec;
      host.innerHTML = renderSpec(spec);
    });
  }
  function wireSearch() {
    var inp = document.getElementById("dsearch-input");
    var menu = document.getElementById("dmenu");
    if (!inp || !menu || inp._wired) return;
    inp._wired = true;
    var active = 0, matches = [];
    function pool() { return (DESTS || []).filter(function (d) { return d.id !== "general"; }); }
    function candidates(q) {
      q = (q || "").trim().toLowerCase();
      var list = pool();
      if (!q) return list.slice(0, 8);
      var starts = [], contains = [];
      list.forEach(function (d) {
        var n = (destName(d) || "").toLowerCase();
        if (n.indexOf(q) === 0) starts.push(d);
        else if (n.indexOf(q) > -1 || String(d.id || "").toLowerCase().indexOf(q) > -1) contains.push(d);
      });
      return starts.concat(contains).slice(0, 8);
    }
    function hl(name, q) {
      q = (q || "").trim(); if (!q) return esc(name);
      var i = name.toLowerCase().indexOf(q.toLowerCase());
      if (i < 0) return esc(name);
      return esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + q.length)) + "</b>" + esc(name.slice(i + q.length));
    }
    function draw() {
      var q = inp.value;
      matches = candidates(q);
      if (active > matches.length) active = matches.length;
      var rows = ['<div class="drow gen' + (active === 0 ? " on" : "") + '" data-d="general"><span class="dlogo">&#10022;</span><span class="dn">General Submission</span><span class="dk">always available</span></div>'];
      matches.forEach(function (d, i) {
        var kind = titleize(Array.isArray(d.kind) ? d.kind[0] : (d.kind || ""));
        rows.push('<div class="drow' + ((i + 1) === active ? " on" : "") + '" data-d="' + esc(d.id) + '"><span class="dlogo">' + esc(destName(d).charAt(0)) + '</span><span class="dn">' + hl(destName(d), q) + '</span><span class="dk">' + esc(kind) + '</span></div>');
      });
      if (q.trim() && !matches.length) rows.push('<div class="drow"><span class="dnone">No exact match yet. General Submission above prepares a complete package for any destination.</span></div>');
      menu.innerHTML = rows.join("");
      menu.style.display = "block";
    }
    window.__drawSearch = draw;
    function rowIds() { return ["general"].concat(matches.map(function (d) { return d.id; })); }
    function choose(id) { menu.style.display = "none"; inp.value = ""; selectDest(id); var s2 = document.getElementById("s2"); if (s2) s2.scrollIntoView({ behavior: "smooth" }); }
    function predict() {
      var q = inp.value; if (!q) return;
      var top = matches[0]; if (!top) return;
      var n = destName(top);
      if (n.toLowerCase().indexOf(q.toLowerCase()) === 0 && n.length > q.length && inp.selectionStart === q.length) {
        inp.value = q + n.slice(q.length);
        try { inp.setSelectionRange(q.length, n.length); } catch (e) {}
      }
    }
    inp.addEventListener("input", function (e) {
      matches = candidates(inp.value);
      active = (inp.value.trim() && matches.length) ? 1 : 0;
      draw();
      if (!e || (e.inputType !== "deleteContentBackward" && e.inputType !== "deleteContentForward")) predict();
    });
    inp.addEventListener("keydown", function (e) {
      var ids = rowIds();
      if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(active + 1, ids.length - 1); draw(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(active - 1, 0); draw(); }
      else if (e.key === "Enter") { e.preventDefault(); choose(ids[active] || (matches[0] ? matches[0].id : "general")); }
      else if (e.key === "Escape") { menu.style.display = "none"; }
      else if (e.key === "ArrowRight" || e.key === "Tab") {
        if (inp.selectionStart < inp.value.length) { if (e.key === "Tab") e.preventDefault(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
    });
    inp.addEventListener("focus", function () { draw(); });
    inp.addEventListener("blur", function () { setTimeout(function () { menu.style.display = "none"; }, 160); });
    menu.addEventListener("mousedown", function (e) {
      var row = e.target.closest ? e.target.closest(".drow[data-d]") : null;
      if (row) { e.preventDefault(); choose(row.getAttribute("data-d")); }
    });
  }
  function renderActivity(pkgs) {
    var host = document.getElementById("act-host"); if (!host) return;
    if (!pkgs || !pkgs.length) { host.innerHTML = '<div class="card" style="padding:18px;color:var(--ink-faint);font-size:13px">No activity yet.</div>'; return; }
    var items = pkgs.slice(0, 8).map(function (p) {
      return '<li><span class="ai">&#8595;</span><span class="tx"><b>Prepared</b> ' + esc(p.destination_name || destName(p.destination)) + " package</span><span class=\"tm\">" + esc(shortDate(p.updated_at)) + "</span></li>";
    }).join("");
    host.innerHTML = '<div class="card" style="padding:8px 14px"><ul class="feed">' + items + "</ul></div>";
  }
  function loadPackages() {
    var host = document.getElementById("pkg-host");
    var local = localPkgs().filter(function (p) { return String(p.gtin) === String(PRODUCT_GTIN); });
    
    local.forEach(function (p) { if (p.values) { window.__wsValues[p.destination] = Object.assign({}, p.values, window.__wsValues[p.destination] || {}); } });
    function paint(server) {
      var byDest = {}, all = [];
      (server || []).forEach(function (p) { byDest[p.destination] = true; all.push(p); });
      local.forEach(function (p) { if (!byDest[p.destination]) all.push(p); });
      if (host) host.innerHTML = renderPackages(all);
      renderActivity(all);
    }
    authToken().then(function (t) {
      if (!t) { paint([]); return; }
      apiGET("/api/packages?gtin=" + encodeURIComponent(PRODUCT_GTIN)).then(function (j) { paint((j && j.packages) || []); });
    });
  }
  function hostSection3() {
    var s3 = document.getElementById("s3"); if (!s3) return;
    if (document.getElementById("pkg-host")) return;
    var card = s3.querySelector(".card");
    var host = document.createElement("div"); host.id = "pkg-host";
    if (card) card.parentNode.replaceChild(host, card); else s3.querySelector(".pgwrap").appendChild(host);
  }
  
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-dl],[data-save],[data-pdup],[data-pdel],[data-open],[data-act]") : null;
    if (!b) return;
    if (b.hasAttribute("data-act")) { e.preventDefault(); handleAct(b.dataset.act, b.dataset.k); }
    else if (b.hasAttribute("data-dl")) { e.preventDefault(); download(b.dataset.g, b.dataset.dest, b.dataset.dl); }
    else if (b.hasAttribute("data-save")) { e.preventDefault(); savePackage(b.dataset.g, b.dataset.dest); }
    else if (b.hasAttribute("data-pdup")) { e.preventDefault(); packageAction("duplicate", b.dataset.pdup); }
    else if (b.hasAttribute("data-pdel")) { e.preventDefault(); packageAction("delete", b.dataset.pdel); }
    else if (b.hasAttribute("data-open")) { e.preventDefault(); selectDest(b.dataset.open); document.getElementById("s2").scrollIntoView({ behavior: "smooth" }); }
  });
  
  document.addEventListener("change", function (e) {
    var inp = e.target;
    if (!inp || !inp.classList || !inp.classList.contains("ws-evfile")) return;
    var f = inp.files && inp.files[0]; if (f) wsExtract(f);
    inp.value = "";
  });
  
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    var inp = e.target;
    if (!inp || !inp.classList || !inp.classList.contains("fin")) return;
    e.preventDefault();
    var row = inp.closest ? inp.closest(".fld") : null;
    var k = row ? row.getAttribute("data-k") : (inp.getAttribute("data-k") || "");
    var hit = findField(k);
    if (hit && hit.f._asking) handleAct("send-request", k); else handleAct("save-add", k);
  });

  function boot() {
    hostSection2(); hostSection3(); wireSearch();
    apiGET("/api/destinations").then(function (dests) {
      DESTS = dests && dests.length ? dests : [{ id: "general", name: "General Submission", kind: "general" }];
      drawPicker(); wireSearch(); selectDest("general");
    });
    loadPackages();
  }
  var _mounted = null;
  function mount(gtin) {
    if (gtin) { window.PRODUCT_GTIN = gtin; PRODUCT_GTIN = gtin; }
    if (_mounted === PRODUCT_GTIN) return;
    _mounted = PRODUCT_GTIN;
    boot();
    try { document.dispatchEvent(new CustomEvent("signal:mounted", { detail: { gtin: PRODUCT_GTIN } })); } catch (e) {}
  }
  window.SignalWorkspace = { renderSpec: renderSpec, boot: boot, mount: mount };
  
  
  try { (window.ADFetch||window.fetch)(SERVER_API + "/api/destinations", { cache: "no-store" }).catch(function () {}); } catch (e) {}
})();

