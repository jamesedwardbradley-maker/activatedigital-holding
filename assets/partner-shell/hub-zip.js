 
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.HubZip = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var CAP = 200 * 1024 * 1024;
  var TOO_BIG = 'These files come to more than 200 MB together, so they cannot be zipped in one download. Please download them one at a time below.';

  function TooBig(total) { this.name = 'TooBig'; this.message = TOO_BIG; this.total = total; }
  TooBig.prototype = Object.create(Error.prototype);

  function files(m) {
    var seen = {}, out = [];
    var bundle = m && m.bundle && m.bundle.file;
    var take = function (f) {
      if (!f || !f.file || f.file === bundle || seen[f.file]) return;
      seen[f.file] = true; out.push(f.file);
    };
    (m.reports || []).forEach(function (r) { take(r.pdf); take(r.docx); });
    (m.articles || []).forEach(function (a) { if (a.listed !== false) take(a.pdf); });
    (m.files || []).forEach(take);
    return out;
  }

  function collect(fetchFn, base, names, cap) {
    cap = cap || CAP;
    
    return Promise.all(names.map(function (n) {
      return fetchFn(base + n, {method: 'HEAD', cache: 'no-store'}).then(function (r) {
        if (!r.ok) throw new Error('missing ' + n);
        return Number(r.headers.get('Content-Length')) || 0;
      });
    })).then(function (sizes) {
      var total = sizes.reduce(function (a, b) { return a + b; }, 0);
      if (total > cap) throw new TooBig(total);
      var read = 0, entries = [];
      return names.reduce(function (p, n) {
        return p.then(function () {
          return fetchFn(base + n, {cache: 'no-store'}).then(function (r) {
            if (!r.ok) throw new Error('missing ' + n);
            return r.arrayBuffer();
          }).then(function (buf) {
            read += buf.byteLength;
            if (read > cap) throw new TooBig(read);  
            entries.push({name: n, bytes: new Uint8Array(buf)});
          });
        });
      }, Promise.resolve()).then(function () { return {entries: entries, total: read}; });
    });
  }

  var TABLE = (function () {
    var t = new Uint32Array(256);
    for (var i = 0; i < 256; i++) { var c = i; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; }
    return t;
  })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = TABLE[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function utf8(s) { return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s) : Buffer.from(s, 'utf8'); }

  function zip(entries) {
    var parts = [], central = [], offset = 0;
    var u16 = function (v) { return [v & 0xFF, (v >>> 8) & 0xFF]; };
    var u32 = function (v) { return [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF, (v >>> 24) & 0xFF]; };
    var TIME = 0, DATE = (2026 - 1980) << 9 | 1 << 5 | 1;  
    entries.forEach(function (e) {
      var name = utf8(e.name), crc = crc32(e.bytes), n = e.bytes.length;
      var head = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(TIME), u16(DATE), u32(crc), u32(n), u32(n), u16(name.length), u16(0));
      parts.push(new Uint8Array(head), name, e.bytes);
      central.push(new Uint8Array([].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(TIME), u16(DATE), u32(crc), u32(n), u32(n),
        u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset))), name);
      offset += head.length + name.length + n;
    });
    var size = central.reduce(function (a, b) { return a + b.length; }, 0);
    var end = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(entries.length), u16(entries.length), u32(size), u32(offset), u16(0)));
    var all = parts.concat(central, [end]), len = all.reduce(function (a, b) { return a + b.length; }, 0);
    var out = new Uint8Array(len), at = 0;
    all.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  }

  return {CAP: CAP, TOO_BIG: TOO_BIG, TooBig: TooBig, files: files, collect: collect, zip: zip, crc32: crc32};
});
