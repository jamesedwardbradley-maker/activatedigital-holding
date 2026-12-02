 
(function () {
  "use strict";

  var KEY = "ad_preview_v1";

  function want() {
    try {
      if (/[?&]preview=0/.test(location.search)) { sessionStorage.removeItem(KEY); return false; }
      if (/[?&]preview=1/.test(location.search)) { sessionStorage.setItem(KEY, "1"); return true; }
      return sessionStorage.getItem(KEY) === "1";
    } catch (e) {
      return /[?&]preview=1/.test(location.search);
    }
  }

  var ON = want();
  window.ADPreview = ON;
  if (!ON) return;

  var PAGES = [
    { href: "/",                    label: "Public home",   note: "index.html" },
    { href: "/home",               label: "Home, live",    note: "home.html" },
    { href: "/workspace",          label: "Workspace, live",   note: "workspace.html" },
    { href: "/about",              label: "About",         note: "about.html" }
  ];

  var here = location.pathname.replace(/\/+$/, "") || "/";

  var css = document.createElement("style");
  css.textContent =
    "#adPv{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;align-items:stretch;" +
      "background:#0A1A30;color:#fff;font:500 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;" +
      "box-shadow:0 -8px 24px -14px rgba(0,0,0,.6)}" +
    "#adPv .pv-t{display:flex;align-items:center;gap:7px;padding:0 13px;flex:none;" +
      "font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5)}" +
    "#adPv .pv-t i{width:5px;height:5px;border-radius:50%;background:#3B8EE8;display:block}" +
    "#adPv .pv-l{display:flex;align-items:stretch;overflow-x:auto;flex:1;min-width:0;scrollbar-width:none}" +
    "#adPv .pv-l::-webkit-scrollbar{display:none}" +
    "#adPv a{display:flex;flex-direction:column;justify-content:center;gap:2px;padding:8px 14px;" +
      "color:rgba(255,255,255,.72);text-decoration:none;white-space:nowrap;" +
      "border-left:1px solid rgba(255,255,255,.09)}" +
    "#adPv a:hover{background:rgba(255,255,255,.07);color:#fff}" +
    "#adPv a.on{background:#0B67D0;color:#fff}" +
    "#adPv a b{font-weight:600;font-size:12px}" +
    "#adPv a span{font-size:9.5px;font-family:ui-monospace,Menlo,Consolas,monospace;opacity:.55}" +
    "#adPv .pv-x{flex:none;border:0;background:none;color:rgba(255,255,255,.5);cursor:pointer;" +
      "padding:0 14px;font:500 11px/1 inherit;border-left:1px solid rgba(255,255,255,.09)}" +
    "#adPv .pv-x:hover{color:#fff;background:rgba(255,255,255,.07)}" +
    "@media(max-width:760px){#adPv .pv-t{display:none}}";
  (document.head || document.documentElement).appendChild(css);

  function build() {
    if (document.getElementById("adPv")) return;

    var bar = document.createElement("div");
    bar.id = "adPv";

    var tag = document.createElement("span");
    tag.className = "pv-t";
    tag.innerHTML = '<i></i>Preview';
    bar.appendChild(tag);

    var list = document.createElement("div");
    list.className = "pv-l";
    PAGES.forEach(function (p) {
      var a = document.createElement("a");
      a.href = p.href + "?preview=1";
      if (p.href.replace(/\/+$/, "") === here) a.className = "on";
      a.innerHTML = "<b></b><span></span>";
      a.firstChild.textContent = p.label;
      a.lastChild.textContent = p.note;
      list.appendChild(a);
    });
    bar.appendChild(list);

    var off = document.createElement("button");
    off.className = "pv-x";
    off.type = "button";
    off.textContent = "Turn off";
    off.addEventListener("click", function () {
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      location.href = location.pathname + "?preview=0";
    });
    bar.appendChild(off);

    document.body.appendChild(bar);

     
    var h = bar.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--ad-pv-h", h + "px");
    document.body.style.paddingBottom =
      "calc(" + (getComputedStyle(document.body).paddingBottom || "0px") + " + " + h + "px)";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
