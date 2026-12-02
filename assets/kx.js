 
(function () {
  "use strict";
  var root = document.documentElement;

   
  root.classList.add("kx-js");

   
  var prog = document.querySelector("[data-kx-progress]");
  if (prog) {
    var fill = prog.querySelector("i"), max = 0, ticking = false;
    var measure = function () {
      var doc = document.documentElement;
      max = doc.scrollHeight - window.innerHeight;
      if (max < window.innerHeight * 0.5) {
        prog.setAttribute("data-kx-short", "");
        max = 0;
      } else {
        prog.removeAttribute("data-kx-short");
      }
    };
    var paint = function () {
      ticking = false;
      if (!max) return;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var r = y / max;
      fill.style.transform = "scaleX(" + (r < 0 ? 0 : r > 1 ? 1 : r).toFixed(4) + ")";
    };
    var onScroll = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
    };
    measure(); paint();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", function () { measure(); paint(); }, {passive: true});
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(function () { measure(); paint(); });
      ro.observe(document.documentElement);
    }
  }

   
  var ctx = document.querySelector("[data-kx-context]");
  var barT = document.querySelector(".kx-bar-t[data-kx-here]");
  var h1 = document.querySelector(".kx-main h1, .kx-browse h1");
  if (h1 && (ctx || barT) && "IntersectionObserver" in window) {
    
    
    
    var barI = barT ? barT.querySelector("i") : null;
    var ctxSec = ctx ? ctx.querySelector("[data-kx-section]") : null;
    var gone = false, section = null;

     
    var secs = [].slice.call(document.querySelectorAll(".kx-main [data-toc]"));
    var tops = [];
    var px = function (n, d) {
      return parseInt(getComputedStyle(root).getPropertyValue(n)) || d;
    };

     
    var label = function (s) {
      var h = s.querySelector("h2, h3"), t = "";
      if (h) {
         
        [].forEach.call(h.childNodes, function (n) {
          if (n.nodeType === 3) { t += n.nodeValue; return; }
          if (n.nodeType !== 1) { return; }
          if (n.hasAttribute("aria-hidden")) { return; }
          if (/^#/.test(n.getAttribute("href") || "")) { return; }
          t += n.textContent;
        });
        t = t.replace(/\s+/g, " ").trim();
      }
      return t || s.getAttribute("data-toc");
    };

     
    var names = [];
    var measureSecs = function () {
      var y = window.pageYOffset || 0;
      tops = secs.map(function (s) { return s.getBoundingClientRect().top + y; });
      names = secs.map(label);
    };

    var paint = function () {
      if (ctx) {
        ctx.classList.toggle("is-on", gone);
        ctx.classList.toggle("has-section", gone && !!section);
        if (ctxSec) ctxSec.textContent = gone && section ? section : "";
      }
      if (barI) {
        barT.classList.toggle("is-here", gone);
        barI.textContent = gone && section ? " / " + section : "";
      }
    };

    var readSection = function () {
      if (!secs.length) { return; }
      var line = (window.pageYOffset || 0) + px("--head", 56) + px("--bar", 0) + 14;
      var cur = -1;
      for (var i = 0; i < tops.length; i++) {
        if (tops[i] <= line) { cur = i; } else { break; }
      }
      var next = cur < 0 ? null : names[cur];
      if (next !== section) { section = next; paint(); }
    };

    var onScroll = function () { readSection(); };
    var onResize = function () { measureSecs(); readSection(); };

    var cio = new IntersectionObserver(function (es) {
      var now = !es[0].isIntersecting && es[0].boundingClientRect.top < 0;
      if (now === gone) { return; }
      gone = now;
      readSection();
      paint();
    }, {rootMargin: "-" + px("--head", 56) + "px 0px 0px 0px"});
    cio.observe(h1);
    if (secs.length) {
      measureSecs();
      window.addEventListener("scroll", onScroll, {passive: true});
      window.addEventListener("resize", onResize, {passive: true});
       
      window.addEventListener("load", onResize);
    }
    paint();
  }

   
  var openBtn = document.querySelector("[data-kx-open]");
  var closeBtn = document.querySelector("[data-kx-close]");
  var scrim = document.querySelector(".kx-scrim");
  var nav = document.querySelector(".kx-nav");
  var lastFocus = null;

  function setOpen(on) {
    root.classList.toggle("kx-open", on);
    if (openBtn) openBtn.setAttribute("aria-expanded", on ? "true" : "false");
    if (nav) {
      if (window.matchMedia("(max-width:860px)").matches)
        nav.setAttribute("aria-hidden", on ? "false" : "true");
      else nav.removeAttribute("aria-hidden");
    }
    if (on) {
      lastFocus = document.activeElement;
      var first = nav && nav.querySelector("a,button");
      if (first) first.focus();
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
    }
  }
   
  if (openBtn) openBtn.addEventListener("click", function () { setOpen(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
  if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("kx-open")) setOpen(false);
    if (e.key === "Tab" && root.classList.contains("kx-open") && nav) {
      var focusable = [].slice.call(nav.querySelectorAll("a,button"))
        .filter(function (el) { return el.offsetParent !== null && !el.disabled; });
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  if (nav) nav.addEventListener("click", function (e) {
    if (e.target.closest("a") && !e.target.closest(".kx-terr-row > a") &&
        window.matchMedia("(max-width:860px)").matches) setOpen(false);
  });
   
  var narrow = window.matchMedia("(max-width:860px)");
  function syncNavHidden() {
    if (!nav) return;
    if (narrow.matches) nav.setAttribute("aria-hidden",
      root.classList.contains("kx-open") ? "false" : "true");
    else nav.removeAttribute("aria-hidden");
  }
  if (narrow.addEventListener) narrow.addEventListener("change", syncNavHidden);
  else if (narrow.addListener) narrow.addListener(syncNavHidden);
  syncNavHidden();

   
  (function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".kx-toc a"));
  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    var targets = [];
    links.forEach(function (a) {
      var id = a.getAttribute("href");
      if (!id || id.charAt(0) !== "#") return;
      var el = document.getElementById(id.slice(1));
      if (el) { byId[id.slice(1)] = a; targets.push(el); }
    });
    var seen = [];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var id = en.target.id;
        var i = seen.indexOf(id);
        if (en.isIntersecting && i < 0) seen.push(id);
        if (!en.isIntersecting && i >= 0) seen.splice(i, 1);
      });
      if (!seen.length) return;
      var order = targets.map(function (t) { return t.id; });
      seen.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
      links.forEach(function (a) { a.classList.remove("is-on"); });
      if (byId[seen[0]]) byId[seen[0]].classList.add("is-on");
    }, { rootMargin: "-88px 0px -66% 0px", threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
  }
  })();

   
   
   
  var index = null, concepts = null, noMatch = null;

  Array.prototype.forEach.call(document.querySelectorAll("[data-kx-search]"), function (form) {
    var input = form.querySelector("input");
    if (!input) return;
     
    var out = null, n = form.nextElementSibling;
    while (n && !out) {
      if (n.hasAttribute && n.hasAttribute("data-kx-results")) out = n;
      n = n.nextElementSibling;
    }
    if (!out) out = document.querySelector("[data-kx-results]");
    var options = [], active = -1;

    form.addEventListener("submit", function (e) { e.preventDefault(); });

    function load() {
      if (index) return Promise.resolve(index);
      return fetch("/assets/knowledge-search.json")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          index = (j && j.resources) || [];
          concepts = (j && j.concepts) || [];
          noMatch = (j && j.no_match) || [];
          return index;
        })
        .catch(function () { index = []; concepts = []; noMatch = []; return index; });
    }

    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }

     
    var STOP = { the:1, a:1, an:1, and:1, or:1, of:1, to:1, in:1, for:1, on:1, at:1,
                 is:1, are:1, do:1, does:1, my:1, i:1, it:1, be:1, can:1, from:1,
                 with:1, that:1, this:1, what:1, which:1, how:1, when:1, who:1 };

    function normalise(q) {
      q = String(q == null ? "" : q).toLowerCase().replace(/&/g, " and ");
       
      if (q.normalize) q = q.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
      return q.replace(/[^a-z0-9%]+/g, " ").replace(/^\s+|\s+$/g, "")
              .replace(/\s+/g, " ");
    }

    function terms(q) {
      var all = q.split(/[^a-z0-9]+/).filter(Boolean);
      var kept = all.filter(function (w) { return w.length > 1 && !STOP[w]; });
      return kept.length ? kept : all;   
    }

     
    function has(hay, ws) {
      for (var i = 0; i < ws.length; i++) if (hay.indexOf(ws[i]) < 0) return false;
      return true;
    }

    function score(r, q) {
      q = normalise(q);
      var t = normalise(r.t), qn = normalise(r.q);
      var qa = (r.qa || []).map(normalise);
      var k = normalise((r.k || []).join(" "));
      var c = normalise((r.c || []).join(" "));
      var sn = normalise(r.s);
      var te = normalise(r.terr);
      var title = t + " " + qn;

       
      if (qa.indexOf(q) > -1) return 120;
      if (t.indexOf(q) === 0 || qn.indexOf(q) === 0) return 100;
      if (title.indexOf(q) > -1) return 90;
      if (k.indexOf(q) > -1) return 80;

      var ws = terms(q);
      if (!ws.length) return 0;
      if (has(title, ws)) return 70;
      if (has(k + " " + c, ws)) return 55;
      if (has(title + " " + k + " " + c + " " + sn + " " + te, ws)) return 40;

      var hits = 0;
      for (var i = 0; i < ws.length; i++) {
        if (title.indexOf(ws[i]) > -1) hits += 3;
        else if ((k + " " + c).indexOf(ws[i]) > -1) hits += 2;
        else if ((sn + " " + te).indexOf(ws[i]) > -1) hits += 1;
      }
      return hits ? 10 + hits : 0;
    }

     
    function expand(q) {
      var hits = [q];
      (concepts || []).forEach(function (c) {
        if ((c.s || []).some(function (syn) { return syn === q || q.indexOf(syn) > -1; })) {
          if (hits.indexOf(c.id) < 0) hits.push(c.id);
        }
      });
      return hits;
    }

    function isGovernedNoMatch(q) {
      q = normalise(q);
      return (noMatch || []).some(function (x) { return normalise(x.query) === q; });
    }

     
    var GOTO = [
      { t: "Partner Hub", s: "Reports and early work for our industry partners.", u: "/partners",
        w: ["partner", "partners", "partner hub"] },
      { t: "Workspace", s: "Sign in or sign up, and open your Workspace.", u: "/workspace",
        w: ["workspace", "login", "log in", "sign in", "sign up", "subscribe", "account"] },
      { t: "Activate a passport", s: "Start a passport in your Workspace.", u: "/workspace?upload=1",
        w: ["activate", "passport", "start", "create passport", "upload"] }
    ];
    function gotoRows(q) {
      var n = normalise(q || "");
      if (n.length < 2) return [];
      return GOTO.filter(function (g) {
        return g.w.some(function (w) { return w.indexOf(n) === 0 || n.indexOf(w + " ") === 0; });
      });
    }
    function gotoHtml(list, base) {
      return list.map(function (g, i) {
        return '<li data-ad-m="search-goto" role="presentation"><a role="option" aria-selected="false" id="' +
          esc((input.id || "kxq") + "-goto-" + i) + '" href="' + esc(g.u) + '"><span class="t">Go to ' + esc(g.t) +
          '</span><span class="s">' + esc(g.s) + "</span></a></li>";
      }).join("");
    }

    function render(rows, q) {
      if (!out) return;
      active = -1;
      input.removeAttribute("aria-activedescendant");
      if (!q) {
        out.hidden = true; out.innerHTML = "";
        input.setAttribute("aria-expanded", "false"); options = []; return;
      }
      var go = gotoRows(q);
      if (!rows.length) {
        out.hidden = false;
        out.innerHTML = gotoHtml(go) + '<li><span class="m">No Knowledge resource matches that yet. <a href="/knowledge/all">Browse all Knowledge</a></span></li>';
        input.setAttribute("aria-expanded", "true");
        options = Array.prototype.slice.call(out.querySelectorAll('[role="option"]'));
        return;
      }
      out.hidden = false;
      out.innerHTML = gotoHtml(go) + '<li class="kx-results-scope" role="presentation">Searching all Knowledge</li>' +
        rows.slice(0, 6).map(function (r, i) {
        var meta = esc(r.terr || "");
        if (r.lv) meta += ' <span class="kx-lv">Last verified ' + esc(r.lv) + "</span>";
        return '<li data-ad-m="search-result" role="presentation"><a role="option" aria-selected="false" id="' +
          esc((input.id || "kxq") + "-option-" + i) + '" href="' + esc(r.u) + '"><span class="t">' + esc(r.t) + "</span>" +
          '<span class="s">' + esc(r.s || "") + "</span>" +
          '<span class="m">' + meta + "</span></a></li>";
      }).join("");
      input.setAttribute("aria-expanded", "true");
      options = Array.prototype.slice.call(out.querySelectorAll('[role="option"]'));
    }

    function move(delta) {
      if (!options.length) return;
      if (active >= 0) options[active].setAttribute("aria-selected", "false");
      active = (active + delta + options.length) % options.length;
      options[active].setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", options[active].id);
      options[active].scrollIntoView({ block: "nearest" });
    }

     
    function runQuery(q, push) {
      input.value = q;
      if (push && window.history && history.replaceState) {
        var u = new URL(location.href);
        if (q) { u.searchParams.set("q", q); } else { u.searchParams.delete("q"); }
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }
      input.dispatchEvent(new Event("input"));
    }

    form.addEventListener("submit", function () { runQuery(input.value, true); });

    var t;
    input.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var q = normalise(input.value);
        if (q.length < 2) { render([], ""); return; }
        load().then(function (rows) {
          if (isGovernedNoMatch(q)) { render([], q); return; }
          var terms = expand(q);
          var scored = [];
          rows.forEach(function (r, i) {
            var best = 0;
            terms.forEach(function (term) { best = Math.max(best, score(r, term)); });
            if (best) scored.push([best, i, r]);
          });
          scored.sort(function (a, b) {
            return b[0] - a[0] ||
                   (a[2].t || "").length - (b[2].t || "").length ||
                   a[1] - b[1];
          });
          render(scored.map(function (x) { return x[2]; }), q);
        });
      }, 90);
    });
    try {
      var q0 = new URL(location.href).searchParams.get("q");
      if (q0 && q0.trim()) { setTimeout(function () { runQuery(q0.trim(), false); }, 0); }
    } catch (e) {   }

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1);
      } else if (e.key === "Enter" && active >= 0 && options[active]) {
        e.preventDefault(); options[active].click();
      } else if (e.key === "Escape") {
        render([], "");
      }
    });
    document.addEventListener("click", function (e) {
      if (!form.contains(e.target) && out && !out.contains(e.target)) render([], "");
    });
  });

   
  var reduceMotion = window.matchMedia &&
                     window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shareStatus = document.querySelector("[data-k-copy-status]");

  function say(msg) { if (shareStatus) shareStatus.textContent = msg; }

  function flash(btn, label) {
    var span = btn.querySelector("[data-k-copy-l]");
    var was = span ? span.textContent : null;
    btn.classList.add("is-done");
    if (span) span.textContent = label;
    window.setTimeout(function () {
      btn.classList.remove("is-done");
      if (span && was !== null) span.textContent = was;
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject();
    });
  }

  function each(sel, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), fn);
  }

   
  each("[data-k-copy]", function (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-k-url")).then(function () {
        flash(btn, "Copied");
        say("Link copied to the clipboard.");
      }, function () {
        say("The browser would not copy that. The address bar has the same link.");
      });
    });
  });

   
  if (navigator.share) {
    each("[data-k-native]", function (btn) {
      btn.hidden = false;
      btn.addEventListener("click", function () {
        navigator.share({ title: btn.getAttribute("data-k-title"),
                          url: btn.getAttribute("data-k-url") })
                 .catch(function () {});
      });
    });
  }

   
  each("[data-k-share-finding]", function (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var url = window.location.origin + window.location.pathname +
                "#" + btn.getAttribute("data-k-anchor");
      var text = btn.getAttribute("data-k-finding");
      if (navigator.share) {
        navigator.share({ title: text, text: text, url: url }).catch(function () {});
        return;
      }
      copyText(text + "\n" + url).then(function () {
        flash(btn, "Copied");
        say("The finding and its link are on the clipboard.");
      }, function () {
        say("The browser would not copy that.");
      });
    });
  });

   
  var shares = Array.prototype.slice.call(document.querySelectorAll("[data-k-share]"));
  if (shares.length) {
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" && e.key !== "Esc") return;
      shares.forEach(function (sh) {
        if (!sh.open) return;
        sh.open = false;
        var sm = sh.querySelector("summary");
        if (sm) sm.focus();
      });
    });
    document.addEventListener("click", function (e) {
      shares.forEach(function (sh) {
        if (sh.open && !sh.contains(e.target)) sh.open = false;
      });
    });
    shares.forEach(function (sh) {
      var sm = sh.querySelector("summary");
      if (sm) sm.setAttribute("aria-expanded", sh.open ? "true" : "false");
      sh.addEventListener("toggle", function () {
        if (sm) sm.setAttribute("aria-expanded", sh.open ? "true" : "false");
        if (sh.open) shares.forEach(function (o) { if (o !== sh) o.open = false; });
      });
    });
  }

   
  var heroMenus = Array.prototype.slice.call(
    document.querySelectorAll("[data-kx-hero-menu]"));
  if (heroMenus.length) {
    var closeHeroMenus = function (returnFocus) {
      heroMenus.forEach(function (menu) {
        if (!menu.open) return;
        menu.open = false;
        if (returnFocus) {
          var summary = menu.querySelector("summary");
          if (summary) summary.focus();
        }
      });
    };
    heroMenus.forEach(function (menu) {
      var summary = menu.querySelector("summary");
      if (summary) summary.setAttribute("aria-expanded", menu.open ? "true" : "false");
      menu.addEventListener("toggle", function () {
        if (summary) summary.setAttribute("aria-expanded", menu.open ? "true" : "false");
        if (menu.open) {
          heroMenus.forEach(function (other) {
            if (other !== menu) other.open = false;
          });
        }
      });
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest || !event.target.closest("[data-kx-hero-menu]")) {
        closeHeroMenus(false);
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" || event.key === "Esc") closeHeroMenus(true);
    });
  }

   
  each(".kx-main .k-sec > h2, .kx-main .k-sec h3[id]", function (h) {
    var sec = h.closest ? h.closest(".k-sec") : null;
    var id = (sec && sec.id) || h.id;
    if (!id || h.querySelector(".k-anch")) return;
    var a = document.createElement("a");
    a.className = "k-anch";
    a.href = "#" + id;
    a.textContent = "#";
    a.setAttribute("aria-label", "Link to this section");
    a.addEventListener("click", function (e) {
      if (!navigator.clipboard || !navigator.clipboard.writeText) return; 
      e.preventDefault();
      var url = location.origin + location.pathname + "#" + id;
      navigator.clipboard.writeText(url).then(function () {
        history.replaceState(null, "", "#" + id);
        var target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        a.textContent = "copied";
        a.classList.add("is-done");
        window.setTimeout(function () {
          a.textContent = "#"; a.classList.remove("is-done");
        }, 1600);
      }, function () { location.hash = id; });
    });
    h.appendChild(a);
  });

   
  var scrollers = document.querySelectorAll(".k-tw, .k-fig-w");
  if (scrollers.length) {
    Array.prototype.forEach.call(scrollers, function (el) {
      if (el.hasAttribute("aria-label")) el.dataset.kxLabel = el.getAttribute("aria-label");
    });
    var syncScrollers = function () {
      Array.prototype.forEach.call(scrollers, function (el) {
        var overflows = el.scrollWidth > el.clientWidth + 1;
        if (overflows) {
          if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
          if (!el.hasAttribute("role")) el.setAttribute("role", "region");
          if (!el.hasAttribute("aria-label") && el.dataset.kxLabel) {
            el.setAttribute("aria-label", el.dataset.kxLabel);
          }
        } else if (el !== document.activeElement) {
          el.removeAttribute("tabindex");
          el.removeAttribute("role");
          el.removeAttribute("aria-label");
        }
      });
    };
    syncScrollers();
    window.addEventListener("resize", syncScrollers, { passive: true });
    if ("ResizeObserver" in window) {
      var so = new ResizeObserver(syncScrollers);
      Array.prototype.forEach.call(scrollers, function (el) { so.observe(el); });
    }
  }

   
  var toc = document.querySelector(".k-toc-inline");
   
  if (toc && window.matchMedia && window.matchMedia("(min-width:1081px)").matches) {
    toc.setAttribute("open", "");
  }

   
  if (toc) {
    var mq = window.matchMedia ? window.matchMedia("(max-width:720px)") : null;
    var list = toc.querySelector("ul");
    var sum = toc.querySelector("summary");
     
    var tocLabel = (sum && sum.textContent.trim()) || "Jump around this page";

     
    if ("IntersectionObserver" in window && toc.parentNode) {
      var sentinel = document.createElement("div");
      sentinel.className = "kx-toc-sentinel";
      sentinel.setAttribute("aria-hidden", "true");
      toc.parentNode.insertBefore(sentinel, toc);
      var head = 0;
      try {
        var cs = getComputedStyle(document.documentElement);
        head = parseFloat(cs.getPropertyValue("--head")) +
               parseFloat(cs.getPropertyValue("--bar"));
      } catch (err) { head = 46; }
      if (isNaN(head)) { head = 46; }
      new IntersectionObserver(function (entries) {
        var e = entries[0];
         
        var r = e.rootBounds;
        toc.classList.toggle(
          "is-stuck", !e.isIntersecting && !!r && e.boundingClientRect.top < r.top);
      }, { rootMargin: "-" + (head + 11) + "px 0px 0px 0px", threshold: 0 })
        .observe(sentinel);
    }
    var sheet = null, panel = null, bodyEl = null, home = null, lastFocus = null;

    function build() {
      if (sheet) return sheet;
      sheet = document.createElement("div");
      sheet.className = "kx-sheet";
      sheet.setAttribute("role", "dialog");
      sheet.setAttribute("aria-modal", "true");
      sheet.setAttribute("aria-label", tocLabel);
      var scrim = document.createElement("div");
      scrim.className = "kx-sheet-scrim";
      panel = document.createElement("div");
      panel.className = "kx-sheet-p";
      var head = document.createElement("div");
      head.className = "kx-sheet-h";
      var t = document.createElement("b");
      t.textContent = tocLabel;
      var x = document.createElement("button");
      x.type = "button";
      x.className = "kx-sheet-x";
      x.setAttribute("aria-label", "Close");
      x.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" ' +
        'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">' +
        '<path d="M6 6l12 12M18 6L6 18"></path></svg>';
      head.appendChild(t); head.appendChild(x);
      bodyEl = document.createElement("div");
      bodyEl.className = "kx-sheet-b";
      panel.appendChild(head); panel.appendChild(bodyEl);
      sheet.appendChild(scrim); sheet.appendChild(panel);
      document.body.appendChild(sheet);
      x.addEventListener("click", close);
      scrim.addEventListener("click", close);
      sheet.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { e.preventDefault(); close(); return; }
        if (e.key !== "Tab") return;
        var f = sheet.querySelectorAll("a[href], button:not([disabled])");
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
      bodyEl.addEventListener("click", function (e) {
        var a = e.target.closest ? e.target.closest("a[href^='#']") : null;
        if (a) close(a.getAttribute("href"));
      });
      return sheet;
    }

    function open() {
      build();
      home = list.parentNode;
      bodyEl.appendChild(list);
      lastFocus = document.activeElement;
      sheet.setAttribute("open", "");
      document.body.classList.add("kx-sheet-open");
      var f = sheet.querySelector("a[href], button");
      if (f) f.focus();
    }

    function close(hash) {
      if (!sheet || !sheet.hasAttribute("open")) return;
      sheet.removeAttribute("open");
      document.body.classList.remove("kx-sheet-open");
      if (home) home.appendChild(list);
       
      var back = (sum && sum.focus) ? sum : lastFocus;
      if (back && back.focus) back.focus();
      if (hash) {
        var target = document.getElementById(hash.slice(1));
        if (target && target.scrollIntoView) target.scrollIntoView();
      }
    }

    if (sum) {
      sum.addEventListener("click", function (e) {
        if (!mq || !mq.matches) return;
        e.preventDefault();
        toc.removeAttribute("open");
        open();
      });
    }
    if (mq && mq.addEventListener) {
      mq.addEventListener("change", function (e) { if (!e.matches) close(); });
    }
  }
   
  (function () {
  if (toc && "IntersectionObserver" in window) {
    var tocLinks = [].slice.call(toc.querySelectorAll('a[href^="#"]'));
    var byId = {};
    tocLinks.forEach(function (a) {
      var el = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
      if (el) { byId[el.id] = a; }
    });
    var ids = Object.keys(byId);
    if (ids.length) {
      var current = null;
      var mark = function (id) {
        if (id === current) { return; }
        current = id;
        tocLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        if (byId[id]) { byId[id].setAttribute("aria-current", "true"); }
      };
      var head = parseInt(getComputedStyle(root).getPropertyValue("--head")) || 46;
      var bar = parseInt(getComputedStyle(root).getPropertyValue("--bar")) || 0;
      var seen = {};
      var tocObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
        for (var i = 0; i < ids.length; i++) {
          if (seen[ids[i]]) { mark(ids[i]); return; }
        }
      }, { rootMargin: "-" + (head + bar + 8) + "px 0px -55% 0px", threshold: 0 });
      ids.forEach(function (id) { tocObs.observe(document.getElementById(id)); });
    }
  }
  })();

   
  var marks = document.querySelectorAll("svg.kx-ic");
  if (marks.length && "IntersectionObserver" in window &&
      !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var inkObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        e.target.classList.add("kx-ink");
        inkObs.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.4 });
    Array.prototype.forEach.call(marks, function (m) { inkObs.observe(m); });
  }


   
  var kxRail = document.querySelector(".kx-nav");
  if (kxRail) {
    var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
    var phone = function () { return window.matchMedia("(max-width:860px)").matches; };
    each(kxRail.querySelectorAll(".kx-terr-p"), function (p) { p.hidden = true; });
    each(kxRail.querySelectorAll(".kx-terr-t"), function (t) { t.setAttribute("aria-expanded", "false"); });

    function shut() {
      each(kxRail.querySelectorAll(".kx-terr-row.is-fly"), function (row) {
        row.classList.remove("is-fly");
        row.querySelector(".kx-terr-p").hidden = true;
        row.querySelector(".kx-terr-t").setAttribute("aria-expanded", "false");
      });
      kxRail.classList.remove("is-sub-open");
    }
    function open(row) {
      shut();
      var panel = row.querySelector(".kx-terr-p");
      panel.hidden = false;
      if (!phone()) {
        var top = Math.max(76, Math.min(row.getBoundingClientRect().top - 8,
                                        window.innerHeight - 24 - panel.offsetHeight));
        panel.style.setProperty("--fly-y", top + "px");
      }
      row.classList.add("is-fly");
      row.querySelector(".kx-terr-t").setAttribute("aria-expanded", "true");
      if (phone()) { kxRail.classList.add("is-sub-open"); }
    }

    kxRail.addEventListener("click", function (e) {
      var back = e.target.closest("[data-kx-sub-back]");
      if (back) { e.preventDefault(); shut(); return; }
      var row = e.target.closest(".kx-terr-row");
      if (!row || e.target.closest(".kx-terr-p")) { return; }
      e.preventDefault();
      if (row.classList.contains("is-fly")) { shut(); } else { open(row); }
    });
    document.addEventListener("click", function (e) {
      if (!kxRail.contains(e.target)) { shut(); }
    });
    document.addEventListener("keydown", function (e) {
      var row = kxRail.querySelector(".kx-terr-row.is-fly");
      if (e.key === "Escape" && row) { shut(); row.querySelector("a").focus(); }
    });
    window.addEventListener("resize", shut);
  }


})();

 
(function () {
  function keyFor(list, index) { return "kx-more:" + location.pathname + ":" + (list.closest("section") || list).id + ":" + index; }
  var lists = document.querySelectorAll(".kx-home ul.kx-cat, .kx-browse ul.kx-cat, .kx-browse ul.kx-br-list");
  Array.prototype.forEach.call(lists, function (list, index) {
    var rows = Array.prototype.slice.call(list.children);
    if (rows.length <= 6) { return; }
    var key = keyFor(list, index), expanded = false;
    try { expanded = sessionStorage.getItem(key) === "1"; } catch (e) {}
    var button = document.createElement("button");
    button.type = "button"; button.className = "kx-more";
    button.setAttribute("aria-expanded", expanded ? "true" : "false");
    list.insertAdjacentElement("afterend", button);
    function paint() {
      var mobile = window.matchMedia("(max-width:860px)").matches;
      rows.forEach(function (row, i) { row.hidden = mobile && !expanded && i >= 6; });
      button.hidden = !mobile;
      button.textContent = expanded ? "Show fewer" : "Show " + (rows.length - 6) + " more";
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
    }
    button.addEventListener("click", function () {
      expanded = !expanded;
      try { sessionStorage.setItem(key, expanded ? "1" : "0"); } catch (e) {}
      paint(); if (!expanded) { list.scrollIntoView({ block: "start" }); }
    });
    window.addEventListener("resize", paint, { passive: true }); paint();
  });

   
  if (location.pathname.replace(/\/$/, "") !== "/knowledge/glossary") { return; }
  var indexSection = document.getElementById("quick-index");
  if (!indexSection) { return; }
  var terms = Array.prototype.filter.call(document.querySelectorAll("main .k-sec"), function (section) {
    return !/^(lede|quick-index|why-one-glossary|keep-going|sources)$/.test(section.id);
  });
  var form = document.createElement("div"); form.className = "kx-glossary-filter";
  form.innerHTML = '<label for="kx-glossary-q">Filter glossary terms</label>' +
    '<input id="kx-glossary-q" type="search" autocomplete="off" placeholder="Try GTIN, EUDR or data carrier">' +
    '<span class="kx-glossary-count" role="status" aria-live="polite"></span>';
  indexSection.insertAdjacentElement("afterend", form);
  var input = form.querySelector("input"), count = form.querySelector(".kx-glossary-count");
  function filter() {
    var q = input.value.trim().toLocaleLowerCase(), shown = 0;
    terms.forEach(function (section) {
      var hit = !q || section.textContent.toLocaleLowerCase().indexOf(q) !== -1;
      section.hidden = !hit; if (hit) { shown += 1; }
    });
    count.textContent = q ? shown + " of " + terms.length + " terms" : terms.length + " terms";
  }
  input.addEventListener("input", filter); filter();
})();

 
(function () {
  "use strict";
  var d = document;
  var tools = d.querySelector("[data-kx-tools]");
  var rail  = d.querySelector("[data-kx-rail]");

   
  if (tools && rail) {
    var mq = window.matchMedia("(min-width:1180px)");
    var place = function () {
      var toRail = mq.matches;
      ["an"].forEach(function (k) {
        var node = d.querySelector('[data-kx-tool="' + k + '"]');
        var slot = rail.querySelector('[data-kx-slot="' + k + '"]');
        if (!node || !slot) return;
        var want = toRail ? slot : tools;
         
        if (node.parentNode === want) return;
        if (toRail) slot.appendChild(node);
        else {
          var order = { cta: 0, search: 1, an: 2 };
          var after = null;
          Array.prototype.forEach.call(tools.children, function (c) {
            var ck = c.getAttribute("data-kx-tool");
            if (after === null && ck && order[ck] > order[k]) after = c;
          });
          tools.insertBefore(node, after);
        }
      });
    };
    place();
    if (mq.addEventListener) mq.addEventListener("change", place);
    else if (mq.addListener) mq.addListener(place);
  }

   
  var SHARE_IC = '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14.2 6.6a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2Z"/><path d="M5.8 12.1a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2Z"/><path d="M14.2 17.6a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2Z"/><path d="m7.6 9 4.8-2.4M7.6 11l4.8 2.4"/></svg>';
  var LINK_IC = '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8.6 11.4a3 3 0 0 0 4.5.3l2-2a3 3 0 0 0-4.2-4.2l-1.1 1.1"/><path d="M11.4 8.6a3 3 0 0 0-4.5-.3l-2 2a3 3 0 0 0 4.2 4.2l1.1-1.1"/></svg>';
  var MAIL_IC = '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2.8" y="4.6" width="14.4" height="10.8" rx="1.6"/><path d="m3.4 5.6 6.6 5 6.6-5"/></svg>';

  var h1 = d.querySelector(".kx-main h1");
  var canonEl = d.querySelector('link[rel="canonical"]');
  var articleTitle = (h1 ? h1.textContent : d.title).trim();
  var articleUrl = canonEl ? canonEl.href : location.href.split("#")[0];

  function txt(n) { return (n ? n.textContent : "").replace(/\s+/g, " ").trim(); }

  function payload(sec) {
    var h = sec.querySelector("h2");
    var title = txt(h).replace(/#$/, "").trim();
    var mode = sec.getAttribute("data-shareable"), lines = [];
    if (mode === "list") {
      var items = sec.querySelectorAll("ol>li, ul>li");
      Array.prototype.slice.call(items, 0, 12).forEach(function (li, i) {
        var lead = li.querySelector("b, strong");
        lines.push((i + 1) + ". " + (lead ? txt(lead) : txt(li).slice(0, 140)));
      });
    } else if (mode === "table") {
      var rows = [].slice.call(sec.querySelectorAll("table tbody tr"));
      rows.slice(0, 8).forEach(function (r) {
        var c = r.querySelectorAll("th,td");
        if (c.length > 1) lines.push(txt(c[0]) + ": " + txt(c[1]));
      });
      if (rows.length > 8) lines.push("… " + (rows.length - 8) + " more rows in the full table");
    } else if (mode === "steps") {
      Array.prototype.slice.call(sec.querySelectorAll("h3"), 0, 10).forEach(function (x, i) {
        lines.push((i + 1) + ". " + txt(x));
      });
    }
    if (!lines.length) {
      var p = sec.querySelector("p");
      if (p) lines.push(txt(p));
    }
    var sectionUrl = articleUrl + "#" + sec.id;
    return {
      title: title,
      sectionUrl: sectionUrl,
      full: [title, "", lines.join("\n"), "", "Part of: " + articleTitle,
             "Jump straight to this section: " + sectionUrl,
             "See full article: " + articleUrl].join("\n"),
      concise: title + ", part of " + articleTitle + " " + sectionUrl
    };
  }

  Array.prototype.forEach.call(d.querySelectorAll(".k-sec[data-shareable]"), function (sec) {
    var h = sec.querySelector("h2");
    if (!h || !sec.id) return;
    var p = payload(sec);
    var head = d.createElement("div");
    head.className = "k-sec-head";
    h.parentNode.insertBefore(head, h);
    head.appendChild(h);

    var det = d.createElement("details");
    det.className = "k-sec-share";
    det.setAttribute("data-section-share", "");
    var sum = d.createElement("summary");
    sum.innerHTML = SHARE_IC + "<span>Share this</span>";
    sum.setAttribute("aria-label", "Share " + p.title);

    var panel = d.createElement("div");
    panel.className = "k-sec-share-p";
    panel.innerHTML =
      '<p class="k-sec-share-t"></p>' +
      '<p class="k-sec-share-c">Part of <a href="' + articleUrl + '"></a></p>' +
      '<div class="k-sec-share-pv"></div>' +
      '<div class="k-sec-share-a">' +
        '<a data-s-li target="_blank" rel="noopener noreferrer">' + SHARE_IC + 'LinkedIn</a>' +
        '<a data-s-x target="_blank" rel="noopener noreferrer">' + SHARE_IC + 'X</a>' +
        '<a data-s-mail>' + MAIL_IC + 'Email</a>' +
        '<button type="button" data-s-copy>' + LINK_IC + '<span>Copy share text</span></button>' +
        '<button type="button" data-s-native hidden>' + SHARE_IC + 'Share…</button>' +
        '<a href="' + articleUrl + '">' + LINK_IC + 'See full article</a>' +
      '</div>' +
      '<p class="k-sec-share-n">The shared link opens this article at this exact section.</p>';
    panel.querySelector(".k-sec-share-t").textContent = p.title;
    panel.querySelector(".k-sec-share-c a").textContent = articleTitle;
    panel.querySelector(".k-sec-share-pv").textContent = p.full;
    panel.querySelector("[data-s-li]").href =
      "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(p.sectionUrl);
    panel.querySelector("[data-s-x]").href =
      "https://twitter.com/intent/tweet?text=" + encodeURIComponent(p.concise);
    panel.querySelector("[data-s-mail]").href =
      "mailto:?subject=" + encodeURIComponent(p.title) + "&body=" + encodeURIComponent(p.full);

    var cp = panel.querySelector("[data-s-copy]"), cpl = cp.querySelector("span");
    if (navigator.clipboard) {
      cp.addEventListener("click", function () {
        navigator.clipboard.writeText(p.full).then(function () {
          cpl.textContent = "Copied";
          setTimeout(function () { cpl.textContent = "Copy share text"; }, 1600);
        });
      });
    } else { cp.hidden = true; }
    var nat = panel.querySelector("[data-s-native]");
    if (navigator.share) {
      nat.hidden = false;
      nat.addEventListener("click", function () {
        navigator.share({ title: p.title, text: p.full, url: p.sectionUrl }).catch(function () {});
      });
    }
    det.appendChild(sum); det.appendChild(panel); head.appendChild(det);
  });

   
  function arrive() {
    if (!location.hash) return;
    var id, t;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    t = d.getElementById(id);
    if (!t || !t.classList.contains("k-sec") || !t.hasAttribute("data-shareable")) return;
    t.classList.remove("is-shared-target");
    requestAnimationFrame(function () { t.classList.add("is-shared-target"); });
    setTimeout(function () { t.classList.remove("is-shared-target"); }, 2200);
  }
  arrive();
  window.addEventListener("hashchange", arrive);

   
  d.addEventListener("click", function (e) {
    Array.prototype.forEach.call(d.querySelectorAll("[data-section-share][open], .kx-an-s[open]"),
      function (s) { if (!s.contains(e.target)) s.open = false; });
  });
  d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    Array.prototype.forEach.call(d.querySelectorAll("[data-section-share][open], .kx-an-s[open]"),
      function (s) { s.open = false; });
  });

   
  Array.prototype.forEach.call(d.querySelectorAll(".kx-an-p [data-k-copy]"), function (c) {
    if (!navigator.clipboard) { c.hidden = true; return; }
    var lb = c.querySelector("[data-k-copy-l]");
    c.addEventListener("click", function () {
      navigator.clipboard.writeText(c.getAttribute("data-k-url")).then(function () {
        lb.textContent = "Link copied";
        setTimeout(function () { lb.textContent = "Copy link"; }, 1600);
      });
    });
  });
  if (navigator.share) {
    Array.prototype.forEach.call(d.querySelectorAll(".kx-an-p [data-k-native]"), function (n) {
      n.hidden = false;
      n.addEventListener("click", function () {
        navigator.share({ title: n.getAttribute("data-k-title"),
                          url: n.getAttribute("data-k-url") }).catch(function () {});
      });
    });
  }
})();

 
(function () {
  "use strict";
  var nav = document.getElementById("kxnav");
  var btn = nav && nav.querySelector("[data-kx-navt]");
  var pin = nav && nav.querySelector("[data-kx-pin]");
  if (!nav) { return; }
  var root = document.documentElement;
  
  if (!btn) {
    if (root.classList.contains("kx-pinned")) { nav.classList.add("is-open"); }
    return;
  }
  var KEY = "ad.kx.pin";
  function pinned() { return root.classList.contains("kx-pinned"); }
  function set(open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close the library" : "Open the library");
  }
  function setPin(on) {
    root.classList.toggle("kx-pinned", on);
    if (pin) {
      pin.setAttribute("aria-pressed", on ? "true" : "false");
      pin.setAttribute("aria-label", on ? "Unpin the library" : "Keep the library open on every page");
    }
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {}
  }
  if (pinned()) {
    set(true);
    if (pin) { pin.setAttribute("aria-pressed", "true"); pin.setAttribute("aria-label", "Unpin the library"); }
  }
  btn.addEventListener("click", function () {
    if (pinned()) { setPin(false); set(false); return; }
    set(!nav.classList.contains("is-open"));
  });
  if (pin) {
    pin.addEventListener("click", function () {
      var on = !pinned();
      setPin(on);
      set(on || nav.classList.contains("is-open"));
    });
  }
  document.addEventListener("click", function (e) {
    if (pinned() || !nav.classList.contains("is-open") || nav.contains(e.target)) { return; }
    set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !pinned() && nav.classList.contains("is-open")) {
      set(false);
      btn.focus();
    }
  });
})();

 
(function () {
  "use strict";
  var data = null, node = document.getElementById("kx-terms");
  if (!node) { return; }
  try { data = JSON.parse(node.textContent); } catch (e) { return; }
  if (!data) { return; }

  var pop = null, cur = null, hideT = 0, mq = window.matchMedia("(max-width:860px)");
   
  var dismissed = null;
   
  var pinned = false;
  var parts = {};

  var build = function () {
    pop = document.createElement("div");
    pop.className = "kx-pop";
    pop.id = "kx-pop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Term definition");
     
    var t = document.createElement("p"); t.className = "kx-pop-t";
    var f = document.createElement("p"); f.className = "kx-pop-f";
    var d = document.createElement("p"); d.className = "kx-pop-d";
    var r = document.createElement("p"); r.className = "kx-pop-r";
    var a = document.createElement("a");
    var b = document.createElement("b"); b.textContent = "Read:";
    var s = document.createElement("span");
     
    var i = document.createElement("i"); i.textContent = "\u00a0\u2192";
    a.appendChild(b); a.appendChild(document.createTextNode(" "));
    a.appendChild(s); a.appendChild(i);
    r.appendChild(a);
    var x = document.createElement("button");
    x.type = "button"; x.className = "kx-pop-x"; x.setAttribute("aria-label", "Close");
    x.textContent = "×";
    x.addEventListener("click", function () { close(true); });
    pop.appendChild(x); pop.appendChild(t); pop.appendChild(f); pop.appendChild(d);
    pop.appendChild(r);
    pop.addEventListener("pointerenter", function () { clearTimeout(hideT); });
    pop.addEventListener("pointerleave", function () { later(); });
    parts = {t: t, f: f, d: d, r: r, a: a, s: s};
    return pop;
  };

  var px = function (n, d) {
    return parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue(n)) || d;
  };

   
  var place = function (trigger) {
    var r = trigger.getBoundingClientRect();
    var w = pop.offsetWidth, h = pop.offsetHeight, m = 12;
    var floor = px("--head", 56) + 34;
    var left = Math.round(r.left + r.width / 2 - w / 2);
    left = Math.max(m, Math.min(left, window.innerWidth - w - m));
    var below = r.bottom + 10, above = r.top - h - 10;
    var top = below;
    if (below + h > window.innerHeight - m && above > floor) { top = above; }
    top = Math.max(floor, Math.min(top, window.innerHeight - h - m));
    pop.style.left = left + "px";
    pop.style.top = Math.round(top) + "px";
  };

  var open = function (trigger) {
    var id = trigger.getAttribute("data-kx-t"), rec = data[id];
    if (!rec || trigger === dismissed) { return; }
    clearTimeout(hideT);
    if (cur && cur !== trigger) { close(false); }
    if (!pop) { build(); }
    parts.t.textContent = rec.l;
    parts.f.textContent = rec.f || "";
    parts.f.hidden = !rec.f;
    parts.d.textContent = rec.d;
    if (rec.r) {
      parts.a.setAttribute("href", rec.r);
      parts.s.textContent = rec.rl;
      parts.r.hidden = false;
    } else {
      parts.r.hidden = true;
    }
     
    var host = trigger.parentNode;
    if (host && host.classList && host.classList.contains("kx-t-w")) {
      if (host.nextSibling !== pop) { host.parentNode.insertBefore(pop, host.nextSibling); }
    } else if (trigger.nextSibling !== pop) {
      host.insertBefore(pop, trigger.nextSibling);
    }
    cur = trigger;
    pinned = false;
    trigger.classList.add("is-on");
    trigger.setAttribute("aria-describedby", "kx-pop");
    pop.classList.add("is-on");
    place(trigger);
  };

  var close = function (refocus) {
    if (!cur) { return; }
    clearTimeout(hideT);
    pop.classList.remove("is-on");
    cur.classList.remove("is-on");
    cur.removeAttribute("aria-describedby");
    var was = cur;
    cur = null;
    pinned = false;
    if (refocus) {
      dismissed = was;
      if (was.focus) { was.focus(); }
    }
  };

  var later = function () {
     
    if (pinned) { return; }
    clearTimeout(hideT);
    hideT = setTimeout(function () { close(false); }, 220);
  };

  var trig = function (e) {
    return e.target && e.target.closest ? e.target.closest("[data-kx-t]") : null;
  };

  document.addEventListener("pointerover", function (e) {
    if (mq.matches || e.pointerType === "touch") { return; }
    var t = trig(e);
    if (t !== dismissed) { dismissed = null; }
    if (t) { open(t); } else if (cur && !pop.contains(e.target)) { later(); }
  });
  document.addEventListener("focusout", function (e) {
    if (dismissed && e.target === dismissed) { dismissed = null; }
  });
  document.addEventListener("focusin", function (e) {
    var t = trig(e);
    if (t) { open(t); return; }
    if (cur && !pop.contains(e.target)) { close(false); }
  });
  document.addEventListener("click", function (e) {
    var t = trig(e);
    if (t) {
       
      e.preventDefault();
      dismissed = null;
      if (cur === t && pinned) { close(true); return; }
      if (cur !== t) { open(t); }
      pinned = true;
      clearTimeout(hideT);
      return;
    }
    if (cur && !pop.contains(e.target)) { close(false); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && cur) { e.stopPropagation(); close(true); }
  });
  window.addEventListener("scroll", function () { if (cur) { place(cur); } }, {passive: true});
  window.addEventListener("resize", function () { if (cur) { place(cur); } }, {passive: true});
})();
(function (w) {
  "use strict";

  var EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();

  function mul(a, b) { return (a && b) ? EXP[LOG[a] + LOG[b]] : 0; }

  function generator(deg) {
    var g = [1], i, j, n;
    for (i = 0; i < deg; i++) {
      n = [];
      for (j = 0; j <= g.length; j++) n.push(0);
      for (j = 0; j < g.length; j++) { n[j] ^= g[j]; n[j + 1] ^= mul(g[j], EXP[i]); }
      g = n;
    }
    return g;
  }

  function remainder(data, deg) {
    var g = generator(deg), buf = data.slice(0), i, j, c;
    for (i = 0; i < deg; i++) buf.push(0);
    for (i = 0; i < data.length; i++) {
      c = buf[i];
      if (!c) continue;
      for (j = 0; j < g.length; j++) buf[i + j] ^= mul(g[j], c);
    }
    return buf.slice(data.length);
  }

  var SIZE = 29, ALIGN = 22, DATA_CW = 44, ECC_CW = 26;

  function grid(fill) {
    var m = [], r, c;
    for (r = 0; r < SIZE; r++) { m.push([]); for (c = 0; c < SIZE; c++) m[r].push(fill); }
    return m;
  }

  function functionModules(m, fn) {
    var r, c, i;

    function put(row, col, v) {
      if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) return;
      m[row][col] = v; fn[row][col] = 1;
    }

    function finder(r0, c0) {
      for (r = -1; r <= 7; r++) for (c = -1; c <= 7; c++) {
        var inner = r >= 0 && r <= 6 && c >= 0 && c <= 6,
            edge = r === 0 || r === 6 || c === 0 || c === 6,
            core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        put(r0 + r, c0 + c, inner && (edge || core) ? 1 : 0);
      }
    }

    finder(0, 0); finder(0, SIZE - 7); finder(SIZE - 7, 0);

    for (i = 8; i < SIZE - 8; i++) { put(6, i, i % 2 === 0 ? 1 : 0); put(i, 6, i % 2 === 0 ? 1 : 0); }

    for (r = -2; r <= 2; r++) for (c = -2; c <= 2; c++) {
      put(ALIGN + r, ALIGN + c, Math.max(Math.abs(r), Math.abs(c)) === 1 ? 0 : 1);
    }

    for (i = 0; i <= 8; i++) { if (!fn[8][i]) put(8, i, 0); if (!fn[i][8]) put(i, 8, 0); }
    for (i = SIZE - 8; i < SIZE; i++) if (!fn[8][i]) put(8, i, 0);
    for (i = SIZE - 7; i < SIZE; i++) if (!fn[i][8]) put(i, 8, 0);
    put(SIZE - 8, 8, 1);
  }

  function encode(text) {
    var bytes = [], i, cp, s = String(text);
    for (i = 0; i < s.length; i++) {
      cp = s.charCodeAt(i);
      if (cp < 128) bytes.push(cp);
      else if (cp < 2048) bytes.push(192 | (cp >> 6), 128 | (cp & 63));
      else bytes.push(224 | (cp >> 12), 128 | ((cp >> 6) & 63), 128 | (cp & 63));
    }
    if (bytes.length > DATA_CW - 2) return null;

    var bits = [];
    function push(value, len) { for (var k = len - 1; k >= 0; k--) bits.push((value >>> k) & 1); }

    push(4, 4);
    push(bytes.length, 8);
    for (i = 0; i < bytes.length; i++) push(bytes[i], 8);

    var cap = DATA_CW * 8;
    for (i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);

    var cw = [];
    for (i = 0; i < bits.length; i += 8) {
      cw.push((bits[i] << 7) | (bits[i + 1] << 6) | (bits[i + 2] << 5) | (bits[i + 3] << 4)
        | (bits[i + 4] << 3) | (bits[i + 5] << 2) | (bits[i + 6] << 1) | bits[i + 7]);
    }
    for (i = 0; cw.length < DATA_CW; i++) cw.push(i % 2 === 0 ? 0xec : 0x11);

    return cw.concat(remainder(cw, ECC_CW));
  }

  function place(m, fn, cw) {
    var bits = [], i, k;
    for (i = 0; i < cw.length; i++) for (k = 7; k >= 0; k--) bits.push((cw[i] >>> k) & 1);

    var idx = 0, up = true, col, row, c;
    for (col = SIZE - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (i = 0; i < SIZE; i++) {
        row = up ? SIZE - 1 - i : i;
        for (k = 0; k < 2; k++) {
          c = col - k;
          if (fn[row][c]) continue;
          m[row][c] = idx < bits.length ? bits[idx] : 0;
          idx++;
        }
      }
      up = !up;
    }
  }

  function maskBit(n, i, j) {
    switch (n) {
      case 0: return (i + j) % 2 === 0;
      case 1: return i % 2 === 0;
      case 2: return j % 3 === 0;
      case 3: return (i + j) % 3 === 0;
      case 4: return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
      case 5: return (i * j) % 2 + (i * j) % 3 === 0;
      case 6: return ((i * j) % 2 + (i * j) % 3) % 2 === 0;
      default: return ((i + j) % 2 + (i * j) % 3) % 2 === 0;
    }
  }

  function applyMask(m, fn, n) {
    for (var r = 0; r < SIZE; r++) for (var c = 0; c < SIZE; c++) {
      if (!fn[r][c] && maskBit(n, r, c)) m[r][c] ^= 1;
    }
  }

  function formatInfo(m, fn, mask) {
    var d = mask, rem = d, i, bits;
    for (i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    bits = ((d << 10) | (rem & 0x3ff)) ^ 0x5412;

    function bit(n) { return (bits >>> n) & 1; }
    function set(r, c, v) { m[r][c] = v; fn[r][c] = 1; }

    for (i = 0; i <= 5; i++) set(i, 8, bit(i));
    set(7, 8, bit(6)); set(8, 8, bit(7)); set(8, 7, bit(8));
    for (i = 9; i <= 14; i++) set(8, 14 - i, bit(i));
    for (i = 0; i <= 7; i++) set(8, SIZE - 1 - i, bit(i));
    for (i = 8; i <= 14; i++) set(SIZE - 15 + i, 8, bit(i));
    set(SIZE - 8, 8, 1);
  }

  function penalty(m) {
    var score = 0, r, c, i, run, prev, dark = 0;

    function line(get) {
      run = 1; prev = get(0);
      for (i = 1; i < SIZE; i++) {
        var v = get(i);
        if (v === prev) { run++; if (run === 5) score += 3; else if (run > 5) score += 1; }
        else { run = 1; prev = v; }
      }
    }
    for (r = 0; r < SIZE; r++) line((function (rr) { return function (i) { return m[rr][i]; }; })(r));
    for (c = 0; c < SIZE; c++) line((function (cc) { return function (i) { return m[i][cc]; }; })(c));

    for (r = 0; r < SIZE - 1; r++) for (c = 0; c < SIZE - 1; c++) {
      var a = m[r][c];
      if (a === m[r][c + 1] && a === m[r + 1][c] && a === m[r + 1][c + 1]) score += 3;
    }

    var pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    function hunt(get) {
      for (i = 0; i + 11 <= SIZE; i++) {
        var ok = true;
        for (var k = 0; k < 11; k++) if (get(i + k) !== pat[k]) { ok = false; break; }
        if (ok) score += 40;
        ok = true;
        for (k = 0; k < 11; k++) if (get(i + k) !== pat[10 - k]) { ok = false; break; }
        if (ok) score += 40;
      }
    }
    for (r = 0; r < SIZE; r++) hunt((function (rr) { return function (i) { return m[rr][i]; }; })(r));
    for (c = 0; c < SIZE; c++) hunt((function (cc) { return function (i) { return m[i][cc]; }; })(c));

    for (r = 0; r < SIZE; r++) for (c = 0; c < SIZE; c++) if (m[r][c]) dark++;
    score += Math.floor(Math.abs(dark * 20 - SIZE * SIZE * 10) / (SIZE * SIZE)) * 10;
    return score;
  }

  function matrix(text) {
    var cw = encode(text);
    if (!cw) return null;
    var best = null, bestScore = Infinity, n;
    for (n = 0; n < 8; n++) {
      var m = grid(0), fn = grid(0);
      functionModules(m, fn);
      place(m, fn, cw);
      applyMask(m, fn, n);
      formatInfo(m, fn, n);
      var s = penalty(m);
      if (s < bestScore) { bestScore = s; best = m; }
    }
    return best;
  }

  function svg(text, opts) {
    var m = matrix(text);
    if (!m) return "";
    var o = opts || {}, quiet = o.quiet == null ? 4 : o.quiet, span = SIZE + quiet * 2,
        px = o.size || 512, d = [], r, c;
    for (r = 0; r < SIZE; r++) for (c = 0; c < SIZE; c++) {
      if (m[r][c]) d.push("M" + (c + quiet) + " " + (r + quiet) + "h1v1h-1z");
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + px + '" height="' + px
      + '" viewBox="0 0 ' + span + " " + span + '" shape-rendering="crispEdges" role="img"'
      + ' aria-label="' + (o.label || "QR code") + '">'
      + '<rect width="' + span + '" height="' + span + '" fill="#ffffff"/>'
      + '<path fill="#000000" d="' + d.join("") + '"/></svg>';
  }

  w.KXQR = { svg: svg, matrix: matrix, capacity: DATA_CW - 2 };
})(window);

 
(function () {
  initArticleUtility();
  initArticleSwipe();
  var ask = document.querySelector("[data-sme-ask]");
  if (!ask) return;

   
  var INTENT = {
    "dpp-scope": {
      q: "Do I need a Digital Product Passport?",
      a: "It depends on the product, not on your size. A passport duty arrives through the rule for a specific product group, so the first question is which rule reaches what you sell, and when.",
      next: "Confirm the product category and the current legal status before doing any data work.",
      links: ["/knowledge/digital-product-passport/product-category-scope",
              "/knowledge/regulation/what-applies-today",
              "/knowledge/regulation/who-carries-the-obligation",
              "/knowledge/guides/small-business-dpp-readiness"]
    },
    "identifier": {
      q: "Do I need a new barcode?",
      a: "Not necessarily a new one, but probably a recognised one. A Shopify SKU is useful inside your store and is not an identifier other businesses can rely on. What the product rule requires, and at which level, decides the rest.",
      next: "Work out which identifier you need and at what level, before buying anything that prints codes.",
      links: ["/knowledge/fields/identifiers",
              "/knowledge/product-data/model-variant-sku-facts",
              "/knowledge/guides/granularity",
              "/knowledge/passport/ambition-2027-2d-barcodes"]
    },
    "pim": {
      q: "Do I need a PIM?",
      a: "Not to start. What you need is one controlled record per product with stable field names, clear ownership and the evidence kept beside the facts. That can run on the tools you already have.",
      next: "Get the record controlled first. Buy a system only when the record outgrows the tools.",
      links: ["/knowledge/product-data/small-business-without-pim",
              "/knowledge/product-data/which-system-owns-each-fact",
              "/knowledge/guides/dpp-erp-pim-plm-integration",
              "/knowledge/guides/product-id-mapping-gtin-sku-erp-pim-dpp"]
    },
    "supplier": {
      q: "My supplier has not given me the data",
      a: "Record the gap rather than leaving a blank. A recorded unknown, with what you asked for and when, is a defensible position. An empty cell is not.",
      next: "Start a supplier request log, then route each gap to a supplier, an internal record or a specialist.",
      links: ["/knowledge/evidence/supplier-evidence",
              "/knowledge/guides/missing-product-information-small-business",
              "/knowledge/guides/dpp-importers-upstream-evidence",
              "/knowledge/evidence/small-business-product-fact-observability"]
    },
    "shopify": {
      q: "I use Shopify and spreadsheets",
      a: "That is a workable starting point. The question is which system owns each fact, not whether the tools are impressive enough.",
      next: "Decide the system of record for each fact, then keep one controlled export rather than several drifting copies.",
      links: ["/knowledge/guides/shopify",
              "/knowledge/product-data/small-business-without-pim",
              "/knowledge/product-data/which-system-owns-each-fact",
              "/knowledge/product-data/overwrite-version-or-new-product"]
    },
    "eu": {
      q: "I sell into the EU",
      a: "Your role decides your duties. The same small company can manufacture, import and sell, and those are different jobs with different obligations even at the same headcount.",
      next: "Establish which role you are performing for this product, then check the listing and market-access duties that follow.",
      links: ["/knowledge/regulation/who-carries-the-obligation",
              "/knowledge/regulation/marketplace-gates",
              "/knowledge/regulation/gpsr-online-listing-product-information",
              "/knowledge/regulation/customs-and-the-border"]
    }
  };

   
  var INTENT_MATCH = {
    "dpp-scope": { strong: ["dpp", "dpps"],
      weak: ["passport", "passports", "scope", "apply", "applies", "need", "required"] },
    "identifier": { strong: ["barcode", "barcodes", "gtin", "gtins", "ean", "upc", "sku", "skus"],
      weak: ["identifier", "identifiers", "code", "codes", "number"] },
    "pim": { strong: ["pim"],
      weak: ["system", "systems", "software", "platform", "database"] },
    "supplier": { strong: ["supplier", "suppliers"],
      weak: ["refuse", "refuses", "refusing", "chase", "chasing", "missing", "wont", "upstream"] },
    "shopify": { strong: ["shopify", "woocommerce", "etsy", "spreadsheet", "spreadsheets"],
      weak: ["store", "catalogue", "excel", "sheets"] },
    "eu": { strong: [],
      weak: ["eu", "europe", "european", "export", "exporting", "import", "importing", "selling"] }
  };

  function tokens(text) {
    return (" " + text.toLowerCase().replace(/[^a-z0-9]+/g, " ") + " ");
  }

  function intentFor(text) {
    var bag = tokens(text), best = null, bestScore = 0;
    for (var key in INTENT_MATCH) {
      if (!INTENT_MATCH.hasOwnProperty(key)) continue;
      var m = INTENT_MATCH[key], score = 0, i;
      for (i = 0; i < m.strong.length; i++) {
        if (bag.indexOf(" " + m.strong[i] + " ") >= 0) score += 2;
      }
      for (i = 0; i < m.weak.length; i++) {
        if (bag.indexOf(" " + m.weak[i] + " ") >= 0) score += 1;
      }
      if (score > bestScore) { bestScore = score; best = key; }
    }
    return bestScore >= 2 ? best : null;
  }

   
  function governed(text, content) {
    var bag = tokens(text), win = null, winLen = 0;
    for (var i = 0; i < index.length; i++) {
      var qa = index[i].qa || [];
      for (var j = 0; j < qa.length; j++) {
        var parts = qa[j].toLowerCase().replace(/[^a-z0-9]+/g, " ").split(/\s+/)
          .filter(function (w) { return w.length > 2; });
        if (!parts.length) continue;
        if (parts.length === 1 && content > 3) continue;
        var all = true;
        for (var n = 0; n < parts.length; n++) {
          if (bag.indexOf(" " + parts[n] + " ") < 0) { all = false; break; }
        }
        if (all && parts.length > winLen) { winLen = parts.length; win = index[i]; }
      }
    }
    return win ? { r: win, len: winLen } : null;
  }

  var panel = ask.querySelector("[data-sme-answer]");
  var index = null, indexTried = false;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function loadIndex(then) {
    if (index || indexTried) return then();
    indexTried = true;
    fetch("/assets/knowledge-search.json").then(function (r) { return r.json(); })
      .then(function (d) { index = (d && d.resources) || []; prepare(); then(); })
      .catch(function () { index = []; then(); });
  }

   
  function bagOf(s) { return " " + String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ") + " "; }

  function prepare() {
    for (var i = 0; i < index.length; i++) {
      var r = index[i], k = (r.k || []).join(" ");
      r._kb = bagOf(k);
      r._tb = bagOf(r.t);
      r._hb = bagOf((r.t || "") + " " + (r.q || "") + " " + (r.s || "") + " " + k);
      r._ub = bagOf(r.u);
    }
  }

  function titleOf(route) {
    if (index) {
      for (var i = 0; i < index.length; i++) if (index[i].u === route) return index[i].t;
    }
    return route;
  }

  function render(h) {
    panel.innerHTML = h; panel.hidden = false;
     
    var r = panel.getBoundingClientRect();
    if (r.top > (window.innerHeight || 0) - 40) {
      panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

   
  function starters() {
    var keys = ["dpp-scope", "identifier", "supplier"], out = "";
    for (var i = 0; i < keys.length; i++) {
      out += '<li><button class="k-sme-chip" type="button" data-sme-q="' + keys[i]
        + '">' + esc(INTENT[keys[i]].q) + "</button></li>";
    }
    return '<ul class="k-sme-chips">' + out + "</ul>";
  }

  function pageList(hits) {
    return hits.map(function (h) {
      return '<li><a class="k-lnk" href="' + h.r.u + '">' + esc(h.r.t) + "</a>"
        + (h.owner ? ' <span class="k-sme-own">owns this question</span>' : "") + "</li>";
    }).join("");
  }

  function showIntent(key, hits) {
    var m = INTENT[key];
    loadIndex(function () {
      var li = m.links.map(function (u) {
        return '<li><a class="k-lnk" href="' + u + '">' + esc(titleOf(u)) + "</a></li>";
      }).join("");
      var also = "";
      if (hits && hits.length) {
        var seen = {}, i;
        for (i = 0; i < m.links.length; i++) seen[m.links[i]] = 1;
        var rest = hits.filter(function (h) { return !seen[h.r.u]; }).slice(0, 3);
        if (rest.length) {
          also = "<p><strong>Closest pages to what you asked.</strong></p><ul>"
            + pageList(rest) + "</ul>";
        }
      }
      render("<h3>" + esc(m.q) + "</h3><p>" + esc(m.a) + "</p><p><strong>What to do next.</strong> "
        + esc(m.next) + "</p><ul>" + li + "</ul>" + also
        + '<p class="k-sme-src">These are canonical Knowledge pages. Each one states its own sources and what it does not establish.</p>');
    });
  }

  var STOP = {a:1,an:1,and:1,are:1,but:1,can:1,did:1,does:1,doing:1,for:1,from:1,got:1,
    has:1,have:1,how:1,its:1,may:1,mine:1,much:1,must:1,need:1,not:1,now:1,off:1,one:1,
    our:1,out:1,should:1,some:1,than:1,that:1,the:1,their:1,them:1,then:1,there:1,these:1,
    they:1,this:1,too:1,use:1,using:1,want:1,was:1,were:1,what:1,when:1,where:1,which:1,
    who:1,why:1,will:1,with:1,would:1,you:1,your:1,yours:1};

   
  var NAV = { "/knowledge": 1, "/knowledge/all": 1, "/knowledge/start": 1,
    "/knowledge/glossary": 1, "/knowledge/category": 1, "/knowledge/small-business": 1,
    "/knowledge/topics/digital-product-passports": 1,
    "/knowledge/topics/regulation-market-access": 1,
    "/knowledge/topics/product-data-architecture": 1,
    "/knowledge/topics/evidence-trust": 1,
    "/knowledge/topics/implementation-decisions": 1 };

  function content(text) {
    return text.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/)
      .filter(function (w) { return w.length > 2 && !STOP[w]; });
  }

  function search(text) {
    var q = content(text);
    if (!q.length) return [];

     
    function one(bag, w) {
      if (bag.indexOf(" " + w + " ") >= 0) return true;
      if (w.length < 5) return false;
      var i = bag.indexOf(" " + w);
      return i >= 0 && /^[a-z]{0,3} /.test(bag.slice(i + w.length + 1));
    }
     
    function hit(bag, w) {
      if (one(bag, w)) return true;
      if (w.length > 3 && w.charAt(w.length - 1) === "s") return one(bag, w.slice(0, -1));
      return w.length > 2 && one(bag, w + "s");
    }

     
    var weight = {}, n, j;
    for (n = 0; n < q.length; n++) {
      var df = 0;
       
      for (j = 0; j < index.length; j++) if (one(index[j]._hb, q[n])) df++;
      weight[q[n]] = df <= 4 ? 2 : df <= 15 ? 1.5 : df <= 45 ? 1 : 0.4;
    }

    var hits = index.map(function (r) {
      var score = 0, strong = 0, inRoute = 0, i, w;
      for (i = 0; i < q.length; i++) {
        w = weight[q[i]];
        if (hit(r._kb, q[i])) { score += 3 * w; strong++; }
        else if (hit(r._tb, q[i])) { score += 2 * w; strong++; }
        else if (hit(r._hb, q[i])) { score += 1 * w; }
        if (hit(r._ub, q[i])) inRoute++;
      }
      if (inRoute === q.length) score += 3;
       
      if (NAV[r.u]) score -= 4;
      return { r: r, score: score, strong: strong,
               depth: (r.u || "").split("/").length };
    }).filter(function (x) { return x.strong >= 1 && x.score >= 3; })
      .sort(function (a, b) {
        return b.score - a.score || a.depth - b.depth
          || a.r.u.length - b.r.u.length;
      }).slice(0, 5);

    var own = governed(text, q.length);
    if (own) {
      hits = [{ r: own.r, owner: true }].concat(
        hits.filter(function (h) { return h.r.u !== own.r.u; })).slice(0, 5);
    }
    return hits;
  }

  function showFree(text) {
    loadIndex(function () {
       
      if (!content(text).length) {
        render("<h3>Keep going.</h3><p>A few more words and this can place the question. "
          + "Or start with one of these.</p>" + starters());
        return;
      }
      var hits = search(text), key = intentFor(text);
       
      var own = governed(text, content(text).length);
      if (key && !(own && own.len > 1)) { showIntent(key, hits); return; }
      if (!hits.length) {
         
        render("<h3>Nothing here matches that yet.</h3>"
          + "<p>Rather than guess at a regulatory answer, try one of these, or "
          + 'search <a class="k-lnk" href="/knowledge/all">all of Knowledge</a>.</p>'
          + starters()
          + '<p class="k-sme-src">Nothing on this page will invent an answer to a question it cannot place.</p>');
        return;
      }
      render("<h3>The closest pages in Knowledge</h3>"
        + "<p>These are the canonical pages that match what you asked. This page is pointing at them "
        + "rather than answering for them, so the answer you get is the sourced one.</p><ul>"
        + pageList(hits) + "</ul>");
    });
  }

  var form = ask.querySelector("[data-sme-form]");
  var input = ask.querySelector("#smeQuestion");

   
  var sugg = ask.querySelector("[data-sme-sugg]"), cur = -1, timer = null;

  function closeSugg() {
    if (!sugg) return;
    sugg.hidden = true; sugg.innerHTML = ""; cur = -1;
    input.setAttribute("aria-expanded", "false");
  }

  function openSugg(hits) {
    if (!sugg) return;
    if (!hits.length) { closeSugg(); return; }
    sugg.innerHTML = hits.map(function (h, i) {
      return '<li role="option" id="smeSugg' + i + '" aria-selected="false">'
        + '<a href="' + h.r.u + '">' + esc(h.r.t)
        + (h.owner ? ' <span class="k-sme-own">owns this question</span>' : "") + "</a></li>";
    }).join("");
    sugg.hidden = false; cur = -1;
    input.setAttribute("aria-expanded", "true");
  }

  function moveSugg(step) {
    var items = sugg ? sugg.querySelectorAll("li") : [];
    if (!items.length) return;
    if (cur >= 0) items[cur].setAttribute("aria-selected", "false");
    cur += step;
    if (cur < 0) cur = items.length - 1;
    if (cur >= items.length) cur = 0;
    items[cur].setAttribute("aria-selected", "true");
    input.setAttribute("aria-activedescendant", items[cur].id);
  }

  if (sugg) {
    input.addEventListener("input", function () {
      var v = (input.value || "").trim();
      if (timer) clearTimeout(timer);
      if (v.length < 3) { closeSugg(); return; }
      timer = setTimeout(function () {
        loadIndex(function () { openSugg(search(v).slice(0, 5)); });
      }, 160);
    });
    input.addEventListener("keydown", function (e) {
       
      if (e.key === "Escape") {
        if (!sugg.hidden) e.preventDefault();
        closeSugg(); return;
      }
      if (sugg.hidden) return;
      if (e.key === "ArrowDown") { e.preventDefault(); moveSugg(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveSugg(-1); }
      else if (e.key === "Enter" && cur >= 0) {
        var a = sugg.querySelectorAll("li")[cur].querySelector("a");
        if (a) { e.preventDefault(); location.href = a.getAttribute("href"); }
      }
    });
    input.addEventListener("blur", function () { setTimeout(closeSugg, 140); });
  }
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = (input.value || "").trim();
     
    closeSugg();
    if (!v) {
      loadIndex(function () {
        render("<h3>Type the problem in your own words.</h3>"
          + "<p>You do not need the right term for it. Or start with one of these.</p>"
          + starters());
      });
      input.focus();
      return;
    }
    showFree(v);
  });
  ask.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-sme-q]") : null;
    if (b) showIntent(b.getAttribute("data-sme-q"));
  });

   
  var gt = document.querySelector("[data-sme-gtin]");
  if (!gt) return;
  var gIn = gt.querySelector("#smeGtin"), gOut = gt.querySelector("[data-sme-gtin-out]");

  function checkDigit(body) {
    var sum = 0, mult = 3;
    for (var i = body.length - 1; i >= 0; i--) { sum += (+body[i]) * mult; mult = mult === 3 ? 1 : 3; }
    return (10 - (sum % 10)) % 10;
  }

  function normalise(raw) {
    var d = (raw || "").replace(/[^0-9]/g, "");
    if ([8, 12, 13, 14].indexOf(d.length) < 0) {
      return { err: "A GTIN is 8, 12, 13 or 14 digits. That is " + d.length + "." };
    }
    if (checkDigit(d.slice(0, -1)) !== +d[d.length - 1]) {
      return { err: "The check digit does not match. Expected " + checkDigit(d.slice(0, -1))
        + ", got " + d[d.length - 1] + "." };
    }
    return { gtin14: ("00000000000000" + d).slice(-14) };
  }

  function download(name, blob) {
    var u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = name; document.body.appendChild(a); a.click();
    document.body.removeChild(a); setTimeout(function () { URL.revokeObjectURL(u); }, 800);
  }

  gt.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-sme-gtin-go]") : null;
    if (b) run();
    var d = e.target.closest ? e.target.closest("[data-sme-dl]") : null;
    if (d) doDownload(d.getAttribute("data-sme-dl"));
  });
  if (gIn) gIn.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); run(); }
  });

  var lastSvg = null, lastGtin = null;

  function run() {
    var r = normalise(gIn.value);
    if (r.err) {
      gOut.hidden = false;
      gOut.innerHTML = '<p class="k-sme-err">' + esc(r.err) + "</p>";
      lastSvg = null; return;
    }
    lastGtin = r.gtin14;
    var uri = "https://id.gs1.org/01/" + r.gtin14;
    var qr = "";
    try { qr = window.KXQR ? window.KXQR.svg(uri) : ""; } catch (err) { qr = ""; }
    lastSvg = qr || null;
    gOut.hidden = false;
    gOut.innerHTML =
      "<p><strong>GTIN-14</strong> <code>" + esc(r.gtin14) + "</code></p>"
      + '<p><strong>GS1 Digital Link</strong> <code>' + esc(uri) + "</code></p>"
      + (qr ? '<div class="k-sme-qr">' + qr
          + '<div><p class="k-sme-note">Scan it to check it resolves the way you expect.</p>'
          + '<div class="k-sme-dl"><button class="k-sme-chip" type="button" data-sme-dl="svg">Download SVG</button>'
          + '<button class="k-sme-chip" type="button" data-sme-dl="png">Download PNG</button></div></div></div>'
        : '<p class="k-sme-note">The code image could not be generated in this browser. '
          + "The identifier and the link above are still correct.</p>")
      + '<p class="k-sme-dl"><a class="k-lnk" href="/workspace?gtin='
      + encodeURIComponent(r.gtin14) + '">Take this into ActivateDigital</a></p>';
  }

  function doDownload(kind) {
    if (!lastSvg) return;
    if (kind === "svg") {
      download("gs1-digital-link-" + lastGtin + ".svg",
        new Blob([lastSvg], { type: "image/svg+xml" }));
      return;
    }
    var img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas");
      c.width = c.height = 512;
      var x = c.getContext("2d");
      x.fillStyle = "#fff"; x.fillRect(0, 0, 512, 512);
      x.imageSmoothingEnabled = false;
      x.drawImage(img, 0, 0, 512, 512);
      c.toBlob(function (b) {
        if (b) download("gs1-digital-link-" + lastGtin + ".png", b);
      });
    };
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(lastSvg)));
  }
   
  (function () {
    var tbl = document.querySelector(".kx-dl-t");
    if (!tbl) { return; }
    var tb = tbl.tBodies[0];
    if (!tb) { return; }
    var heads = [].slice.call(tbl.querySelectorAll("th[data-dl-sort]"));
    var STATUS = { adopted: 0, planned: 1, indicative: 2, proposed: 3 };

    function key(tr, what) {
      if (what === "date") { return tr.getAttribute("data-date") || ""; }
      if (what === "status") {
        var s = tr.getAttribute("data-status") || "";
        return (s in STATUS ? STATUS[s] : 9) + s;
      }
      var c = tr.cells[1];
      return (c ? c.textContent : "").trim().toLowerCase();
    }

    function sort(th) {
      var what = th.getAttribute("data-dl-sort");
      var desc = th.getAttribute("aria-sort") === "ascending";
      var rows = [].slice.call(tb.rows);
      rows.sort(function (a, b) {
        var x = key(a, what), y = key(b, what);
        return (x < y ? -1 : x > y ? 1 : 0) * (desc ? -1 : 1);
      });
      rows.forEach(function (r) { tb.appendChild(r); });
      heads.forEach(function (h) { h.removeAttribute("aria-sort"); });
      th.setAttribute("aria-sort", desc ? "descending" : "ascending");
    }

    heads.forEach(function (th) {
      th.tabIndex = 0;
      th.setAttribute("role", "button");
      th.addEventListener("click", function () { sort(th); });
      th.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sort(th); }
      });
    });
    var first = heads[0];
    if (first) { first.setAttribute("aria-sort", "ascending"); }
  })();

   
  function initArticleUtility() {
    var launch = document.querySelector("[data-kx-search-launch]");
    var contentsLaunch = document.querySelector("[data-kx-contents-launch]");
    var search = document.querySelector(".kx-toolsearch");
    if (contentsLaunch) {
      contentsLaunch.addEventListener("click", function () {
        var details = document.querySelector(".k-toc-inline");
        var summary = details && details.querySelector("summary");
        if (!summary) { return; }
        if (window.matchMedia && window.matchMedia("(max-width:720px)").matches) {
          summary.click();
        } else {
          details.open = true;
          details.scrollIntoView({ block: "start", behavior:
            window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
          summary.focus({ preventScroll: true });
        }
      });
    }
    if (!launch || !search) { return; }
    var home = document.createComment("kx-search-home");
    search.parentNode.insertBefore(home, search);
    var sheet = document.createElement("div");
    sheet.className = "kx-search-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-labelledby", "kx-search-sheet-title");
    sheet.innerHTML = '<div class="kx-search-sheet-scrim" data-kx-search-close></div>' +
      '<section class="kx-search-sheet-panel"><div class="kx-search-sheet-head">' +
      '<h2 id="kx-search-sheet-title">Search Knowledge</h2>' +
      '<button class="kx-search-sheet-close" type="button" data-kx-search-close aria-label="Close search">&times;</button>' +
      '</div><div data-kx-search-body></div></section>';
    document.body.appendChild(sheet);
    var body = sheet.querySelector("[data-kx-search-body]");
    var prior = null, inerted = [];
    function focusables() {
      return [].slice.call(sheet.querySelectorAll(
        'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    }
    function inert(on) {
      if (on) {
        inerted = [];
        [].forEach.call(document.body.children, function (el) {
          if (el === sheet || el.inert) { return; }
          inerted.push(el); el.inert = true;
        });
      } else {
        inerted.forEach(function (el) { el.inert = false; }); inerted = [];
      }
    }
    function open() {
      prior = document.activeElement; body.appendChild(search); sheet.classList.add("is-open");
      launch.setAttribute("aria-expanded", "true"); inert(true);
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      requestAnimationFrame(function () {
        var input = search.querySelector("input"); if (input) { input.focus(); }
      });
    }
    function close() {
      if (!sheet.classList.contains("is-open")) { return; }
      home.parentNode.insertBefore(search, home.nextSibling); sheet.classList.remove("is-open");
      launch.setAttribute("aria-expanded", "false"); inert(false);
      document.documentElement.style.overflow = ""; document.body.style.overflow = "";
      var back = prior && document.contains(prior) ? prior : launch; prior = null;
      if (back) { back.focus(); }
    }
    launch.setAttribute("aria-expanded", "false");
    launch.addEventListener("click", open);
    sheet.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-kx-search-close]")) { close(); }
    });
    sheet.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") { return; }
      var items = focusables(); if (!items.length) { e.preventDefault(); return; }
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

   
  function initArticleSwipe() {
    var nav = document.querySelector(".kx-pn");
    if (!nav || !("PointerEvent" in window)) { return; }
    var prev = nav.querySelector(".kx-pn-p"), next = nav.querySelector(".kx-pn-n");
    if (!prev && !next) { return; }
    var hint = document.createElement("p");
    hint.className = "kx-swipe-hint";
    hint.textContent = "Swipe here for the next article, or use the links below.";
    nav.insertBefore(hint, nav.firstChild);
    var start = null;
    function excluded(t) {
      return t && t.closest && t.closest("a,button,input,textarea,select,[contenteditable],.k-tw,.k-fig-w");
    }
    nav.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" || !e.isPrimary || excluded(e.target) ||
          e.clientX < 24 || e.clientX > window.innerWidth - 24 ||
          String(window.getSelection && window.getSelection())) { start = null; return; }
      start = { x: e.clientX, y: e.clientY, at: performance.now(), id: e.pointerId };
    });
    nav.addEventListener("pointercancel", function () { start = null; });
    nav.addEventListener("pointerup", function (e) {
      if (!start || e.pointerId !== start.id) { start = null; return; }
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      var ok = performance.now() - start.at <= 700 && Math.abs(dx) >= 72 &&
        Math.abs(dx) >= Math.abs(dy) * 1.5;
      start = null;
      var target = ok ? (dx < 0 ? next : prev) : null;
      if (target && target.href) { window.location.assign(target.href); }
    });
  }
})();

 
(function () {
  "use strict";
  var link = document.querySelector("a.kx-rn-a");
  if (!link) { return; }
  var here = location.pathname.replace(/\/+$/, "") || "/";
  var DEFAULT = link.getAttribute("href");
  var INST = ["public_body", "standards_body", "ngo", "academic"];
  var SME = ["s1_9", "s10_49", "s1_49"];
  
  var TAG = { construction: "construction-products", electronics: "ict-electronics" };

  function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function consented() { try { return localStorage.getItem("ad_consent_analytics") === "granted"; } catch (e) { return false; } }
  function rid() { try { return crypto.randomUUID(); } catch (e) { return "r" + Date.now().toString(36); } }
  function emit(name, p) {
    function go() { if (window.adAnalytics) { window.adAnalytics.track(name, p); } }
    if (window.adAnalytics) { go(); } else { window.addEventListener("load", go); }
  }

  var reads = consented() ? (get("ad_reads") || []).filter(function (r) { return r !== here; }) : [];
  if (consented()) {
    try { localStorage.setItem("ad_reads", JSON.stringify(reads.concat([here]).slice(-40))); } catch (e) {}
  }
  var hint = get("ad_profile_hint") || {};
  var declared = !!(hint.org_type || hint.org_size || hint.problem || (hint.categories || []).length || hint.signed_in);
  var id = rid();

  function show(selected, cands, rank, reasons) {
    link.setAttribute("data-ad-rec", id);
    emit("recommendation_shown", { recommendation_id: id, source_article: here, selected: selected,
                                   rank: rank, reasons: reasons.join(",") || "model_default",
                                   candidates: cands.join(",") });
  }
  link.addEventListener("click", function () {
    emit("recommendation_click", { recommendation_id: id, source_article: here, selected: link.getAttribute("href") });
  });

  if (reads.length < 1 && !declared) { show(DEFAULT, [DEFAULT], 1, []); return; }

  fetch("/assets/knowledge-next.json", { cache: "default" }).then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      var cands = d && d.model && d.model[here];
      if (!cands || cands[0] !== DEFAULT) { show(DEFAULT, [DEFAULT], 1, []); return; }
      var W = d.weights, T = d.tags, seen = {}, aff = {}, top = "", n = 0;
      reads.forEach(function (r) {
        seen[r] = 1;
        var c = T[r] && T[r].c;
        if (c) { aff[c] = (aff[c] || 0) + 1; if (aff[c] > n) { n = aff[c]; top = c; } }
      });
      if (n < (W.minimum_signal_reads || 2)) { top = ""; }
      var cats = (hint.categories || []).map(function (c) { return TAG[c] || c; });
      var sme = SME.indexOf(hint.org_size) >= 0;
      var ent = hint.org_size === "s250_999" || hint.org_size === "s1000_plus";
      var inst = INST.indexOf(hint.org_type) >= 0 || (hint.inst_need || []).length > 0;
      var nofv = hint.signed_in && !hint.first_value;
      var best = 0, bestScore = -1e9, bestWhy = [];
      cands.forEach(function (c, i) {
        var t = T[c] || {}, s = 1 - i * W.base_step, why = [];
        if (seen[c]) { s += W.already_read; why.push("already_read"); }
        if (t.c && (cats.indexOf(t.c) >= 0 || t.c === top)) { s += W.category_affinity; why.push("category_affinity"); }
        if (hint.problem && (t.p || []).indexOf(hint.problem) >= 0) { s += W.declared_problem; why.push("declared_problem"); }
        if (inst && t.k === "rules") { s += W.institutional_rules; why.push("institutional"); }
        if (sme && (t.k === "sme" || t.k === "implementation")) { s += W.sme_lower_friction; why.push("sme"); }
        if (ent && t.k === "governance") { s += W.enterprise_governance; why.push("enterprise"); }
        if (nofv && t.k === "implementation") { s += W.signed_in_no_first_value; why.push("signed_in_no_first_value"); }
        if (s > bestScore) { bestScore = s; best = i; bestWhy = why; }
      });
      var pick = cands[best];
      if (pick !== DEFAULT && T[pick] && T[pick].t) {
        link.setAttribute("href", pick);
        link.textContent = T[pick].t;
      }
      show(link.getAttribute("href"), cands, best + 1, best === 0 && !bestWhy.length ? [] : bestWhy);
    })
    .catch(function () { show(DEFAULT, [DEFAULT], 1, []); });
})();

 
(function () {
  "use strict";
  if (location.hash !== "#search") { return; }
  var input = document.querySelector("[data-kx-search] input");
  if (input) { input.focus(); }
})();

 
(function () {
  "use strict";
  var more = document.getElementById("answer-more");
  if (!more) { return; }
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "k-ans-tg";
  btn.setAttribute("aria-controls", "answer-more");
  function set(open) {
    more.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Hide the full answer" : "Read the full answer";
  }
  more.parentNode.insertBefore(btn, more);
  btn.addEventListener("click", function () { set(more.hidden); });
  function reveal() {
    var id = location.hash.slice(1), t = id && document.getElementById(id);
    if (t && more.contains(t)) { set(true); }
  }
  set(false);
  reveal();
  window.addEventListener("hashchange", reveal);
})();

 
(function () {
  "use strict";
  var main = document.querySelector(".kx-art .kx-main");
  if (!main) { return; }
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var wrap = function (t) { return t.closest(".k-tw") || t; };

  each(main.querySelectorAll("table.kc-mx.is-wide"), function (t) {
    var head = t.tHead && t.tHead.rows[0];
    if (!head || head.cells.length - 1 <= 3) { return; }
    var cap = window.matchMedia("(max-width:640px)").matches ? 1 : 3;
    var on = cap === 1 ? [0] : [0, 1, 2];
    var bar = document.createElement("div");
    bar.className = "kc-chips";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Columns to compare");
    var lab = document.createElement("span");
    lab.className = "kc-chips-l";
    lab.textContent = "Compare";
    bar.appendChild(lab);
    var chips = [];
    each(head.cells, function (h, j) {
      if (!j) { return; }
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = h.textContent.trim();
      b.addEventListener("click", function () {
        var k = on.indexOf(j - 1);
        if (k >= 0) { if (on.length > 1) { on.splice(k, 1); } }
        else { on.push(j - 1); if (on.length > cap) { on.shift(); } }
        paint();
      });
      chips.push(b);
      bar.appendChild(b);
    });
    function paint() {
      chips.forEach(function (b, i) { b.setAttribute("aria-pressed", on.indexOf(i) >= 0 ? "true" : "false"); });
      each(t.rows, function (r) {
        if (r.cells.length !== head.cells.length) { return; }
        each(r.cells, function (c, j) { if (j) { c.hidden = on.indexOf(j - 1) < 0; } });
      });
    }
    t.classList.add("is-picked");
    wrap(t).parentNode.insertBefore(bar, wrap(t));
    paint();
  });

  var LANES = [["now"], ["later"], ["dev", "draft"], ["other"], ["none", "na"]];
  each(main.querySelectorAll("table.k-tbl:not(.kc-tl)"), function (t) {
    var body = t.tBodies[0];
    if (!body || body.rows.length < 6) { return; }
    var rows = Array.prototype.slice.call(body.rows);
    var st = function (r) { var s = r.querySelector(".kc-st"); return s && s.getAttribute("data-st"); };
    if (rows.filter(st).length < rows.length * 0.6) { return; }
    var heads = t.tHead ? Array.prototype.map.call(t.tHead.rows[0].cells,
      function (c) { return c.textContent.trim(); }) : [];
    var board = document.createElement("div");
    board.className = "kc-board";
    LANES.forEach(function (codes) {
      var mine = rows.filter(function (r) { return codes.indexOf(st(r)) >= 0; });
      if (!mine.length) { return; }
      var lane = document.createElement("div");
      lane.className = "kc-lane";
      lane.setAttribute("data-st", codes[0]);
      var h = document.createElement("p");
      h.className = "kc-lane-h";
      h.textContent = mine[0].querySelector(".kc-st").textContent.trim();
      var n = document.createElement("span");
      n.textContent = mine.length;
      h.appendChild(n);
      lane.appendChild(h);
      mine.forEach(function (r) {
        var card = document.createElement("div");
        card.className = "kc-card";
        each(r.cells, function (c, j) {
          var chip = c.querySelector(".kc-st");
          if (chip && c.textContent.trim() === chip.textContent.trim()) { return; }
          var f = document.createElement("div");
          f.className = j ? "kc-card-f" : "kc-card-t";
          if (j && heads[j]) {
            var l = document.createElement("p");
            l.className = "kc-card-l";
            l.textContent = heads[j];
            f.appendChild(l);
          }
          var v = document.createElement("div");
          each(c.childNodes, function (x) { v.appendChild(x.cloneNode(true)); });
          f.appendChild(v);
          card.appendChild(f);
        });
        lane.appendChild(card);
      });
      board.appendChild(lane);
    });
    var w = wrap(t);
    var sw = document.createElement("button");
    sw.type = "button";
    sw.className = "kc-board-sw";
    function show(asBoard) {
      board.hidden = !asBoard;
      w.hidden = asBoard;
      sw.textContent = asBoard ? "Show as a table" : "Show as a board";
    }
    sw.addEventListener("click", function () { show(board.hidden); });
    w.parentNode.insertBefore(board, w);
    w.parentNode.insertBefore(sw, board);
    show(true);
  });

  var MON = "janfebmaraprmayjunjulaugsepoctnovdec";
  function when(text) {
    var m = text.match(/(?:(\d{1,2})\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{4})/i);
    if (m) { return new Date(+m[3], MON.indexOf(m[2].toLowerCase()) / 3, m[1] ? +m[1] : 1); }
    m = text.match(/Q([1-4])\s+(\d{4})/);
    if (m) { return new Date(+m[2], (m[1] - 1) * 3, 1); }
    m = text.match(/\b(20\d\d)\b/);
    return m ? new Date(+m[1], 0, 1) : null;
  }
  each(main.querySelectorAll("table.kc-tl"), function (t) {
    var now = new Date(), placed = false;
    each(t.tBodies[0] ? t.tBodies[0].rows : [], function (r) {
      var d = r.querySelector('[data-kc-c="d"]'), at = d && when(d.textContent);
      if (!at) { return; }
      var past = at < now;
      r.setAttribute("data-when", past ? "past" : "next");
      if (!past && !placed) {
        placed = true;
        var m = document.createElement("tr");
        m.className = "kc-now";
        m.setAttribute("aria-hidden", "true");
        var c = document.createElement("td");
        c.colSpan = r.cells.length;
        c.textContent = "Today, " + now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
        m.appendChild(c);
        r.parentNode.insertBefore(m, r);
      }
    });
  });
})();

 
(function () {
  "use strict";
  var main = document.querySelector(".kx-art .kx-main");
  if (!main) { return; }
  var kg = main.querySelector("#keep-going, #keep-exploring");
  var act = main.querySelector(".k-try");
  if (kg && act) { kg.parentNode.insertBefore(act, kg.nextSibling); }
  var folds = [];
  ["in-this-section", "pub-related", "sources"].forEach(function (id) {
    var sec = document.getElementById(id);
    var h = sec && sec.querySelector("h2");
    var list = sec && sec.querySelector("ul");
    if (!h || !list) { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = "kx-fold-b";
    b.setAttribute("aria-expanded", "false");
    b.textContent = h.textContent.replace(/#\s*$/, "").trim();
    var n = document.createElement("span");
    n.textContent = list.children.length;
    b.appendChild(n);
    h.textContent = "";
    h.appendChild(b);
    sec.classList.add("kx-fold");
    b.addEventListener("click", function () { set(sec, !sec.classList.contains("is-open")); });
    folds.push(sec);
  });
  function set(sec, open) {
    sec.classList.toggle("is-open", open);
    sec.querySelector(".kx-fold-b").setAttribute("aria-expanded", open ? "true" : "false");
  }
  function reveal() {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    folds.forEach(function (sec) { if (t && sec.contains(t)) { set(sec, true); } });
  }
  reveal();
  window.addEventListener("hashchange", reveal);
})();

 
(function () {
  var figs = document.querySelectorAll("figure.k-fig, figure.kx-dg");
  if (!figs.length || !window.HTMLDialogElement) return;
  var narrow = window.matchMedia("(max-width:760px)");
  var view, stage, title;

  function css(el, rules) {
    Object.keys(rules).forEach(function (k) { el.style[k] = rules[k]; });
    return el;
  }

  function make() {
    view = css(document.createElement("dialog"), {
      width: "100vw", height: "100dvh", maxWidth: "none", maxHeight: "none", margin: "0",
      padding: "0", border: "0", background: "#fff", flexDirection: "column"
    });
    view.setAttribute("data-fig-view", "");
    view.setAttribute("aria-label", "Diagram, full size");
    var bar = css(document.createElement("div"), {
      display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px",
      borderBottom: "1px solid #e6e9ef"
    });
    title = css(document.createElement("p"), {
      flex: "1", margin: "0", fontSize: "13px", lineHeight: "1.45", color: "#4a5363",
      display: "-webkit-box", webkitLineClamp: "2", webkitBoxOrient: "vertical", overflow: "hidden"
    });
    var close = css(document.createElement("button"), {
      flex: "none", minHeight: "40px", padding: "0 16px", border: "1px solid #dfe3ea",
      borderRadius: "99px", background: "#fff", color: "#0a1a30", font: "600 14px/1 inherit"
    });
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", function () { view.close(); });
    bar.appendChild(title);
    bar.appendChild(close);
    stage = css(document.createElement("div"), { flex: "1", overflow: "auto", padding: "20px 16px" });
    view.appendChild(bar);
    view.appendChild(stage);
    view.addEventListener("click", function (e) { if (e.target === view) view.close(); });
    view.addEventListener("close", function () { stage.textContent = ""; view.style.display = ""; });
    
    (document.querySelector(".kx-main") || document.body).appendChild(view);
  }

  function open(fig) {
    var svg = fig.querySelector("svg");
    if (!svg) return;
    if (!view) make();
    var copy = svg.cloneNode(true);
    var vb = (svg.getAttribute("viewBox") || "").split(/\s+/);
    copy.removeAttribute("id");
    css(copy, { width: (+vb[2] || 900) + "px", minWidth: "0", maxWidth: "none", height: "auto" });
    stage.appendChild(copy);
    var cap = fig.querySelector("figcaption");
    title.textContent = cap ? cap.textContent.trim() : "";
    view.style.display = "flex";
    view.showModal();
    
    
    
    
    if (vb.length === 4) {
      try {
        var bb = copy.getBBox(), x0 = +vb[0], w0 = +vb[2];
        var left = Math.min(x0, bb.x), right = Math.max(x0 + w0, bb.x + bb.width);
        if (left < x0 || right > x0 + w0) {
          copy.setAttribute("viewBox", [left, vb[1], right - left, vb[3]].join(" "));
          copy.style.width = Math.ceil(right - left) + "px";
        }
      } catch (e) {}
    }
    stage.scrollLeft = 0;
  }

  var fitted = [];
  Array.prototype.forEach.call(figs, function (fig) {
    var svg = fig.querySelector("svg");
    if (!svg) return;
    var b = css(document.createElement("button"), {
      marginTop: "10px", padding: "11px 16px", border: "1px solid #dfe3ea", borderRadius: "99px",
      background: "#fff", color: "#0b67d0", font: "600 14px/1 inherit", cursor: "pointer"
    });
    b.type = "button";
    b.setAttribute("data-fig-open", "");
    b.textContent = "Open full size";
    b.addEventListener("click", function () { open(fig); });
    var wrap = fig.querySelector(".k-fig-w");
    (wrap || svg).insertAdjacentElement("afterend", b);
    (wrap || svg).addEventListener("click", function (e) {
      if (narrow.matches && !e.target.closest("a")) open(fig);
    });
    fitted.push({ svg: svg, wrap: wrap, button: b });
  });

  
  function fit() {
    var on = narrow.matches;
    fitted.forEach(function (f) {
      f.button.style.display = on ? "inline-block" : "none";
      f.svg.style.minWidth = on ? "0" : "";
      if (f.wrap) css(f.wrap, { overflow: on ? "hidden" : "", padding: on ? "10px" : "" });
    });
  }
  fit();
  if (narrow.addEventListener) narrow.addEventListener("change", fit);
})();

 
(function () {
  var shell = document.querySelector(".kx-shell[data-ad-watch]");
  var main = document.getElementById("main");
  if (!shell || !main) return;
  var events;
  try { events = JSON.parse(shell.getAttribute("data-ad-watch")); } catch (e) { return; }
  if (!events || !events.length) return;

  function el(tag, rules, text) {
    var n = document.createElement(tag);
    Object.keys(rules || {}).forEach(function (k) { n.style[k] = rules[k]; });
    if (text) n.textContent = text;
    return n;
  }

  var box = el("aside", {
    maxWidth: "var(--read, 680px)", margin: "40px 0 8px", padding: "20px 22px",
    border: "1px solid #dfe6f0", borderRadius: "16px", background: "#f3f8ff"
  });
  box.setAttribute("aria-label", "What this page is waiting on");
  box.appendChild(el("p", {
    margin: "0 0 10px", fontSize: "12px", fontWeight: "700", letterSpacing: ".08em",
    textTransform: "uppercase", color: "#0a3d78"
  }, events.length > 1 ? "This page is waiting on" : "This page is waiting on one thing"));
  var list = el("ul", { margin: "0 0 16px", padding: "0 0 0 18px", fontSize: "16px", lineHeight: "1.5", color: "#13233a" });
  events.forEach(function (ev) { list.appendChild(el("li", { margin: "0 0 6px" }, ev)); });
  box.appendChild(list);
  var go = el("a", {
    display: "inline-block", padding: "12px 20px", borderRadius: "999px", background: "#0b67d0",
    color: "#fff", fontWeight: "600", fontSize: "15px", textDecoration: "none"
  }, "Email me when this moves");
  go.href = "/workspace?watch=" + encodeURIComponent(location.pathname.replace(/\/$/, ""));
  box.appendChild(go);
  box.appendChild(el("p", { margin: "10px 0 0", fontSize: "13px", color: "#4a5363" },
    "One email when it happens, to the address on your account. Stop any time."));

  var before = main.querySelector("section.k-next") || main.querySelector("section.k-try");
  if (before) before.parentNode.insertBefore(box, before);
  else main.appendChild(box);
})();

 
(function () {
  "use strict";
  var KEY = "ad.who", root = document.documentElement;
  
  var FUNCTIONS = ["it", "compliance"];
  function read() {
    var w;
    try { w = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { w = {}; }
    if (FUNCTIONS.indexOf(w.role) >= 0) { w.function = w.function || w.role; delete w.role; }
    return w;
  }
  function mark(k, v) { root.setAttribute("data-who-" + k, v); }
  function save(k, v) {
    var w = read();
    w[k] = v;
    try { localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) {   }
    if (typeof v === "string") { mark(k, v); }
  }
  var who = read();
  ["size", "role", "function", "product"].forEach(function (k) {
    if (typeof who[k] === "string" && /^[a-z-]{1,40}$/.test(who[k])) { mark(k, who[k]); }
  });
  window.adWho = { get: read, set: save };

  var here = document.querySelector("main div[data-hb-product]");
  if (here) { save("product", here.getAttribute("data-hb-product")); }
  [].forEach.call(document.querySelectorAll("a[data-hb-product]"), function (a) {
    if (a.getAttribute("data-hb-product") === who.product) { a.setAttribute("data-hb-mine", ""); }
  });
  [].forEach.call(document.querySelectorAll("[data-hb-who]"), function (col) {
    var id = col.getAttribute("data-hb-who"), k = FUNCTIONS.indexOf(id) >= 0 ? "function" : "role";
    if (id === who[k]) { col.setAttribute("data-hb-mine", ""); }
    col.addEventListener("click", function (e) { if (e.target.closest("a")) { save(k, id); } });
  });
  [].forEach.call(document.querySelectorAll("[data-hb-copy]"), function (b) {
    b.addEventListener("click", function () {
      var done = function () { b.textContent = "Link copied"; };
      if (navigator.clipboard) { navigator.clipboard.writeText(b.getAttribute("data-hb-copy")).then(done); }
    });
  });

  [].forEach.call(document.querySelectorAll("[data-hb-tl]"), function (tl) {
    var ol = tl.querySelector("ol"), ax = tl.querySelector("[data-hb-ax]");
    var sel = tl.querySelector("[data-hb-sel]");
    var evs = [].slice.call(tl.querySelectorAll("[data-hb-ev]"));
    var chips = [].slice.call(tl.querySelectorAll("[data-hb-size]"));
    var t0 = Date.parse(ax.getAttribute("data-from")), t1 = Date.parse(ax.getAttribute("data-to"));
    var now = Date.now(), picked = null, frame = 0;
    var at = function (el) { return Date.parse(el.getAttribute("data-t")); };
    
    var end = function (el) { return Date.parse(el.getAttribute("data-t-end") || el.getAttribute("data-t")); };
    var pct = function (t) { return Math.max(0, Math.min(100, (t - t0) / (t1 - t0) * 100)); };
    ol.appendChild(ax);

    function scope(s) {
      tl.setAttribute("data-scope", s);
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c.getAttribute("data-hb-size") === s ? "true" : "false");
      });
    }
    if (chips.length) {
      if (who.size && tl.querySelector('[data-hb-size="' + who.size + '"]')) { scope(who.size); }
      chips.forEach(function (c) {
        c.addEventListener("click", function () {
          scope(c.getAttribute("data-hb-size"));
          save("size", c.getAttribute("data-hb-size"));
        });
      });
    }

    function show(e) {
      picked = e;
      evs.forEach(function (x) { x.toggleAttribute("data-on", x === e); });
      sel.textContent = "";
      if (!tl.hasAttribute("data-hb-wide")) { return; }
      var b = e.querySelector("button"), box = document.createElement("div");
      [].forEach.call(b.children, function (c) { box.appendChild(c.cloneNode(true)); });
      box.appendChild(e.querySelector("div").cloneNode(true));
      box.querySelector("div").removeAttribute("id");
      sel.toggleAttribute("data-plan", e.hasAttribute("data-plan"));
      sel.appendChild(box);
    }
    evs.forEach(function (e) {
      e.querySelector("button").addEventListener("click", function () { show(e); });
    });

    function layout() {
      frame = 0;
      var w = ol.clientWidth;
      if (w < 860) {
        tl.removeAttribute("data-hb-wide");
        ol.style.height = "";
        evs.forEach(function (e) { e.removeAttribute("style"); });
        sel.textContent = "";
        return;
      }
      tl.setAttribute("data-hb-wide", "");
      
      
      var used = { law: [], plan: [] }, place = [];
      evs.forEach(function (e) {
        var x = pct(at(e)), lane = e.hasAttribute("data-plan") ? "plan" : "law", r = 0;
        var left = x > 84 ? x * w / 100 + 10 - 184 : x * w / 100 - 10;
        var clash = function (row) {
          return row.some(function (l) { return left < l + 194 && l < left + 194; });
        };
        while (used[lane][r] && clash(used[lane][r])) { r++; }
        (used[lane][r] = used[lane][r] || []).push(left);
        place.push([e, x, lane, r]);
        e.toggleAttribute("data-past", end(e) < now);
      });
      var lh = Math.max(1, used.law.length) * 118, ph = Math.max(1, used.plan.length) * 118;
      ol.style.height = (lh + 56 + ph) + "px";
      place.forEach(function (p) {
        var s = p[0].style, right = p[1] > 84;
        s.left = right ? "auto" : p[1] + "%";
        s.right = right ? (100 - p[1]) + "%" : "auto";
        s.transform = right ? "translateX(10px)" : "translateX(-10px)";
        s.top = (p[2] === "law" ? lh - 104 - p[3] * 118 : lh + 56 + p[3] * 118) + "px";
      });
      ax.style.top = lh + "px";
      [].forEach.call(ax.children, function (c) {
        if (c.hasAttribute("data-hb-today")) {
          c.style.left = pct(now) + "%";
          c.style.top = -lh + "px";
          c.style.height = (lh + 56 + ph) + "px";
          return;
        }
        var x = pct(at(c));
        c.style.left = x + "%";
        if (c.hasAttribute("data-open")) {
          c.style.width = (100 - x) + "%";
          c.style.borderRadius = "4px 0 0 4px";
          c.style.webkitMaskImage = c.style.maskImage = "linear-gradient(90deg,#000 55%,transparent)";
        } else if (c.hasAttribute("data-t-end")) {
          
          c.style.width = "calc(" + (pct(end(c)) - x) + "% + 16px)";
          c.style.marginLeft = "-8px";
          c.style.borderRadius = "8px";
        }
        c.toggleAttribute("data-past", !c.hasAttribute("data-open") && end(c) < now);
      });
      show(picked || evs.filter(function (e) { return end(e) >= now; })[0] || evs[0]);
    }
    layout();
    window.addEventListener("resize", function () {
      if (!frame) { frame = requestAnimationFrame(layout); }
    });
  });
})();

 
(function () {
  "use strict";
   var ASK={"by_type":{"advisor":[],"brand":["systems","passport_owner","live_by"],"institutional":["inst_need"],"seller":["seller_kind","asked_by"],"small":["sells_where","sku_band","data_home","has_gtin"],"supplier":["evidence_asks"]},"caps":{"extras_per_visit":2,"later_days":7,"laters_in_a_row":3,"per_visit":1,"per_week":3,"problem_again_days":90},"chips":{"large":{"org_size":["s250_999","s1000_plus"],"type":"brand"},"medium":{"org_size":["s50_249"],"type":"brand"},"small":{"org_size":["s1_9","s10_49"],"type":"small"}},"extras":{"asked_by":{"ask":"Who's asking you for product data?","go":{"customs":["/knowledge/regulation/customs-and-the-border","Customs and the border"],"marketplace":["/knowledge/regulation/marketplace-gates","What marketplaces ask for"],"retailer":["/knowledge/regulation/what-a-retailer-actually-asks-for","What a retailer actually asks for"]},"options":[["marketplace","A marketplace"],["retailer","A retail buyer"],["customs","Customs or a regulator"],["none","No one yet"]]},"data_home":{"ask":"Where does your product info live now?","go":{"head":["/workspace?upload=1","Start with one product"],"paperwork":["/knowledge/evidence/supplier-evidence","Turn supplier paperwork into evidence"],"spreadsheets":["/workspace?upload=1","Upload your spreadsheet"],"store":["/workspace?connect=shopify","Connect your store"]},"options":[["store","My store"],["spreadsheets","Spreadsheets"],["paperwork","Supplier paperwork"],["head","Mostly in my head"]]},"evidence_asks":{"ask":"Are customers asking you for evidence yet?","go":{"not_yet":["/knowledge/regulation/deadlines","What's coming and when"],"often":["/knowledge/evidence/supplier-evidence","Share your evidence once"],"sometimes":["/knowledge/evidence/supplier-evidence","Share your evidence once"]},"options":[["often","Often"],["sometimes","Now and then"],["not_yet","Not yet"]]},"has_gtin":{"ask":"Do your products have barcodes?","go":{"none":["/knowledge/fields/gs1-digital-link","Your first product identifier"],"some":["/gtin-checker","Check the barcodes you have"],"unsure":["/gtin-checker","Check a barcode"]},"options":[["all","Yes, all of them"],["some","Some"],["none","Not yet"],["unsure","Not sure"]]},"inst_need":{"ask":"What are you following?","hint":"Tap all that apply","many":true,"options":[["dates","Dates and changes"],["implementation","How businesses are implementing"],["standards","Data and standards"]]},"live_by":{"ask":"When does this need to be live?","go":{"now":["/workspace?upload=1","Start your first passport"],"rules":["/knowledge/status","Where each rule stands"],"year":["/knowledge/regulation/deadlines","Every date that applies"]},"options":[["now","We're on it now"],["year","Within a year"],["rules","When the rules land"],["looking","Just looking"]]},"passport_owner":{"ask":"Who's picking up the passport work?","function":{"compliance":"regulatory","it":"data_tech"},"options":[["me","Me"],["compliance","Compliance or quality"],["sustainability","Sustainability"],["it","IT or data"],["nobody","Nobody yet"]]},"seller_kind":{"ask":"Which is closest?","go":{"importer":["/knowledge/guides/dpp-importers-upstream-evidence","Evidence to get from the manufacturer"],"marketplace":["/knowledge/regulation/marketplace-gates","What marketplaces ask for"],"own_label":["/knowledge/regulation/who-carries-the-obligation","Who carries the obligation"],"resell":["/knowledge/regulation/who-carries-the-obligation","Who carries the obligation"]},"options":[["own_label","We sell our own label too"],["resell","We resell other brands"],["marketplace","We run a marketplace"],["importer","We import into the UK or EU"]]},"sells_where":{"ask":"Where do you sell?","go":{"marketplace":["/knowledge/regulation/marketplace-gates","What marketplaces ask for"],"shopify":["/shopify-digital-product-passport","See the Shopify app"],"wholesale":["/knowledge/regulation/what-a-retailer-actually-asks-for","What a retailer actually asks for"],"woocommerce":["/woocommerce-digital-product-passport","See the WooCommerce plugin"]},"hint":"Tap all that apply","many":true,"options":[["shopify","My own Shopify store"],["woocommerce","WooCommerce"],["marketplace","Amazon or another marketplace"],["wholesale","Wholesale to shops"],["elsewhere","Somewhere else"]]},"sku_band":{"ask":"Roughly how many products?","go":{"o5000":["/workspace?upload=1","Upload your product file"],"u50":["/workspace?upload=1","Start with one product"],"u500":["/workspace?upload=1","Upload your product file"],"u5000":["/workspace?upload=1","Upload your product file"]},"options":[["u50","Under 50"],["u500","50 to 500"],["u5000","500 to 5,000"],["o5000","More than 5,000"]]},"systems":{"ask":"Where does your product data live?","go":{"erp":["/knowledge/guides/dpp-erp-pim-plm-integration","Connect without a second master"],"pim":["/knowledge/product-data/which-system-owns-each-fact","Which system owns each fact"],"plm":["/knowledge/guides/dpp-erp-pim-plm-integration","Connect without a second master"],"spreadsheets":["/workspace?upload=1","Upload your spreadsheet"],"store":["/workspace?connect=shopify","Connect your store"]},"hint":"Tap all that apply","many":true,"options":[["pim","PIM"],["erp","ERP"],["plm","PLM"],["store","An online store"],["spreadsheets","Spreadsheets"]]}},"live":true,"p5":{"brand":"systems","small":"data_home"},"privacy":"/privacypolicy#collect","say":{"line":"Stays in this browser and only changes what we show you.","link":"Why we ask"},"sme":["s1_9","s10_49","s1_49"],"type":{"ask":"Which is closest to you?","function":{"advisor":"advisor"},"options":[["small","A small brand"],["brand","A brand with bigger systems"],["seller","A retailer or marketplace"],["supplier","A supplier or maker"],["advisor","I advise businesses"],["other","Something else"]],"org_type":{"academic":"institutional","consultancy":"advisor","ngo":"institutional","public_body":"institutional","retailer_marketplace":"seller","standards_body":"institutional","supplier":"supplier"}}}; 
  var visit = null;
  try { visit = JSON.parse(sessionStorage.getItem("ad.ask") || "null"); } catch (e) {}
  if (!visit && window.adWho) {
    var seen = adWho.get().visits || 0;
    visit = { pages: 0, articles: 0, asked: false, first: !seen };
    adWho.set("visits", seen + 1);
  }
  if (!visit) { return; }
  visit.pages += 1;
  if (document.querySelector(".kx-art")) { visit.articles += 1; }
  function keep() { try { sessionStorage.setItem("ad.ask", JSON.stringify(visit)); } catch (e) {} }
  keep();

  window.addEventListener("load", function () {
    var A = ASK, W = window.adWho, hint = {};
    try { hint = JSON.parse(localStorage.getItem("ad_profile_hint") || "{}") || {}; } catch (e) {}
    if (!A || !A.live || !W || hint.signed_in) { return; }
    var main = document.querySelector("main[data-ad-product]");
    var product = main ? main.getAttribute("data-ad-product") : "";
    if (product === "protect" || product === "measurement") { return; }
    var DAY = 864e5, caps = A.caps;

    function who() { return W.get(); }
    function ans() { return who().ans || {}; }
    function recent(list) { return (list || []).filter(function (t) { return Date.now() - t < 7 * DAY; }); }
    function type() {
      var w = who(), t = ans().reader_type && ans().reader_type.v;
      if (t && A.by_type[t]) { return t; }
      if (w.role && A.by_type[w.role]) { return w.role; }
      return A.chips[w.size] ? A.chips[w.size].type : null;
    }
    function open(f) {
      var at = (who().later || {})[f];
      return !ans()[f] && !(at && Date.now() - at < caps.later_days * DAY);
    }
    function allowed() {
      var w = who();
      return !visit.asked && !(visit.first && visit.pages < 2) &&
        recent(w.shown).length < caps.per_week && (w.laters || 0) < caps.laters_in_a_row;
    }
    function next(where) {
      var t = type(), list;
      if (where === "P5") { return t && A.p5[t] && open(A.p5[t]) ? A.p5[t] : null; }
      if (!t) { return where === "P4" && open("reader_type") ? "reader_type" : null; }
      list = (A.by_type[t] || []).filter(open);
      return list[0] || null;
    }
    function track(name, f, where) {
      var ok = false;
      try { ok = localStorage.getItem("ad_consent_analytics") === "granted"; } catch (e) {}
      if (ok && window.adAnalytics) {
        window.adAnalytics.track(name, { field: f, placement: where, reader_type: type() || "unknown" });
      }
    }

    
    
    function css(el, o) { for (var k in o) { el.style[k] = o[k]; } return el; }
    function make(tag, text, o) {
      var el = document.createElement(tag);
      if (text) { el.textContent = text; }
      return css(el, o || {});
    }
    function chip(label, quiet) {
      var b = make("button", label, { font: "inherit", fontSize: ".9em", color: "inherit", cursor: "pointer",
        background: "transparent", borderRadius: "999px", border: quiet ? "0" : "1px solid currentColor",
        padding: quiet ? "4px 0" : "6px 12px", textDecoration: quiet ? "underline" : "none" });
      b.type = "button";
      return b;
    }
    function press(b, on) {
      b.setAttribute("aria-pressed", on ? "true" : "false");
      css(b, { background: on ? "rgba(127,127,127,.2)" : "transparent", fontWeight: on ? "600" : "" });
    }

    function ask(slot, f, where) {
      var q = f === "reader_type" ? { ask: A.type.ask, options: A.type.options } : A.extras[f];
      var pick = [], done = null;
      var box = make("div", "", { margin: "24px 0", textAlign: "left" });
      var h = make("p", q.ask, { fontWeight: "600", margin: "0 0 6px" });
      h.id = "ad-ask-" + f;
      box.setAttribute("role", "group");
      box.setAttribute("aria-labelledby", h.id);
      box.appendChild(h);
      if (q.hint) { box.appendChild(make("p", q.hint, { margin: "0", fontSize: ".85em", opacity: ".75" })); }
      var row = make("div", "", { display: "flex", flexWrap: "wrap", gap: "6px", margin: "10px 0" });
      q.options.forEach(function (o) {
        var b = chip(o[1]);
        if (q.many) { press(b, false); }
        b.addEventListener("click", function () {
          if (!q.many) { answer([o[0]]); return; }
          var i = pick.indexOf(o[0]);
          if (i < 0) { pick.push(o[0]); } else { pick.splice(i, 1); }
          press(b, i < 0);
          done.disabled = !pick.length;
          css(done, { opacity: pick.length ? "1" : ".5" });
        });
        row.appendChild(b);
      });
      box.appendChild(row);
      var foot = make("div", "", { display: "flex", gap: "16px", alignItems: "center" });
      if (q.many) {
        done = chip("Done");
        done.disabled = true;
        css(done, { opacity: ".5" });
        done.addEventListener("click", function () { if (pick.length) { answer(pick.slice()); } });
        foot.appendChild(done);
      }
      var later = chip("Later", true);
      foot.appendChild(later);
      box.appendChild(foot);
      var why = make("p", A.say.line + " ", { margin: "12px 0 0", fontSize: ".8em", opacity: ".75" });
      var link = make("a", A.say.link, { color: "inherit" });
      link.href = A.privacy;
      why.appendChild(link);
      box.appendChild(why);

      function answer(vals) {
        var all = ans();
        all[f] = { v: q.many ? vals : vals[0], at: new Date().toISOString().replace(/\.\d+Z$/, "Z"), where: where };
        W.set("ans", all);
        W.set("laters", 0);
        if (f === "reader_type" && vals[0] !== "other") { W.set("role", vals[0]); }
        if (q.function && q.function[vals[0]]) {
          W.set("function", vals[0]);
          [].forEach.call(document.querySelectorAll('[data-hb-who="' + vals[0] + '"]'), function (c) {
            c.setAttribute("data-hb-mine", "");
          });
        }
        track("question_answered", f, where);
        var go = null;
        vals.some(function (v) { go = q.go && q.go[v]; return go; });
        box.textContent = "";
        var t = make("p", "Got it.", { margin: "0", fontWeight: "600" });
        if (go) {
          var href = go[0];
          
          if (product === "woocommerce") { href = href.replace("connect=shopify", "connect=woocommerce"); }
          var a = make("a", go[1] + " →", { color: "inherit", marginLeft: "6px" });
          a.href = href;
          t.appendChild(a);
        }
        box.appendChild(t);
      }
      later.addEventListener("click", function () {
        var w = who(), parked = w.later || {};
        parked[f] = Date.now();
        W.set("later", parked);
        W.set("laters", (w.laters || 0) + 1);
        track("question_later", f, where);
        if (slot.parentNode) { slot.parentNode.removeChild(slot); }
      });

      slot.appendChild(box);
      visit.asked = true;
      keep();
      W.set("shown", recent(who().shown).concat([Date.now()]));
      track("question_shown", f, where);
    }

    function offer(where, after, before) {
      var f = allowed() && next(where);
      if (!f) { return; }
      var slot = document.createElement("div");
      slot.setAttribute("data-ad-ask", where);
      if (before) { before.parentNode.insertBefore(slot, before); }
      else { after.parentNode.insertBefore(slot, after.nextSibling); }
      ask(slot, f, where);
    }
    function reached(el, fn) {
      if (!el || !("IntersectionObserver" in window)) { return; }
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); fn(); }
      });
      io.observe(el);
    }

    [].forEach.call(document.querySelectorAll("[data-hb-tl]"), function (tl) {
      tl.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("[data-hb-size]")) { offer("P3", tl); }
      });
    });
    var end = visit.articles >= 2 && document.querySelector(".kx-art nav.kx-pn");
    reached(end, function () { offer("P4", end); });
    var start = document.querySelector(".ps-close .box > a.ps-b");
    reached(start, function () { offer("P5", null, start); });
  });
})();

 
(function () {
  "use strict";
  var figs = document.querySelectorAll("[data-kx-chart]");
  if (!figs.length) { return; }
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var d = new Date(), today = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  var year = (d.getFullYear() + 1) + today.slice(4);
  var long = d.getDate() + " " + ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"][d.getMonth()] + " " + d.getFullYear();
  [].forEach.call(figs, function (f) {
    if (f.getAttribute("data-as-at") === today) { return; }
    [].forEach.call(f.querySelectorAll("time[data-kx-ch-day], [data-kx-ch-today] time"), function (t) {
      t.textContent = long;
      t.setAttribute("datetime", today);
    });
    [].forEach.call(f.querySelectorAll("[data-kx-ch-tl]"), function (ol) {
      var mark = ol.querySelector("[data-kx-ch-today]"), next = null;
      [].forEach.call(ol.querySelectorAll("li[data-t-end]"), function (li) {
        var shut = li.getAttribute("data-t-end") < today, m = li.querySelector("[data-kx-ch-m]");
        if (!shut && !next) { next = li; }
        if (shut && m) {
          m.style.borderColor = "#98a2b3";
          if (m.getAttribute("data-kx-ch-m") === "fill") { m.style.background = "#98a2b3"; }
        }
      });
      if (mark) { ol.insertBefore(mark, next); }
    });
    [].forEach.call(f.querySelectorAll("[data-kx-ch-state]"), function (s) {
      s.textContent = s.closest("[data-t]").getAttribute("data-t") <= today ? "Applies now" : "Ahead";
    });
    [].forEach.call(f.querySelectorAll("[data-kx-ch-since]"), function (b) {
      b.textContent = Math.round((Date.parse(today) - Date.parse(b.getAttribute("data-kx-ch-since"))) / 864e5);
    });
    var bars = f.querySelector("[data-kx-ch-bars]");
    if (bars) {
      var items = [].slice.call(bars.children), top = 1;
      items.forEach(function (li) {
        li.n = li.getAttribute("data-rows").split(" ").filter(function (w) {
          var se = w.split("/");
          return se[1] >= today && se[0] <= year;
        }).length;
        top = Math.max(top, li.n);
      });
      items.sort(function (a, b) { return b.n - a.n || (a.getAttribute("data-name") < b.getAttribute("data-name") ? -1 : 1); });
      items.forEach(function (li) {
        li.querySelector("[data-n]").textContent = li.n;
        
        
        li.querySelector("[data-w] rect").setAttribute("width", (100 * li.n / top).toFixed(1) + "%");
        bars.appendChild(li);
      });
    }
  });
})();

 
(function () {
  try { if (!/(?:^|;\s*)ad_signed=1(?:\s*;|\s*$)/.test(document.cookie)) return; } catch (e) { return; }
  function go() {
    document.querySelectorAll("a.k-try-b[data-ws]").forEach(function (a) {
      a.setAttribute("href", a.getAttribute("data-ws"));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
