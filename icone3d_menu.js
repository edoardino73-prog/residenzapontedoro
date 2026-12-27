/* Icone 3D nel menu laterale (stesso stile di Villa Silvana).
   icone3d_menu.webp: 8 icone per riga, 5 righe, nell'ordine di ORD.
   Le voci senza icona tengono la loro emoji. */
(function () {
  var ORD = 'dashboard presenze scadenzario turni timbrature elenco-ospiti anagrafica fascicoli condizioni posti alloggiati portale archivio bina-pai terapia-ext parametri glicemia presidi vaccinazioni diario infortuni consegne registri-oss guardaroba attivita cucina-diete trasporti rette qualita conformita haccp privacy audit sistema'.split(' ');
  var st = document.createElement('style');
  st.textContent = '.nav-btn .i3d{flex:none;display:inline-block;width:26px;height:26px;margin:-4px 0;background:url(icone3d_menu.webp) 0 0/800% 500% no-repeat}.nav-btn .e3d{flex:none;display:inline-block;width:26px;margin:-4px 0;text-align:center;font-size:18px;line-height:26px}';
  document.head.appendChild(st);
  function applica() {
    var bt = document.querySelectorAll('.nav-btn[id^="nav-"]');
    for (var k = 0; k < bt.length; k++) {
      var b = bt[k], i = ORD.indexOf(b.id.slice(4));
      if (b.querySelector('.i3d,.e3d')) continue;
      var t = b.firstChild;
      if (!t || t.nodeType !== 3) continue;
      var s = t.nodeValue.replace(/^\s+/, ''), sp = s.indexOf(' ');
      if (sp < 1 || sp > 4) continue; /* il testo non comincia con un'emoji */
      t.nodeValue = s.slice(sp + 1);
      var ic = document.createElement('span');
      if (i < 0) { ic.className = 'e3d'; ic.textContent = s.slice(0, sp); ic.setAttribute('aria-hidden', 'true'); b.insertBefore(ic, t); continue; }
      ic.className = 'i3d';
      ic.setAttribute('aria-hidden', 'true');
      ic.style.backgroundPosition = ((i % 8) * 100 / 7) + '% ' + (Math.floor(i / 8) * 25) + '%';
      b.insertBefore(ic, t);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applica); else applica();
  window.addEventListener('load', applica);
})();
