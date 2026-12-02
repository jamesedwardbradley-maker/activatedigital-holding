 
(function () {
  "use strict";

  var SRC = "/assets/knowledge-search.json";
  var STOP = ("the a an and or of for to in on with what is are does do how why when which vs " +
              "your you can need must be it its this that").split(" ");
  var STOPS = {}; STOP.forEach(function (w) { STOPS[w] = 1; });

   
  var KIND = {
    food:         "food foods beverage drink supplement supplements",
    textile:      "textile textiles fibre garment apparel clothing footwear shoe shoes",
    battery:      "battery batteries",
    electronics:  "electronics electronic ict appliance appliances",
    construction: "construction cement steel aluminium",
    vehicle:      "vehicle vehicles automotive tyre tyres",
    chemical:     "detergent detergents",
    toy:          "toy toys",
    cosmetic:     "cosmetic cosmetics beauty"
  };
   
  var ACC = {
    food:         KIND.food + " allergen allergens nutrition nutritional ingredient ingredients edible" +
                  " sauce ketchup mayonnaise noodle noodles pasta rice cereal snack snacks biscuit" +
                  " chocolate confectionery spread seasoning spice soup crisps bar juice water cola" +
                  " coffee tea beer wine soda squash yoghurt cheese milk butter oil vinegar kit meal",
    textile:      KIND.textile + " knitwear fabric wool cotton linen merino jumper shirt trouser" +
                  " jacket coat sock dress denim polyester nylon",
    battery:      KIND.battery + " cell cells chemistry mah powerbank",
    electronics:  KIND.electronics + " device charger cable adapter headphone speaker laptop phone",
    construction: KIND.construction + " concrete insulation timber",
    vehicle:      KIND.vehicle + " car bike scooter",
    chemical:     KIND.chemical + " cleaning bleach softener",
    toy:          KIND.toy + " figure puzzle",
    cosmetic:     KIND.cosmetic + " shampoo lotion cream serum"
  };
  function set(str) { var o = {}; str.split(" ").forEach(function (w) { if (w) o[w] = 1; }); return o; }
  for (var k in KIND) { KIND[k] = set(KIND[k]); ACC[k] = set(ACC[k]); }

  function toks(s) {
    var out = {}, m = String(s || "").toLowerCase().match(/[a-z0-9]+/g) || [];
    for (var i = 0; i < m.length; i++) if (m[i].length > 2 && !STOPS[m[i]]) out[m[i]] = 1;
    return out;
  }
  function hits(a, b) { var n = 0; for (var w in a) if (b[w]) n++; return n; }
  function domainsOf(text, table) {
    var t = toks(text), out = {};
    for (var d in table) if (hits(t, table[d])) out[d] = 1;
    return out;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var cache = null;
  function index() {
    if (cache) return cache;
    cache = (window.ADFetch || window.fetch)(SRC)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.resources) return null;
        var syn = {};
        (d.concepts || []).forEach(function (c) {
          [c.n].concat(c.s || []).forEach(function (s) { if (s) syn[String(s).toLowerCase()] = c.id; });
        });
        d.resources.forEach(function (r) {
          r._kind = domainsOf(r.t, KIND);
          r._kw = toks((r.k || []).join(" "));
          r._t = toks(r.t);
          r._q = toks(r.q);
          r._c = {}; (r.c || []).forEach(function (x) { r._c[String(x).toLowerCase()] = 1; });
        });
        d._syn = syn;
        return d;
      })
      .catch(function () { return null; });
    return cache;
  }

  function profile(products, syn) {
    var words = {}, cons = {}, dom = {}, blob = "";
    (products || []).forEach(function (p) {
       
      var s = [p && p.name, p && p.brand, p && p.sections, p && p.category, p && p.categories]
              .filter(Boolean).join(" ");
      blob += " " + s;
      var t = toks(s); for (var w in t) words[w] = 1;
      var d = domainsOf(s, ACC); for (var x in d) dom[x] = 1;
    });
    blob = blob.toLowerCase();
    for (var phrase in syn) if (blob.indexOf(phrase) >= 0) cons[syn[phrase]] = 1;
    return { words: words, cons: cons, dom: dom, any: blob.trim().length > 0 };
  }

  function score(r, p) {
    var kindNamed = false, shares = false, d;
    for (d in r._kind) { kindNamed = true; if (p.dom[d]) shares = true; }
     
    if (kindNamed && !shares) return -1;

    var s = 4 * hits(r._c, p.cons) + 3 * hits(r._kw, p.words) +
            hits(r._t, p.words) + hits(r._q, p.words);
    if (kindNamed && shares) s += 8;
    return s;
  }

   
  function isHub(u) { return (String(u || "").split("/").filter(Boolean).length) < 3; }

  function pick(d, products, n) {
    var p = profile(products, d._syn || {}), out = [];
    d.resources.forEach(function (r) {
      if (isHub(r.u)) return;
      var s = score(r, p);
      if (s > 0) out.push([s, r]);
    });
    out.sort(function (a, b) { return b[0] - a[0] || a[1].t.localeCompare(b[1].t); });
    return out.slice(0, n || 2).map(function (x) { return x[1]; });
  }

  var CSS =
    ".adkf{display:flex;align-items:stretch;background:#fff;border:1px solid var(--rule,#E4E8EE);" +
      "border-radius:12px;overflow:hidden;margin:0 0 16px}" +
    ".adkf-l{flex:none;width:150px;padding:14px 16px;border-right:1px solid var(--rule,#E4E8EE);" +
      "display:flex;flex-direction:column;justify-content:center;gap:3px}" +
    ".adkf-l b{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#8794A6;font-weight:500}" +
    ".adkf-l span{font-size:12px;color:#8794A6}" +
    ".adkf a{flex:1;min-width:0;padding:14px 18px;text-decoration:none;color:inherit;display:flex;" +
      "flex-direction:column;gap:2px;border-right:1px solid var(--rule,#E4E8EE)}" +
    ".adkf a:last-child{border-right:0}" +
    ".adkf a:hover{background:#F7F9FC}" +
    ".adkf a:focus-visible{outline:2px solid #0B67D0;outline-offset:-2px}" +
    ".adkf .t{font-size:13px;font-weight:500;color:#1B2434;line-height:1.35}" +
    ".adkf .m{font-size:11.5px;color:#8794A6}" +
    "@media(max-width:760px){.adkf{flex-direction:column}" +
      ".adkf-l{width:auto;border-right:0;border-bottom:1px solid var(--rule,#E4E8EE)}" +
      ".adkf a{border-right:0;border-bottom:1px solid var(--rule,#E4E8EE)}}";

  function styles() {
    if (document.getElementById("adkf-css")) return;
    var s = document.createElement("style");
    s.id = "adkf-css"; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function render(mount, products, opts) {
    opts = opts || {};
    try {
      if (!mount) return Promise.resolve(0);
      return index().then(function (d) {
        if (!d) return 0;
        var got = pick(d, products, opts.count || 2);
        if (!got.length) return 0;
        styles();
        var h = '<div class="adkf-l"><b>' + esc(opts.label || "From your Knowledge Hub") +
                "</b><span>" + esc(opts.note || "matched to what you sell") + "</span></div>";
        got.forEach(function (r) {
          h += '<a href="' + esc(r.u) + '"><span class="t">' + esc(r.t.split("|")[0].trim()) +
               '</span><span class="m">' + esc(r.terr || "Knowledge") + "</span></a>";
        });
        mount.innerHTML = h;
        mount.className = "adkf";
        return got.length;
      }).catch(function () { return 0; });
    } catch (e) { return Promise.resolve(0); }
  }

  window.ADKnowledgeFeed = { render: render };
})();
