 
(function () {
  "use strict";

  var root = document.documentElement;
  var BAR = null, BUSY = false, VIEWED = "", OPEN = false;

  function track(name, params) {
    try { if (window.adAnalytics && window.adAnalytics.track) window.adAnalytics.track(name, params || {}); }
    catch (e) {}
  }

  function api(path, body) {
    var f = window.ADFetch || window.fetch;
    var o = { method: body ? "POST" : "GET" };
    if (body) { o.headers = { "Content-Type": "application/json" }; o.body = JSON.stringify(body); }
    return f(path, o).then(function (r) { return r.json().catch(function () { return {}; }); });
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

   
  var CSS =
".ad-acc{position:relative;z-index:30;border-bottom:1px solid rgba(17,51,102,.10);" +
  "background:linear-gradient(180deg,#F7FAFE 0%,#F2F6FC 100%);" +
  "display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transform:translateY(-3px);" +
  "transition:grid-template-rows .42s cubic-bezier(.4,0,.2,1),opacity .3s ease,transform .42s cubic-bezier(.4,0,.2,1),visibility 0s linear .42s}" +
".ad-acc.is-on{grid-template-rows:1fr;opacity:1;visibility:visible;transform:none;transition-delay:0s}" +
".ad-acc-clip{min-height:0;overflow:hidden}" +
".ad-acc-row{display:flex;align-items:baseline;gap:13px;padding:9px 28px;" +
  "font:400 13px/1.45 var(--sans,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);color:#33415A}" +
".ad-acc-pill{flex:none;align-self:center;display:inline-flex;align-items:center;gap:6px;" +
  "font-size:10.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:#8A6410;" +
  "background:#FFF4DE;border:1px solid rgba(138,100,16,.18);border-radius:999px;padding:3px 9px 3px 7px}" +
".ad-acc-pill i{width:5px;height:5px;border-radius:50%;background:currentColor;display:block;" +
  "animation:adAccP 2.6s ease-in-out infinite}" +
"@keyframes adAccP{0%,100%{opacity:.35}50%{opacity:1}}" +
".ad-acc-msg{margin:0;min-width:0}" +
".ad-acc-ways{flex:none;display:flex;align-items:center;gap:14px;white-space:nowrap}" +
".ad-acc-msg b{font-weight:600;color:#1B2942}" +
".ad-acc-k{color:var(--cobalt,#0B67D0);font-weight:600;text-decoration:none;white-space:nowrap}" +
".ad-acc-k:hover{text-decoration:underline}" +
".ad-acc-k .ad-acc-op{opacity:.45;font-weight:500;margin-right:.22em}" +
".ad-acc-act{flex:none;margin-left:auto;align-self:center;display:flex;align-items:center;gap:10px}" +
".ad-acc-lnk{background:none;border:0;padding:0;cursor:pointer;font:500 12.5px/1 inherit;" +
  "color:#5A6779;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}" +
".ad-acc-lnk:hover{color:#1B2942}" +
".ad-acc-f{display:none;align-items:center;gap:7px}" +
".ad-acc.is-code .ad-acc-f{display:flex}" +
".ad-acc.is-code .ad-acc-ask{display:none}" +
".ad-acc-i{width:118px;font:600 13px/1 var(--mono,ui-monospace,Menlo,monospace);letter-spacing:.26em;" +
  "text-align:center;padding:7px 6px;border:1px solid #D6DDE7;border-radius:8px;background:#fff;color:#16181C;" +
  "transition:border-color .16s,box-shadow .16s}" +
".ad-acc-i:focus{outline:0;border-color:var(--cobalt,#0B67D0);box-shadow:0 0 0 3px rgba(11,103,208,.12)}" +
".ad-acc-b{flex:none;font:600 12.5px/1 inherit;padding:8px 13px;border:0;border-radius:8px;" +
  "background:var(--cobalt,#0B67D0);color:#fff;cursor:pointer;transition:background .16s,opacity .16s}" +
".ad-acc-b:hover{background:#0757B8}" +
".ad-acc-b[disabled]{opacity:.45;cursor:default}" +
".ad-acc-m{margin:0;font:500 12.5px/1.3 inherit;color:#B23A2C;white-space:nowrap}" +
".ad-acc-m.ok{color:#0D7A4F}" +
".ad-acc :focus-visible{outline:2px solid var(--cobalt,#0B67D0);outline-offset:3px;border-radius:5px}" +
"@media(max-width:860px){" +
  ".ad-acc-row{flex-wrap:wrap;gap:8px 11px;padding:9px 16px}" +
  ".ad-acc-act{margin-left:0;width:100%}" +
  ".ad-acc-ways{gap:12px;flex-wrap:wrap;white-space:normal}" +
  ".ad-acc-i{width:104px}}" +

 
"html[data-ad-access='pending'] [data-ad-lock],html[data-ad-access='suspended'] [data-ad-lock]{" +
  "opacity:.42;filter:saturate(.25);pointer-events:none;user-select:none;-webkit-user-select:none;" +
  "transition:opacity .3s ease,filter .3s ease}" +
"html[data-ad-access='pending'] [data-ad-lock] *,html[data-ad-access='suspended'] [data-ad-lock] *{" +
  "cursor:default!important}" +

 
".ad-veil{position:fixed;z-index:8;overflow:hidden;display:flex;align-items:flex-start;" +
  "justify-content:center;padding:min(15vh,140px) 16px 24px;" +
  "background:rgba(244,247,251,.34);" +
  "-webkit-backdrop-filter:blur(6px) saturate(.72);backdrop-filter:blur(6px) saturate(.72)}" +
".ad-plate{width:min(430px,calc(100% - 32px));max-height:100%;overflow:auto;" +
  "background:#fff;border:1px solid #E4E9F0;border-radius:14px;padding:24px 26px 22px;text-align:left;" +
  "box-shadow:0 1px 2px rgba(16,22,35,.04),0 34px 70px -40px rgba(16,22,35,.34)}" +
".ad-plate h2{font:600 1.0625rem/1.3 var(--sans,system-ui);letter-spacing:-.018em;color:#16181C;margin:0 0 8px}" +
".ad-plate p{font:400 .875rem/1.55 var(--sans,system-ui);color:#5A6779;margin:0 0 6px}" +
".ad-plate p:last-child{margin-bottom:0}" +
".ad-plate .ad-acc-pill{margin-bottom:13px}" +
"@media(prefers-reduced-motion:reduce){.ad-acc{transition:none}.ad-acc-pill i{animation:none;opacity:.85}}";

  function css() {
    if (document.getElementById("ad-acc-css")) return;
    var s = document.createElement("style");
    s.id = "ad-acc-css"; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  var COPY = {
    pending: {
      k: "Access pending",
      msg: "<b>You're in!</b> Hot Knowledge updates are coming your way to inbox. " +
           "Product access is opening in stages and we will email you the moment yours is ready.",
      plate_h: "Your product access is pending",
      plate_p: ["This is the real workspace. Everything in the rail opens the view it will open " +
                "on the day your access lands.",
                "We will email you when it does."]
    },
    suspended: {
      k: "Access unavailable",
      msg: "<b>Product access is not available on this account right now.</b> " +
           "Knowledge stays open. Get in touch if that looks wrong.",
      plate_h: "Product access is not available",
      plate_p: ["Knowledge stays open to this account. Get in touch if that looks wrong."]
    }
  };

  var LINKS = [
    { t: "Knowledge Hub", href: "/knowledge" },
    { t: "Contact us", href: "/about#action" },
    { t: "My account", act: "account" }
  ];

  function links() {
    return LINKS.map(function (l) {
      return '<a class="ad-acc-k" href="' + esc(l.href || "#") + '"' +
        (l.act ? ' data-act="' + esc(l.act) + '"' : "") +
        '><span class="ad-acc-op" aria-hidden="true">&gt;</span>' + esc(l.t) + "</a>";
    }).join("");
  }

   
  function mount() {
    if (BAR) return BAR;
    css();
    BAR = document.createElement("aside");
    BAR.className = "ad-acc";
    BAR.id = "adAccess";
    BAR.setAttribute("aria-label", "Account access");
    var hdr = document.querySelector("header.sig-hdr");
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(BAR, hdr.nextSibling);
    else (document.body || root).insertBefore(BAR, (document.body || root).firstChild);
    return BAR;
  }

  function publishHeight(on) {
    var row = BAR && BAR.querySelector(".ad-acc-row");
    root.style.setProperty("--ad-acc-h", (on && row ? Math.round(row.offsetHeight) : 0) + "px");
  }

   
  function claimRail() {
    root.classList.add("ad-acc-owns");
    try { document.dispatchEvent(new CustomEvent("ad-access-rail")); }
    catch (e) {
      var ev = document.createEvent("Event");
      ev.initEvent("ad-access-rail", true, true);
      document.dispatchEvent(ev);
    }
  }
  function releaseRail() { root.classList.remove("ad-acc-owns"); }

  function bar(st, offered) {
    var c = COPY[st];
    if (!c) return;
    var el = mount();
    var code = offered
      ? '<button type="button" class="ad-acc-lnk ad-acc-ask" id="adAccAsk">I have an access code</button>' +
        '<div class="ad-acc-f">' +
          '<input class="ad-acc-i" id="adAccCode" inputmode="numeric" autocomplete="one-time-code" ' +
            'maxlength="6" pattern="[0-9]*" placeholder="000000" aria-label="Six digit access code" ' +
            'aria-describedby="adAccMsg">' +
          '<button class="ad-acc-b" id="adAccGo" type="button" disabled>Activate</button>' +
          '<p class="ad-acc-m" id="adAccMsg" role="status" aria-live="polite"></p>' +
        "</div>"
      : "";
    el.innerHTML =
      '<div class="ad-acc-clip"><div class="ad-acc-row">' +
        '<span class="ad-acc-pill"><i></i>' + esc(c.k) + "</span>" +
        '<p class="ad-acc-msg">' + c.msg + '</p>' +
        '<span class="ad-acc-ways">' + links() + "</span>" +
        (code ? '<div class="ad-acc-act">' + code + "</div>" : "") +
      "</div></div>";
    wire(el);
    claimRail();
    
    requestAnimationFrame(function () {
      el.classList.add("is-on");
      OPEN = true;
      publishHeight(true);
      place();
    });
    if (VIEWED !== st) { VIEWED = st; track("access_gate_view", { access_status: st, code_offered: !!offered }); }
  }

   
  var VEIL = null, VOBS = null;

  function place() {
    if (!VEIL) return;
    var main = document.querySelector(".osx-main");
    if (!main) return;
    var r = main.getBoundingClientRect();
    var hdr = document.querySelector("header.sig-hdr");
    var top = hdr ? Math.max(0, hdr.getBoundingClientRect().bottom) : 60;
    if (BAR && OPEN) top = Math.max(top, BAR.getBoundingClientRect().bottom);
    VEIL.style.top = Math.round(top) + "px";
    VEIL.style.left = Math.round(r.left) + "px";
    VEIL.style.width = Math.round(r.width) + "px";
    VEIL.style.height = Math.round(Math.max(0, window.innerHeight - top)) + "px";
  }

  function plate(st) {
    var main = document.querySelector(".osx-main"), c = COPY[st];
    if (!main || !c || VEIL) return;
    VEIL = document.createElement("div");
    VEIL.id = "adVeil"; VEIL.className = "ad-veil";
    VEIL.innerHTML =
      '<div class="ad-plate" id="adPlate" role="status">' +
        '<span class="ad-acc-pill"><i></i>' + esc(c.k) + "</span>" +
        "<h2>" + esc(c.plate_h) + "</h2>" +
        c.plate_p.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      "</div>";
    (document.body || root).appendChild(VEIL);
    place();
    
    try { VOBS = new ResizeObserver(place); VOBS.observe(main); } catch (e) {}
  }

  function clear() {
    releaseRail();
    if (BAR) { BAR.classList.remove("is-on"); OPEN = false; }
    publishHeight(false);
    if (VOBS) { try { VOBS.disconnect(); } catch (e) {} VOBS = null; }
    if (VEIL && VEIL.parentNode) VEIL.parentNode.removeChild(VEIL);
    VEIL = null;
  }

  function wire(el) {
    var acct = el.querySelector('[data-act="account"]');
    if (acct) acct.onclick = function (e) {
      var chip = document.getElementById("saChip");
      if (!chip) return;
      e.preventDefault();
      chip.click();
    };
    var ask = el.querySelector("#adAccAsk"),
        i = el.querySelector("#adAccCode"),
        b = el.querySelector("#adAccGo"),
        m = el.querySelector("#adAccMsg");
    if (ask) ask.onclick = function () {
      el.classList.add("is-code");
      publishHeight(OPEN);
      try { i.focus(); } catch (e) {}
    };
    if (!i || !b) return;
    i.oninput = function () {
      i.value = i.value.replace(/\D/g, "").slice(0, 6);
      b.disabled = i.value.length !== 6 || BUSY;
      m.textContent = ""; m.className = "ad-acc-m";
    };
    i.onkeydown = function (e) { if (e.key === "Enter" && !b.disabled) b.click(); };
    b.onclick = function () { submit(i, b, m); };
  }

   
  var WHY = {
    wrong:   "That code is not right.",
    expired: "That code has expired.",
    used:    "That code has been used.",
    revoked: "That code is no longer valid.",
    locked:  "Too many attempts. Ask us for a new code.",
    none:    "No code is waiting on this account."
  };

  function submit(i, b, m) {
    if (BUSY) return;
    BUSY = true; b.disabled = true;
    m.className = "ad-acc-m"; m.textContent = "Checking";
    track("activation_code_submit", {});
    api("/api/access/", { code: i.value }).then(function (d) {
      BUSY = false;
      if (d && d.ok) {
        track("activation_success", {});
        m.className = "ad-acc-m ok";
        m.textContent = "Access enabled";
        
        
        
        setTimeout(function () { location.reload(); }, 700);
        return;
      }
      var why = (d && d.reason) || "wrong";
      track("activation_failure", { reason: why });
      m.textContent = WHY[why] || WHY.wrong;
      b.disabled = i.value.length !== 6;
    }).catch(function () {
      BUSY = false; b.disabled = false;
      m.textContent = "Could not reach the service.";
    });
  }

  function apply(d, user) {
    var s = d || {};
    var st = s.signed_in ? (s.access_status || "pending") : "public";
    root.setAttribute("data-ad-access", st);
    if (s.signed_in && window.SignalAuth && typeof window.SignalAuth.setCredits === "function")
      window.SignalAuth.setCredits(s.credit_balance, s.credits_topped_up);
    if (s.created) track("access_request_created", {});
    if (st === "pending" || st === "suspended") { bar(st, s.code_offered); plate(st); }
    else { clear(); VIEWED = ""; }
  }

  function refresh(user) {
     
    if (window.ADIsStartupNull && window.ADIsStartupNull(user)) return;
    if (!user) { apply({ signed_in: false }, null); return; }
    api("/api/access/me").then(function (d) { apply(d, user); })
      
      
      
      .catch(function () { apply({ signed_in: true, access_status: "pending" }, user); });
  }

  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (OPEN) publishHeight(true); place(); }, 150);
  });

  function start() {
    if (!window.SignalAuth) { setTimeout(start, 120); return; }
    window.SignalAuth.onChange(refresh);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
