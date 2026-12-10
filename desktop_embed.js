/* Modalità "incorporata" delle pagine del gestionale desktop.
   Quando una pagina è aperta dentro il cruscotto (visore nella stessa finestra), questo file:
   - nasconde i link "Torna al gestionale/dashboard" (c'è già la barra Indietro / Cruscotto in alto);
   - fa aprire i link alle altre pagine del gestionale nello stesso visore, in sequenza;
   - inoltra l'attività al timer di inattività del cruscotto e applica lo scudo privacy.
   Aperta da sola (in una scheda) la pagina si comporta come sempre. */
(function () {
    'use strict';
    let dentro = false;
    try { dentro = window.self !== window.top && !!window.parent.openPage; } catch (e) { dentro = false; }
    if (!dentro) return;
    const P = window.parent;
    document.documentElement.classList.add('embed');
    const st = document.createElement('style');
    st.textContent = 'html.embed a[href="index.html"], html.embed a[href="./index.html"], html.embed .btn-home, html.embed .torna-dashboard{display:none!important}' +
        'body.privacy-mask .dati-sensibili{filter:blur(6px)!important;user-select:none!important;opacity:.7}';
    (document.head || document.documentElement).appendChild(st);
    const locale = (href) => {
        try { const u = new URL(href, location.href); if (u.origin !== location.origin || !/\.html$/i.test(u.pathname)) return null; return { file: u.pathname.split('/').pop(), q: u.search + u.hash }; } catch (e) { return null; }
    };
    const vai = (href) => { const l = locale(href); if (!l) return false; if (l.file === 'index.html') { const so = new URLSearchParams(l.q.split('#')[0]).get('sel_ospite'); if (so && P.apriDiarioOspite) P.apriDiarioOspite(so); else P.goHome(); return true; } P.openPage(l.file + l.q); return true; };
    document.addEventListener('click', (e) => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey) return;
        const h = a.getAttribute('href');
        if (!h || h[0] === '#' || /^(javascript|mailto|tel|blob|data):/i.test(h)) return;
        if (vai(h)) e.preventDefault();
    }, true);
    const wo = window.open;
    window.open = function (url) { if (url && locale(url) && vai(url)) return null; return wo.apply(window, arguments); };
    /* location.replace('index.html') usato da proteggi(): fuori sessione si torna al cruscotto, non si carica il login nel visore */
    const attivita = () => { try { (P.resetTimerInattivita || P.resetTimerInattivitaTablet || function () {})(); } catch (e) {} };
    ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart'].forEach(ev => document.addEventListener(ev, attivita, true));
    const sync = () => { try { document.body && document.body.classList.toggle('privacy-mask', P.document.body.classList.contains('privacy-mask')); } catch (e) {} };
    try { new MutationObserver(sync).observe(P.document.body, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
    document.addEventListener('DOMContentLoaded', sync);
})();
