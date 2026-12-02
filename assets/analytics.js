 
(function () {
  'use strict';

   
  var MEASUREMENT_ID = 'G-171HB35ZY9';
   
   var ESTATE={"actions":{"account.connections":["","/workspace?open=integrations"],"account.upgrade":["","/workspace?open=upgrade"],"batteries.create":["batteries","/workspace?create=batteries"],"digital_link.use":["digital_link","/gs1-digital-link-generator#main"],"gtin.use":["gtin","/gtin-checker#main"],"image_inspector.use":["image_inspector","/inspect-product-image#main"],"image_metadata.use":["image_metadata","/product-image-metadata#main"],"measurement.beta":["measurement","/about?topic=Activate%26Measure%20beta#contact"],"measurement.open":["measurement","/workspace?open=activity"],"protect.beta":["protect","/about?topic=Activate%26Track%20beta#contact"],"protect.open":["protect","/workspace?open=protect"],"readiness.use":["readiness","/dpp-readiness-checker#main"],"shopify.connect":["shopify","/workspace?connect=shopify"],"shopify.install":["shopify","https://apps.shopify.com/activatedigital-dpp"],"textiles.create":["textiles","/workspace?create=textiles"],"watch.aluminium":["","/workspace?watch=%2Fknowledge%2Fcategory%2Faluminium"],"watch.batteries":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fbatteries"],"watch.construction-products":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fconstruction-products"],"watch.detergents":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fdetergents"],"watch.food-supplements":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ffood-supplements"],"watch.footwear":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ffootwear"],"watch.ict-electronics":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fict-electronics"],"watch.iron-steel":["","/workspace?watch=%2Fknowledge%2Fcategory%2Firon-steel"],"watch.textiles":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ftextiles"],"watch.toys":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ftoys"],"watch.tyres":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ftyres"],"woocommerce.connect":["woocommerce","/workspace?connect=woocommerce"],"woocommerce.install":["woocommerce","https://wordpress.org/plugins/activatedigital-digital-product-passports-for-woocommerce/"],"workspace.labels":["","/workspace?open=labels"],"workspace.open":["","/workspace"],"workspace.packs":["","/workspace?open=packs"],"workspace.upload":["","/workspace?upload=1"]},"category":{"access_gate_view":"account","access_request_created":"account","account_created":"account","activation_code_submit":"account","activation_failure":"account","activation_success":"account","add_category_chosen":"conversion","article_share_open":"behaviour","auth_completed":"conversion","auth_required":"conversion","cleaned_file_downloaded":"conversion","consent_decision":"consent","credits_dialog_opened":"account","credits_topped_up":"account","digital_link_generated":"conversion","dpp_readiness_completed":"conversion","dpp_readiness_started":"conversion","feedback_submitted":"account","final_cta_click":"conversion","first_value":"account","gtin_checked":"conversion","hero_cta_click":"conversion","hero_cta_impression":"behaviour","image_enriched":"conversion","image_inspected":"conversion","integration_connected":"account","knowledge_article_navigation":"behaviour","knowledge_commercial_cta_click":"conversion","knowledge_link_click":"behaviour","knowledge_search_result_click":"behaviour","outbound_reference_click":"behaviour","passport_published":"account","primary_cta_click":"conversion","product_card_click":"behaviour","product_started":"account","product_surface_view":"behaviour","profile_question_answered":"account","profile_question_skipped":"account","proof_cta_click":"behaviour","qr_downloaded":"conversion","question_answered":"behaviour","question_later":"behaviour","question_shown":"behaviour","readiness_projection_shown":"conversion","readiness_subscribe_click":"conversion","recommendation_click":"recommendation","recommendation_shown":"recommendation","resource_link_click":"behaviour","resources_menu_open":"behaviour","share":"account","start_method_chosen":"conversion","surface_view":"behaviour","tool_opened":"behaviour","tools_dropdown_opened":"behaviour","utility_opened":"behaviour","utility_used":"conversion","workspace_entered":"conversion","workspace_knowledge_result_click":"behaviour","workspace_preview_choice":"conversion","workspace_preview_click":"conversion","workspace_product_opened":"conversion"},"concepts":{"cleaned_file_downloaded":"utility_used","digital_link_generated":"utility_used","dpp_readiness_completed":"utility_used","dpp_readiness_started":"utility_used","gtin_checked":"utility_used","image_enriched":"utility_used","image_inspected":"utility_used","qr_downloaded":"utility_used","tool_opened":"utility_opened"},"events":["access_gate_view","access_request_created","account_created","activation_code_submit","activation_failure","activation_success","add_category_chosen","article_share_open","auth_completed","auth_required","cleaned_file_downloaded","consent_decision","credits_dialog_opened","credits_topped_up","digital_link_generated","dpp_readiness_completed","dpp_readiness_started","feedback_submitted","final_cta_click","first_value","gtin_checked","hero_cta_click","hero_cta_impression","image_enriched","image_inspected","integration_connected","knowledge_article_navigation","knowledge_commercial_cta_click","knowledge_link_click","knowledge_search_result_click","outbound_reference_click","passport_published","primary_cta_click","product_card_click","product_started","product_surface_view","profile_question_answered","profile_question_skipped","proof_cta_click","qr_downloaded","question_answered","question_later","question_shown","readiness_projection_shown","readiness_subscribe_click","recommendation_click","recommendation_shown","resource_link_click","resources_menu_open","share","start_method_chosen","surface_view","tool_opened","tools_dropdown_opened","utility_opened","utility_used","workspace_entered","workspace_knowledge_result_click","workspace_preview_choice","workspace_preview_click","workspace_product_opened"],"family":{"COMPANY_TRUST":"company","GATEWAY":"gateway","KNOWLEDGE_ARTICLE":"knowledge","KNOWLEDGE_HUB":"knowledge","PRODUCT_CATEGORY":"product","PRODUCT_FLAGSHIP":"product","PRODUCT_INFRASTRUCTURE":"product","PRODUCT_INTEGRATION":"product","PRODUCT_PORTFOLIO":"product","PRODUCT_UTILITY":"product","REFERENCE_SYSTEM":"reference","SYSTEM":"system","WORKSPACE":"workspace"},"knowledge":{"home":"/knowledge","reference":["/knowledge/glossary","/knowledge/data","/knowledge/all","/knowledge/fields"]},"products":{"/activate-measure":"measurement","/activate-track":"protect","/battery-passport-software":"batteries","/dpp-readiness-checker":"readiness","/gs1-digital-link-generator":"digital_link","/gtin-checker":"gtin","/inspect-product-image":"image_inspector","/product-image-metadata":"image_metadata","/shopify-digital-product-passport":"shopify","/textile-digital-product-passport-software":"textiles","/woocommerce-digital-product-passport":"woocommerce"},"routes":{"/":"GATEWAY","/404":"SYSTEM","/Value":"SYSTEM","/Zenown":"SYSTEM","/about":"COMPANY_TRUST","/account":"WORKSPACE","/activate-measure":"PRODUCT_FLAGSHIP","/activate-track":"PRODUCT_FLAGSHIP","/battery-passport-software":"PRODUCT_CATEGORY","/claim":"WORKSPACE","/dpp-readiness-checker":"PRODUCT_UTILITY","/drive-auth":"WORKSPACE","/files":"SYSTEM","/gs1":"SYSTEM","/gs1-digital-link-generator":"PRODUCT_UTILITY","/gs1_deck_221026":"SYSTEM","/gs1_deck_221026_article":"SYSTEM","/gs1_deck_221026_film":"SYSTEM","/gs1_deck_221026_notes":"SYSTEM","/gs1_deck_221026_profile":"SYSTEM","/gs1demohubartical":"SYSTEM","/gs1demohubprofile":"SYSTEM","/gtin-checker":"PRODUCT_UTILITY","/home":"SYSTEM","/home2":"SYSTEM","/home3":"SYSTEM","/inspect-product-image":"PRODUCT_UTILITY","/ipad-embed":"WORKSPACE","/methodology":"COMPANY_TRUST","/microsoft-auth":"WORKSPACE","/partners":"SYSTEM","/position":"COMPANY_TRUST","/privacy":"COMPANY_TRUST","/privacypolicy":"COMPANY_TRUST","/product-image-metadata":"PRODUCT_UTILITY","/products":"PRODUCT_PORTFOLIO","/shopify-digital-product-passport":"PRODUCT_INTEGRATION","/terms":"COMPANY_TRUST","/textile-digital-product-passport-software":"PRODUCT_CATEGORY","/upload-embed":"WORKSPACE","/woocommerce-digital-product-passport":"PRODUCT_INTEGRATION","/workspace":"WORKSPACE"},"snapshot":["auth_completed","account_created","workspace_entered","workspace_product_opened","product_started","first_value","passport_published","share","feedback_submitted"],"v":"20a10cb73a9e"}; 

  var CONSENT_KEY = 'ad_consent_analytics';
  var HOST = 'activatedigital.ai';
  var MAX_TERM = 80;
  var MAX_TEXT = 100;

  var configured = /^G-[A-Z0-9]{6,}$/.test(MEASUREMENT_ID) && MEASUREMENT_ID.indexOf('XXXX') < 0;
  var debug = false;
  try {
    debug = /[?&]analytics_debug=1\b/.test(location.search) ||
            window.localStorage.getItem('ad_analytics_debug') === '1';
  } catch (e) { debug = /[?&]analytics_debug=1\b/.test(location.search); }

  function stored() {
    try { return window.localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

   
   
  function cleanPath() {
    var p = location.pathname.replace(/\/+$/, '') || '/';
    return /^\/workspace(\/|$)/.test(p) ? '/workspace' : p;
  }
  function pageType() {
    var p = cleanPath();
    if (p === '/knowledge') { return 'knowledge_home'; }
    if (p.indexOf('/knowledge/') === 0) { return 'knowledge_article'; }
    if (p === '/') { return 'commercial_home'; }
    if (p === '/about') { return 'commercial_about'; }
    if (p === '/workspace') { return 'workspace'; }
    return 'utility';
  }
  var PAGE_TYPE = pageType();

   
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  
  
  if (!window.gtag) { window.gtag = gtag; }

  var recorded = stored();
  var granted = recorded === 'granted';

  if (configured) {
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
      wait_for_update: 500
    });
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID, {
      page_type: PAGE_TYPE,
      anonymize_ip: true,
      debug_mode: debug || undefined
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    (document.head || document.documentElement).appendChild(s);
  }

  function clean(v, max) {
    if (v === null || v === undefined) { return undefined; }
    v = String(v).replace(/\s+/g, ' ').trim();
    if (!v) { return undefined; }
    return v.length > max ? v.slice(0, max) : v;
  }

   
  var PATH = cleanPath();
  var MAIN = document.querySelector('main[data-ad-surface]');
  function surfaceOf() {
    if (MAIN && ESTATE.family && ESTATE.family[MAIN.getAttribute('data-ad-surface')]) {
      return MAIN.getAttribute('data-ad-surface');
    }
    var r = ESTATE.routes || {}, k = ESTATE.knowledge || {};
    if (r[PATH]) { return r[PATH]; }
    if (PATH === k.home) { return 'KNOWLEDGE_HUB'; }
    if ((k.reference || []).indexOf(PATH) >= 0) { return 'REFERENCE_SYSTEM'; }
    if (PATH.indexOf('/knowledge/') === 0) {
      return document.querySelector('main.kx-browse') ? 'KNOWLEDGE_HUB' : 'KNOWLEDGE_ARTICLE';
    }
    return 'SYSTEM';
  }
  var SURFACE = surfaceOf();
  var FAMILY = (ESTATE.family || {})[SURFACE] || 'system';
  var PRODUCT = (MAIN && MAIN.getAttribute('data-ad-product')) || (ESTATE.products || {})[PATH] || undefined;
  var SINK = null; /* static Pages build: no first-party event backend */
  var SKEY = 'ad_journey', FKEY = 'ad_first_touch', AKEY = 'ad_anon_id';
  var CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid', 'li_fat_id', 'ttclid'];
  var AI_HOSTS = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|phind\.com)$/;
  var SEARCH_HOSTS = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.[a-z.]+|ecosia\.org|baidu\.com|yandex\.[a-z.]+)$/;

  function uid() {
    try { return crypto.randomUUID(); } catch (e) {
      return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    }
  }
  function readJSON(store, key) {
    try { return JSON.parse(store.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function writeJSON(store, key, v) {
    try { store.setItem(key, JSON.stringify(v)); } catch (e) {}
  }

   
  function touchNow() {
    var q = new URLSearchParams(location.search), t = {};
    ['source', 'medium', 'campaign', 'id', 'term', 'content'].forEach(function (k) {
      var v = clean(q.get('utm_' + k), MAX_TERM);
      if (v) { t[k === 'id' ? 'campaign_id' : k === 'term' ? 'utm_term' : k === 'content' ? 'utm_content' : k] = v; }
    });
    for (var i = 0; i < CLICK_IDS.length; i++) {
      if (q.get(CLICK_IDS[i])) { t.click_id_kind = CLICK_IDS[i]; break; }
    }
    var ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    if (ref && ref !== HOST) {
      t.referrer_domain = ref;
      if (AI_HOSTS.test(ref)) { t.ai_referrer = ref; }
    }
    if (!t.source) {
      if (t.click_id_kind) { t.source = t.click_id_kind === 'msclkid' ? 'bing' : 'paid'; t.medium = 'cpc'; }
      else if (t.ai_referrer) { t.source = t.ai_referrer; t.medium = 'ai'; }
      else if (ref && SEARCH_HOSTS.test(ref)) { t.source = ref.split('.')[0]; t.medium = 'organic'; }
      else if (ref && ref !== HOST) { t.source = ref; t.medium = 'referral'; }
      else { t.source = '(direct)'; t.medium = '(none)'; }
    }
    t.landing_route = PATH;
    t.at = new Date().toISOString();
    return t;
  }

  var J = null;
  function journey() {
    if (!granted) { return null; }
    if (J) { return J; }
    var store;
    try { store = window.sessionStorage; } catch (e) { return null; }
    J = readJSON(store, SKEY);
    var fresh = !J;
    if (fresh) {
      J = { id: uid(), start: Date.now(), land: PATH, hist: [], views: 0, clicks: 0, touch: touchNow() };
    }
    if (!fresh && J.hist[J.hist.length - 1] === PATH) {
       
    } else {
      J.hist.push(PATH);
      if (J.hist.length > 3) { J.hist = J.hist.slice(-3); }
      J.views += 1;
    }
    writeJSON(store, SKEY, J);
    try {
      var ls = window.localStorage;
      if (!ls.getItem(AKEY)) { ls.setItem(AKEY, uid()); }
      if (!ls.getItem(FKEY)) { writeJSON(ls, FKEY, J.touch); }
    } catch (e) {}
    return J;
  }
  function saveJourney() {
    if (J) { try { writeJSON(window.sessionStorage, SKEY, J); } catch (e) {} }
  }
  function anonId() {
    try { return granted ? window.localStorage.getItem(AKEY) || undefined : undefined; } catch (e) { return undefined; }
  }

  function envelope(name, p) {
    var e = { event_id: uid(), event: name, schema: ESTATE.v, ts: new Date().toISOString(),
              route: PATH, surface: SURFACE, surface_family: FAMILY,
              consent: granted ? 'granted' : 'denied' };
    if (PRODUCT && !p.product_id) { e.product_id = PRODUCT; }
    var j = journey();
    if (j) {
      var h = j.hist, n = h.length;
      e.session_id = j.id;
      e.anon_id = anonId();
      e.landing_route = j.land;
      e.prev_route = n > 1 ? h[n - 2] : undefined;
      e.prev_prev_route = n > 2 ? h[n - 3] : undefined;
      e.views_in_session = j.views;
      e.clicks_in_session = j.clicks;
      e.secs_since_session_start = Math.round((Date.now() - j.start) / 1000);
      for (var k in j.touch) { if (k !== 'at' && k !== 'landing_route') { e[k] = j.touch[k]; } }
      if ((ESTATE.snapshot || []).indexOf(name) >= 0) {
        e.first_touch = readJSON(window.localStorage, FKEY) || undefined;
        e.last_cta = j.cta || undefined;
      }
    }
    for (var key in p) { if (p[key] !== undefined) { e[key] = p[key]; } }
    return e;
  }

   
  var QUEUE = [];
  function flush() {
    if (!QUEUE.length) { return; }
    var body = JSON.stringify({ schema: ESTATE.v, events: QUEUE.splice(0, 50) });
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon(SINK, new Blob([body], { type: 'application/json' })))) {
        SINK && fetch(SINK, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'application/json' } })
          .catch(function () {});
      }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { flush(); } });
  window.addEventListener('pagehide', flush);

   
  var GA_KEYS = ['surface', 'surface_family', 'product_id', 'action_id', 'claim_id', 'recommendation_id',
                 'landing_route', 'prev_route', 'views_in_session', 'secs_since_session_start'];

  function track(name, params, opts) {
    var p = params || {};
    p.page_path = cleanPath();
    p.page_type = PAGE_TYPE;
    if ((ESTATE.events || []).indexOf(name) < 0) {
      if (debug) { window.console && console.warn('[analytics] unregistered event, dropped', name); }
      return;
    }
    var e = envelope(name, p);
    try {
      if (debug) { window.console && console.log('[analytics]', name, e); }
      if (configured && !(opts && opts.firstPartyOnly)) {
        var g = {};
        for (var key in p) { g[key] = p[key]; }
        GA_KEYS.forEach(function (k) { if (e[k] !== undefined && g[k] === undefined) { g[k] = e[k]; } });
        gtag('event', name, g);
      }
      if (granted) {
        QUEUE.push(e);
        if (QUEUE.length >= 20) { flush(); }
      }
    } catch (er) {   }
  }

   
  window.adAnalytics = {
    track: track,
    surface: SURFACE,
    product: PRODUCT,
     
    actionFor: function (href) {
      var a = ESTATE.actions || {};
      for (var id in a) { if (a[id][1] === href) { return { id: id, product: a[id][0] || undefined }; } }
      return null;
    },
     
    context: function () {
      var j = journey();
      return j ? { session_id: j.id, anon_id: anonId(), touch: j.touch,
                   first_touch: readJSON(window.localStorage, FKEY) } : null;
    },
    setConsent: function (ok) {
      granted = !!ok;
      recorded = granted ? 'granted' : 'denied';
      try { window.localStorage.setItem(CONSENT_KEY, recorded); } catch (e) {}
       
      if (configured) { gtag('consent', 'update', { analytics_storage: recorded }); }
      if (debug) { window.console && console.log('[analytics] consent', recorded); }
    },
    state: function () {
      return { configured: configured, consent: granted ? 'granted' : 'denied',
               recorded: recorded === 'granted' || recorded === 'denied',
               debug: debug, page_type: PAGE_TYPE };
    }
  };

   
  (function () {
    var h = document.head || document.documentElement;
    
    
    
    
    if (!document.querySelector('link[href^="/assets/consent.css?v=3af98acf"]')) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = '/assets/consent.css?v=3af98acf';
      h.appendChild(l);
    }
    var c = document.createElement('script');
    c.src = '/assets/consent.js?v=715cf19f';
    c.defer = true;
    h.appendChild(c);
  })();

   
  
  
  function text(el) {
    var t = el.querySelector && el.querySelector('[data-ad-m="search-result"] .t, h3, .sig-res-fh');
    return clean((t || el).textContent, MAX_TEXT);
  }
  function path(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('http') === 0) { try { return new URL(h).pathname; } catch (e) { return h; } }
    return h;
  }
  function isExternal(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('http') !== 0) { return false; }
    try { return new URL(h).hostname.replace(/^www\./, '') !== HOST; } catch (e) { return false; }
  }
  function article() {
    return PAGE_TYPE === 'knowledge_article' || PAGE_TYPE === 'knowledge_home'
      ? location.pathname : undefined;
  }

   
   
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) { return; }
    var a = t.closest('a'), btn = t.closest('button');
    if ((a || btn) && journey()) { J.clicks += 1; saveJourney(); }

     
    var act = t.closest('[data-ad-action]');
    if (act) {
      var aid = act.getAttribute('data-ad-action');
      var slot = act.getAttribute('data-ad-m');
      var ename = slot === 'final-cta' ? 'final_cta_click'
        : slot === 'hero-theatre' ? 'workspace_preview_click' : 'hero_cta_click';
      var ap = { action_id: aid, product_id: act.getAttribute('data-ad-product') || PRODUCT,
                 claim_id: act.getAttribute('data-ad-claim') || undefined,
                 cta_slot: slot || 'secondary' };
      if (journey()) { J.cta = { action_id: aid, surface: SURFACE, route: PATH, at: new Date().toISOString() }; saveJourney(); }
      track(ename, ap);
    }
    if (a && SURFACE === 'PRODUCT_PORTFOLIO') {
      var dest = path(a).replace(/\/+$/, '');
      var pid = (ESTATE.products || {})[dest];
      if (pid) { track('product_card_click', { product_id: pid, destination_path: dest }); }
    }
    var proof = a && t.closest('[data-ad-claim]');
    if (proof && !act) {
      track('proof_cta_click', { claim_id: proof.getAttribute('data-ad-claim'),
                                 destination_path: path(a), product_id: PRODUCT });
    }

    
    var cta = t.closest('[data-ad-m="primary-cta"]');
    if (cta) {
      track('primary_cta_click', { cta_name: text(cta), cta_kind: btn ? 'button' : 'link',
                                   action_id: cta.getAttribute('data-ad-action') || undefined });
      return;
    }
    if (!a) { return; }

    
    
    if (t.closest('.k-res-doors, .sig-res-doors')) {
      track('resource_link_click', { resource_name: text(a), destination_path: path(a) });
      return;
    }
    
    if (isExternal(a)) {
      var host;
      try { host = new URL(a.href).hostname.replace(/^www\./, ''); } catch (er) { host = undefined; }
      if (host && !/^(linkedin\.com|x\.com|twitter\.com)$/.test(host)) {
        track('outbound_reference_click', {
          outbound_domain: host, destination_url: clean(a.href, 200),
          link_text: text(a), source_article: article()
        });
      }
      return;
    }
    var href = a.getAttribute('href') || '';
    
    
    
    var wsResult = t.closest('[data-ad-m="workspace-search-result"]');
    if (wsResult && href.indexOf('/knowledge') === 0) {
      var wsInput = document.getElementById('wsKnowledgeQ');
      track('workspace_knowledge_result_click', {
        destination_path: path(a), result_title: text(wsResult),
        result_position: Number(wsResult.getAttribute('data-result-position') || 1),
        result_signal: clean(wsResult.getAttribute('data-result-signal'), 24),
        workspace_context: clean(wsResult.getAttribute('data-workspace-context'), 40),
        query_length: wsInput ? String(wsInput.value || '').length : 0
      });
      return;
    }
    
    
    var pnDir = a.getAttribute('data-k-pn');
    if (pnDir && href.indexOf('/knowledge') === 0) {
      track('knowledge_article_navigation', {
        direction: pnDir, destination_path: path(a), source_article: article(),
         
        position: a.getAttribute('data-k-pn-pos') || 'foot'
      });
      return;
    }

    
    
    var result = t.closest('[data-ad-m="search-result"]');
    if (result && href.indexOf('/knowledge') === 0) {
      var resultRows = result.parentNode
        ? [].slice.call(result.parentNode.querySelectorAll('[data-ad-m="search-result"]')) : [];
      track('knowledge_search_result_click', {
        destination_path: path(a), result_title: text(result),
        result_position: Math.max(1, resultRows.indexOf(result) + 1),
        source_article: article()
      });
      return;
    }

    
    
    if (t.closest('[data-ad-m="cta"]') && article()) {
      track('knowledge_commercial_cta_click', {
        cta_name: text(a), destination_path: path(a), source_article: article()
      });
      return;
    }

     
    if (href.indexOf('/knowledge') === 0) {
      var placement =
          t.closest('[data-ad-m="starting-points"]') ? 'starting_point'
        : t.closest('.kx-hero-menus') ? 'hero_selector'
        : t.closest('[data-ad-m="read-next"]') ? 'read_next'
        : t.closest('[data-ad-m="rail"]') ? 'rail'
        : t.closest('[data-ad-m="cta"]') ? 'commercial'
        : t.closest('[data-ad-m="article-body"]') ? 'prose'
        : PAGE_TYPE.indexOf('commercial') === 0 ? 'commercial'
        : undefined;
      if (placement) {
        track('knowledge_link_click', {
          link_text: text(a), destination_path: path(a), source_article: article(),
          link_placement: placement
        });
      }
    }
  }, true);

   
  if (FAMILY === 'product') {
    track('product_surface_view', { product_id: PRODUCT });
    var th = document.querySelector('[data-ad-m="hero-theatre"]');
    var hero = document.querySelector('[data-ad-m="primary-cta"][data-ad-action]');
    if (th && hero && !th.hasAttribute('data-ad-action')) {
      th.setAttribute('data-ad-action', hero.getAttribute('data-ad-action'));
    }
    var seen = [].slice.call(document.querySelectorAll('[data-ad-impression]'));
    if (seen.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) { return; }
          io.unobserve(en.target);
          track('hero_cta_impression', { action_id: en.target.getAttribute('data-ad-action'),
                                         product_id: en.target.getAttribute('data-ad-product') || PRODUCT,
                                         claim_id: en.target.getAttribute('data-ad-claim') || undefined });
        });
      }, { threshold: 0.6 });
      seen.forEach(function (n) { io.observe(n); });
    }
  } else {
    track('surface_view', {}, { firstPartyOnly: true });
  }

   
  [].forEach.call(document.querySelectorAll('[data-ad-m="share"]'), function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) { return; }
      track('article_share_open', {
         
        share_location: d.closest('[data-ad-m="rail"]') ? 'rail' : 'article_head',
        source_article: article()
      });
    });
  });

   
  [].forEach.call(document.querySelectorAll('.k-res, .sig-res'), function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) { track('resources_menu_open', {}); }
    });
  });

   
   
})();
