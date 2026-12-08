/* NVS-TURNI-XLSX: lettura e scrittura di file Excel (.xlsx) senza librerie esterne.
   Lettura: apre lo zip, legge le stringhe condivise e le celle del foglio (usa i valori gia' calcolati da Excel).
   Scrittura: crea un .xlsx semplice (testo, numeri, colori di sfondo, grassetto, bordi, colonne, celle unite). */
(function (W) {
  'use strict';
  var X = {};
  var TD = new TextDecoder('utf-8'), TE = new TextEncoder();

  /* ---------- zip: lettura ---------- */
  var u16 = function (b, o) { return b[o] | (b[o + 1] << 8); };
  var u32 = function (b, o) { return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0; };
  async function inflate(u8) {
    var ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter(); w.write(u8); w.close();
    return new Uint8Array(await new Response(ds.readable).arrayBuffer());
  }
  async function leggiZip(buf) {
    var b = buf instanceof Uint8Array ? buf : new Uint8Array(buf), fine = -1;
    for (var i = b.length - 22; i >= Math.max(0, b.length - 66000); i--) if (u32(b, i) === 0x06054b50) { fine = i; break; }
    if (fine < 0) throw new Error('Il file non è un Excel (.xlsx) valido.');
    var n = u16(b, fine + 10), off = u32(b, fine + 16), files = {};
    for (var k = 0; k < n; k++) {
      if (u32(b, off) !== 0x02014b50) throw new Error('File Excel danneggiato.');
      var met = u16(b, off + 10), csz = u32(b, off + 20), nl = u16(b, off + 28), el = u16(b, off + 30), cl = u16(b, off + 32), lo = u32(b, off + 42);
      var nome = TD.decode(b.subarray(off + 46, off + 46 + nl));
      files[nome] = { met: met, csz: csz, lo: lo };
      off += 46 + nl + el + cl;
    }
    return {
      nomi: Object.keys(files),
      leggi: async function (nome) {
        var f = files[nome]; if (!f) return null;
        var o = f.lo; if (u32(b, o) !== 0x04034b50) throw new Error('File Excel danneggiato.');
        var dati = b.subarray(o + 30 + u16(b, o + 26) + u16(b, o + 28), o + 30 + u16(b, o + 26) + u16(b, o + 28) + f.csz);
        return TD.decode(f.met === 0 ? dati : await inflate(dati));
      }
    };
  }
  var dec = function (s) { return String(s).replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, function (m, e) { if (e === 'amp') return '&'; if (e === 'lt') return '<'; if (e === 'gt') return '>'; if (e === 'quot') return '"'; if (e === 'apos') return "'"; return String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)); }); };
  var testoSi = function (xml) { var out = '', re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g, m; xml = xml.replace(/<rPh[\s\S]*?<\/rPh>/g, ''); while ((m = re.exec(xml))) out += m[1]; return dec(out); };
  var colNum = function (s) { var n = 0; for (var i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64); return n; };

  /* legge il foglio scelto (per nome; altrimenti il primo che contiene «turni», altrimenti il primo). Restituisce { fogli:[nomi], nome, get(riga, colonna) } */
  X.leggi = async function (buf, nomeFoglio) {
    var z = await leggiZip(buf);
    var wb = await z.leggi('xl/workbook.xml'); if (!wb) throw new Error('Il file non è un Excel (.xlsx) valido.');
    var rels = await z.leggi('xl/_rels/workbook.xml.rels') || '', mappa = {};
    (rels.match(/<Relationship\b[^>]*>/g) || []).forEach(function (r) { var id = /\bId="([^"]*)"/.exec(r), t = /\bTarget="([^"]*)"/.exec(r); if (id && t) mappa[id[1]] = t[1]; });
    var fogli = [];
    (wb.match(/<sheet\b[^>]*>/g) || []).forEach(function (s) { var nm = /\bname="([^"]*)"/.exec(s), id = /\br:id="([^"]*)"/.exec(s) || /\bid="([^"]*)"/.exec(s); if (nm && id && mappa[id[1]]) fogli.push({ nome: dec(nm[1]), file: mappa[id[1]].replace(/^\/?(xl\/)?/, 'xl/') }); });
    if (!fogli.length) throw new Error('Il file Excel non contiene fogli.');
    var sc = fogli.filter(function (f) { return nomeFoglio ? f.nome === nomeFoglio : /turni/i.test(f.nome); })[0] || fogli[0];
    var ss = await z.leggi('xl/sharedStrings.xml'), stringhe = [];
    if (ss) (ss.match(/<si\b[\s\S]*?<\/si>/g) || []).forEach(function (si) { stringhe.push(testoSi(si)); });
    var xml = await z.leggi(sc.file); if (!xml) throw new Error('Foglio non leggibile.');
    var celle = {}, re = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, m;
    while ((m = re.exec(xml))) {
      var at = m[1], inner = m[2] || '', rf = /\br="([A-Z]+)(\d+)"/.exec(at); if (!rf) continue;
      var t = (/\bt="([^"]*)"/.exec(at) || [])[1] || 'n', v = null, vm = /<v>([\s\S]*?)<\/v>/.exec(inner);
      if (t === 's') v = vm ? (stringhe[+vm[1]] !== undefined ? stringhe[+vm[1]] : null) : null;
      else if (t === 'inlineStr') { var is = /<is>([\s\S]*?)<\/is>/.exec(inner); v = is ? testoSi(is[1]) : null; }
      else if (t === 'str') v = vm ? dec(vm[1]) : null;
      else if (t === 'b') v = vm ? vm[1] === '1' : null;
      else if (t === 'e') v = null;
      else v = vm && vm[1] !== '' ? Number(vm[1]) : null;
      if (v !== null && v !== '') celle[rf[2] + ':' + colNum(rf[1])] = v;
    }
    return { fogli: fogli.map(function (f) { return f.nome; }), nome: sc.nome, get: function (r, c) { var v = celle[r + ':' + c]; return v === undefined ? null : v; } };
  };

  /* ---------- zip: scrittura (senza compressione) ---------- */
  var CRC = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  var crc32 = function (u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function scriviZip(files) { /* files: [{nome, dati(Uint8Array)}] */
    var parti = [], centr = [], off = 0, w16 = function (v) { return [v & 255, (v >> 8) & 255]; }, w32 = function (v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; };
    files.forEach(function (f) {
      var nm = TE.encode(f.nome), crc = crc32(f.dati), sz = f.dati.length;
      var lh = [0x50, 0x4b, 3, 4].concat(w16(20), w16(0x0800), w16(0), w16(0), w16(0x21), w32(crc), w32(sz), w32(sz), w16(nm.length), w16(0));
      parti.push(new Uint8Array(lh), nm, f.dati);
      centr.push(new Uint8Array([0x50, 0x4b, 1, 2].concat(w16(20), w16(20), w16(0x0800), w16(0), w16(0), w16(0x21), w32(crc), w32(sz), w32(sz), w16(nm.length), w16(0), w16(0), w16(0), w16(0), w32(0), w32(off))), nm);
      off += lh.length + nm.length + sz;
    });
    var cs = 0; centr.forEach(function (p) { cs += p.length; });
    var fine = new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0].concat(w16(files.length), w16(files.length), w32(cs), w32(off), w16(0)));
    var tot = off + cs + fine.length, out = new Uint8Array(tot), p = 0;
    parti.concat(centr, [fine]).forEach(function (a) { out.set(a, p); p += a.length; });
    return out;
  }

  /* ---------- xlsx: scrittura ---------- */
  var esc = function (s) { return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var nomeCol = function (n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - m) / 26); } return s; };
  X.nomeCol = nomeCol;
  /* spec: { fogli:[{ nome, righe:[[cella,...],...], larghezze:[...], uniti:['A1:C1'], blocca:{righe:n, colonne:n}, orizzontale:true }], stili:[{bg:'#rrggbb', grassetto, centro, bordo, corsivo, testoGrigio, grande}] }
     cella = valore (testo/numero/null) oppure { v, s: indiceStile } */
  X.scrivi = function (spec) {
    var stili = spec.stili || [], fills = [], fillIdx = function (bg) { var k = fills.indexOf(bg); if (k < 0) { fills.push(bg); k = fills.length - 1; } return k + 2; };
    var xfs = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'];
    stili.forEach(function (s) {
      xfs.push('<xf numFmtId="0" fontId="' + (s.grassetto ? 1 : s.corsivo ? 2 : s.grande ? 3 : 0) + '" fillId="' + (s.bg ? fillIdx(s.bg) : 0) + '" borderId="' + (s.bordo ? 1 : 0) + '" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + (s.centro ? 'center' : 'left') + '" vertical="center"' + (s.vai ? ' wrapText="1"' : '') + '/></xf>');
    });
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="4"><font><sz val="10"/><name val="Calibri"/></font><font><b/><sz val="10"/><name val="Calibri"/></font><font><i/><sz val="9"/><color rgb="FF475569"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font></fonts>' +
      '<fills count="' + (2 + fills.length) + '"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' + fills.map(function (c) { return '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c.replace('#', '').toUpperCase() + '"/><bgColor indexed="64"/></patternFill></fill>'; }).join('') + '</fills>' +
      '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF94A3B8"/></left><right style="thin"><color rgb="FF94A3B8"/></right><top style="thin"><color rgb="FF94A3B8"/></top><bottom style="thin"><color rgb="FF94A3B8"/></bottom><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + xfs.length + '">' + xfs.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    var files = [], sheetXml = [];
    spec.fogli.forEach(function (f, i) {
      var rows = '', maxc = 1;
      f.righe.forEach(function (riga, ri) {
        var cs = '';
        riga.forEach(function (c, ci) {
          if (c === null || c === undefined || c === '') { return; }
          var o = typeof c === 'object' && c !== null && 'v' in c ? c : { v: c }, ref = nomeCol(ci + 1) + (ri + 1), st = o.s ? ' s="' + (o.s + 0) + '"' : '';
          if (ci + 1 > maxc) maxc = ci + 1;
          if (o.v === null || o.v === undefined || o.v === '') cs += '<c r="' + ref + '"' + st + '/>';
          else if (typeof o.v === 'number' && isFinite(o.v)) cs += '<c r="' + ref + '"' + st + '><v>' + o.v + '</v></c>';
          else cs += '<c r="' + ref + '"' + st + ' t="inlineStr"><is><t xml:space="preserve">' + esc(o.v) + '</t></is></c>';
        });
        rows += '<row r="' + (ri + 1) + '">' + cs + '</row>';
      });
      var cols = (f.larghezze || []).length ? '<cols>' + f.larghezze.map(function (w, k) { return '<col min="' + (k + 1) + '" max="' + (k + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols>' : '';
      var bl = f.blocca ? '<sheetViews><sheetView workbookViewId="0"><pane' + (f.blocca.colonne ? ' xSplit="' + f.blocca.colonne + '"' : '') + (f.blocca.righe ? ' ySplit="' + f.blocca.righe + '"' : '') + ' topLeftCell="' + nomeCol(f.blocca.colonne + 1) + (f.blocca.righe + 1) + '" state="frozen"/></sheetView></sheetViews>' : '';
      var uniti = (f.uniti || []).length ? '<mergeCells count="' + f.uniti.length + '">' + f.uniti.map(function (u) { return '<mergeCell ref="' + u + '"/>'; }).join('') + '</mergeCells>' : '';
      files.push({ nome: 'xl/worksheets/sheet' + (i + 1) + '.xml', dati: TE.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>' + bl + cols + '<sheetData>' + rows + '</sheetData>' + uniti + '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="' + (f.orizzontale === false ? 'portrait' : 'landscape') + '" fitToWidth="1" fitToHeight="0"/></worksheet>') });
    });
    var n = spec.fogli.length, ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
    for (var k = 1; k <= n; k++) ct += '<Override PartName="/xl/worksheets/sheet' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
    ct += '</Types>';
    var wbx = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + spec.fogli.map(function (f, i) { return '<sheet name="' + esc(String(f.nome).replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>';
    var wrel = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + spec.fogli.map(function (f, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId' + (n + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
    var root = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    var tutti = [{ nome: '[Content_Types].xml', dati: TE.encode(ct) }, { nome: '_rels/.rels', dati: TE.encode(root) }, { nome: 'xl/workbook.xml', dati: TE.encode(wbx) }, { nome: 'xl/_rels/workbook.xml.rels', dati: TE.encode(wrel) }, { nome: 'xl/styles.xml', dati: TE.encode(styles) }].concat(files);
    return scriviZip(tutti);
  };

  W.NVSTurniXlsx = X;
  if (typeof module !== 'undefined' && module.exports) module.exports = X;
})(typeof window !== 'undefined' ? window : globalThis);
