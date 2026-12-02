 
(function () {
  'use strict';
  var AM = window.AM, esc = AM.esc;
  function need() { if (!AM.state.run) { AM.setNotice('Calculate a period first: exports use a saved run.', false); return null; } return AM.state.run; }
  document.getElementById('csv').onclick = function () {
    var run = need(); if (!run) return;
    AM.get('/export?id=' + encodeURIComponent(run.run_id), 'blob').then(function (blob) { AM.save(blob, 'activate-measurement-run-' + run.run_id.slice(0, 12) + '.csv'); }, function (e) { AM.setNotice(e.message, false); });
  };
  document.getElementById('report').onclick = function () {
    var run = need(); if (!run) return;
    var w = window.open('', '_blank'); if (!w) { AM.setNotice('Allow pop-ups to open the report.', false); return; }
    var f = AM.fmt, cur = run.inputs.context.currency, labels = f.labelsOf(run), sample = run.dataset === 'synthetic';
    var rows = Object.keys(run.result.metrics).map(function (k) {
      var m = run.result.metrics[k];
      return '<tr><td>' + esc(m.label) + '</td><td>' + esc(f.show(m, cur)) + '</td><td>' + esc(m.definition) + (m.status === 'unavailable' ? '<br><b>Unavailable:</b> ' + esc(f.reasons(m, labels).join('; ')) : '') + '</td></tr>';
    }).join('');
    var sources = Object.keys(run.evidence.sources).map(function (id) {
      var s = run.evidence.sources[id];
      return '<li>' + esc(s.label) + ': ' + s.records_in_period + ' records in the period; covers ' + esc(s.coverage.map(function (c) { return c.start + ' to ' + c.end; }).join(', ') || 'nothing') + '</li>';
    }).join('');
    w.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Activate&amp;Measure report ' + esc(run.period.start) + ' to ' + esc(run.period.end) + '</title><style>body{font:14px system-ui;color:#172d46;max-width:820px;margin:50px auto;padding:20px}h1{font-size:30px;letter-spacing:-1px}h2{margin-top:32px;font-size:18px}p,li{line-height:1.7;color:#53677e}.label{background:#fff2d7;border:1px solid #ead3a1;padding:16px}table{width:100%;border-collapse:collapse;margin:22px 0}td,th{text-align:left;border-bottom:1px solid #dce4ec;padding:12px 8px;vertical-align:top}.brand{color:#1267dc;font-weight:700}code{font-size:11px;word-break:break-all}button{padding:12px 20px;background:#1267dc;color:white;border:0;border-radius:8px;cursor:pointer}@media print{button{display:none}body{margin:0;max-width:none}@page{margin:20mm}tr{break-inside:avoid}}</style></head><body>' +
      '<div class="brand">ActivateDigital / Activate&amp;Measure</div><h1>Financial performance report</h1>' +
      '<p class="label"><b>' + esc(sample ? 'SYNTHETIC SAMPLE: NOT BUSINESS EVIDENCE' : run.dataset === 'provider_test' ? 'TEST DATA: NOT REAL TRADING' : 'Live data') + '</b><br>Descriptive financial figures from a saved run. No Meridian model has been run, so nothing here is a causal or incremental estimate.</p>' +
      '<p>Period: ' + esc(run.period.start) + ' to ' + esc(run.period.end) + ' (' + esc(run.inputs.context.timezone) + ') · Currency: ' + esc(cur) + '<br>Saved: ' + esc(f.when(run.created_at)) + ' · Run ' + esc(run.run_id) + '</p>' +
      '<h2>Financial summary</h2><table><thead><tr><th>Measure</th><th>Result</th><th>Definition</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<h2>Sources</h2><ul>' + sources + '</ul>' +
      '<h2>Method and evidence</h2><p>Specification ' + esc(run.specification.version) + '<br><code>sha256 ' + esc(run.specification.sha256) + '</code><br>Input hash <code>' + esc(run.result.input_sha256) + '</code><br>Evidence hash <code>' + esc(run.evidence_sha256) + '</code><br>Engine v' + esc(run.result.engine_version) + ', commit ' + esc(run.application_commit) + '</p>' +
      '<p>Net sales exclude tax and shipping and are after refunds. Net receipts include tax and shipping. Contribution deducts product, fulfilment, payment and advertising costs before fixed overheads. Sales divided by ad spend is descriptive and does not show that advertising caused the sales. A measure shown as unavailable lacks an input or coverage; it is never treated as zero.</p>' +
      '<button onclick="window.print()">Print / Save as PDF</button><p><small>In the print dialog choose Save as PDF. Financial information belongs in the private Workspace, never on a public passport page.</small></p></body></html>');
    w.document.close();
  };
})();
