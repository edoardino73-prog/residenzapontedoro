/* ============================================================================
   PrivacyCore – logica condivisa del Manuale Privacy (nessuna dipendenza da Firebase)
   Usato da: privacy_manuale.html, index.html (avvisi dashboard), generazione PDF.
   ============================================================================ */
(function () {
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arr = (x) => !x ? [] : (Array.isArray(x) ? x.filter(v => v != null) : Object.keys(x).map(k => x[k]).filter(v => v != null));
  const isoOggi = (d) => (d || new Date()).toISOString().slice(0, 10);
  const itData = (iso) => { if (!iso) return ''; const s = String(iso).slice(0, 10).split('-'); return s.length === 3 ? `${s[2]}/${s[1]}/${s[0]}` : String(iso); };
  const aggiungiGiorni = (iso, n) => { const d = new Date(String(iso).slice(0, 10) + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const aggiungiMesi = (iso, n) => { const d = new Date(String(iso).slice(0, 10) + 'T12:00:00'); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10); };
  const giorniTra = (a, b) => Math.floor((new Date(String(b).slice(0, 10) + 'T12:00:00') - new Date(String(a).slice(0, 10) + 'T12:00:00')) / 86400000);

  /* ---------- Valori predefiniti (precompilati dai documenti già presenti nel gestionale) ---------- */
  const DEFAULT_CFG = {
    titolare_nome: 'PAT S.r.l.s.',
    titolare_cf: '01632840557',
    titolare_sede: 'Via Sardegna 10, 05100 Terni (TR)',
    titolare_pec: 'pat-srls@pec.it',
    titolare_email: 'residenzapontedoro@gmail.com',
    titolare_tel: '351 5685157',
    legale_rappresentante: '',
    struttura: 'Residenza Servita per Anziani «Ponte D\'Oro»',
    posti: '14',
    referente_nome: 'Chirica Cornelia Iuliana',
    referente_ruolo: 'referente interno privacy',
    referente_contatti: 'tel. 351 5685157 – residenzapontedoro@gmail.com',
    dpo_stato: 'non_designato',           // non_designato | designato
    dpo_nome: '', dpo_contatti: '',
    dpo_decisione: 'da_assumere',         // da_assumere | designare | non_designare
    adm_sistema: '',
    reload_nome: 'Reload S.p.A.',
    reload_sede: 'Roma – indirizzo da confermare con visura (fonti pubbliche: via di Affogalasino 105, 00148 Roma)',
    reload_cf: '',
    reload_rapp: 'Fabrizio Musumeci, Amministratore Unico',
    reload_pec: '',
    reload_oggetto: 'appalto di servizi di assistenza alla persona con personale messo a disposizione presso la Residenza (da precisare in base al contratto)',
    reload_contratto_data: '',
    reload_verificato: false,
    reload_verificato_il: '',
    backup_note: '',
    trasferimenti_frase: 'Il database principale è localizzato nello Spazio Economico Europeo (Belgio). L\'eventuale accesso da Paesi terzi per assistenza tecnica dei fornitori avviene con le garanzie degli artt. 44 e seguenti GDPR (clausole contrattuali standard o decisione di adeguatezza).',
    ret_cartella: '10 anni',
    ret_contabile: '10 anni',
    clausola_manleva: 'Eventuali clausole di manleva e di limitazione di responsabilità sono regolate nel Contratto.',
    versione: '1.0',
    data_redazione: '',
    revisione_prossima: ''
  };

  const DPO_DECISIONI = {
    da_assumere: 'da assumere – v. raccomandazione dell\'Allegato K',
    designare: 'il Titolare designa un DPO esterno e ne comunica i dati al Garante',
    non_designare: 'il Titolare non designa il DPO, sulla base della valutazione documentata nell\'Allegato K, da riesaminare ogni anno'
  };

  function cfgCompleta(cfg) {
    const c = Object.assign({}, DEFAULT_CFG, cfg || {});
    if (!c.data_redazione) c.data_redazione = isoOggi();
    if (!c.revisione_prossima) c.revisione_prossima = aggiungiMesi(c.data_redazione, 12);
    return c;
  }

  /* ---------- Variabili per la sostituzione dei segnaposto {{nome}} ---------- */
  function variabili(cfg) {
    const c = cfgCompleta(cfg);
    const v = Object.assign({}, c);
    v.data_redazione = itData(c.data_redazione);
    v.revisione_prossima = itData(c.revisione_prossima);
    v.reload_contratto_data = c.reload_contratto_data ? itData(c.reload_contratto_data) : '';
    v.dpo_riga = (c.dpo_stato === 'designato' && c.dpo_nome) ? `${c.dpo_nome}${c.dpo_contatti ? ' (' + c.dpo_contatti + ')' : ''}` : 'non designato (valutazione nell\'Allegato K)';
    v.dpo_decisione = DPO_DECISIONI[c.dpo_decisione] || DPO_DECISIONI.da_assumere;
    v.adm_sistema = c.adm_sistema || 'da designare con l\'Allegato Q';
    v.backup_frase = c.backup_note ? ('Modalità adottate: ' + c.backup_note) : 'Frequenza, luogo e responsabile del backup: da definire (Allegato O, n. 8).';
    return v;
  }
  const CAMPI_DA_VERIFICARE = ['reload_sede', 'reload_cf', 'reload_rapp'];

  function interpola(html, cfg, opz) {
    opz = opz || {};
    const c = cfgCompleta(cfg);
    const v = variabili(cfg);
    return String(html).replace(/\{\{(\w+)\}\}/g, (m, k) => {
      let val = v[k];
      if (val === undefined || val === null || val === '' || val === false) {
        return `<span class="mancante" title="Da compilare in Configurazione">[${esc(k.replace(/_/g, ' '))}]</span>`;
      }
      const dv = !c.reload_verificato && CAMPI_DA_VERIFICARE.indexOf(k) >= 0 ? ' dv' : '';
      return dv ? `<span class="${dv.trim()}">${esc(val)}</span>` : esc(val);
    });
  }

  /* ---------- CSS dei documenti ---------- */
  const CSS_DOC = `
  .doc{font-family:'Georgia','Times New Roman',serif;color:#111;line-height:1.5;font-size:11pt}
  .doc h2{font-size:15pt;margin:0 0 8px;color:#0f4c4a;border-bottom:2px solid #0f766e;padding-bottom:4px}
  .doc h4{font-size:11.5pt;margin:14px 0 5px;color:#0f4c4a}
  .doc p,.doc li{text-align:justify;margin:5px 0}
  .doc ul,.doc ol{padding-left:22px;margin:5px 0}
  .doc .center{text-align:center}
  .doc table.t{width:100%;border-collapse:collapse;margin:8px 0;font-size:10pt;font-family:'Segoe UI',Arial,sans-serif}
  .doc table.t th{background:#e6f2f1;border:1px solid #475569;padding:5px 7px;text-align:left;vertical-align:top}
  .doc table.t td{border:1px solid #64748b;padding:5px 7px;vertical-align:top}
  .doc table.t.small{font-size:8.6pt}
  .doc table.t.small th,.doc table.t.small td{padding:3px 5px}
  .doc .avviso{background:#fff7e0;border:1px solid #d97706;border-left:5px solid #d97706;padding:8px 11px;margin:10px 0;font-family:'Segoe UI',Arial,sans-serif;font-size:9.5pt;break-inside:avoid}
  .doc .nota{font-size:9pt;color:#475569;font-family:'Segoe UI',Arial,sans-serif}
  .doc .box{border:1.5px solid #334155;padding:10px 14px;margin:12px 0;break-inside:avoid}
  .doc .campo{display:inline-block;min-width:120px;border-bottom:1px solid #111;padding:0 3px;color:#475569}
  .doc .firme{display:flex;gap:40px;margin-top:26px;justify-content:space-between;break-inside:avoid}
  .doc .firme>div{flex:1;text-align:center;font-size:10pt}
  .doc .linea{border-bottom:1px solid #111;height:30px;margin-bottom:4px}
  .doc .mancante{background:#fde047;padding:0 3px;border-radius:2px;font-family:'Segoe UI',Arial,sans-serif;font-size:.85em}
  .doc .dv{border-bottom:1px dotted #b45309}.doc .dv::after{content:" †";color:#b45309}
  .doc code{font-family:Consolas,monospace;font-size:.88em;background:#f1f5f9;padding:0 3px}
  .doc .cop{min-height:230mm;display:flex;flex-direction:column;justify-content:center;text-align:center}
  .doc .cop h1{font-size:26pt;margin:10px 0;color:#0f4c4a}
  .doc .sez-doc{break-before:page}
  .doc .toc{text-align:left;max-width:560px;margin:20px auto;font-family:'Segoe UI',Arial,sans-serif;font-size:10pt}
  .doc .toc div{padding:2px 0;border-bottom:1px dotted #94a3b8}
  @media print{.doc .mancante{background:none;border-bottom:1px solid #000;color:#000;min-width:90px;display:inline-block}.doc .avviso{background:#fff;}}
  `;

  /* ---------- Costruzione documenti ---------- */
  const PD = () => window.PrivacyDoc || { manuale: [], allegati: [] };
  function titolo(t, cfg) { return interpola(t, cfg); }

  function capitoloHtml(id, cfg) {
    const s = PD().manuale.find(x => x.id === id); if (!s) return '';
    return `<h2>${titolo(s.titolo, cfg)}</h2>${interpola(s.html, cfg)}`;
  }
  function allegatoHtml(id, cfg) {
    const s = PD().allegati.find(x => x.id === id); if (!s) return '';
    return `<h2>${titolo(s.titolo, cfg)}</h2>${interpola(s.html, cfg)}`;
  }
  function copertina(cfg, sottotitolo) {
    const v = variabili(cfg); const c = cfgCompleta(cfg);
    const toc = PD().manuale.map(s => `<div>${titolo(s.titolo, cfg)}</div>`).join('') +
      PD().allegati.map(s => `<div>${titolo(s.titolo, cfg)}</div>`).join('');
    return `<div class="cop">
      <div style="font-size:12pt;letter-spacing:2px;text-transform:uppercase;color:#475569">${esc(v.titolare_nome)}</div>
      <h1>MANUALE DI GESTIONE<br>DELLA PROTEZIONE DEI DATI PERSONALI</h1>
      <div style="font-size:14pt">${esc(v.struttura)}</div>
      <div style="font-size:11pt;color:#475569;margin-top:6px">${esc(sottotitolo || 'Manuale, procedure e allegati – Reg. UE 2016/679 e D.Lgs. 196/2003')}</div>
      <table class="t" style="max-width:480px;margin:28px auto"><tbody>
        <tr><td><b>Titolare</b></td><td>${esc(v.titolare_nome)} – C.F./P.IVA ${esc(v.titolare_cf)}<br>${esc(v.titolare_sede)}</td></tr>
        <tr><td><b>Referente privacy</b></td><td>${esc(v.referente_nome)}</td></tr>
        <tr><td><b>DPO</b></td><td>${esc(v.dpo_riga)}</td></tr>
        <tr><td><b>Versione</b></td><td>${esc(v.versione)} del ${esc(v.data_redazione)}</td></tr>
        <tr><td><b>Prossima revisione</b></td><td>${esc(v.revisione_prossima)}</td></tr>
      </tbody></table>
      <div class="firme" style="max-width:480px;margin:10px auto"><div><div class="linea"></div>Il Titolare (approvazione)</div><div><div class="linea"></div>Il referente privacy</div></div>
      ${c.reload_verificato ? '' : '<p class="nota" style="text-align:center">† Dato su {{reload}} ricavato da fonti pubbliche e <b>da verificare con visura camerale</b>.</p>'.replace('{{reload}}', esc(v.reload_nome))}
    </div>
    <div class="sez-doc"><h2>Indice</h2><div class="toc">${toc}</div></div>`;
  }
  function dossierHtml(cfg, parte) {
    parte = parte || 'tutto';
    let h = '<div class="doc">';
    if (parte === 'tutto' || parte === 'manuale') {
      h += copertina(cfg);
      h += PD().manuale.map(s => `<div class="sez-doc">${capitoloHtml(s.id, cfg)}</div>`).join('');
    }
    if (parte === 'tutto' || parte === 'allegati') {
      if (parte === 'allegati') h += copertina(cfg, 'Allegati A–S');
      h += PD().allegati.map(s => `<div class="sez-doc">${allegatoHtml(s.id, cfg)}</div>`).join('');
    }
    return h + '</div>';
  }

  /* ---------- Stato di conformità ---------- */
  function attivo(op) { return !(op.attivo === false || op.attivo === 'false'); }
  function nomeOp(o) { return `${o.nome || ''} ${o.cognome || ''}`.trim() || ('Operatore ' + (o.id || '')); }
  function chiaveNome(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }

  /* d: {ospiti, operatori, nomine} ; reg: {violazioni, richieste, formazione, fornitori, verifiche, versioni}; cfg */
  function calcolaConformita(d, cfg, reg, oggiIso) {
    d = d || {}; reg = reg || {};
    const oggi = oggiIso || isoOggi();
    const c = cfgCompleta(cfg);
    const out = [];
    const add = (id, area, titolo, stato, dettaglio, tab, voci) => out.push({ id, area, titolo, stato, dettaglio, tab: tab || 'stato', voci: voci || [] });

    const operatori = arr(d.operatori).filter(attivo);
    const nomine = arr(d.nomine);
    const chiaviNominati = new Set(nomine.map(n => chiaveNome(n.nominativo)));
    const senzaNomina = operatori.filter(o => !(o.atto_nomina_sottoscritto === true || o.atto_nomina_sottoscritto === 'true') && !chiaviNominati.has(chiaveNome(nomeOp(o))));
    const reloadSenza = senzaNomina.filter(o => o.inquadramento === 'RELOAD_SPA');
    const scaduti = operatori.filter(o => o.scadenza && String(o.scadenza).slice(0, 10) < oggi);

    // 1 Configurazione
    const mancanti = ['titolare_nome', 'titolare_cf', 'titolare_sede', 'titolare_pec', 'legale_rappresentante', 'referente_nome'].filter(k => !String(c[k] || '').trim());
    add('cfg', 'Documento', 'Dati del Titolare e del referente completi', mancanti.length ? 'ko' : 'ok',
      mancanti.length ? `Mancano: ${mancanti.map(k => k.replace(/_/g, ' ')).join(', ')}` : 'Compilati', 'config');

    // 2 Reload dati verificati
    add('reload_dati', 'Appalto Reload', 'Dati societari di Reload verificati con visura camerale', c.reload_verificato ? 'ok' : 'warn',
      c.reload_verificato ? `Verificati il ${itData(c.reload_verificato_il)}` : 'Sede, P.IVA e qualifica dell\'amministratore derivano da fonti pubbliche non ufficiali', 'config');

    // 3 Atto art.28
    const forn = arr(reg.fornitori);
    const fReload = forn.find(f => /reload/i.test(f.nome || ''));
    const f28 = fReload && /firmato|sottoscritto/i.test(fReload.dpa_stato || '');
    add('reload_28', 'Appalto Reload', 'Atto di nomina art. 28 con Reload firmato', f28 ? 'ok' : 'ko',
      f28 ? `Firmato${fReload.dpa_data ? ' il ' + itData(fReload.dpa_data) : ''}` : (fReload ? 'Registrato ma non firmato' : 'Reload non presente nel registro fornitori'), 'fornitori');

    // 4 Nomine operatori
    add('nomine', 'Personale', 'Tutti gli operatori attivi hanno l\'atto di nomina firmato', senzaNomina.length ? 'ko' : 'ok',
      senzaNomina.length ? `${senzaNomina.length} operatori senza nomina (di cui ${reloadSenza.length} di Reload)` : `${operatori.length} operatori attivi, tutti nominati`, 'ext:registro_privacy_audit.html',
      senzaNomina.map(o => `${nomeOp(o)}${o.inquadramento === 'RELOAD_SPA' ? ' (Reload)' : ''}`));

    // 5 Incarichi scaduti
    add('scadenze', 'Personale', 'Nessun profilo attivo con incarico scaduto', scaduti.length ? 'ko' : 'ok',
      scaduti.length ? `${scaduti.length} profili con incarico scaduto ma ancora attivi` : 'Nessuno', 'ext:index.html', scaduti.map(o => `${nomeOp(o)} – scad. ${itData(o.scadenza)}`));

    // 6 Informativa ospiti
    const presenti = arr(d.ospiti).filter(o => !o.fine_servizio);
    const senzaInf = presenti.filter(o => { const p = o.privacy || {}; return !(p.informativa_consegnata_il || (p.sottoscrizione && p.sottoscrizione.firma_url)); });
    add('informativa', 'Ospiti', 'Informativa consegnata/firmata per tutti gli ospiti presenti', senzaInf.length ? 'ko' : 'ok',
      senzaInf.length ? `${senzaInf.length} ospiti su ${presenti.length} senza informativa registrata` : `${presenti.length} ospiti, tutti con informativa registrata`, 'ext:anagrafica_ospiti.html',
      senzaInf.map(o => o.nome || ('Ospite ' + o.id)));

    // 7 Violazioni
    const vio = arr(reg.violazioni);
    const aperte = vio.filter(v => v.stato !== 'chiusa');
    let urgenti = [];
    aperte.forEach(v => {
      const conosciuta = v.conosciuta_il || v.segnalata_il; if (!conosciuta) return;
      const ore = (Date.now() - new Date(conosciuta).getTime()) / 3600000;
      if (!v.rischio) { if (ore >= 48) urgenti.push({ v, ore, grave: ore >= 72 }); }
    });
    const vioStato = urgenti.some(u => u.grave) ? 'ko' : (urgenti.length || aperte.length ? 'warn' : 'ok');
    add('violazioni', 'Violazioni', 'Violazioni dei dati: gestite entro i termini (72 ore)', vioStato,
      urgenti.length ? `${urgenti.length} violazioni senza valutazione oltre 48 ore` : (aperte.length ? `${aperte.length} aperte, in gestione` : 'Nessuna aperta'), 'violazioni',
      aperte.map(v => `${itData(v.conosciuta_il || v.segnalata_il)} – ${String(v.descrizione || '').slice(0, 60)}`));

    // 8 Richieste interessati
    const ric = arr(reg.richieste).filter(r => r.stato !== 'chiusa');
    const ricScad = ric.filter(r => r.scadenza && String(r.scadenza).slice(0, 10) < oggi);
    const ricVicine = ric.filter(r => r.scadenza && giorniTra(oggi, r.scadenza) >= 0 && giorniTra(oggi, r.scadenza) <= 7);
    add('richieste', 'Interessati', 'Richieste degli interessati evase entro 1 mese', ricScad.length ? 'ko' : (ricVicine.length ? 'warn' : 'ok'),
      ricScad.length ? `${ricScad.length} richieste oltre il termine` : (ricVicine.length ? `${ricVicine.length} in scadenza entro 7 giorni` : (ric.length ? `${ric.length} aperte nei termini` : 'Nessuna aperta')), 'richieste',
      ricScad.concat(ricVicine).map(r => `${r.richiedente || '-'} – scad. ${itData(r.scadenza)}`));

    // 9 Formazione
    const form = arr(reg.formazione);
    const limite = aggiungiMesi(oggi, -12);
    const formati = new Set();
    form.filter(f => String(f.data || '').slice(0, 10) >= limite).forEach(f => arr(f.partecipanti).forEach(p => formati.add(String(p.id != null ? p.id : chiaveNome(p.nome)))));
    const nonFormati = operatori.filter(o => !formati.has(String(o.id)) && !formati.has(chiaveNome(nomeOp(o))));
    add('formazione', 'Personale', 'Formazione privacy svolta negli ultimi 12 mesi', operatori.length && nonFormati.length ? (form.length ? 'warn' : 'ko') : 'ok',
      nonFormati.length ? `${nonFormati.length} operatori su ${operatori.length} senza formazione registrata` : 'Tutti formati', 'formazione', nonFormati.map(nomeOp));

    // 10 Fornitori / DPA
    const fSenza = forn.filter(f => /art\.?\s*28|responsabile/i.test(f.ruolo || '') && !/firmato|accettato|sottoscritto|non necessario/i.test(f.dpa_stato || ''));
    add('fornitori', 'Fornitori', 'Registro fornitori compilato, con contratti/DPA dei responsabili', !forn.length ? 'ko' : (fSenza.length ? 'warn' : 'ok'),
      !forn.length ? 'Registro vuoto' : (fSenza.length ? `${fSenza.length} responsabili senza DPA registrato` : `${forn.length} fornitori registrati`), 'fornitori', fSenza.map(f => f.nome));

    // 11 Riesame annuale
    const ver = arr(reg.verifiche);
    const ultimo = (tipo) => ver.filter(x => new RegExp(tipo, 'i').test(x.tipo || '')).map(x => String(x.data || '').slice(0, 10)).sort().pop();
    const ur = ultimo('riesame');
    add('riesame', 'Governance', 'Riesame annuale del Manuale eseguito', ur && ur >= limite ? 'ok' : (ur ? 'warn' : 'ko'),
      ur ? `Ultimo: ${itData(ur)}` : 'Nessun riesame registrato', 'verifiche');

    // 12 DPIA e DPO
    const ud = ultimo('dpia'), uo = ultimo('dpo');
    add('dpia', 'Governance', 'DPIA e valutazione DPO documentate negli ultimi 12 mesi', (ud && ud >= limite && uo && uo >= limite) ? 'ok' : 'warn',
      `DPIA: ${ud ? itData(ud) : 'non registrata'} · Valutazione DPO: ${uo ? itData(uo) : 'non registrata'}`, 'verifiche');

    // 13 Amministratori di sistema
    const uq = ultimo('amministratori|admin');
    add('adm', 'Sicurezza', 'Amministratori di sistema designati', (c.adm_sistema && uq) ? 'ok' : 'warn',
      c.adm_sistema ? (uq ? 'Designati e verificati' : 'Indicati in configurazione, manca la verifica firmata') : 'Non indicati', 'config');

    // 14 Revisione account
    const ua = ultimo('account');
    add('account', 'Sicurezza', 'Revisione semestrale degli account attivi', ua && ua >= aggiungiMesi(oggi, -6) ? 'ok' : 'warn',
      ua ? `Ultima: ${itData(ua)}` : 'Nessuna revisione registrata', 'verifiche');

    // 15 Prova ripristino
    const up = ultimo('ripristino');
    add('ripristino', 'Sicurezza', 'Prova di ripristino dei dati (backup) nell\'ultimo anno', up && up >= limite ? 'ok' : 'warn',
      up ? `Ultima: ${itData(up)}` : 'Non registrata', 'verifiche');

    // 16 Versione approvata
    const vs = arr(reg.versioni).filter(x => x.approvata_il).sort((a, b) => String(a.approvata_il).localeCompare(String(b.approvata_il))).pop();
    add('approvazione', 'Governance', 'Manuale approvato e firmato dal Titolare', vs ? 'ok' : 'ko', vs ? `v. ${vs.versione} approvata il ${itData(vs.approvata_il)}` : 'Nessuna versione approvata', 'versioni');

    const tot = out.length, ok = out.filter(x => x.stato === 'ok').length;
    return { voci: out, ok, tot, percentuale: Math.round(100 * ok / tot), ko: out.filter(x => x.stato === 'ko').length, warn: out.filter(x => x.stato === 'warn').length };
  }

  window.PrivacyCore = { esc, arr, itData, isoOggi, aggiungiGiorni, aggiungiMesi, giorniTra, DEFAULT_CFG, DPO_DECISIONI, cfgCompleta, variabili, interpola, CSS_DOC, capitoloHtml, allegatoHtml, dossierHtml, copertina, calcolaConformita, nomeOp, attivo };
})();
