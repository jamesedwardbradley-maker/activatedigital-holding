 
(function () {
  "use strict";

  var LANDING = "/";
  var TARGET  = "/workspace";
  var HOLD_MAX = 2000;
  var PREVIEW = "ad_preview_v1";

   
  var path = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "")
                              .replace(/\/+$/, "") || "/";
  if (path !== LANDING) return;

  var root = document.documentElement;

  function ss(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

   
  function looksSignedIn() {
    if (root.className.indexOf("ad-signed") > -1) return true;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf("firebase:authUser:") !== 0) continue;
        var u = JSON.parse(localStorage.getItem(k) || "null");
        return !!(u && u.uid);
      }
    } catch (e) {}
    return false;
  }

   
  var previewing = window.__adStay || (ss(PREVIEW) === "1") || /[?&]preview=1/.test(location.search);

  var css = document.createElement("style");
  css.textContent = "html.ad-hold{background:#fff}html.ad-hold body{visibility:hidden}";
  (document.head || root).appendChild(css);

   
  var held = false;
  if (!previewing && looksSignedIn()) {
    root.classList.add("ad-hold");
    held = true;
  }

  function reveal() {
    if (!held) return;
    held = false;
    root.classList.remove("ad-hold");
  }

   
  var failsafe = setTimeout(reveal, HOLD_MAX);

  var went = false;
  function go() {
    if (went) return;
    went = true;
    clearTimeout(failsafe);
    location.replace(TARGET);
  }

   
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { went = false; reveal(); }
  });

  function saw(user) {
    if (user) {
      if (previewing) { reveal(); return; }
      go();
      return;
    }
     
    if (window.ADIsStartupNull && window.ADIsStartupNull(user)) return;
    clearTimeout(failsafe);
    reveal();
  }

   
  (function chain() {
    var cfg = window.SignalAuthConfig || (window.SignalAuthConfig = {});
    var prev = cfg.onChange;
    cfg.onChange = function (u) {
      if (typeof prev === "function") { try { prev(u); } catch (e) {} }
      try { saw(u); } catch (e) {}
    };
  })();

  (function bind() {
    if (window.SignalAuth && typeof window.SignalAuth.onChange === "function") {
      window.SignalAuth.onChange(saw);
      return;
    }
    setTimeout(bind, 60);
  })();
})();
