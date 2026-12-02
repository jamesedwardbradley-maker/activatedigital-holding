(function (root) {
  'use strict';
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
    });
  }
  function quantity(value) {
    var n = Number(value);
    return Number.isSafeInteger(n) && n >= 1 ? n : null;
  }
   
  
  
  function part(parent, info, words) {
    var kind = words && words['service_' + info.kind];
    if (!parent || !parent.label || !kind || !info.unit_id) return null;
    var number = info.count > 1 ? ' ' + info.ordinal + '/' + info.count : '';
    var own = info.serial || '';
    var up = [parent.serial, parent.gtin].filter(Boolean).join(' \u00b7 ');
    var tag = words.service_parent ? words.service_parent + ': ' : '';
    return {source: 'component', code: 'part:' + info.unit_id, unique: true, quantity: 1, parent_code: parent.code,
      parent_gtin: parent.gtin, parent_serial: parent.serial, unit_id: info.unit_id, kind: info.kind,
      title: kind + number, line: [own, tag + up].filter(Boolean).join(' \u00b7 '),
      name: kind + number, brand: parent.brand, label: parent.label};
  }
  function shownCode(row) {
    if (row && row.source === 'component') return row.line;
    if (row && row.source === 'battery') {
      var parts = [row.serial, row.gtin].filter(Boolean);
      if (parts.length) return parts.join(' \u00b7 ');
    }
    return row.code;
  }
  function shownName(row) {
    if (row && row.source === 'component') return row.title;
    return row && row.source === 'battery' && row.name ? row.name : row.label.name;
  }
  function usable(row) {
    var l = row && row.label;
    if (!l || typeof l.svg !== 'string' || !l.svg.startsWith('<?xml') && !l.svg.startsWith('<svg')) return false;
    try { var u = new URL(l.target); return u.protocol === 'https:' && !!u.hostname && !u.username && !u.password; }
    catch (_) { return false; }
  }
  function svgURL(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
  function csv(rows) {
    return '\ufeff' + rows.map(function (r) {
      return r.map(function (v) {
        var s = String(v == null ? '' : v);
        if (/^[\s]*[=+@-]/.test(s)) s = "'" + s;
        return '"' + s.replace(/"/g, '""') + '"';
      }).join(',');
    }).join('\r\n') + '\r\n';
  }
  function crc(bytes) {
    var n = -1;
    bytes.forEach(function (b) { n ^= b; for (var i = 0; i < 8; i++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0); });
    return (n ^ -1) >>> 0;
  }
  function zip(files) {
    var chunks = [], directory = [], offset = 0, size = 0, encoder = new TextEncoder();
    Object.keys(files).forEach(function (name) {
      var path = encoder.encode(name), data = typeof files[name] === 'string' ? encoder.encode(files[name]) : files[name];
      var local = new Uint8Array(30 + path.length), view = new DataView(local.buffer), checksum = crc(data);
      view.setUint32(0, 0x04034b50, true); view.setUint16(4, 20, true); view.setUint16(6, 0x800, true);
      view.setUint16(12, 33, true); view.setUint32(14, checksum, true);
      view.setUint32(18, data.length, true); view.setUint32(22, data.length, true); view.setUint16(26, path.length, true);
      local.set(path, 30);
      var entry = new Uint8Array(46 + path.length), d = new DataView(entry.buffer);
      d.setUint32(0, 0x02014b50, true); d.setUint16(4, 20, true); d.setUint16(6, 20, true); d.setUint16(8, 0x800, true);
      d.setUint16(14, 33, true); d.setUint32(16, checksum, true); d.setUint32(20, data.length, true);
      d.setUint32(24, data.length, true); d.setUint16(28, path.length, true); d.setUint32(42, offset, true);
      entry.set(path, 46); chunks.push(local, data); directory.push(entry); offset += local.length + data.length; size += entry.length;
    });
    var end = new Uint8Array(22), e = new DataView(end.buffer);
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, directory.length, true); e.setUint16(10, directory.length, true);
    e.setUint32(12, size, true); e.setUint32(16, offset, true);
    return new Blob(chunks.concat(directory, [end]), {type:'application/zip'});
  }
  function supplier(rows, requirements) {
    var files = {}, table = [['code', 'name', 'quantity', 'printed_uri', 'edition', 'artwork_file']];
    rows.forEach(function (p, i) {
      if (p.source === 'component' || !usable(p) || !quantity(p.quantity)) throw new Error('invalid_label');
      var name = 'artwork/label-' + (i + 1) + '.svg';
      files[name] = p.label.svg;
      table.push([p.code, p.label.name, p.quantity, p.label.target, p.label.edition, name]);
    });
    files['labels.csv'] = csv(table);
    files['request.json'] = JSON.stringify({schema:'activate.label-quote-request/1',
      order_placed:false, requirements:requirements, labels:rows.map(function (p) {
        return {code:p.code, name:p.label.name, quantity:p.quantity, target:p.label.target,
          edition:p.label.edition, quiet_modules:p.label.quiet_modules, error_correction:p.label.error_correction};
      })}, null, 2);
    return zip(files);
  }
  function save(blob, name, env) {
    env = env || root;
    var url = env.URL.createObjectURL(blob), a = env.document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener'; env.document.body.appendChild(a); a.click(); a.remove();
    env.setTimeout(function () { env.URL.revokeObjectURL(url); }, 1000);
  }
  function sheet(rows, layout) {
    if (!rows.length || rows.reduce(function (n, p) { return n + (quantity(p.quantity) || 1001); }, 0) > 1000) throw new Error('invalid_quantity');
    var labels = [];
    rows.forEach(function (p) {
      if (!usable(p) || !quantity(p.quantity)) throw new Error('invalid_label');
      for (var i = 0; i < p.quantity; i++) labels.push('<article' + (p.source === 'component' ? ' class="part"' : '') + '><img alt="" src="' + svgURL(p.label.svg) + '"><b>' +
        esc(shownName(p)) + '</b><small>' + esc(shownCode(p)) + '</small></article>');
    });
    var roll = layout === 'roll';
    return '<!doctype html><html><head><meta charset="utf-8"><title></title><style>@page{size:' +
      (roll ? '60mm 50mm;margin:0' : 'A4;margin:10mm') + '}*{box-sizing:border-box}body{margin:0;font:10pt Arial;color:#000;background:#fff}' +
      'main{display:grid;grid-template-columns:' + (roll ? '60mm' : 'repeat(3,60mm)') + ';gap:' + (roll ? '0' : '2mm') +
      '}article{width:60mm;height:50mm;break-inside:avoid;display:flex;flex-direction:column;align-items:center;padding:2mm;' +
      (roll ? 'break-after:page;' : '') + '}img{width:36mm;height:36mm;display:block}b,small{max-width:56mm;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:8pt;line-height:4mm}' +
      '.part img{width:32mm;height:32mm}.part b,.part small{white-space:normal;overflow:visible;text-overflow:clip;line-height:3.6mm;text-align:center}' +
      '@media print{main{display:block}article{display:' + (roll ? 'flex' : 'inline-flex') + ';vertical-align:top;margin:' + (roll ? '0' : '0 2mm 2mm 0') + '}}</style></head><body><main>' + labels.join('') + '</main></body></html>';
  }
  var api = {esc:esc, quantity:quantity, usable:usable, shownCode:shownCode, part:part, shownName:shownName, svgURL:svgURL, csv:csv, zip:zip, supplier:supplier, save:save, sheet:sheet};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ADLabelFiles = api;
})(typeof window !== 'undefined' ? window : globalThis);
