 
(function () {
  'use strict';
  window.addEventListener('hashchange', function () { location.reload(); });
  var token = new URLSearchParams(location.hash.slice(1)).get('token') || '';
  var battery = token.indexOf('bat_') === 0;
  var BATTERY_REFUSALS = {
    ACCOUNT_VERIFY_EMAIL: 'Confirm your email address through the site sign-in before claiming this Workspace.',
    CLAIM_DOMAIN_HELD: 'This email address is not at the approved domain. Your claim is held for review. We will be in touch. You can also sign in with your approved email and try again.',
    CLAIM_LINK_EXPIRED: 'This claim link has expired. Ask the person who sent it for a new link.',
    CLAIM_LINK_INVALID: 'This claim link is not available. Use the latest link or ask the person who sent it for a new one.',
    CLAIM_LINK_USED: 'This claim link has already been used. Sign in with the email that claimed the Workspace to open it.',
    CLAIM_TERMS_REQUIRED: 'Accept the terms to claim this Workspace.',
    CLAIM_PERSON_HAS_WORKSPACE: 'This sign-in already belongs to another Workspace. Ask the person who sent the link to help.'
  };
  var ready = false, busy = false, terminal = false, generation = 0;
  function el(id) { return document.getElementById('claim-' + id); }
  function message(text) { el('feedback').textContent = text; }
  function controls() {
    var user = window.SignalAuth && SignalAuth.user;
    el('steps').hidden = !ready || terminal;
    el('auth').hidden = !!user;
    el('form').hidden = !user;
    el('identity').textContent = user ? 'Signed in as ' + (user.email || 'your site account') : '';
    el('submit').disabled = busy;
    el('switch').disabled = busy;
  }
  async function read(url, options) {
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
    try {
      var response = await fetch(url, Object.assign({credentials:'same-origin', cache:'no-store', signal:stop.signal}, options));
      var body = await response.json();
      if (!response.ok) throw {reason:body.reason, message:body.message || body.says || 'We could not open this claim. Try again shortly.'};
      return body;
    } finally { clearTimeout(timer); }
  }
  async function batteryRead(url, options) {
    var response = await fetch(url, Object.assign({credentials:'same-origin', cache:'no-store'}, options));
    var body = await response.json().catch(function () { return {}; });
    if (!response.ok) throw {reason:body.reason_code, message:BATTERY_REFUSALS[body.reason_code] || 'We could not open this claim. Try again shortly.'};
    return body;
  }
  async function batteryClaim() {
    var identity = SignalAuth.user && SignalAuth.user.uid;
    var bearer = await SignalAuth.token();
    if (!bearer) throw {message:'Sign in with your approved email to continue.'};
    if (!SignalAuth.user || SignalAuth.user.uid !== identity) throw {message:'Your sign-in changed. Check the email and accept the terms again.'};
    return batteryRead('/batteries/api/claim', {method:'POST', headers:{Authorization:'Bearer ' + bearer, Accept:'application/json', 'Content-Type':'application/json'},
      body:JSON.stringify({token:token, accepted_terms:true})});
  }
  async function account(operation, more) {
    var identity = SignalAuth.user && SignalAuth.user.uid;
    var bearer = await SignalAuth.token();
    if (!bearer) throw {message:'Sign in with your brand email to continue.'};
    var headers = {Authorization:'Bearer ' + bearer, Accept:'application/json'};
    var session = await read('/textiles/session', {headers:headers});
    if (!SignalAuth.user || SignalAuth.user.uid !== identity) throw {message:'Your sign-in changed. Check the email and accept the terms again.'};
    var form = new URLSearchParams({csrf_token:session.csrf, operation:operation,
      values:JSON.stringify(Object.assign({token:token}, more || {}))});
    return read('/textiles/account', {method:'POST', headers:headers, body:form});
  }
  function refused(error) {
    var reason = error.reason || '';
    terminal = ['CLAIM_LINK_USED','CLAIM_LINK_EXPIRED','CLAIM_LINK_INVALID'].indexOf(reason) >= 0;
    message(error.message && error.name !== 'AbortError' && !(error instanceof TypeError)
      ? error.message : 'The claim service is not answering right now. Try again shortly.');
    el('workspace').hidden = reason !== 'CLAIM_LINK_USED';
    el('retry').hidden = terminal || reason === 'CLAIM_DOMAIN_HELD' || reason === 'CLAIM_TERMS_REQUIRED';
    if (reason === 'CLAIM_DOMAIN_HELD') el('title').textContent = 'Your claim is held for review';
    if (terminal) el('title').textContent = reason === 'CLAIM_LINK_USED' ? 'This Workspace has been claimed' : reason === 'CLAIM_LINK_EXPIRED' ? 'This claim link has expired' : 'Check your claim link';
    controls();
  }
  async function waiting() {
    var turn = ++generation;
    el('retry').hidden = true;
    try {
      var result = battery
        ? await batteryRead('/batteries/api/claim/waiting', {headers:{'X-Claim-Token':token, Accept:'application/json'}})
        : window.SignalAuth && SignalAuth.user
        ? await account('claim-waiting')
        : await read('/textiles/sign-up?claim-waiting=1', {headers:{'X-Claim-Token':token, Accept:'application/json'}});
      if (turn !== generation) return;
      var w = result.waiting;
      if (!w || !Number.isInteger(w.passports) || (!battery && !Number.isInteger(w.packs))) throw new Error('The claim summary could not be read. Try again shortly.');
      el('title').textContent = 'Your products are ready to claim';
      if (battery) el('summary').textContent = w.passports + (w.passports === 1 ? ' battery passport is' : ' battery passports are') + ' ready for ' + w.brand + '.';
      else el('summary').textContent = w.passports + (w.passports === 1 ? ' passport' : ' passports') +
        (w.packs === 1 ? ' and a retailer pack are' : w.packs > 1 ? ' and ' + w.packs + ' retailer packs are' : w.passports === 1 ? ' is' : ' are') + ' ready for ' + w.brand + '.';
      ready = true; terminal = false; message(''); controls();
    } catch (error) { if (turn === generation) { el('summary').textContent = ''; refused(error); } }
  }
  el('sign-in').onclick = function () { SignalAuth.signIn(); };
  el('switch').onclick = function () { el('terms').checked = false; SignalAuth.signIn(); };
  el('retry').onclick = waiting;
  el('form').onsubmit = async function (event) {
    event.preventDefault();
    if (busy || !ready || terminal || !el('terms').checked) return;
    busy = true; ++generation; controls(); message('Claiming your Workspace.');
    try {
      var result = battery ? await batteryClaim() : await account('claim', {terms:true});
      if (result.claimed !== true) throw new Error('We could not confirm the claim. Try opening your Workspace.');
      
      history.replaceState(null, '', '/claim');
      location.replace(battery ? '/workspace' : '/workspace?open=packs');
    } catch (error) { refused(error); }
    finally { busy = false; controls(); }
  };
  if (!/^[A-Za-z0-9_-]{20,200}$/.test(token)) {
    el('summary').textContent = '';
    refused({reason:'CLAIM_LINK_INVALID', message:'Open the complete claim link from your email. Ask the person who sent it for a new one if needed.'});
    return;
  }
  waiting();
  SignalAuth.onChange(function () { el('terms').checked = false; controls(); if (!busy) waiting(); });
})();
