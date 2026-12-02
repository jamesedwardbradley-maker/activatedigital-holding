(function () {
  'use strict';
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function row(words, key, value) { return value == null ? '' : '<dt>' + esc(words[key]) + '</dt><dd>' + esc(value) + '</dd>'; }
  function location(words, response) {
    if (!response) return '';
    var fix = response.location, h = '<section data-service-location><h3>' + esc(words.service_location) + '</h3>';
    if (fix) h += '<dl>' + row(words, 'service_latitude', fix.lat) + row(words, 'service_longitude', fix.lon) +
      row(words, 'service_accuracy', fix.accuracy_m == null ? '—' : fix.accuracy_m) + row(words, 'service_source', words['service_source_' + fix.source]) +
      row(words, 'service_observed', fix.observed_at) + row(words, 'received_at', fix.received_at) +
      row(words, 'service_inherited', fix.inherited_from) + '</dl>';
    if (!fix) h += '<dl>' + row(words, 'service_location', '—') + '</dl>';
    return h + '</section>';
  }
  function evidence(words, event, entryIndex) {
    return ['evidence', 'procedure_evidence'].map(function (key) {
      var refs = event.request && event.request[key];
      if (!Array.isArray(refs)) return '';
      var label = words[key === 'evidence' ? 'service_evidence' : 'service_procedure'];
      return refs.map(function (ref, index) {
        if (!ref || typeof ref.family !== 'string' || typeof ref.sha256 !== 'string') return '';
        return '<dt>' + esc(label) + '</dt><dd class="cs-evidence">' +
          (typeof ref.filename === 'string' ? '<span>' + esc(ref.filename) + '</span>' : '') +
          '<button type="button" data-cs="evidence" data-entry="' + entryIndex + '" data-kind="' + key + '" data-ref="' + index + '" aria-label="' +
          esc(window.ADServicePage.T.open + ' · ' + label + (refs.length > 1 ? ' ' + (index + 1) : '')) + '">' + esc(window.ADServicePage.T.open) + '</button></dd>';
      }).join('');
    }).join('');
  }
  function history(words, entries) {
    words = Object.assign({}, window.ADComponentRegistrationWords, words);
    return entries.map(function (entry, index) {
      var event = entry.event, request = event.request || {};
      var operation = event.operation === 'register_battery_batch' ? 'register_cell_batch' : event.operation === 'remove' ? 'removal' : event.operation === 'replace' ? 'replace_operation' : event.operation === 'register_battery' || event.operation === 'register_battery_part' ? 'register_asset' : event.operation;
      return '<div class="cs-history"><dl>' + row(words, 'service_operation', words['service_' + operation] || event.operation) +
        row(words, 'service_manufacturer_identifier', request.manufacturer_namespace) + row(words, 'service_batch_identifier', request.batch_identifier) + row(words, 'service_cell_count', request.quantity) + row(words, 'service_revision', entry.revision) + row(words, 'service_receipt', event.id) +
        row(words, 'service_occurred_at', event.occurred_at) + row(words, 'received_at', event.recorded_at) +
        row(words, 'service_destination', request.destination && words['service_' + request.destination]) + row(words, 'service_actor', event.subject) + row(words, 'service_outgoing', request.outgoing_unit_id) +
        row(words, 'service_incoming', request.incoming_unit_id || request.child_unit_id) +
        row(words, 'service_provider', request.provider) + row(words, 'service_device', request.device_id) + evidence(words, event, index) + '</dl></div>';
    }).join('');
  }
  window.ADServiceViews = {location: location, history: history};
})();
