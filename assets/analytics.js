 
(function () {
  'use strict';
   
  if (window.__adAnalyticsInitialized) { return; }
  window.__adAnalyticsInitialized = true;

   
  var MEASUREMENT_ID = 'G-171HB35ZY9';
   
   var ESTATE={"actions":{"account.connections":["","/workspace?open=integrations"],"account.upgrade":["","/workspace?open=upgrade"],"batteries.create":["batteries","/workspace?create=batteries"],"digital_link.use":["digital_link","/gs1-digital-link-generator#main"],"gtin.use":["gtin","/gtin-checker#main"],"image_inspector.use":["image_inspector","/inspect-product-image#main"],"image_metadata.use":["image_metadata","/product-image-metadata#main"],"measurement.beta":["measurement","/about?topic=Activate%26Measure%20beta#contact"],"measurement.open":["measurement","/workspace?open=activity"],"protect.beta":["protect","/about?topic=Activate%26Track%20beta#contact"],"protect.open":["protect","/workspace?open=protect"],"readiness.use":["readiness","/dpp-readiness-checker#main"],"shopify.connect":["shopify","/workspace?connect=shopify"],"shopify.install":["shopify","https://apps.shopify.com/activatedigital-dpp"],"textiles.create":["textiles","/workspace?create=textiles"],"watch.aluminium":["","/workspace?watch=%2Fknowledge%2Fcategory%2Faluminium"],"watch.batteries":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fbatteries"],"watch.construction-products":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fconstruction-products"],"watch.detergents":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fdetergents"],"watch.food-supplements":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ffood-supplements"],"watch.footwear":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ffootwear"],"watch.ict-electronics":["","/workspace?watch=%2Fknowledge%2Fcategory%2Fict-electronics"],"watch.iron-steel":["","/workspace?watch=%2Fknowledge%2Fcategory%2Firon-steel"],"watch.textiles":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ftextiles"],"watch.toys":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ftoys"],"watch.tyres":["","/workspace?watch=%2Fknowledge%2Fcategory%2Ftyres"],"woocommerce.connect":["woocommerce","/workspace?connect=woocommerce"],"woocommerce.install":["woocommerce","https://wordpress.org/plugins/activatedigital-digital-product-passports-for-woocommerce/"],"workspace.labels":["","/workspace?open=labels"],"workspace.open":["","/workspace"],"workspace.packs":["","/workspace?open=packs"],"workspace.upload":["","/workspace?upload=1"]},"category":{"access_gate_view":"account","access_request_created":"account","account_created":"account","activation_code_submit":"account","activation_failure":"account","activation_success":"account","add_category_chosen":"conversion","article_share_open":"behaviour","auth_completed":"conversion","auth_required":"conversion","cleaned_file_downloaded":"conversion","consent_decision":"consent","credits_dialog_opened":"account","credits_topped_up":"account","digital_link_generated":"conversion","dpp_readiness_completed":"conversion","dpp_readiness_started":"conversion","feedback_submitted":"account","final_cta_click":"conversion","first_value":"account","gtin_checked":"conversion","hero_cta_click":"conversion","hero_cta_impression":"behaviour","image_enriched":"conversion","image_inspected":"conversion","integration_connected":"account","knowledge_article_navigation":"behaviour","knowledge_commercial_cta_click":"conversion","knowledge_link_click":"behaviour","knowledge_search_result_click":"behaviour","outbound_reference_click":"behaviour","passport_published":"account","primary_cta_click":"conversion","product_card_click":"behaviour","product_started":"account","product_surface_view":"behaviour","profile_question_answered":"account","profile_question_skipped":"account","proof_cta_click":"behaviour","qr_downloaded":"conversion","question_answered":"behaviour","question_later":"behaviour","question_shown":"behaviour","readiness_projection_shown":"conversion","readiness_subscribe_click":"conversion","recommendation_click":"recommendation","recommendation_shown":"recommendation","resource_link_click":"behaviour","resources_menu_open":"behaviour","share":"account","start_method_chosen":"conversion","surface_view":"behaviour","tool_opened":"behaviour","tools_dropdown_opened":"behaviour","utility_opened":"behaviour","utility_used":"conversion","workspace_entered":"conversion","workspace_knowledge_result_click":"behaviour","workspace_preview_choice":"conversion","workspace_preview_click":"conversion","workspace_product_opened":"conversion"},"concepts":{"cleaned_file_downloaded":"utility_used","digital_link_generated":"utility_used","dpp_readiness_completed":"utility_used","dpp_readiness_started":"utility_used","gtin_checked":"utility_used","image_enriched":"utility_used","image_inspected":"utility_used","qr_downloaded":"utility_used","tool_opened":"utility_opened"},"envelope":["action_id","ai_referrer","anon_id","campaign","campaign_id","claim_id","click_id_kind","clicks_in_session","consent","event","event_id","experiment_id","first_touch","landing_route","medium","prev_prev_route","prev_route","product_id","recommendation_id","referrer_domain","route","schema","secs_since_session_start","session_id","source","surface","surface_family","ts","variant","views_in_session"],"events":["access_gate_view","access_request_created","account_created","activation_code_submit","activation_failure","activation_success","add_category_chosen","article_share_open","auth_completed","auth_required","cleaned_file_downloaded","consent_decision","credits_dialog_opened","credits_topped_up","digital_link_generated","dpp_readiness_completed","dpp_readiness_started","feedback_submitted","final_cta_click","first_value","gtin_checked","hero_cta_click","hero_cta_impression","image_enriched","image_inspected","integration_connected","knowledge_article_navigation","knowledge_commercial_cta_click","knowledge_link_click","knowledge_search_result_click","outbound_reference_click","passport_published","primary_cta_click","product_card_click","product_started","product_surface_view","profile_question_answered","profile_question_skipped","proof_cta_click","qr_downloaded","question_answered","question_later","question_shown","readiness_projection_shown","readiness_subscribe_click","recommendation_click","recommendation_shown","resource_link_click","resources_menu_open","share","start_method_chosen","surface_view","tool_opened","tools_dropdown_opened","utility_opened","utility_used","workspace_entered","workspace_knowledge_result_click","workspace_preview_choice","workspace_preview_click","workspace_product_opened"],"family":{"COMPANY_TRUST":"company","GATEWAY":"gateway","KNOWLEDGE_ARTICLE":"knowledge","KNOWLEDGE_HUB":"knowledge","PRODUCT_CATEGORY":"product","PRODUCT_FLAGSHIP":"product","PRODUCT_INFRASTRUCTURE":"product","PRODUCT_INTEGRATION":"product","PRODUCT_PORTFOLIO":"product","PRODUCT_UTILITY":"product","REFERENCE_SYSTEM":"reference","SYSTEM":"system","WORKSPACE":"workspace"},"knowledge":{"home":"/knowledge","reference":["/knowledge/glossary","/knowledge/data","/knowledge/all","/knowledge/fields"]},"params":{"access_gate_view":["state","access_status","code_offered"],"access_request_created":[],"account_created":["method"],"activation_code_submit":[],"activation_failure":["reason"],"activation_success":[],"add_category_chosen":["category","method"],"article_share_open":["share_location","source_article"],"auth_completed":["method","action_id","product_id"],"auth_required":["action_id","product_id"],"cleaned_file_downloaded":[],"consent_decision":["decision"],"credits_dialog_opened":["reason","source"],"credits_topped_up":["offer"],"digital_link_generated":[],"dpp_readiness_completed":["today","projected","category"],"dpp_readiness_started":[],"feedback_submitted":["surface","kind"],"final_cta_click":["product_id","action_id"],"first_value":["product_id","kind"],"gtin_checked":["valid"],"hero_cta_click":["product_id","action_id","claim_id","cta_slot"],"hero_cta_impression":["product_id","action_id","claim_id"],"image_enriched":[],"image_inspected":[],"integration_connected":["integration"],"knowledge_article_navigation":["direction","destination_path","source_article","position"],"knowledge_commercial_cta_click":["cta_name","destination_path","source_article"],"knowledge_link_click":["link_placement","destination_path","source_article"],"knowledge_search_result_click":["destination_path","result_position"],"outbound_reference_click":["outbound_domain","source_article"],"passport_published":["product_id","category"],"primary_cta_click":["cta_name","cta_kind","action_id","cta_slot"],"product_card_click":["product_id","action_id"],"product_started":["product_id","category"],"product_surface_view":["product_id"],"profile_question_answered":["field"],"profile_question_skipped":["field"],"proof_cta_click":["product_id","claim_id","destination_path"],"qr_downloaded":[],"question_answered":["field","placement","reader_type"],"question_later":["field","placement","reader_type"],"question_shown":["field","placement","reader_type"],"readiness_projection_shown":["today","projected","questions_low","questions_high","category"],"readiness_subscribe_click":["source"],"recommendation_click":["recommendation_id","source_article","selected"],"recommendation_shown":["recommendation_id","source_article","selected","rank","reasons","candidates"],"resource_link_click":["resource_name","destination_path"],"resources_menu_open":[],"share":["surface","channel"],"start_method_chosen":["method"],"surface_view":[],"tool_opened":["tool"],"tools_dropdown_opened":[],"utility_opened":["product_id"],"utility_used":["product_id"],"workspace_entered":["action_id"],"workspace_knowledge_result_click":["destination_path","result_position"],"workspace_preview_choice":["choice"],"workspace_preview_click":["product_id","action_id"],"workspace_product_opened":["action_id","product_id","section"]},"products":{"/activate-measure":"measurement","/activate-track":"protect","/battery-passport-software":"batteries","/dpp-readiness-checker":"readiness","/gs1-digital-link-generator":"digital_link","/gtin-checker":"gtin","/inspect-product-image":"image_inspector","/product-image-metadata":"image_metadata","/shopify-digital-product-passport":"shopify","/textile-digital-product-passport-software":"textiles","/woocommerce-digital-product-passport":"woocommerce"},"routes":{"/":"GATEWAY","/404":"SYSTEM","/Value":"SYSTEM","/Zenown":"SYSTEM","/about":"COMPANY_TRUST","/account":"WORKSPACE","/activate-measure":"PRODUCT_FLAGSHIP","/activate-track":"PRODUCT_FLAGSHIP","/battery-passport-software":"PRODUCT_CATEGORY","/brief/textiles":"COMPANY_TRUST","/brief/textiles/tr-consultant":"COMPANY_TRUST","/brief/textiles/tr-eu":"COMPANY_TRUST","/claim":"WORKSPACE","/dpp-readiness-checker":"PRODUCT_UTILITY","/drive-auth":"WORKSPACE","/files":"SYSTEM","/gs1":"SYSTEM","/gs1-digital-link-generator":"PRODUCT_UTILITY","/gs1_deck_221026":"SYSTEM","/gs1_deck_221026_article":"SYSTEM","/gs1_deck_221026_film":"SYSTEM","/gs1_deck_221026_notes":"SYSTEM","/gs1_deck_221026_profile":"SYSTEM","/gs1demohubartical":"SYSTEM","/gs1demohubprofile":"SYSTEM","/gtin-checker":"PRODUCT_UTILITY","/home":"SYSTEM","/home/batteries":"GATEWAY","/home/categories":"GATEWAY","/home/textiles":"GATEWAY","/home2":"SYSTEM","/home3":"SYSTEM","/home4":"SYSTEM","/inspect-product-image":"PRODUCT_UTILITY","/ipad-embed":"WORKSPACE","/methodology":"COMPANY_TRUST","/microsoft-auth":"WORKSPACE","/partners":"SYSTEM","/partners/batteries/brief":"COMPANY_TRUST","/partners/batteries/brief/lifecycle/pilot":"COMPANY_TRUST","/partners/textiles/brief":"COMPANY_TRUST","/partners/textiles/brief/tr":"COMPANY_TRUST","/partners/textiles/brief/tr-consultant":"COMPANY_TRUST","/partners/textiles/brief/tr-eu":"COMPANY_TRUST","/position":"COMPANY_TRUST","/privacy":"COMPANY_TRUST","/privacypolicy":"COMPANY_TRUST","/product-image-metadata":"PRODUCT_UTILITY","/products":"PRODUCT_PORTFOLIO","/shopify-digital-product-passport":"PRODUCT_INTEGRATION","/terms":"COMPANY_TRUST","/textile-digital-product-passport-software":"PRODUCT_CATEGORY","/upload-embed":"WORKSPACE","/woocommerce-digital-product-passport":"PRODUCT_INTEGRATION","/workspace":"WORKSPACE"},"server_only":["account_created","first_value","integration_connected","passport_published","product_started"],"snapshot":["auth_completed","account_created","workspace_entered","workspace_product_opened","product_started","first_value","passport_published","share","feedback_submitted"],"v":"35d62a61cd1f"}; 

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
    var m = p.match(/^\/(workspace|claim|account|files|upload-embed)(?:\/|$)/);
    return m ? '/' + m[1] : p;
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
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
      wait_for_update: 500
    });
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID, {
      page_type: PAGE_TYPE,
      anonymize_ip: true,
      debug_mode: debug || undefined,
       
      page_location: safeLocation(),
      page_referrer: safeReferrer()
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    (document.head || document.documentElement).appendChild(s);
  }

   
  function looksPersonal(v) {
    return /@|https?:|www\.|[0-9]{9,}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-/i.test(v);
  }
  function scrub(v, max) {
    var c = clean(v, max);
    return c === undefined || looksPersonal(c) ? undefined : c;
  }
  function safeLocation() {
     
    var q = new URLSearchParams(location.search), keep = [];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id'].forEach(function (k) {
      var v = scrub(q.get(k), MAX_TERM);
      if (v) { keep.push(k + '=' + encodeURIComponent(v.toLowerCase())); }
    });
    return location.origin + cleanPath() + (keep.length ? '?' + keep.join('&') : '');
  }
  function safeReferrer() {
    try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; } catch (e) { return ''; }
  }
   
  function safeRoute(v) {
    if (typeof v !== 'string' || !v || v.length > 300) { return undefined; }
    var p = v;
    if (/^https?:\/\//i.test(p)) {
      try {
        var u = new URL(p);
        if (u.hostname.replace(/^www\./, '') !== HOST) { return undefined; }
        p = u.pathname;
      } catch (e) { return undefined; }
    }
    p = p.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    if (!/^\/[A-Za-z0-9_.\/-]*$/.test(p)) { return undefined; }
    var m = p.match(/^\/(workspace|claim|account|files|upload-embed)(?:\/|$)/);
    return m ? '/' + m[1] : p;
  }
  var ROUTE_KEYS = { destination_path: 1, source_article: 1, page_path: 1, route: 1,
                     landing_route: 1, prev_route: 1, prev_prev_route: 1 };
  function safeValue(k, v) {
    if (v === undefined || v === null) { return undefined; }
    if (ROUTE_KEYS[k]) { return safeRoute(String(v)); }
    if (k === 'product_id') {
      var prods = ESTATE.products || {};
      for (var r in prods) { if (prods[r] === v) { return v; } }
      return undefined;
    }
    if (k === 'action_id') {
      return Object.prototype.hasOwnProperty.call(ESTATE.actions || {}, v) ? v : undefined;
    }
    if (typeof v === 'boolean') { return v; }
    if (typeof v === 'number') { return isFinite(v) && Math.abs(v) <= 1e6 ? v : undefined; }
    if (Object.prototype.toString.call(v) === '[object Array]') {
      var out = [];
      for (var i = 0; i < v.length && out.length < 20; i++) {
        var x = typeof v[i] === 'number' ? v[i] : scrub(v[i], 60);
        if (x !== undefined) { out.push(x); }
      }
      return out;
    }
    if (typeof v === 'object') { return undefined; }
    return scrub(v, MAX_TEXT);
  }
   
  function allowParams(name, raw) {
    var allowed = (ESTATE.params || {})[name] || [], p = {};
    for (var i = 0; i < allowed.length; i++) {
      var k = allowed[i];
      if (raw && Object.prototype.hasOwnProperty.call(raw, k)) {
        var v = safeValue(k, raw[k]);
        if (v !== undefined) { p[k] = v; }
      }
    }
    return p;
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
     
    ['source', 'medium', 'campaign', 'id'].forEach(function (k) {
       
      var v = scrub(q.get('utm_' + k), MAX_TERM);
      if (v) { t[k === 'id' ? 'campaign_id' : k] = v.toLowerCase(); }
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

   
  var LAST_CLICK = { key: '', at: 0 };
  function repeatClick(name, p) {
    if (!/_click$/.test(name)) { return false; }
    var key = [name, p.action_id, p.destination_path, p.cta_name, p.claim_id, p.product_id].join('|');
    var now = Date.now();
    if (key === LAST_CLICK.key && now - LAST_CLICK.at < 500) { return true; }
    LAST_CLICK = { key: key, at: now };
    return false;
  }

  function track(name, params, opts) {
    if ((ESTATE.events || []).indexOf(name) < 0) {
      if (debug) { window.console && console.warn('[analytics] unregistered event, dropped', name); }
      return;
    }
     
    if ((ESTATE.server_only || []).indexOf(name) >= 0) {
      if (debug) { window.console && console.warn('[analytics] server-only event, not sent from the browser', name); }
      return;
    }
    var p = allowParams(name, params || {});
    p.page_path = cleanPath();
    p.page_type = PAGE_TYPE;
    if (repeatClick(name, p)) { return; }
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
       
      if (!granted) {
        QUEUE.length = 0;
        J = null;
        LAST_CLICK = { key: '', at: 0 };
        try { window.sessionStorage.removeItem(SKEY); } catch (e) {}
        try { window.localStorage.removeItem(FKEY); window.localStorage.removeItem(AKEY); } catch (e) {}
      }
       
      if (configured) {
        gtag('consent', 'update', { ad_storage: recorded, ad_user_data: recorded,
                                    ad_personalization: recorded, analytics_storage: recorded });
      }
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
    c.src = '/assets/consent.js?v=ec9863e1';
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
                 cta_slot: act.getAttribute('data-ad-journey-step') || slot || 'secondary' };
      if (journey() && (ESTATE.actions || {})[aid]) { J.cta = { action_id: aid, surface: SURFACE, route: PATH, at: new Date().toISOString() }; saveJourney(); }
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
                                   action_id: cta.getAttribute('data-ad-action') || undefined,
                                   cta_slot: cta.getAttribute('data-ad-journey-step') || undefined });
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
         
        track('outbound_reference_click', { outbound_domain: host, source_article: article() });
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
