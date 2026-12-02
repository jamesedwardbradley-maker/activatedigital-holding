 
(function () {
  'use strict';
  
  window.ADComponentRegistrationWords = {
    service_identity_type: 'Identifier type', service_identity_uid: 'Maker UID', service_identity_gtin: 'GTIN',
    service_identity_help: 'Use the code and serial supplied by the maker. Do not create a new identity.',
    service_remove: 'Record removal', service_removal: 'Removal', service_destination: 'Destination',
    service_stock: 'Stock', service_quarantine: 'Quarantine', service_cell_batch: 'Cell batch',
    service_register_cell_batch: 'Record cell batch', service_batch_identifier: 'Batch identifier', service_cell_count: 'Cell count'
  };
  var T = {
    intro: 'The parts inside a battery: its pack, modules and, where the maker names them, cells. Record a service, see the history of every part, and scan a part label to find its battery.',
    batteries_title: 'Your batteries', batteries_line: 'Open a battery to see its parts and record a service.',
    parts_n: '{n} parts', part_1: '1 part', none: 'No parts yet', last: 'Last service', last_none: 'none',
    open: 'Open', add_parts: 'Add parts',
    another_title: 'Find a part another way', another_line: 'Scan a part label, or type or paste its code.',
    empty_title: 'No parts recorded yet?',
    empty_line: 'Start with a battery above and choose Add parts: list its pack and modules from the maker\'s datasheet, or scan the label on a part.',
    back: 'Back to batteries', record_title: 'Record a service', record_line: 'Replace a part, add a part and attach the evidence.',
    parts_title: 'Parts', parts_line: 'What is installed now.', cells_line: 'Cells: not named by the maker, so not listed.',
    history_line: 'Newest first.',
    review_line: 'After a service, check these rows of the battery\'s passport. Nothing is changed for you.',
    not_held: 'This battery has no parts recorded for this account yet.',
    visual: 'How component service works',
    s1t: 'See the parts', s1l: 'A battery opens into its pack, its modules and, where the maker names them, its cells.',
    s2t: 'Record a service', s2l: 'Swap a part and attach the evidence. It joins the history, newest first.',
    s3t: 'Review the passport', s3l: 'You check the rows a service may affect, and approve. Approving makes a new edition.'
  };
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function visual() {
    var box = 'viewBox="0 0 220 96" aria-hidden="true"';
    var one = '<svg ' + box + '><rect x="8" y="14" width="204" height="68" rx="10" class="cs-v-soft"/>' + [20, 66, 112, 158].map(function (x) {
      return '<rect x="' + x + '" y="26" width="38" height="44" rx="5" class="cs-v-box"/><circle cx="' + (x + 19) + '" cy="40" r="3" class="cs-v-dot"/><circle cx="' + (x + 19) + '" cy="56" r="3" class="cs-v-dot"/>';
    }).join('') + '</svg>';
    var two = '<svg ' + box + '><line x1="14" y1="64" x2="206" y2="64" class="cs-v-line"/><circle cx="40" cy="64" r="7" class="cs-v-dot"/><circle cx="110" cy="64" r="7" class="cs-v-dot"/>' +
      '<g class="cs-v-slide"><circle cx="150" cy="64" r="9" class="cs-v-warn"/></g><rect x="86" y="14" width="48" height="30" rx="6" class="cs-v-box"/><rect x="96" y="22" width="28" height="6" rx="3" class="cs-v-dot"/><rect x="96" y="32" width="18" height="5" rx="2.5" class="cs-v-line-fill"/></svg>';
    var three = '<svg ' + box + '><rect x="52" y="8" width="116" height="80" rx="8" class="cs-v-box"/><rect x="66" y="22" width="88" height="7" rx="3.5" class="cs-v-line-fill"/><rect x="66" y="38" width="88" height="7" rx="3.5" class="cs-v-line-fill"/>' +
      '<rect x="66" y="54" width="88" height="7" rx="3.5" class="cs-v-warn cs-v-pulse"/><rect x="66" y="70" width="60" height="7" rx="3.5" class="cs-v-line-fill"/></svg>';
    return '<div class="cs-hero" role="group" aria-label="' + esc(T.visual) + '">' + [[one, 's1'], [two, 's2'], [three, 's3']].map(function (s, i) {
      return '<div class="cs-step">' + s[0] + '<b><span class="cs-n">' + (i + 1) + '</span>' + esc(T[s[1] + 't']) + '</b><span>' + esc(T[s[1] + 'l']) + '</span></div>';
    }).join('') + '</div>';
  }
  function count(n) { return n === 1 ? T.part_1 : T.parts_n.replace('{n}', n); }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function day(at) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(at || ''));
    return m ? Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1] + ' ' + m[1] : '';
  }
  function list(rows, busy) {
    var html = '<section class="cs-card"><h3>' + esc(T.batteries_title) + '</h3><p class="cs-sub">' + esc(T.batteries_line) + '</p>';
    if (!rows.length) return html + (busy ? '<span class="ad-spinner ad-spinner--said ad-spinner--sm" role="status"><span class="ad-spinner__mark" aria-hidden="true"></span><span class="ad-spinner__label">Loading your batteries…</span></span>' : '') + '</section>';
    return html + rows.map(function (r, i) {
      var s = r.summary;
      return '<div class="cs-battery" data-cs-row="' + i + '"><div><b>' + esc(r.name) + '</b><small>' + esc(r.serial) + '</small>' +
        (s && s.unavailable ? '<p class="cs-notice cs-summary-error" role="status">' + esc(s.message) + '</p>' : '') + '</div>' +
        '<div>' + (s ? esc(s.unavailable ? '' : s.parts ? count(s.parts) : T.none) : '<progress aria-label="Loading component summary"></progress>') + '</div>' +
        '<div>' + (s && s.unavailable ? '' : '<small>' + esc(T.last) + '</small>' + (s ? esc(s.last ? day(s.last) : T.last_none) : '')) + '</div>' +
        '<div><button type="button" data-cs="battery" data-i="' + i + '"' + (s && s.parts === 0 ? ' data-add="1"' : '') + ((r.gtin || r.uid) && r.serial ? '' : ' disabled') + (s && s.parts ? ' class="cs-primary"' : '') + '>' +
        esc(s && s.parts === 0 ? T.add_parts : T.open) + '</button></div></div>';
    }).join('') + '</section>';
  }
  function updateSummary(node, row) {
    if(!node||!row.summary)return;
    var s=row.summary, cells=node.children, button=node.querySelector('[data-cs="battery"]');
    var problem=cells[0].querySelector('.cs-summary-error');
    if(s.unavailable){
      if(!problem){problem=document.createElement('p');problem.className='cs-notice cs-summary-error';problem.setAttribute('role','status');cells[0].appendChild(problem);}
      problem.textContent=s.message||'';
    }else if(problem)problem.remove();
    var label=s.unavailable?'':s.parts?count(s.parts):T.none, last=s.unavailable?'':s.last?day(s.last):T.last_none;
    if(cells[1].querySelector('progress')||cells[1].textContent!==label)cells[1].textContent=label;
    var dateHTML=s.unavailable?'':'<small>'+esc(T.last)+'</small>'+esc(last);
    if(cells[2].innerHTML!==dateHTML)cells[2].innerHTML=dateHTML;
    if(button){
      label=s.parts===0?T.add_parts:T.open;
      if(button.textContent!==label)button.textContent=label;
      button.classList.toggle('cs-primary',!!s.parts);
      if(s.parts===0)button.setAttribute('data-add','1');else button.removeAttribute('data-add');
    }
  }
  function tree(root, kids, title) {
    var seen = {};
    var items = kids.map(function (k) {
      seen[k.kind] = (seen[k.kind] || 0) + 1;
      return '<li class="cs-leaf"><button type="button" data-cs="member" data-unit="' + esc(k.unit_id) + '"><span>' + esc(k.label + (k.kind === 'module' ? ' ' + seen[k.kind] : '')) + '</span><small>' + esc(k.serial || '') + '</small></button></li>';
    }).join('');
    return '<section class="cs-card"><h3>' + esc(T.parts_title) + '</h3><p class="cs-sub">' + esc(T.parts_line) + '</p><ul class="cs-tree">' +
      '<li class="cs-root"><span><b>' + esc(root.label) + '</b></span><small>' + esc(root.serial) + '</small></li>' + items + '</ul>' +
      (root.kind === 'pack' && !kids.some(function (k) { return k.kind === 'cell' || k.kind === 'cell_batch'; }) ? '<p class="cs-sub">' + esc(T.cells_line) + '</p>' : '') + '</section>';
  }
  function timeline(words, entries, more) {
    var v = window.ADServiceViews;
    return '<section class="cs-card"><h3>' + esc(words.history || 'History') + '</h3><p class="cs-sub">' + esc(T.history_line) + '</p>' +
      (entries.length ? v.history(words, entries) : '') + (more || '') + '</section>';
  }
  window.ADServicePage = {day: day, T: T, visual: visual, list: list, updateSummary: updateSummary, tree: tree, timeline: timeline, esc: esc};
})();
