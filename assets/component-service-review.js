 
(function () {
  'use strict';
  var EVENTS = {replace: 'replace_module', membership: 'establish_membership', register: 'register_asset'};
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function eventFor(mode, kind) { return mode === 'replace' && kind === 'cell' ? 'replace_cell' : EVENTS[mode] || ''; }
  async function open(options, mode, kind, receiptId) {
    var event = eventFor(mode, kind);
    if (!event || !options || !options.session) return null;
    var query = '?event=' + encodeURIComponent(event) + '&receipt=' + encodeURIComponent(receiptId);
    var response = await fetch('/batteries/api/session/' + encodeURIComponent(options.session) + '/service-review' + query,
      {method: 'POST', credentials: 'same-origin'});
    if (!response.ok) return null;
    return response.json();
  }
  function html(review, words, canOpen) {
    if (!review || !review.rows || !review.rows.length) return '';
    var title = words.service_review_title || 'Passport rows to review';
    return '<section class="cs-card cs-review"><h3>' + esc(title) + '</h3><p class="cs-sub">' + esc(words.service_review_line || 'After a service, check these rows of the battery\'s passport. Nothing is changed for you.') + '</p><ul>' + review.rows.map(function (r) {
      return '<li>' + esc(r.field_number) + ' · ' + esc(r.label) + '</li>';
    }).join('') + '</ul>' + (canOpen ? '<div class="cs-actions"><button type="button" data-cs="passport">' +
      esc(words.service_review_open || 'Open passport') + '</button></div>' : '') + '</section>';
  }
  window.ADServiceReview = {open: open, html: html, eventFor: eventFor};
})();
