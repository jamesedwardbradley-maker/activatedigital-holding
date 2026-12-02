 
(function () {
  "use strict";

  var RESOLVER_DEFAULT = "https://id.gs1.org";
  var TOOL_VERSION = "1.0";

  function track(name, params) {
    try { if (window.adAnalytics && window.adAnalytics.track) window.adAnalytics.track(name, params || {}); }
    catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function loadScript(src, global) {
    return new Promise(function (res, rej) {
      if (window[global]) { res(window[global]); return; }
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { window[global] ? res(window[global]) : rej(new Error("loaded but absent: " + global)); };
      s.onerror = function () { rej(new Error("could not load " + src)); };
      (document.head || document.documentElement).appendChild(s);
    });
  }

   

  var OPEN = null;
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),' +
                  'textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';

   
  var INLINE = null;

   
  var MORE = {
    "gtin": ["/gtin-checker", "Find out more about the GTIN Checker"],
    "digital-link": ["/gs1-digital-link-generator", "Find out more about Digital Link"],
    "readiness": ["/dpp-readiness-checker", "Find out more about Passport Readiness"],
    "image-embed": ["/product-image-metadata", "Find out more about image metadata"],
    "image-inspect": ["/inspect-product-image", "Find out more about the image inspector"]
  };
  var OPENING = null;

  function modal(opts) {
    var host = INLINE; INLINE = null;
    if (OPEN && !host) OPEN.close();
    var ov = node("div", "tl-ov" + (host ? " tl-inline" : ""));
    ov.setAttribute("data-size", opts.size || "s");
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-labelledby", "tl-title");

    var scrim = node("div", "tl-scrim");
    var panel = node("div", "tl-p");
    var head = node("div", "tl-h");
    var ht = node("div", "tl-h-t");
    var h2 = node("h2", null, opts.title); h2.id = "tl-title";
    ht.appendChild(h2);
    if (opts.sub) ht.appendChild(node("p", null, opts.sub));
    var x = node("button", "tl-x");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    x.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    head.appendChild(ht); head.appendChild(x);

    var body = node("div", "tl-b");
    var foot = node("div", "tl-f");
    foot.hidden = true;

    var more = !host && OPENING && MORE[OPENING];
    if (more) {
      var a = node("a", "tl-btn pri tl-more", "Find out more");
      a.href = more[0];
      a.setAttribute("aria-label", more[1]);
      a.setAttribute("data-ad-m", "tool-more");
      foot.appendChild(a);
      foot.hidden = false;
    }
    panel.appendChild(head); panel.appendChild(body); panel.appendChild(foot);
    if (!host) ov.appendChild(scrim);
    ov.appendChild(panel);
    (host || document.body).appendChild(ov);

    var last = document.activeElement;

    function close() {
      if (!ov.parentNode) return;
      if (host) { return; }
      ov.removeAttribute("open");
      document.body.classList.remove("tl-open");
      document.removeEventListener("keydown", key, true);
      ov.parentNode.removeChild(ov);
      OPEN = null;
      if (last && last.focus) last.focus();
    }
    function key(e) {
      if (e.key === "Escape" || e.key === "Esc") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      var f = [].slice.call(panel.querySelectorAll(FOCUSABLE)).filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }

     
    if (host) {
      x.hidden = true;
      ov.setAttribute("role", "region");
      ov.removeAttribute("aria-modal");
    } else {
      x.addEventListener("click", close);
       
      scrim.addEventListener("click", function () { if (!api.guard || window.confirm("Close this tool? Your result will be lost.")) close(); });
      document.addEventListener("keydown", key, true);
      document.body.classList.add("tl-open");
    }

    ov.setAttribute("open", "");

    var api = {
      el: ov, body: body, foot: foot, close: close, guard: false,
      title: function (t, s) {
        h2.textContent = t;
        var p = ht.querySelector("p");
        if (s == null) { if (p) p.remove(); return; }
        if (p) p.textContent = s; else ht.appendChild(node("p", null, s));
      },
      footer: function (html) {
        if (html == null) { foot.hidden = true; foot.innerHTML = ""; return; }
        foot.hidden = false; foot.innerHTML = html;
      },
      focus: function () {
        
        
        
        
        var f = panel.querySelector('input,select,textarea,button:not(.tl-x)');
        try { (f || x).focus({ preventScroll: true }); } catch (e) { (f || x).focus(); }
      }
    };
    if (!host) OPEN = api;
    return api;
  }

   

  function saveBlob(name, blob) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function saveText(name, text, mime) {
    saveBlob(name, new Blob([text], { type: mime || "text/plain;charset=utf-8" }));
  }
  function copy(text, btn) {
    function done() { if (!btn) return; var t = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = t; }, 1400); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
      return;
    }
    var ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    ta.remove();
  }

   
  var CRCT = (function () {
    var t = new Uint32Array(256), c, i, k;
    for (i = 0; i < 256; i++) {
      c = i;
      for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) c = CRCT[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    var d = new Date(), dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() / 2)) >>> 0;
    var dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) >>> 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var data = (f.data instanceof Uint8Array) ? f.data : enc.encode(String(f.data));
      var c = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0, true);
      lh.setUint16(8, 0, true); lh.setUint16(10, dt, true); lh.setUint16(12, dd, true);
      lh.setUint32(14, c, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true);
      lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
      ch.setUint16(8, 0, true); ch.setUint16(10, 0, true); ch.setUint16(12, dt, true); ch.setUint16(14, dd, true);
      ch.setUint32(16, c, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
      ch.setUint16(28, name.length, true); ch.setUint16(30, 0, true); ch.setUint16(32, 0, true);
      ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var csize = central.reduce(function (n, p) { return n + p.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true); end.setUint32(12, csize, true); end.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: "application/zip" });
  }

   

   
  var PREFIX = [
    [0, 19, "GS1 US"], [20, 29, "restricted distribution (in-store)"], [30, 39, "GS1 US"],
    [40, 49, "restricted distribution (in-store)"], [50, 59, "coupons"], [60, 139, "GS1 US"],
    [200, 299, "restricted distribution (in-store)"], [300, 379, "GS1 France"], [380, 380, "GS1 Bulgaria"],
    [383, 383, "GS1 Slovenia"], [385, 385, "GS1 Croatia"], [387, 387, "GS1 Bosnia Herzegovina"],
    [389, 389, "GS1 Montenegro"], [390, 390, "GS1 Kosovo"], [400, 440, "GS1 Germany"],
    [450, 459, "GS1 Japan"], [460, 469, "GS1 Russia"], [470, 470, "GS1 Kyrgyzstan"],
    [471, 471, "GS1 Taiwan"], [474, 474, "GS1 Estonia"], [475, 475, "GS1 Latvia"],
    [476, 476, "GS1 Azerbaijan"], [477, 477, "GS1 Lithuania"], [478, 478, "GS1 Uzbekistan"],
    [479, 479, "GS1 Sri Lanka"], [480, 480, "GS1 Philippines"], [481, 481, "GS1 Belarus"],
    [482, 482, "GS1 Ukraine"], [483, 483, "GS1 Turkmenistan"], [484, 484, "GS1 Moldova"],
    [485, 485, "GS1 Armenia"], [486, 486, "GS1 Georgia"], [487, 487, "GS1 Kazakhstan"],
    [488, 488, "GS1 Tajikistan"], [489, 489, "GS1 Hong Kong"], [490, 499, "GS1 Japan"],
    [500, 509, "GS1 UK"], [520, 521, "GS1 Greece"], [528, 528, "GS1 Lebanon"],
    [529, 529, "GS1 Cyprus"], [530, 530, "GS1 Albania"], [531, 531, "GS1 North Macedonia"],
    [535, 535, "GS1 Malta"], [539, 539, "GS1 Ireland"], [540, 549, "GS1 Belgium & Luxembourg"],
    [560, 560, "GS1 Portugal"], [569, 569, "GS1 Iceland"], [570, 579, "GS1 Denmark"],
    [590, 590, "GS1 Poland"], [594, 594, "GS1 Romania"], [599, 599, "GS1 Hungary"],
    [600, 601, "GS1 South Africa"], [603, 603, "GS1 Ghana"], [604, 604, "GS1 Senegal"],
    [605, 605, "GS1 Uganda"], [606, 606, "GS1 Angola"], [607, 607, "GS1 Oman"],
    [608, 608, "GS1 Bahrain"], [609, 609, "GS1 Mauritius"], [611, 611, "GS1 Morocco"],
    [613, 613, "GS1 Algeria"], [615, 615, "GS1 Nigeria"], [616, 616, "GS1 Kenya"],
    [617, 617, "GS1 Cameroon"], [618, 618, "GS1 Ivory Coast"], [619, 619, "GS1 Tunisia"],
    [620, 620, "GS1 Tanzania"], [621, 621, "GS1 Syria"], [622, 622, "GS1 Egypt"],
    [623, 623, "GS1 Brunei"], [624, 624, "GS1 Libya"], [625, 625, "GS1 Jordan"],
    [626, 626, "GS1 Iran"], [627, 627, "GS1 Kuwait"], [628, 628, "GS1 Saudi Arabia"],
    [629, 629, "GS1 Emirates"], [630, 630, "GS1 Qatar"], [631, 631, "GS1 Namibia"],
    [640, 649, "GS1 Finland"], [690, 699, "GS1 China"], [700, 709, "GS1 Norway"],
    [729, 729, "GS1 Israel"], [730, 739, "GS1 Sweden"], [740, 740, "GS1 Guatemala"],
    [741, 741, "GS1 El Salvador"], [742, 742, "GS1 Honduras"], [743, 743, "GS1 Nicaragua"],
    [744, 744, "GS1 Costa Rica"], [745, 745, "GS1 Panama"], [746, 746, "GS1 Dominican Republic"],
    [750, 750, "GS1 Mexico"], [754, 755, "GS1 Canada"], [759, 759, "GS1 Venezuela"],
    [760, 769, "GS1 Switzerland"], [770, 771, "GS1 Colombia"], [773, 773, "GS1 Uruguay"],
    [775, 775, "GS1 Peru"], [777, 777, "GS1 Bolivia"], [778, 779, "GS1 Argentina"],
    [780, 780, "GS1 Chile"], [784, 784, "GS1 Paraguay"], [786, 786, "GS1 Ecuador"],
    [789, 790, "GS1 Brazil"], [800, 839, "GS1 Italy"], [840, 849, "GS1 Spain"],
    [850, 850, "GS1 Cuba"], [858, 858, "GS1 Slovakia"], [859, 859, "GS1 Czech Republic"],
    [860, 860, "GS1 Serbia"], [865, 865, "GS1 Mongolia"], [867, 867, "GS1 North Korea"],
    [868, 869, "GS1 Turkey"], [870, 879, "GS1 Netherlands"], [880, 881, "GS1 South Korea"],
    [883, 883, "GS1 Myanmar"], [884, 884, "GS1 Cambodia"], [885, 885, "GS1 Thailand"],
    [888, 888, "GS1 Singapore"], [890, 890, "GS1 India"], [893, 893, "GS1 Vietnam"],
    [896, 896, "GS1 Pakistan"], [899, 899, "GS1 Indonesia"], [900, 919, "GS1 Austria"],
    [930, 939, "GS1 Australia"], [940, 949, "GS1 New Zealand"], [950, 950, "GS1 Global Office"],
    [951, 951, "GS1 Global Office (EPC)"], [955, 955, "GS1 Malaysia"], [958, 958, "GS1 Macau"],
    [960, 969, "GS1 Global Office (GTIN-8)"], [977, 977, "serial publication (ISSN)"],
    [978, 979, "book (ISBN)"], [980, 980, "refund receipt"], [981, 984, "coupon"],
    [990, 999, "coupon"]
  ];
  function digits(s) { return String(s == null ? "" : s).replace(/\D/g, ""); }
  function checkDigitFor(body) {
    var s = 0, a = String(body).split("").reverse();
    for (var i = 0; i < a.length; i++) s += (+a[i]) * (i % 2 === 0 ? 3 : 1);
    return String((10 - s % 10) % 10);
  }
  function checkOk(g) {
    g = digits(g);
    if ([8, 12, 13, 14].indexOf(g.length) < 0) return false;
    return checkDigitFor(g.slice(0, -1)) === g.slice(-1);
  }
  function gtin14(g) { g = digits(g); while (g.length < 14) g = "0" + g; return g.slice(-14); }
  var FORMATS = { 8: "GTIN-8 (EAN-8)", 12: "GTIN-12 (UPC-A)", 13: "GTIN-13 (EAN-13)", 14: "GTIN-14" };
  function licensedTo(g) {
    g = digits(g);
    if (g.length === 8) return "EAN-8 short number, no prefix range";
    var g13 = g.length === 14 ? g.slice(1) : (g.length === 12 ? "0" + g : g);
    var p = parseInt(g13.slice(0, 3), 10);
    for (var i = 0; i < PREFIX.length; i++) if (p >= PREFIX[i][0] && p <= PREFIX[i][1]) return PREFIX[i][2];
    return "prefix not in the published ranges";
  }
   
  function normaliseGtin(raw) {
    var s = String(raw == null ? "" : raw).trim();
    if (/^\s*\d(?:[.,]\d+)?[eE][+-]?\d+\s*$/.test(s)) s = String(Number(s.replace(",", ".")).toFixed(0));
    var m = /^\s*(\d+)\.0+\s*$/.exec(s); if (m) s = m[1];
    s = s.replace(/^\(01\)\s*/, "");
    var d = digits(s);
    if (d.length === 16 && d.slice(0, 2) === "01") d = d.slice(2);
    if (!d) return { gtin: "", ok: false, reason: "no digits in that value" };
    if (d.length > 14) return { gtin: d, ok: false, reason: "more than 14 digits, so not a GTIN" };
    if (checkOk(d)) return { gtin: d, ok: true, reason: "", padded: false };
    var lens = [8, 12, 13, 14], i, t, cand;
    for (i = 0; i < lens.length; i++) {
      t = lens[i];
      if (t - d.length > 0 && t - d.length <= 2) {
        cand = d; while (cand.length < t) cand = "0" + cand;
        if (checkOk(cand)) return { gtin: cand, ok: true, reason: "", padded: true };
      }
    }
    if (lens.indexOf(d.length) >= 0) {
      return { gtin: d, ok: false, reason: "check digit fails", fix: d.slice(0, -1) + checkDigitFor(d.slice(0, -1)) };
    }
    return { gtin: d, ok: false,
      reason: d.length < 8 ? ("too short, " + d.length + " digits") : ("not a GTIN length, " + d.length + " digits") };
  }
  function packagingLevel(g) {
    g = digits(g);
    if (g.length !== 14) return null;
    var ind = +g[0];
    if (ind === 0) return "Each";
    if (ind >= 1 && ind <= 8) return "Case, level " + ind;
    if (ind === 9) return "Variable measure";
    return null;
  }

   

  function digitalLink(gtin, base) {
    var host = String(base || RESOLVER_DEFAULT).trim().replace(/\/+$/, "");
    if (!/^https?:\/\//i.test(host)) host = "https://" + host.replace(/^\/+/, "");
    return host + "/01/" + gtin14(gtin);
  }
  function validResolver(v) {
    if (!v) return true;
    var s = v.trim();
    if (!/^https?:\/\//i.test(s)) s = "https://" + s;
     
    if (/[?#]/.test(s)) return false;
    try { var u = new URL(s); return u.protocol === "https:" || u.protocol === "http:"; }
    catch (e) { return false; }
  }
  function qr(text) {
    return loadScript("/assets/vendor/qrcode.js?v=43eff182", "qrcode").then(function () {
      var q = window.qrcode(0, "M");
      q.addData(text);
      q.make();
      return q;
    });
  }
  function qrSvgMarkup(q) {
    var n = q.getModuleCount(), pad = 4, size = n + pad * 2, cells = "", r, c;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) {
      if (q.isDark(r, c)) cells += '<rect x="' + (c + pad) + '" y="' + (r + pad) + '" width="1" height="1"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + " " + size + '" ' +
      'shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="' + size + '" height="' + size +
      '" fill="#ffffff"/><g fill="#0A1A30">' + cells + "</g></svg>";
  }
  function qrPngBlob(q, px) {
    var n = q.getModuleCount(), pad = 4, size = n + pad * 2;
    var scale = Math.max(1, Math.floor((px || 640) / size));
    var cv = document.createElement("canvas");
    cv.width = cv.height = size * scale;
    var g = cv.getContext("2d");
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = "#0A1A30";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (q.isDark(r, c)) g.fillRect((c + pad) * scale, (r + pad) * scale, scale, scale);
    }
    return new Promise(function (res) { cv.toBlob(res, "image/png"); });
  }

   

  var XMP_NS = {
    x: "adobe:ns:meta/", rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
    dc: "http://purl.org/dc/elements/1.1/", plus: "http://ns.useplus.org/ldf/xmp/1.0/"
  };
   
  function buildXmp(f) {
    function t(v) { return esc(v || ""); }
    var product = "";
    if (f.gtin || f.name) {
      product =
        '   <plus:ProductInImage><rdf:Bag><rdf:li rdf:parseType="Resource">\n' +
        (f.gtin ? "    <plus:ProductGTIN>" + t(f.gtin) + "</plus:ProductGTIN>\n" : "") +
        (f.name ? "    <plus:ProductDescription>" + t(f.name) + "</plus:ProductDescription>\n" : "") +
        "   </rdf:li></rdf:Bag></plus:ProductInImage>\n";
    }
    var rel = [f.canonical, f.digitalLink].filter(Boolean).map(function (u) {
      return "     <rdf:li>" + t(u) + "</rdf:li>\n";
    }).join("");
    return '<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>\n' +
      '<x:xmpmeta xmlns:x="' + XMP_NS.x + '" x:xmptk="ActivateDigital ' + TOOL_VERSION + '">\n' +
      ' <rdf:RDF xmlns:rdf="' + XMP_NS.rdf + '">\n' +
      '  <rdf:Description rdf:about="" xmlns:dc="' + XMP_NS.dc + '" xmlns:plus="' + XMP_NS.plus + '">\n' +
      (f.name ? '   <dc:title><rdf:Alt><rdf:li xml:lang="x-default">' + t(f.name) + "</rdf:li></rdf:Alt></dc:title>\n" : "") +
      (f.brand ? "   <dc:creator><rdf:Seq><rdf:li>" + t(f.brand) + "</rdf:li></rdf:Seq></dc:creator>\n" : "") +
      (f.digitalLink ? "   <dc:identifier>" + t(f.digitalLink) + "</dc:identifier>\n" : "") +
      (rel ? "   <dc:relation><rdf:Bag>\n" + rel + "   </rdf:Bag></dc:relation>\n" : "") +
      product +
      "  </rdf:Description>\n </rdf:RDF>\n</x:xmpmeta>\n" +
      '<?xpacket end="w"?>';
  }
  function readXmp(xmp) {
    function one(re) { var m = re.exec(xmp); return m ? m[1].trim() : ""; }
    var out = {};
    out.name = one(/<dc:title>[\s\S]*?<rdf:li[^>]*>([\s\S]*?)<\/rdf:li>/) ||
               one(/<plus:ProductDescription>([\s\S]*?)<\/plus:ProductDescription>/);
    out.brand = one(/<dc:creator>[\s\S]*?<rdf:li[^>]*>([\s\S]*?)<\/rdf:li>/);
    out.gtin = one(/<plus:ProductGTIN>([\s\S]*?)<\/plus:ProductGTIN>/);
    out.digitalLink = one(/<dc:identifier>([\s\S]*?)<\/dc:identifier>/);
    var rel = /<dc:relation>([\s\S]*?)<\/dc:relation>/.exec(xmp);
    if (rel) {
      var urls = [], m, re = /<rdf:li[^>]*>([\s\S]*?)<\/rdf:li>/g;
      while ((m = re.exec(rel[1]))) urls.push(m[1].trim());
      out.canonical = urls.filter(function (u) { return u && u !== out.digitalLink; })[0] || "";
    }
    Object.keys(out).forEach(function (k) {
      out[k] = String(out[k] || "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    });
    return out;
  }

  var U8 = function (b) { return new Uint8Array(b); };
  function ascii(bytes, at, len) {
    var s = "";
    for (var i = 0; i < len; i++) s += String.fromCharCode(bytes[at + i]);
    return s;
  }
  function utf8(bytes) { return new TextDecoder("utf-8").decode(bytes); }
  function enc8(s) { return new TextEncoder().encode(s); }

  function isPng(b) {
    return b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47;
  }
  function isJpeg(b) { return b.length > 3 && b[0] === 0xFF && b[1] === 0xD8; }

  function pngChunks(b) {
    var out = [], p = 8, dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    while (p + 8 <= b.length) {
      var len = dv.getUint32(p);
      var type = ascii(b, p + 4, 4);
      if (p + 12 + len > b.length) break;
      out.push({ type: type, data: b.subarray(p + 8, p + 8 + len), start: p, end: p + 12 + len });
      p += 12 + len;
      if (type === "IEND") break;
    }
    return out;
  }
  function pngChunk(type, data) {
    var out = new Uint8Array(12 + data.length);
    var dv = new DataView(out.buffer);
    dv.setUint32(0, data.length);
    out.set(enc8(type), 4);
    out.set(data, 8);
    var body = out.subarray(4, 8 + data.length);
    dv.setUint32(8 + data.length, crc32(body));
    return out;
  }
  function pngReadMeta(b) {
    var out = {}, xmp = "";
    pngChunks(b).forEach(function (c) {
      if (c.type === "tEXt") {
        var s = utf8(c.data), i = s.indexOf(" ");
        if (i > 0) out[s.slice(0, i)] = s.slice(i + 1);
      } else if (c.type === "iTXt") {
        var t = utf8(c.data), z = t.indexOf(" ");
        if (z < 0) return;
        var key = t.slice(0, z);
         
        var rest = t.slice(z + 3);
        var p1 = rest.indexOf(" "); if (p1 < 0) return;
        var p2 = rest.indexOf(" ", p1 + 1); if (p2 < 0) return;
        var text = rest.slice(p2 + 1);
        if (key === "XML:com.adobe.xmp") xmp = text; else out[key] = text;
      }
    });
    return { xmp: xmp, text: out };
  }
  function pngWriteMeta(b, xmp, pairs) {
    var chunks = pngChunks(b);
    var keep = chunks.filter(function (c) {
      if (c.type === "iTXt" && utf8(c.data).indexOf("XML:com.adobe.xmp") === 0) return false;
      if (c.type === "tEXt") { var s = utf8(c.data); if (/^(Title|Author|Description|Source|Comment) /.test(s)) return false; }
      return true;
    });
    var add = [];
    var it = new Uint8Array(0);
    var head = enc8("XML:com.adobe.xmp     ");
    var xb = enc8(xmp);
    it = new Uint8Array(head.length + xb.length);
    it.set(head, 0); it.set(xb, head.length);
    add.push(pngChunk("iTXt", it));
    Object.keys(pairs || {}).forEach(function (k) {
      if (!pairs[k]) return;
      add.push(pngChunk("tEXt", enc8(k + " " + pairs[k])));
    });
    var parts = [], inserted = false;
    keep.forEach(function (c) {
      if (!inserted && c.type !== "IHDR") { add.forEach(function (a) { parts.push(a); }); inserted = true; }
      parts.push(b.subarray(c.start, c.end));
    });
    if (!inserted) add.forEach(function (a) { parts.push(a); });
    var total = 8 + parts.reduce(function (n, p) { return n + p.length; }, 0);
    var out = new Uint8Array(total);
    out.set(b.subarray(0, 8), 0);
    var off = 8;
    parts.forEach(function (p) { out.set(p, off); off += p.length; });
    return out;
  }

  var JPEG_XMP_ID = "http://ns.adobe.com/xap/1.0/ ";
  function jpegSegments(b) {
    var out = [], p = 2;
    while (p + 4 <= b.length) {
      if (b[p] !== 0xFF) break;
      var marker = b[p + 1];
      if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { p += 2; continue; }
      if (marker === 0xDA || marker === 0xD9) { out.push({ marker: marker, start: p, scan: true }); break; }
      var len = (b[p + 2] << 8) | b[p + 3];
      out.push({ marker: marker, start: p, end: p + 2 + len, data: b.subarray(p + 4, p + 2 + len) });
      p += 2 + len;
    }
    return out;
  }
  function jpegReadXmp(b) {
    var segs = jpegSegments(b), i, s;
    for (i = 0; i < segs.length; i++) {
      s = segs[i];
      if (s.marker !== 0xE1 || !s.data) continue;
      var head = ascii(s.data, 0, JPEG_XMP_ID.length);
      if (head === JPEG_XMP_ID) return utf8(s.data.subarray(JPEG_XMP_ID.length));
    }
    return "";
  }
  function jpegWriteXmp(b, xmp) {
    var payload = enc8(JPEG_XMP_ID + xmp);
    if (payload.length + 2 > 65535) throw new Error("that metadata is too large for a JPEG segment");
    var seg = new Uint8Array(4 + payload.length);
    seg[0] = 0xFF; seg[1] = 0xE1;
    seg[2] = (payload.length + 2) >> 8; seg[3] = (payload.length + 2) & 0xFF;
    seg.set(payload, 4);
    var segs = jpegSegments(b);
     
    var drop = segs.filter(function (s) {
      return s.marker === 0xE1 && s.data && ascii(s.data, 0, JPEG_XMP_ID.length) === JPEG_XMP_ID;
    });
    var at = 2;
    segs.forEach(function (s) {
      if (!s.scan && (s.marker === 0xE0 || (s.marker === 0xE1 && drop.indexOf(s) < 0))) at = Math.max(at, s.end);
    });
     
    function kept(from, to) {
      var held = [], cursor = from;
      drop.forEach(function (s) {
        if (s.start >= from && s.end <= to) { held.push(b.subarray(cursor, s.start)); cursor = s.end; }
      });
      held.push(b.subarray(cursor, to));
      return held;
    }
    var parts = kept(0, at).concat([seg], kept(at, b.length));
    var total = parts.reduce(function (n, p) { return n + p.length; }, 0);
    var out = new Uint8Array(total), off = 0;
    parts.forEach(function (p) { out.set(p, off); off += p.length; });
    return out;
  }

  function readImageIdentity(bytes) {
    var xmp = "", text = {};
    if (isPng(bytes)) { var m = pngReadMeta(bytes); xmp = m.xmp; text = m.text; }
    else if (isJpeg(bytes)) { xmp = jpegReadXmp(bytes); }
    else return null;
    var f = xmp ? readXmp(xmp) : {};
    if (!f.name && text.Title) f.name = text.Title;
    if (!f.brand && text.Author) f.brand = text.Author;
    var any = f.name || f.brand || f.gtin || f.digitalLink || f.canonical;
    return { found: !!any, fields: f, xmp: xmp };
  }
  function writeImageIdentity(bytes, f) {
    var xmp = buildXmp(f);
    if (isPng(bytes)) {
      return pngWriteMeta(bytes, xmp, { Title: f.name, Author: f.brand, Source: f.canonical || f.digitalLink });
    }
    if (isJpeg(bytes)) return jpegWriteXmp(bytes, xmp);
    throw new Error("that file is not a PNG or JPEG");
  }
  function readFileBytes(file) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(U8(r.result)); };
      r.onerror = function () { rej(new Error("could not read that file")); };
      r.readAsArrayBuffer(file);
    });
  }

   

  var EXCEL_ERRORS = ["#ref!", "#div/0!", "#value!", "#n/a", "#name?", "#null!", "#num!",
                      "#getting_data", "#spill!", "#calc!", "#error!", "#n/a!"];
  var NULLISH = ["", "na", "n/a", "null", "none", "nan", "-", "--", "unknown", "tbc"].concat(EXCEL_ERRORS);
  var USPACE = /[            　​﻿]/g;
  var TOTAL_WORDS = /\b(total|totals|subtotal|sub-total|sub total|grand total|grand totals|sum|overall)\b/i;
  var FOOTNOTE = /^(source:|sources:|note:|notes:|footnote|disclaimer|data as of|as at |as of |provisional|compiled|prepared by|produced by|copyright|©|\(c\)|all rights reserved|figures may|may not sum|due to rounding|rounded|base:|sample size|n ?=|excludes|estimated|last updated|generated on|for internal use|confidential|see appendix|methodology)/i;

  var HEADER_MAP = {
    "gtin": "gtin", "barcode": "gtin", "bar code": "gtin", "ean": "gtin", "upc": "gtin",
    "ean13": "gtin", "ean 13": "gtin", "upc a": "gtin", "gtin/barcode": "gtin",
    "gtin (barcode)": "gtin", "gtin code": "gtin", "product code": "gtin",
    "barcode number": "gtin", "article number": "gtin", "ean/upc": "gtin",
    "name": "name", "product name": "name", "product": "name", "title": "name",
    "description": "name", "item name": "name", "product title": "name", "item": "name",
    "brand": "brand", "brand name": "brand", "manufacturer": "brand", "make": "brand",
    "vendor": "brand", "supplier": "brand",
    "net content": "net_content", "net weight": "net_content", "net wt": "net_content",
    "weight": "net_content", "size": "net_content", "volume": "net_content",
    "pack size": "net_content", "contents": "net_content", "capacity": "net_content",
    "fill": "net_content", "unit size": "net_content", "quantity per pack": "net_content",
    "ingredients": "ingredients_text", "ingredient list": "ingredients_text",
    "ingredients list": "ingredients_text",
    "materials": "materials", "material": "materials", "composition": "materials",
    "fabric": "materials", "fibre composition": "materials", "fiber composition": "materials",
    "packaging": "packaging_materials", "packaging materials": "packaging_materials",
    "packaging material": "packaging_materials",
    "recyclability": "recyclability_label", "recycling": "recyclability_label",
    "recyclable": "recyclability_label",
    "origin": "origin", "country of origin": "origin", "made in": "origin",
    "country": "origin", "coo": "origin", "manufactured in": "origin",
    "category": "categories", "categories": "categories", "product category": "categories",
    "type": "categories", "product type": "categories", "department": "categories",
    "certificates": "certificates", "certifications": "certificates",
    "certification": "certificates", "certs": "certificates",
    "nutrition": "nutrition", "nutritional information": "nutrition",
    "nutrition facts": "nutrition", "nutritional": "nutrition",
    "allergens": "allergens", "allergen": "allergens", "allergy advice": "allergens",
    "recycled content": "recycled_content", "recycled": "recycled_content",
    "carbon": "carbon", "carbon footprint": "carbon", "co2": "carbon", "co2e": "carbon",
    "sku": "sku", "sku code": "sku", "item code": "sku", "mpn": "sku",
    "model": "sku", "model number": "sku", "part number": "sku",
    "código de barras": "gtin", "codigo de barras": "gtin", "código ean": "gtin",
    "codigo ean": "gtin", "code barres": "gtin", "code barre": "gtin",
    "code a barres": "gtin", "strichcode": "gtin", "codice a barre": "gtin",
    "nombre": "name", "nom": "name", "nome": "name", "produit": "name",
    "produkt": "name", "artikel": "name", "artículo": "name", "articulo": "name",
    "bezeichnung": "name", "denominación": "name", "denominacion": "name",
    "marca": "brand", "marque": "brand", "marke": "brand", "fabricante": "brand",
    "fabricant": "brand", "hersteller": "brand",
    "peso": "net_content", "peso neto": "net_content", "poids": "net_content",
    "poids net": "net_content", "gewicht": "net_content", "tamaño": "net_content",
    "tamano": "net_content", "taille": "net_content", "größe": "net_content",
    "contenido": "net_content", "contenido neto": "net_content", "contenu": "net_content",
    "inhalt": "net_content",
    "país": "origin", "pais": "origin", "país de origen": "origin",
    "pais de origen": "origin", "pays": "origin", "pays d'origine": "origin",
    "pays d origine": "origin", "herkunft": "origin", "origen": "origin",
    "origine": "origin", "land": "origin"
  };
  var TOKEN_MAP = [
    ["gtin", ["gtin", "barcode", "ean", "upc", "barras", "barres", "strichcode", "codice a barre"]],
    ["ingredients_text", ["ingredient"]],
    ["packaging_materials", ["packag"]],
    ["recyclability_label", ["recyclab", "recycling"]],
    ["recycled_content", ["recycled"]],
    ["allergens", ["allerg"]],
    ["carbon", ["carbon", "co2"]],
    ["net_content", ["net content", "net weight", "net wt", "pack size", "capacity", "volume"]],
    ["materials", ["material", "composition", "fabric", "fibre", "fiber"]],
    ["origin", ["origin", "country", "made in"]],
    ["categories", ["categor", "product type", "department"]],
    ["certificates", ["cert"]],
    ["nutrition", ["nutri"]],
    ["brand", ["brand", "manufacturer", "supplier", "vendor"]],
    ["sku", ["sku", "mpn", "model", "part number", "item code"]],
    ["name", ["name", "title", "description", "product", "item"]]
  ];
  var COUNTRIES = ("united kingdom|uk|great britain|england|scotland|wales|northern ireland|ireland|france|germany|" +
    "spain|portugal|italy|netherlands|belgium|luxembourg|denmark|sweden|norway|finland|iceland|poland|czech republic|" +
    "czechia|slovakia|slovenia|croatia|hungary|romania|bulgaria|greece|austria|switzerland|estonia|latvia|lithuania|" +
    "turkey|china|india|bangladesh|pakistan|sri lanka|vietnam|cambodia|indonesia|thailand|malaysia|philippines|" +
    "japan|south korea|korea|taiwan|hong kong|singapore|united states|usa|us|canada|mexico|brazil|argentina|chile|" +
    "peru|colombia|australia|new zealand|south africa|morocco|tunisia|egypt|kenya|ethiopia|nigeria|israel|" +
    "united arab emirates|uae|saudi arabia").split("|");

  function normKey(h) {
    return String(h == null ? "" : h).trim().toLowerCase().replace(/[_-]/g, " ").replace(/\s+/g, " ");
  }
  function mapHeader(h) {
    var k = normKey(h);
    if (!k) return null;
    if (HEADER_MAP[k]) return HEADER_MAP[k];
    for (var i = 0; i < TOKEN_MAP.length; i++) {
      var field = TOKEN_MAP[i][0], toks = TOKEN_MAP[i][1];
      for (var j = 0; j < toks.length; j++) if (k.indexOf(toks[j]) >= 0) return field;
    }
    return null;
  }
  function tidy(v) {
    if (v == null) return "";
    var s = String(v).replace(USPACE, " ").replace(/[ --]/g, "");
    if (s.normalize) s = s.normalize("NFC");
    return s.replace(/\s+/g, " ").trim();
  }
  function isNullish(v) { return NULLISH.indexOf(String(v || "").trim().toLowerCase()) >= 0; }

  function parseCsv(text) {
    var delim = sniffDelim(text);
    var rows = [], row = [], cell = "", q = false, i = 0, c;
    for (; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === delim) { row.push(cell); cell = ""; }
      else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (c !== "\r") cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function sniffDelim(sample) {
    var head = sample.slice(0, 8000).split("\n").slice(0, 20);
    var best = ",", bestScore = -1;
    [",", ";", "\t", "|"].forEach(function (d) {
       
      var counts = head.map(function (l) { return l.replace(/"[^"]*"/g, "").split(d).length; }).filter(function (n) { return n > 1; });
      if (counts.length < 2) return;
      var avg = counts.reduce(function (a, b) { return a + b; }, 0) / counts.length;
      var spread = counts.reduce(function (a, b) { return a + Math.abs(b - avg); }, 0) / counts.length;
      var score = avg - spread * 2;
      if (score > bestScore) { bestScore = score; best = d; }
    });
    return best;
  }
   
  function detectHeader(grid) {
    var look = Math.min(30, grid.length), best = 0, bestScore = -1e9;
    for (var i = 0; i < look; i++) {
      var r = grid[i] || [];
      var cells = r.map(tidy);
      var filled = cells.filter(Boolean).length;
      if (!filled) continue;
      var width = Math.max.apply(null, grid.slice(0, look).map(function (x) { return (x || []).length; }).concat([1]));
      var fill = filled / width;
      var textish = cells.filter(function (c) { return c && !/^-?[\d.,%£$€ ]+$/.test(c); }).length / Math.max(1, filled);
      var distinct = new Set(cells.filter(Boolean).map(function (c) { return c.toLowerCase(); })).size / Math.max(1, filled);
      var below = grid.slice(i + 1, i + 6);
      var belowFill = below.length
        ? below.reduce(function (a, x) { return a + (x || []).map(tidy).filter(Boolean).length; }, 0) / (below.length * width)
        : 0;
      var score = fill + textish + distinct + 1.5 * belowFill - 0.02 * i;
      if (score > bestScore) { bestScore = score; best = i; }
    }
    return best;
  }

  function cleanGrid(grid) {
    var stats = { rows_in: 0, rows_out: 0, blank_rows: 0, dupe_rows: 0, total_rows: 0, note_rows: 0,
                  headers_normalised: 0, dupe_columns: 0, cells_tidied: 0, excel_errors: 0, header_row: 0 };
    var hr = detectHeader(grid);
    stats.header_row = hr;
    var rawHeaders = (grid[hr] || []).map(tidy);
    var seen = {}, headers = rawHeaders.map(function (h, i) {
      var name = h || ("column " + (i + 1));
      if (!h) stats.headers_normalised++;
      else if (h !== rawHeaders[i]) stats.headers_normalised++;
      var key = name.toLowerCase();
      if (seen[key]) { stats.dupe_columns++; name = name + " (" + (++seen[key]) + ")"; }
      else seen[key] = 1;
      return name;
    });
    var body = grid.slice(hr + 1);
    stats.rows_in = body.length;

    var rows = [], fingerprints = {}, i, j, r, cells, joined;
    for (i = 0; i < body.length; i++) {
      r = body[i] || [];
      cells = [];
      for (j = 0; j < headers.length; j++) {
        var v = tidy(r[j]);
        if (v !== String(r[j] == null ? "" : r[j])) stats.cells_tidied++;
        if (EXCEL_ERRORS.indexOf(v.toLowerCase()) >= 0) { stats.excel_errors++; v = ""; }
        else if (isNullish(v)) v = "";
        cells.push(v);
      }
      joined = cells.join("");
      if (!cells.some(Boolean)) { stats.blank_rows++; continue; }
      var first = (cells[0] || "").toLowerCase();
      var digitsIn = cells.join(" ").replace(/\D/g, "").length;
       
      var filled = cells.filter(Boolean).length;
       
      if (TOTAL_WORDS.test(first) && filled <= Math.ceil(headers.length / 2)) { stats.total_rows++; continue; }
      if (FOOTNOTE.test(first) && cells.filter(Boolean).length <= 2) { stats.note_rows++; continue; }
      if (fingerprints[joined]) { stats.dupe_rows++; continue; }
      fingerprints[joined] = 1;
      rows.push(cells);
    }
    stats.rows_out = rows.length;
    return { headers: headers, rows: rows, stats: stats };
  }

  function mapColumns(headers, rows) {
    var map = {}, used = {}, i;
    for (i = 0; i < headers.length; i++) {
      var f = mapHeader(headers[i]);
      if (f && !used[f]) { map[f] = i; used[f] = 1; }
    }
     
    if (map.gtin == null) {
      var bestCol = -1, bestHit = 0;
      for (i = 0; i < headers.length; i++) {
        var hit = 0, seen = 0;
        for (var r = 0; r < Math.min(rows.length, 60); r++) {
          var v = rows[r][i];
          if (!v) continue;
          seen++;
          if (checkOk(normaliseGtin(v).gtin)) hit++;
        }
        if (seen >= 2 && hit / seen >= 0.6 && hit > bestHit) { bestHit = hit; bestCol = i; }
      }
      if (bestCol >= 0) { map.gtin = bestCol; map._inferred_gtin = headers[bestCol]; }
    }
    if (map.origin == null) {
      for (i = 0; i < headers.length; i++) {
        if (Object.keys(map).some(function (k) { return map[k] === i; })) continue;
        var ok = 0, n = 0;
        for (var q = 0; q < Math.min(rows.length, 60); q++) {
          var val = (rows[q][i] || "").toLowerCase();
          if (!val) continue;
          n++;
          if (COUNTRIES.indexOf(val) >= 0) ok++;
        }
        if (n >= 2 && ok / n >= 0.6) { map.origin = i; map._inferred_origin = headers[i]; break; }
      }
    }
    return map;
  }

   

  var TEMPLATES = {
    textile: {
      label: "Textiles and apparel",
      note: "Textiles are an early ESPR category and the delegated act is not final, so these fields are provisional.",
      model: "This is a quick check of the key fields a product file usually carries. Our full textile readiness model governs 22 attributes.",
      fields: [
        { key: "gtin", label: "Barcode (GTIN)" },
        { key: "name", label: "Product name" },
        { key: "brand", label: "Manufacturer" },
        { key: "materials", label: "Fibre composition" },
        { key: "repairability", label: "Repairability", establishable: false },
        { key: "recycled_content", label: "Recycled content" }
      ],
      evidence: [{ key: "declaration_of_conformity", label: "Declaration of Conformity" }]
    },
    battery: {
      label: "Batteries",
      note: "Battery passport fields follow Regulation (EU) 2023/1542.",
      model: "This is a quick check of the key fields a product file usually carries. Our battery model has 32 fields, each mapped to the Regulation.",
      fields: [
        { key: "gtin", label: "Barcode (GTIN)" },
        { key: "name", label: "Product name" },
        { key: "brand", label: "Manufacturer" },
        { key: "chemistry", label: "Battery chemistry", establishable: false },
        { key: "capacity", label: "Rated capacity", establishable: false },
        { key: "carbon", label: "Carbon footprint" },
        { key: "recycled_content", label: "Recycled content" }
      ],
      evidence: [
        { key: "declaration_of_conformity", label: "Declaration of Conformity" },
        { key: "technical_documentation", label: "Technical documentation" }
      ]
    },
    food: {
      label: "Food and drink",
      note: "Food fields follow Regulation (EU) 1169/2011 on food information to consumers.",
      fields: [
        { key: "gtin", label: "Barcode (GTIN)" },
        { key: "name", label: "Product name" },
        { key: "brand", label: "Brand" },
        { key: "net_content", label: "Net quantity" },
        { key: "origin", label: "Country of origin" },
        { key: "operator", label: "Food business operator", establishable: false },
        { key: "ingredients_text", label: "Ingredients" },
        { key: "allergens", label: "Allergens" },
        { key: "nutrition", label: "Nutrition declaration" }
      ],
      evidence: []
    },
    cosmetics: {
      label: "Cosmetics",
      note: "Cosmetics fields follow Regulation (EC) 1223/2009.",
      fields: [
        { key: "gtin", label: "Barcode (GTIN)" },
        { key: "name", label: "Product name" },
        { key: "brand", label: "Brand" },
        { key: "operator", label: "Responsible Person", establishable: false },
        { key: "ingredients_text", label: "Ingredients (INCI)" },
        { key: "substances_of_concern", label: "Restricted-substance check", establishable: false }
      ],
      evidence: [
        { key: "product_information_file", label: "Product Information File (PIF)" },
        { key: "cosmetic_product_safety_report", label: "Safety assessment (CPSR)" }
      ]
    },
    general: {
      label: "Category not confirmed",
      note: "Without a confirmed category this is a generic product-data check, not a category assessment.",
      fields: [
        { key: "gtin", label: "Barcode (GTIN)" },
        { key: "name", label: "Product name" },
        { key: "brand", label: "Brand" },
        { key: "net_content", label: "Net quantity" },
        { key: "origin", label: "Country of origin" },
        { key: "categories", label: "Product category" }
      ],
      evidence: []
    }
  };
   
  function detectCategory(text) {
    var c = String(text || "").toLowerCase();
    if (/cosmetic|skincare|shampoo|lotion|fragrance|perfume|makeup|make-up|deodorant|toothpaste/.test(c)) return "cosmetics";
    if (/\bbatter(y|ies|ie|ien)\b/.test(c)) return "battery";
     
    if (/food|drink|beverage|snack|grocer|confection|dairy|bakery|sauce|cereal|juice|coffee|\btea\b(?!\s*towel)/.test(c)) return "food";
    if (/textile|apparel|clothing|garment|knitwear|footwear|shoe|jacket|shirt|trouser|\bdress(es)?\b|dressing gown|sundress|sweater|sock|denim|\btee\b|t-shirt|hoodie|\bpolo\b|jumper|cardigan|legging|skirt|\bcoat\b|fleece|cotton|wool|polyester|elastane|viscose|linen|nylon|cashmere/.test(c)) return "textile";
    return "general";
  }

   
  function establishRoute(key, rec, cat) {
    var g = normaliseGtin(tidy(rec.gtin || "")), hasGtin = !!(g && g.ok);
    if ((key === "name" || key === "brand" || key === "categories") && hasGtin)
      return "looked up from the GTIN where a public record exists";
    if ((key === "ingredients_text" || key === "allergens" || key === "nutrition") && hasGtin && cat === "food")
      return "looked up from the GTIN in an open food database";
    if (key === "net_content" && /\d\s*(kg|g|mg|ml|cl|l|oz|lb|pcs|pack)\b/i.test(tidy(rec.name || "")))
      return "read from the quantity in the product name";
    if (key === "carbon" && tidy(rec.net_content || "") && (cat === "battery" || cat === "textile"))
      return "modelled from category and weight, and marked as modelled";
    return null;
  }

  var WEIGHTS = { coverage: 0.4, quality: 0.3, evidence: 0.3 };

  function gradeField(key, value, rec, cat) {
    var v = tidy(value);
    if (!v) {
      var route = establishRoute(key, rec || {}, cat);
      return { state: route ? "ESTABLISHABLE" : "NEEDS_INPUT", coverage: 0, quality: 0,
               evidence: route ? 0.5 : 0, why: route || "needs information from you" };
    }
    if (key === "gtin") {
      var g = normaliseGtin(v);
      if (!g.ok) return { state: "CHECK", coverage: 1, quality: 0, evidence: 0.5,
                          why: "present but " + g.reason };
      return { state: "READY", coverage: 1, quality: 1, evidence: 1,
               why: FORMATS[g.gtin.length] + ", check digit valid" + (g.padded ? ", leading zero restored" : "") };
    }
    if (key === "net_content") {
      var ok = /\d/.test(v) && /(kg|g|mg|ml|cl|l|litre|liter|oz|lb|floz|fl oz|each|pack|pcs|piece)/i.test(v);
      return ok
        ? { state: "READY", coverage: 1, quality: 1, evidence: 0.5, why: "a number with a unit" }
        : { state: "CHECK", coverage: 1, quality: 0.5, evidence: 0.5, why: "present but no unit was recognised" };
    }
    if (key === "origin") {
      var known = COUNTRIES.indexOf(v.toLowerCase()) >= 0;
      return known
        ? { state: "READY", coverage: 1, quality: 1, evidence: 0.5, why: "a recognised country name" }
        : { state: "CHECK", coverage: 1, quality: 0.5, evidence: 0.5, why: "present but not a country name we recognise" };
    }
     
    if (v.length < 3 && !/^\d+(\.\d+)?\s*%?$/.test(v)) return { state: "CHECK", coverage: 0.5, quality: 0.5, evidence: 0.5, why: "too short to be usable" };
    return { state: "READY", coverage: 1, quality: 1, evidence: 0.5, why: "present and usable" };
  }

  function scoreRecord(rec, categoryKey) {
    var tpl = TEMPLATES[categoryKey] || TEMPLATES.general;
    var fields = tpl.fields.map(function (f) {
      var g = gradeField(f.key, rec[f.key], rec, categoryKey);
      if (f.establishable === false && g.state === "ESTABLISHABLE") {
        g = { state: "NEEDS_INPUT", coverage: 0, quality: 0, evidence: 0, why: "needs information from you" };
      }
      return { key: f.key, label: f.label, state: g.state, why: g.why,
               coverage: g.coverage, quality: g.quality, evidence: g.evidence };
    });
    tpl.evidence.forEach(function (e) {
      fields.push({ key: e.key, label: e.label, state: "NEEDS_INPUT", evidenceItem: true,
                    why: "a document you hold, not something a spreadsheet can carry",
                    coverage: 0, quality: 0, evidence: 0 });
    });
    var n = fields.length || 1;
    function avg(k) { return fields.reduce(function (a, f) { return a + f[k]; }, 0) / n; }
    var cov = avg("coverage"), qua = avg("quality"), evi = avg("evidence");
    var headline = cov * WEIGHTS.coverage + qua * WEIGHTS.quality + evi * WEIGHTS.evidence;
    var counts = { READY: 0, ESTABLISHABLE: 0, NEEDS_INPUT: 0, CHECK: 0, UNKNOWN: 0 };
    fields.forEach(function (f) { counts[f.state] = (counts[f.state] || 0) + 1; });
     
    function pavg(k) {
      return fields.reduce(function (a, f) {
        if (f.state !== "ESTABLISHABLE") return a + f[k];
        return a + (k === "evidence" ? 0.5 : 1);
      }, 0) / n;
    }
    var projected = pavg("coverage") * WEIGHTS.coverage + pavg("quality") * WEIGHTS.quality + pavg("evidence") * WEIGHTS.evidence;
    var questions = fields.filter(function (f) { return !f.evidenceItem && (f.state === "NEEDS_INPUT" || f.state === "CHECK"); }).length;
    var docs = fields.filter(function (f) { return f.evidenceItem; }).map(function (f) { return f.label; });
    return {
      category: categoryKey, template: tpl, fields: fields, counts: counts,
      projected: Math.round(projected * 100), questions: questions, docs: docs,
      total: fields.length, ready: counts.READY,
      pct: Math.round(headline * 100),
      coverage: Math.round(cov * 100), quality: Math.round(qua * 100), evidence: Math.round(evi * 100)
    };
  }

   

  function toolGtin() {
    var m = modal({ size: "s", title: "GTIN Checker", sub: "Check the format, length and check digit of a barcode number." });
    m.body.innerHTML =
      '<div class="tl-row"><label class="tl-lbl" for="tlG">Enter GTIN</label>' +
      '<input class="tl-in mono" id="tlG" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="5012345678901">' +
      '<span class="tl-hint">8, 12, 13 or 14 digits. Spaces and dashes are ignored.</span>' +
      '<div class="tl-err" id="tlErr" hidden></div></div>' +
      '<div class="tl-btns"><button type="button" class="tl-btn pri" id="tlGo">Check</button></div>' +
      '<div id="tlOut"></div>';
    m.footer('<span class="tl-note">A valid number is a well-formed number. It does not confirm that the product exists ' +
             'or that this barcode belongs to you.</span>');
    var input = m.body.querySelector("#tlG"), out = m.body.querySelector("#tlOut"), err = m.body.querySelector("#tlErr");

    function run() {
      var raw = input.value;
      out.innerHTML = ""; err.hidden = true;
      if (!tidy(raw)) { err.hidden = false; err.textContent = "Enter a barcode number first."; return; }
      var r = normaliseGtin(raw);
      track("gtin_checked", { valid: r.ok });
      if (!r.ok) {
        var extra = r.fix ? '<div class="tl-kv"><span class="k">Valid alternative</span><span class="v mono">' +
          esc(r.fix) + "</span></div><p class=\"tl-hint\">That is the same body with the correct check digit. " +
          "It may not be your product.</p>" : "";
        out.innerHTML = '<div class="tl-card"><p class="tl-k">Result</p>' +
          '<div class="tl-kv"><span class="k">Entered</span><span class="v mono">' + esc(digits(raw) || raw) + "</span></div>" +
          '<div class="tl-kv"><span class="k">Status</span><span class="v"><span class="tl-pill bad"><i></i>Not a valid GTIN</span></span></div>' +
          '<div class="tl-kv"><span class="k">Why</span><span class="v">' + esc(r.reason) + "</span></div>" + extra + "</div>";
        return;
      }
      out.innerHTML = '<div class="tl-card"><p class="tl-k">Result</p>' +
        '<div class="tl-kv"><span class="k">GTIN</span><span class="v mono">' + esc(r.gtin) + "</span></div>" +
        '<div class="tl-kv"><span class="k">Format</span><span class="v">' + esc(FORMATS[r.gtin.length]) + "</span></div>" +
        '<div class="tl-kv"><span class="k">Check digit</span><span class="v"><span class="tl-pill good"><i></i>Valid</span></span></div>' +
        '<div class="tl-kv"><span class="k">Length</span><span class="v">' + r.gtin.length + " digits</span></div>" +
        (packagingLevel(r.gtin) ? '<div class="tl-kv"><span class="k">Packaging level</span><span class="v">' +
          esc(packagingLevel(r.gtin)) + "</span></div>" : "") +
        '<div class="tl-kv"><span class="k">Licensed to</span><span class="v">' + esc(licensedTo(r.gtin)) + "</span></div>" +
        '<div class="tl-kv"><span class="k">As GTIN-14</span><span class="v mono">' + esc(gtin14(r.gtin)) + "</span></div>" +
        (r.padded ? '<p class="tl-hint">A dropped leading zero was restored, which is what a spreadsheet usually removes.</p>' : "") +
        "</div>";
    }
    m.body.querySelector("#tlGo").addEventListener("click", run);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") run(); });
    m.focus();
  }

   

  function toolDigitalLink() {
    var m = modal({ size: "s", title: "Create a Digital Link",
                    sub: "Enter a GTIN and create a machine-readable product link and QR code." });
    m.body.innerHTML =
      '<div class="tl-row"><label class="tl-lbl" for="tlDG">GTIN</label>' +
      '<input class="tl-in mono" id="tlDG" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="5012345678901">' +
      '<span class="tl-hint">Required. Padded to 14 digits in the link, which is what the standard expects.</span></div>' +
      '<div class="tl-row"><label class="tl-lbl" for="tlDR">Resolver domain</label>' +
      '<input class="tl-in" id="tlDR" autocomplete="off" spellcheck="false" placeholder="' + esc(RESOLVER_DEFAULT) + '">' +
      '<span class="tl-hint">Optional. Leave it empty to use the GS1 canonical resolver.</span></div>' +
      '<div class="tl-err" id="tlErr" hidden></div>' +
      '<div class="tl-btns"><button type="button" class="tl-btn pri" id="tlGo">Create</button></div>' +
      '<div id="tlOut"></div>';
    var g = m.body.querySelector("#tlDG"), rz = m.body.querySelector("#tlDR");
    var out = m.body.querySelector("#tlOut"), err = m.body.querySelector("#tlErr");

    function fail(msg) { err.hidden = false; err.textContent = msg; out.innerHTML = ""; }

    function run() {
      err.hidden = true;
      var r = normaliseGtin(g.value);
      if (!tidy(g.value)) return fail("Enter a GTIN first.");
      if (!r.ok) return fail("That is not a valid GTIN: " + r.reason + (r.fix ? ". " + r.fix + " would be valid." : "."));
      if (!validResolver(rz.value)) return fail("That resolver domain is not a usable URL.");
      var link = digitalLink(r.gtin, rz.value || RESOLVER_DEFAULT);
      out.innerHTML = '<div class="tl-card"><div class="tl-qr" id="tlQr"><span class="tl-sp"></span></div></div>' +
        '<div class="tl-card"><p class="tl-k">Digital Link</p><div class="tl-out" id="tlLink">' + esc(link) + "</div>" +
        '<div class="tl-kv"><span class="k">GTIN</span><span class="v mono">' + esc(r.gtin) + "</span></div>" +
        '<div class="tl-kv"><span class="k">In the link</span><span class="v mono">' + esc(gtin14(r.gtin)) + "</span></div></div>" +
        '<div class="tl-btns" id="tlActs"><button type="button" class="tl-btn pri" data-a="copy">Copy link</button>' +
        '<button type="button" class="tl-btn" data-a="png">QR as PNG</button>' +
        '<button type="button" class="tl-btn" data-a="svg">QR as SVG</button>' +
        '<button type="button" class="tl-btn" data-a="json">JSON</button>' +
        '<button type="button" class="tl-btn" data-a="zip">ZIP</button>' +
        '<button type="button" class="tl-btn" data-a="again">Start again</button></div>';
      m.guard = true;
      track("digital_link_generated", { resolver: rz.value ? "custom" : "default" });

      qr(link).then(function (q) {
        var svg = qrSvgMarkup(q);
        m.body.querySelector("#tlQr").innerHTML = svg;
        var payload = { gtin: r.gtin, gtin14: gtin14(r.gtin), digitalLink: link,
                        generatedAt: new Date().toISOString(), generatedBy: "ActivateDigital tools " + TOOL_VERSION };
        m.body.querySelector("#tlActs").addEventListener("click", function (e) {
          var b = e.target.closest("[data-a]"); if (!b) return;
          var a = b.getAttribute("data-a");
          if (a === "copy") return copy(link, b);
          if (a === "svg") { track("qr_downloaded", { format: "svg" }); return saveText(gtin14(r.gtin) + "-qr.svg", svg, "image/svg+xml"); }
          if (a === "json") return saveText(gtin14(r.gtin) + "-product-identity.json", JSON.stringify(payload, null, 2), "application/json");
          if (a === "png") {
            track("qr_downloaded", { format: "png" });
            return qrPngBlob(q, 640).then(function (blob) { saveBlob(gtin14(r.gtin) + "-qr.png", blob); });
          }
          if (a === "zip") {
            return qrPngBlob(q, 640).then(function (blob) {
              return blob.arrayBuffer().then(function (buf) {
                saveBlob(gtin14(r.gtin) + "-digital-link.zip", zip([
                  { name: "digital-link.txt", data: link + "\n" },
                  { name: "product-identity.json", data: JSON.stringify(payload, null, 2) },
                  { name: "qr.svg", data: svg },
                  { name: "qr.png", data: U8(buf) }
                ]));
              });
            });
          }
          if (a === "again") { m.guard = false; toolDigitalLink(); }
        });
      }).catch(function () {
        m.body.querySelector("#tlQr").innerHTML = '<p class="tl-note">The QR generator could not load. The link above is still correct.</p>';
      });
    }
    m.body.querySelector("#tlGo").addEventListener("click", run);
    g.addEventListener("keydown", function (e) { if (e.key === "Enter") run(); });
    m.focus();
  }

   

  function dropzone(onFile, accept, label) {
    var wrap = node("div", "tl-row");
    wrap.innerHTML =
      '<button type="button" class="tl-dz">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M8 8l4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>' +
      "<b>" + esc(label || "Drop a file here") + "</b><span>or click to choose one</span></button>" +
      '<input type="file" hidden accept="' + esc(accept) + '">';
    var btn = wrap.querySelector("button"), input = wrap.querySelector("input");
    btn.addEventListener("click", function () { input.click(); });
    input.addEventListener("change", function () { if (input.files[0]) onFile(input.files[0]); });
    ["dragenter", "dragover"].forEach(function (t) {
      btn.addEventListener(t, function (e) { e.preventDefault(); btn.classList.add("hot"); });
    });
    ["dragleave", "drop"].forEach(function (t) {
      btn.addEventListener(t, function (e) { e.preventDefault(); btn.classList.remove("hot"); });
    });
    btn.addEventListener("drop", function (e) {
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) onFile(f);
    });
    return wrap;
  }

  function toolImageInspect(preset) {
    var m = modal({ size: "m", title: "Inspect product image",
                    sub: "Drop in an image to see whether it carries machine-readable product identity." });
    var out = node("div");
    m.body.appendChild(dropzone(handle, "image/png,image/jpeg", "Drop a PNG or JPEG here"));
    m.body.appendChild(out);
    m.footer('<span class="tl-note">The file is read in your browser. Nothing is uploaded.</span>');

    function handle(file) {
      out.innerHTML = '<p class="tl-note"><span class="tl-sp"></span> Reading ' + esc(file.name) + "</p>";
      readFileBytes(file).then(function (bytes) {
        var res = readImageIdentity(bytes);
        track("image_inspected", { found: !!(res && res.found) });
        if (!res) {
          out.innerHTML = '<div class="tl-card"><p class="tl-k">Machine view</p>' +
            '<p class="tl-note">That file is not a PNG or JPEG, so there is no metadata block to read.</p></div>';
          return;
        }
        if (!res.found) {
          out.innerHTML = '<div class="tl-card"><p class="tl-k">Machine view</p>' +
            '<div class="tl-kv"><span class="k">Status</span><span class="v"><span class="tl-pill"><i></i>No product identity found</span></span></div>' +
            '<p class="tl-hint">Nothing is wrong with the image. It simply carries no product metadata a reader can use.</p>' +
            '<div class="tl-btns"><button type="button" class="tl-btn pri" id="tlMk">Make this image machine-readable</button></div></div>';
          out.querySelector("#tlMk").addEventListener("click", function () { toolImageEmbed({ file: file }); });
          return;
        }
        var f = res.fields;
        function row(k, v) { return v ? '<div class="tl-kv"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + "</span></div>" : ""; }
        out.innerHTML = '<div class="tl-card"><p class="tl-k">Machine view</p>' +
          '<div class="tl-kv"><span class="k">Status</span><span class="v"><span class="tl-pill good"><i></i>Machine-readable product identity found</span></span></div>' +
          row("Product", f.name) + row("Brand", f.brand) + row("GTIN", f.gtin) +
          row("Digital Link", f.digitalLink) + row("Canonical URL", f.canonical) +
          '</div><details class="tl-fold"><summary>Show the raw metadata packet</summary>' +
          '<div class="tl-out">' + esc(res.xmp || "(no XMP packet, values came from PNG text chunks)") + "</div></details>";
      }).catch(function (e) {
        out.innerHTML = '<p class="tl-err">' + esc(e.message || "That file could not be read.") + "</p>";
      });
    }
    if (preset && preset.file) handle(preset.file);
    m.focus();
  }

   

  function toolImageEmbed(preset) {
    var m = modal({ size: "m", title: "Make an image machine-readable",
                    sub: "Add product identity to an image without changing what people see." });
    var picked = null;
    var dz = dropzone(function (f) { picked = f; render(); }, "image/png,image/jpeg", "Drop a PNG or JPEG here");
    var form = node("div");
    m.body.appendChild(dz);
    m.body.appendChild(form);
    m.footer('<span class="tl-note">Compatible software can read the embedded product identity and resolve the linked ' +
             'product record. Everything happens in your browser.</span>');

    function render() {
      form.innerHTML =
        '<div class="tl-card"><p class="tl-k">File</p><div class="tl-kv"><span class="k">Selected</span>' +
        '<span class="v">' + esc(picked.name) + " · " + Math.round(picked.size / 1024) + " KB</span></div></div>" +
        '<div class="tl-grid2" id="tlF"></div>';
      var g = form.querySelector("#tlF");
      g.innerHTML =
        '<div class="tl-row"><label class="tl-lbl" for="tlIn">Product name</label><input class="tl-in" id="tlIn"></div>' +
        '<div class="tl-row"><label class="tl-lbl" for="tlIb">Brand</label><input class="tl-in" id="tlIb"></div>' +
        '<div class="tl-row"><label class="tl-lbl" for="tlIg">GTIN</label><input class="tl-in mono" id="tlIg" inputmode="numeric"></div>' +
        '<div class="tl-row"><label class="tl-lbl" for="tlIu">Product URL</label><input class="tl-in" id="tlIu" placeholder="https://"></div>';
      form.insertAdjacentHTML("beforeend",
        '<div class="tl-row"><label class="tl-lbl" for="tlId">Digital Link</label>' +
        '<input class="tl-in" id="tlId" placeholder="filled from the GTIN if you leave it empty">' +
        '<span class="tl-hint">Every field is optional. Fill in what you have.</span></div>' +
        '<div class="tl-err" id="tlErr" hidden></div>' +
        '<div class="tl-btns"><button type="button" class="tl-btn pri" id="tlGo">Add product identity</button></div>' +
        '<div id="tlOut"></div>');
      form.querySelector("#tlGo").addEventListener("click", run);
    }

    function run() {
      var err = form.querySelector("#tlErr"), out = form.querySelector("#tlOut");
      err.hidden = true; out.innerHTML = "";
      var f = {
        name: tidy(form.querySelector("#tlIn").value),
        brand: tidy(form.querySelector("#tlIb").value),
        gtin: "",
        canonical: tidy(form.querySelector("#tlIu").value),
        digitalLink: tidy(form.querySelector("#tlId").value)
      };
      var rawG = tidy(form.querySelector("#tlIg").value);
      if (rawG) {
        var r = normaliseGtin(rawG);
        if (!r.ok) { err.hidden = false; err.textContent = "That GTIN is not valid: " + r.reason + "."; return; }
        f.gtin = r.gtin;
        if (!f.digitalLink) f.digitalLink = digitalLink(r.gtin, RESOLVER_DEFAULT);
      }
      if (!f.name && !f.brand && !f.gtin && !f.canonical && !f.digitalLink) {
        err.hidden = false; err.textContent = "Fill in at least one field before adding identity."; return;
      }
      if (f.canonical && !/^https?:\/\//i.test(f.canonical)) { err.hidden = false; err.textContent = "The product URL needs to start with https://"; return; }

      readFileBytes(picked).then(function (bytes) {
        var outBytes;
        try { outBytes = writeImageIdentity(bytes, f); }
        catch (e) { err.hidden = false; err.textContent = e.message; return; }
        var type = isPng(bytes) ? "image/png" : "image/jpeg";
        var blob = new Blob([outBytes], { type: type });
        var name = picked.name.replace(/(\.[a-z]+)$/i, "") + "-identified" + (isPng(bytes) ? ".png" : ".jpg");
        m.guard = true;
        track("image_enriched", { type: isPng(bytes) ? "png" : "jpeg" });
        function row(k, v) { return v ? '<div class="tl-kv"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + "</span></div>" : ""; }
        out.innerHTML = '<div class="tl-card"><p class="tl-k">Product identity added</p>' +
          row("Product", f.name) + row("Brand", f.brand) + row("GTIN", f.gtin) +
          row("Digital Link", f.digitalLink) + row("Canonical URL", f.canonical) +
          '<div class="tl-btns"><button type="button" class="tl-btn pri" id="tlDl">Download image</button>' +
          '<button type="button" class="tl-btn" id="tlIns">Inspect it</button>' +
          '<button type="button" class="tl-btn" id="tlAg">Start again</button></div></div>';
        out.querySelector("#tlDl").addEventListener("click", function () { saveBlob(name, blob); });
        out.querySelector("#tlIns").addEventListener("click", function () {
          m.guard = false;
          toolImageInspect({ file: new File([outBytes], name, { type: type }) });
        });
        out.querySelector("#tlAg").addEventListener("click", function () { m.guard = false; toolImageEmbed(); });
      });
    }
    if (preset && preset.file) { picked = preset.file; render(); }
    m.focus();
  }

   

  function toolReadiness() {
    var m = modal({ size: "l", title: "DPP Readiness Checker",
                    sub: "See how much of your product record is already usable, what can be established and what is still missing." });
    entry();

    function entry() {
      m.guard = false;
      m.body.innerHTML =
        '<div class="tl-routes">' +
        '<button type="button" class="tl-route" data-r="file"><b>Upload product data</b>' +
        "<span>A spreadsheet or CSV export from your own system. We clean it, map the columns and score what is there.</span></button>" +
        '<button type="button" class="tl-route minor" data-r="gtin"><b>Enter a GTIN</b>' +
        "<span>Check a single product from its barcode.</span></button>" +
        '<button type="button" class="tl-route minor" data-r="url"><b>Paste a product URL</b>' +
        "<span>Not available yet.</span></button>" +
        "</div>" +
        '<p class="tl-hint">Readiness indicates the current state of your product information. It is not a legal ' +
        "certification or a conformity decision.</p>";
      m.footer('<span class="tl-note">Your file is read in your browser and never uploaded.</span>');
      m.body.addEventListener("click", function (e) {
        var b = e.target.closest("[data-r]"); if (!b) return;
        var r = b.getAttribute("data-r");
        if (r === "file") routeFile();
        if (r === "gtin") routeGtin();
        if (r === "url") routeUrl();
      });
      track("dpp_readiness_started", {});
       
      m.focus();
    }

    function back() {
      return '<div class="tl-btns"><button type="button" class="tl-btn" data-back>Start again</button></div>';
    }
    function wireBack() {
      var b = m.body.querySelector("[data-back]");
      if (b) b.addEventListener("click", entry);
    }

     
    function routeUrl() {
      m.body.innerHTML = '<div class="tl-card"><p class="tl-k">Paste a product URL</p>' +
        "<p class=\"tl-hint\">This route is not built. Reading someone else's page needs a server-side fetch with its own " +
        "safeguards, and this site is static, so there is nothing here that could do it honestly. Until that exists, " +
        "upload your product data or check a GTIN.</p>" + back() + "</div>";
      wireBack();
    }

     
    function routeGtin() {
      m.body.innerHTML =
        '<div class="tl-row"><label class="tl-lbl" for="tlRG">GTIN</label>' +
        '<input class="tl-in mono" id="tlRG" inputmode="numeric" placeholder="5012345678901">' +
        '<span class="tl-hint">We check the number, then look for a public product record for it.</span>' +
        '<div class="tl-err" id="tlErr" hidden></div></div>' +
        '<div class="tl-btns"><button type="button" class="tl-btn pri" id="tlGo">Check</button>' +
        '<button type="button" class="tl-btn" data-back>Start again</button></div><div id="tlOut"></div>';
      wireBack();
      var input = m.body.querySelector("#tlRG"), err = m.body.querySelector("#tlErr"), out = m.body.querySelector("#tlOut");
      function go() {
        err.hidden = true; out.innerHTML = "";
        var r = normaliseGtin(input.value);
        if (!r.ok) { err.hidden = false; err.textContent = "That is not a valid GTIN: " + r.reason + "."; return; }
        out.innerHTML = '<p class="tl-note"><span class="tl-sp"></span> Looking for a public product record</p>';
        lookupGtin(r.gtin).then(function (rec) {
          if (!rec) {
            out.innerHTML = '<div class="tl-card"><p class="tl-k">Result</p>' +
              '<div class="tl-kv"><span class="k">GTIN</span><span class="v mono">' + esc(r.gtin) + "</span></div>" +
              '<div class="tl-kv"><span class="k">Status</span><span class="v"><span class="tl-pill warn"><i></i>Valid, not identified</span></span></div>' +
              "<p class=\"tl-hint\">The number is a valid GTIN, but we could not establish enough public product data to " +
              "score it confidently. Upload your product data instead and we will score what you hold.</p>" +
              '<div class="tl-btns"><button type="button" class="tl-btn pri" data-up>Upload product data</button>' +
              '<button type="button" class="tl-btn" data-back>Start again</button></div></div>';
            wireBack();
            m.body.querySelector("[data-up]").addEventListener("click", routeFile);
            return;
          }
          var cat = detectCategory([rec.categories, rec.name, rec.materials].join(" "));
          var one = scoreRecord(rec, cat);
          one.qLow = one.qHigh = one.questions;
          one.missing = one.fields.filter(function (f) { return !f.evidenceItem && (f.state === "NEEDS_INPUT" || f.state === "CHECK"); })
            .map(function (f) { return { key: f.key, label: f.label, rows: 1 }; });
          showResult(one, { source: rec._source, single: rec });
        }).catch(function () {
          out.innerHTML = '<p class="tl-err">The lookup could not be reached from this page. Upload your product data instead.</p>' + back();
          wireBack();
        });
      }
      m.body.querySelector("#tlGo").addEventListener("click", go);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      m.focus();
    }

     
    function routeFile() {
      m.body.innerHTML = "";
      var steps = node("div");
      m.body.appendChild(dropzone(handle, ".csv,.tsv,.xlsx,.xls,text/csv", "Drop a CSV or Excel file here"));
      m.body.appendChild(steps);
      m.body.insertAdjacentHTML("beforeend", back());
      wireBack();

      function step(list) {
        steps.innerHTML = '<ul class="tl-steps">' + list.map(function (s) {
          return '<li class="' + (s[1] ? "on" : "") + '"><span class="m">' + (s[1] ? "&#10003;" : "") + "</span><b>" + esc(s[0]) + "</b></li>";
        }).join("") + "</ul>";
      }

      function handle(file) {
        step([["Product data loaded", false]]);
        readGrid(file).then(function (grid) {
          if (!grid || !grid.length) throw new Error("That file has no rows in it.");
          step([["Product data loaded", true], ["File cleaned", false]]);
          var cleaned = cleanGrid(grid);
          if (!cleaned.rows.length) throw new Error("Every row in that file was blank, a total or a note. There is nothing to score.");
          step([["Product data loaded", true], ["File cleaned", true], ["Product fields mapped", false]]);
          var map = mapColumns(cleaned.headers, cleaned.rows);
          var known = Object.keys(map).filter(function (k) { return k.charAt(0) !== "_"; });
          if (!known.length) throw new Error("No column in that file matched a product field we recognise.");
          step([["Product data loaded", true], ["File cleaned", true], ["Product fields mapped", true], ["Readiness calculated", false]]);
          var recs = cleaned.rows.map(function (row) {
            var rec = {};
            known.forEach(function (k) { rec[k] = row[map[k]] || ""; });
            return rec;
          });
          var catText = recs.slice(0, 200).map(function (r) { return [r.categories, r.name, r.materials].join(" "); }).join(" ");
          var cat = detectCategory(catText);
          var scores = recs.map(function (r) { return scoreRecord(r, cat); });
          var agg = aggregate(scores);
          track("dpp_readiness_completed", { today: agg.pct, projected: agg.projected, category: cat });
          m.guard = true;
          showResult(agg, { file: file, cleaned: cleaned, map: map, recs: recs, category: cat });
        }).catch(function (e) {
          steps.innerHTML = '<p class="tl-err">' + esc(e.message || "That file could not be read.") + "</p>";
        });
      }
    }

    function aggregate(scores) {
      var first = scores[0];
      var out = { category: first.category, template: first.template, rows: scores.length,
                  fields: [], counts: { READY: 0, ESTABLISHABLE: 0, NEEDS_INPUT: 0, CHECK: 0, UNKNOWN: 0 } };
      first.fields.forEach(function (f, i) {
        var tally = {}, cov = 0, qua = 0, evi = 0;
        scores.forEach(function (s) {
          var g = s.fields[i];
          tally[g.state] = (tally[g.state] || 0) + 1;
          cov += g.coverage; qua += g.quality; evi += g.evidence;
        });
         
        var order = ["NEEDS_INPUT", "UNKNOWN", "CHECK", "ESTABLISHABLE", "READY"];
        var state = "READY";
        for (var k = 0; k < order.length; k++) {
          if ((tally[order[k]] || 0) / scores.length >= 0.25) { state = order[k]; break; }
        }
        var n = scores.length;
        out.fields.push({ key: f.key, label: f.label, state: state, evidenceItem: f.evidenceItem,
                          why: f.evidenceItem ? f.why : (tally.READY || 0) + " of " + n + " rows usable",
                          coverage: cov / n, quality: qua / n, evidence: evi / n });
        out.counts[state] = (out.counts[state] || 0) + 1;
      });
      var n = out.fields.length || 1;
      function avg(k) { return out.fields.reduce(function (a, f) { return a + f[k]; }, 0) / n; }
      var cov = avg("coverage"), qua = avg("quality"), evi = avg("evidence");
      out.coverage = Math.round(cov * 100);
      out.quality = Math.round(qua * 100);
      out.evidence = Math.round(evi * 100);
      out.pct = Math.round((cov * WEIGHTS.coverage + qua * WEIGHTS.quality + evi * WEIGHTS.evidence) * 100);
      out.total = out.fields.length;
      out.ready = out.counts.READY;
      out.projected = Math.round(scores.reduce(function (a, x) { return a + x.projected; }, 0) / scores.length);
      var qs = scores.map(function (x) { return x.questions; });
      out.qLow = Math.min.apply(null, qs); out.qHigh = Math.max.apply(null, qs);
      out.docs = first.docs;
      out.missing = first.fields.map(function (f, i) {
        if (f.evidenceItem) return null;
        var rows = scores.filter(function (x) { var g = x.fields[i]; return g.state === "NEEDS_INPUT" || g.state === "CHECK"; }).length;
        return rows ? { key: f.key, label: f.label, rows: rows } : null;
      }).filter(Boolean).sort(function (a, b) { return b.rows - a.rows; });
      return out;
    }

    var TIPS = {
      name: "Add a product name column.",
      brand: "Add a brand or manufacturer column.",
      materials: "Add a fibre composition column, like 95% cotton and 5% elastane. Or give the engine a tech pack or care label photo and it reads it for you.",
      origin: "Add a country of origin column.",
      repairability: "Say how each product can be repaired, or that it can't. One line per product is enough.",
      recycled_content: "Ask your supplier for recycled content. It has to be declared, so it's worth asking early.",
      chemistry: "Add battery chemistry from the datasheet, for example LFP or NMC.",
      capacity: "Add rated capacity from the datasheet, in Ah or Wh.",
      carbon: "Add product weight so the engine can model the carbon footprint.",
      net_content: "Add a weight or quantity column, with its unit.",
      operator: "Name the business responsible for the product in the EU.",
      categories: "Add a product category column.",
      ingredients_text: "Add an ingredients column.",
      allergens: "Add an allergens column.",
      nutrition: "Add the nutrition declaration.",
      substances_of_concern: "Check the formula against the restricted-substance lists and note the result."
    };
    var STATE_UI = {
      READY: ["good", "Ready"], ESTABLISHABLE: ["", "Can be established"],
      NEEDS_INPUT: ["warn", "Needs input"], CHECK: ["warn", "Check"], UNKNOWN: ["bad", "Unknown"]
    };

    function showResult(s, ctx) {
      var tpl = s.template;
      var cleanBlock = "";
      if (ctx && ctx.cleaned) {
        var st = ctx.cleaned.stats;
        var bits = [[st.rows_in, "rows read"], [st.blank_rows, "blank rows removed"],
                    [st.dupe_rows, "duplicate rows removed"], [st.total_rows, "total rows lifted out"],
                    [st.note_rows, "footnote rows lifted out"], [st.dupe_columns, "duplicate columns renamed"],
                    [st.excel_errors, "Excel error cells cleared"], [st.cells_tidied, "cells tidied"],
                    [Object.keys(ctx.map).filter(function (k) { return k.charAt(0) !== "_"; }).length, "product fields detected"]]
          .filter(function (b) { return b[0]; });
        cleanBlock = '<div class="tl-card"><p class="tl-k">We cleaned your file</p>' +
          bits.map(function (b) {
            return '<div class="tl-kv"><span class="k">' + b[0].toLocaleString() + '</span><span class="v">' + esc(b[1]) + "</span></div>";
          }).join("") +
          (st.header_row ? '<p class="tl-hint">The header was on row ' + (st.header_row + 1) +
            ", so the rows above it were treated as a title block.</p>" : "") +
          (ctx.map._inferred_gtin ? '<p class="tl-hint">Column "' + esc(ctx.map._inferred_gtin) +
            '" holds valid barcodes, so it was read as the GTIN column.</p>' : "") +
          "</div>";
      }

      function meter(label, v) {
        return '<div class="tl-meter"><span class="n">' + esc(label) + '</span><span class="tl-bar"><i data-pct="' +
          v + '"></i></span><span class="t">' + v + "%</span></div>";
      }
      var ready = s.counts.READY || 0, est = s.counts.ESTABLISHABLE || 0,
          need = (s.counts.NEEDS_INPUT || 0) + (s.counts.CHECK || 0), unk = s.counts.UNKNOWN || 0;

      var single = !(s.rows > 1), total = s.rows || 1;
      var qLine;
      if (!s.qHigh) qLine = single ? "Nothing left to ask. Your passport can be completed now." : "Nothing left to ask. Your passports can be completed now.";
      else qLine = "Answer " + (s.qLow === s.qHigh ? s.qHigh : s.qLow + " to " + s.qHigh) + " question" + (s.qHigh === 1 ? "" : "s") +
        (single ? " and your passport can be completed." : " and your passports can be completed.");
      var docLine = (s.docs && s.docs.length) ? "Then add your " + s.docs.join(" and ") + "." : "";
      var gtinGap = (s.missing || []).filter(function (x) { return x.key === "gtin"; })[0];
      var tips = (s.missing || []).filter(function (x) { return x.key !== "gtin" && TIPS[x.key]; }).slice(0, 2);
      var signedIn = !!(window.SignalAuth && SignalAuth.user);
      track("readiness_projection_shown", { today: s.pct, projected: s.projected, questions_low: s.qLow,
                                            questions_high: s.qHigh, category: s.category });

      m.body.innerHTML = cleanBlock +
        '<div class="tl-card"><p class="tl-k">Your readiness</p>' +
        '<div class="tl-proj"><div><div class="tl-score-n"><span class="tl-approx">~</span>' + s.pct + "<small>%</small></div>" +
        '<div class="tl-score-l">Today</div></div>' +
        '<span class="tl-proj-to" aria-hidden="true">&rarr;</span>' +
        '<div><div class="tl-score-n tl-cob">' + s.projected + "<small>%</small></div>" +
        '<div class="tl-score-l"><b>With the engine, projected now</b></div></div></div>' +
        '<p class="tl-headline">' + esc(qLine) + (docLine ? " " + esc(docLine) : "") + "</p>" +
        "<div>" + meter("Coverage", s.coverage) + meter("Quality", s.quality) + meter("Evidence", s.evidence) + "</div>" +
        '<div class="tl-counts">' +
        '<div class="tl-count"><b>' + ready + "</b><span>ready</span></div>" +
        '<div class="tl-count"><b>' + est + "</b><span>the engine can establish</span></div>" +
        '<div class="tl-count"><b>' + need + "</b><span>need you</span></div>" +
        '<div class="tl-count"><b>' + unk + "</b><span>unknown</span></div></div>" +
        '<p class="tl-hint">' + (tpl.model ? esc(tpl.model) + " " : "") +
        (s.rows ? "Across " + s.rows.toLocaleString() + " products. A field counts as ready for the portfolio when fewer than a quarter of rows are in a worse state. " : "") +
        "The projection counts only what the engine has a real way to establish from what you gave it.</p>" +
        "</div>" +
        ((tips.length || gtinGap) ? '<div class="tl-card"><p class="tl-k">What would lift it most</p><ul class="tl-tips">' +
          tips.map(function (t) {
            return "<li>" + esc(TIPS[t.key]) + (single ? "" : ' <span class="tl-tip-n">Missing for ' + t.rows.toLocaleString() + " of " + total.toLocaleString() + " products.</span>") + "</li>";
          }).join("") +
          (gtinGap ? "<li>" + (single ? "This product has no valid GTIN. " : esc(gtinGap.rows.toLocaleString() + " of " + total.toLocaleString() + " products have no valid GTIN. ")) +
            "A GTIN gives the engine a stronger product identity to resolve against. " +
            '<a href="https://www.gs1uk.org/about-us/membership/get-a-barcode" target="_blank" rel="noopener">Get one from GS1 UK &#8599;</a></li>' : "") +
          "</ul></div>" : "") +
        '<div class="tl-card tl-launch"><span class="tl-free">Free</span>' +
        '<button type="button" class="tl-btn pri tl-big" data-a="launch">' + (signedIn ? "Launch it live in Workspace" : "Sign in to launch it live") + "</button>" +
        '<p class="tl-hint">Free to start with 5 credits. One credit publishes one passport.</p></div>' +
        '<div class="tl-card"><p class="tl-k">' + esc(tpl.label) + "</p>" +
        '<p class="tl-hint">' + esc(tpl.note) + "</p>" +
        '<ul class="tl-fields">' + s.fields.map(function (f) {
          var ui = STATE_UI[f.state] || ["", f.state];
          return '<li><span class="lb">' + esc(f.label) + '</span><span class="st"><span class="tl-pill ' + ui[0] +
            '"><i></i>' + esc(ui[1]) + "</span></span>" +
            '<p class="why">' + esc(f.why || "") + "</p></li>";
        }).join("") + "</ul></div>" +
        '<div class="tl-btns" id="tlRA">' +
        (ctx && ctx.cleaned ? '<button type="button" class="tl-btn pri" data-a="clean">Download cleaned file</button>' : "") +
        '<button type="button" class="tl-btn" data-a="assess">Download assessment</button>' +
        '<button type="button" class="tl-btn" data-a="again">Start again</button></div>' +
        '<p class="tl-hint">Readiness indicates the current state of your product information. It is not a legal ' +
        "certification or a conformity decision.</p>";

      [].forEach.call(m.body.querySelectorAll(".tl-bar i"), function (i) {
        i.style.setProperty("--tl-pct", i.getAttribute("data-pct") + "%");
      });

      var launch = m.body.querySelector("[data-a=launch]");
      if (launch) launch.addEventListener("click", function () {
        track("readiness_subscribe_click", { source: "readiness_checker" });
        if (window.SignalAuth && SignalAuth.user) { location.href = "/workspace"; return; }
        if (window.SignalAuth && SignalAuth.signIn) { m.guard = false; SignalAuth.signIn(); return; }
        location.href = "/workspace";
      });
      m.body.querySelector("#tlRA").addEventListener("click", function (e) {
        var b = e.target.closest("[data-a]"); if (!b) return;
        var a = b.getAttribute("data-a");
        if (a === "again") { m.guard = false; entry(); return; }
        if (a === "assess") {
          var payload = {
            generatedAt: new Date().toISOString(),
            generatedBy: "ActivateDigital tools " + TOOL_VERSION,
            note: "Operational product-data readiness. Not a legal certification or conformity decision.",
            category: s.category, categoryLabel: tpl.label,
            weights: WEIGHTS,
            readiness: { headline: s.pct, coverage: s.coverage, quality: s.quality, evidence: s.evidence },
            counts: s.counts, rows: s.rows || 1,
            fields: s.fields.map(function (f) { return { field: f.key, label: f.label, state: f.state, note: f.why }; }),
            cleaning: ctx && ctx.cleaned ? ctx.cleaned.stats : null
          };
          saveText("dpp-readiness-assessment.json", JSON.stringify(payload, null, 2), "application/json");
          return;
        }
        if (a === "clean" && ctx && ctx.cleaned) {
          track("cleaned_file_downloaded", {});
          var rows = [ctx.cleaned.headers].concat(ctx.cleaned.rows);
          var csv = rows.map(function (r) {
            return r.map(function (c) {
              c = String(c == null ? "" : c);
              return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c;
            }).join(",");
          }).join("\r\n");
          var base = (ctx.file.name || "product-data").replace(/\.[a-z]+$/i, "");
          saveText(base + "_cleaned.csv", "﻿" + csv, "text/csv;charset=utf-8");
        }
      });
    }
  }

  function readGrid(file) {
    var name = (file.name || "").toLowerCase();
    if (/\.(xlsx|xls)$/.test(name)) {
      return loadScript("/assets/vendor/xlsx.min.js?v=b70c6403", "XLSX").then(function (XLSX) {
        return file.arrayBuffer().then(function (buf) {
          var wb = XLSX.read(new Uint8Array(buf), { type: "array" });
          var sheet = wb.SheetNames.filter(function (n) { return !/do not use/i.test(n); })[0] || wb.SheetNames[0];
          return XLSX.utils.sheet_to_json(wb.Sheets[sheet], { header: 1, raw: false, defval: "" });
        });
      });
    }
    return file.text().then(function (t) { return parseCsv(t.replace(/^﻿/, "")); });
  }

   
  var OFF = [
    ["world.openfoodfacts.org", "Open Food Facts"],
    ["world.openbeautyfacts.org", "Open Beauty Facts"],
    ["world.openproductsfacts.org", "Open Products Facts"]
  ];
  function lookupGtin(g) {
    var fields = "product_name,brands,categories,quantity,ingredients_text,allergens,origins,nutriments,labels";
    var i = 0;
    function next() {
      if (i >= OFF.length) return Promise.resolve(null);
      var host = OFF[i][0], label = OFF[i][1];
      i++;
      var ctl = new AbortController();
      var t = setTimeout(function () { ctl.abort(); }, 7000);
      return fetch("https://" + host + "/api/v2/product/" + encodeURIComponent(g) + ".json?fields=" + fields,
                   { signal: ctl.signal })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          clearTimeout(t);
          var p = d && d.product;
          if (!p || !p.product_name) return next();
          return {
            gtin: g, name: p.product_name || "", brand: p.brands || "", categories: p.categories || "",
            net_content: p.quantity || "", ingredients_text: p.ingredients_text || "",
            allergens: p.allergens || "", origin: p.origins || "",
            nutrition: (p.nutriments && Object.keys(p.nutriments).length) ? "declared" : "",
            _source: label
          };
        })
        .catch(function () { clearTimeout(t); return next(); });
    }
    return next();
  }

   

  var TOOLS = {
    "digital-link": toolDigitalLink,
    "image-embed": toolImageEmbed,
    "image-inspect": toolImageInspect,
    "gtin": toolGtin,
    "readiness": toolReadiness
  };

  window.ADTools = {
    open: function (id, host) {
      var fn = TOOLS[id];
      if (!fn) return false;
      track("tool_opened", { tool: id, inline: !!host });
      INLINE = host || null;
      OPENING = id;
      try { fn(); } finally { INLINE = null; OPENING = null; }
      return true;
    }
  };
})();
