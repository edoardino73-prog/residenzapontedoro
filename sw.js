/* Service worker - Gestionale Ponte D'Oro (PWA)
   Strategia (08/12/2026, per la velocità): i file dell'app (pagine, script, icone) si aprono subito dalla cache della
   VERSIONE corrente; la rete si usa solo la prima volta. I dati (Firebase, Google) non vengono mai messi in cache:
   arrivano sempre dal server.
   VERSIONE cambia a ogni pubblicazione: la aggiorna da sola l'automazione GitHub (.github/workflows/pubblica.yml).
   Se si pubblica a mano, va cambiata a mano (data e ora), altrimenti gli utenti continuano a vedere i file vecchi.
   Con la VERSIONE nuova compare il pulsante «Nuova versione»; alla riapertura dell'app la cache vecchia viene cancellata. */
const VERSIONE = 'pd-v' + '202612282338';
const PROPRI = (u) => u.origin === self.location.origin;
/* File da tenere pronti nel dispositivo anche senza rete (11/12/2026): si scaricano tutti appena arriva la versione nuova */
const FILE_APP = ["./icone3d_menu.js", "./icone3d_menu.webp", "./alloggiati_core.js", "./alloggiati_web.html", "./anagrafica_ospiti.html", "./animazione_core.js", "./archivio_storico.html", "./auth_gate.js", "./cartella_clinica.html", "./cie_import.js", "./colore_ospiti.js", "./compleanni_core.js", "./comuni_alloggiati.js", "./condizioni_ingresso.html", "./configura_timbratrice.html", "./conformita_rr16.html", "./db_nodi.js", "./desktop_embed.js", "./documenti_ospite.js", "./elenco_ospiti.html", "./fascicoli_registrati.html", "./fascicolo_bina_pai.html", "./fatture_core.js", "./firebase_compat.js", "./firme_core.js", "./foto_documenti.js", "./galleria_core.js", "./glicemia.html", "./guardaroba_core.js", "./haccp_sicurezza_dash.html", "./icone/apple-touch-icon.png", "./icone/icona-192-maskable.png", "./icone/icona-192.png", "./icone/icona-512-maskable.png", "./icone/icona-512.png", "./icone/timbratrice-192-maskable.png", "./icone/timbratrice-192.png", "./icone/timbratrice-512-maskable.png", "./icone/timbratrice-512.png", "./index.html", "./lettera_dimissioni.html", "./lib/LICENZE.txt", "./lib/chart-4.4.1.umd.min.js", "./lib/jszip-3.10.1.min.js", "./lib/qrcodejs-1.0.0.min.js", "./logo_pat.js", "./manifest.webmanifest", "./offline_core.js", "./oss_alert_core.js", "./parametri_vitali.html", "./pin_ui.js", "./portale.html", "./portale_core.js", "./portale_familiari.html", "./posti_letto.html", "./presidi.html", "./presidi_core.js", "./privacy_c1.js", "./privacy_c2.js", "./privacy_c3.js", "./privacy_core.js", "./privacy_manuale.html", "./pwa.js", "./qualita_survey.html", "./registri_oss.html", "./registro_privacy_audit.html", "./rette.html", "./scadenzario.html", "./scadenze_core.js", "./tema_stagionale.js", "./terapia_farmacologica.html", "./terapia_import_scheda.js", "./timbratrice.html", "./timbratrice.webmanifest", "./timbrature.html", "./timbrature_core.js", "./turni.html", "./turni_core.js", "./turni_rtdb.js", "./turni_xlsx.js", "./vaccinazioni.html", "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js", "https://www.gstatic.com/firebasejs/8.10.1/firebase-auth.js", "https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js", "https://www.gstatic.com/firebasejs/8.10.1/firebase-firestore.js", "https://www.gstatic.com/firebasejs/8.10.1/firebase-storage.js"];
self.addEventListener('install', e => {
    /* la nuova versione aspetta (si attiva dal pulsante «Nuova versione» o alla riapertura dell'app), ma intanto scarica
       TUTTE le pagine: così il gestionale si apre anche senza rete, comprese le pagine mai aperte prima */
    e.waitUntil(caches.open(VERSIONE).then(c => Promise.all(FILE_APP.map(f => {
        const esterno = /^https:/.test(f);
        return fetch(new Request(f, esterno ? { mode: 'no-cors' } : { cache: 'reload' })).then(pulisci).then(r => { if (r && (r.ok || r.type === 'opaque')) return c.put(f, r); }).catch(() => { });
    }))).then(() => self.skipWaiting()));
});
/* 11/12/2026 (correzione): Cloudflare risponde a «pagina.html» con un rinvio a «pagina». Una risposta «rinviata» messa in
   cache NON si può usare per aprire una pagina (il browser dà ERR_FAILED): la si ricopia come risposta normale. */
function pulisci(r) {
    if (!r || !r.redirected) return r;
    return r.blob().then(b => new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers }));
}
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSIONE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
    const req = e.request; if (req.method !== 'GET') return;
    const u = new URL(req.url);
    if (!PROPRI(u) && !/gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(u.href)) return;  // Firebase dati, Google, API: sempre rete
    /* Librerie con versione nel nome (Firebase 8.10.1, lib/…-x.y.z): non cambiano mai, si prendono subito dalla cache */
    const IMMUTABILI = /gstatic\.com\/firebasejs\/\d|cdnjs\.cloudflare\.com\/ajax\/libs\/[^/]+\/\d|cdn\.jsdelivr\.net\/.+@\d|\/lib\/[^/]+-\d+\.\d+/.test(u.href);
    if (IMMUTABILI) {
        e.respondWith(caches.match(req).then(c => c || fetch(req).then(r => { if (r && r.ok) { const k = r.clone(); caches.open(VERSIONE).then(x => x.put(req, k)).catch(() => {}); } return r; })));
        return;
    }
    const daRete = () => fetch(req).then(r => {
        if (r && r.ok && (PROPRI(u) || r.type === 'basic' || r.type === 'cors')) { const c = r.clone(); caches.open(VERSIONE).then(x => x.put(req, c)).catch(() => {}); }
        return r;
    });
    /* File dell'app: prima la cache di questa versione (apertura immediata), poi la rete */
    const riserva = () => caches.match(req).then(r => r || caches.match(req, { ignoreSearch: true })).then(r => r || (req.mode === 'navigate' ? caches.match(/timbratrice\.html$/.test(u.pathname) ? './timbratrice.html' : './index.html', { ignoreSearch: true }) : undefined));
    /* File dell'app: prima la cache di questa versione (apertura immediata), poi la rete; senza rete la copia salvata */
    if (PROPRI(u)) { e.respondWith(caches.open(VERSIONE).then(x => x.match(req)).catch(() => null).then(pulisci).then(c => c || daRete().catch(() => riserva().then(pulisci)))); return; }
    e.respondWith(daRete().catch(() => riserva().then(pulisci)));
});
self.addEventListener('message', e => { if (e.data === 'AGGIORNA') self.skipWaiting(); });
