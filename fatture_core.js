/* Fatture elettroniche (FatturaPA, formato FPR12 per privati/aziende) - generazione del file XML e controlli formali.
   Il file generato va poi trasmesso al Sistema di Interscambio con un canale accreditato (intermediario, PEC, portale dell'Agenzia delle Entrate).
   Nessun dato esce dal gestionale: tutto avviene nel browser. */
(function (root) {
    'use strict';

    const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
    const f2 = (n) => r2(n).toFixed(2);

    /* Il SdI accetta solo caratteri latini: sostituisce i simboli tipografici più comuni e toglie il resto */
    function pulisci(t, max) {
        let s = String(t == null ? '' : t)
            .replace(/[‘’‛′]/g, "'").replace(/[“”„″]/g, '"')
            .replace(/[–—−]/g, '-').replace(/€/g, 'EUR').replace(/…/g, '...')
            .replace(/[\r\n\t]+/g, ' ')
            .replace(/[^ -~ -ÿ]/g, '')
            .replace(/\s{2,}/g, ' ').trim();
        if (max && s.length > max) s = s.slice(0, max).trim();
        return s;
    }
    const x = (t, max) => pulisci(t, max).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

    /* ---------- controlli formali ---------- */
    function validaPIVA(p) {
        p = String(p || '').replace(/\s/g, '');
        if (!/^\d{11}$/.test(p)) return false;
        let s = 0;
        for (let i = 0; i < 10; i++) { let d = +p[i]; if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; } s += d; }
        return ((10 - (s % 10)) % 10) === +p[10];
    }
    const DISPARI = [1, 0, 5, 7, 9, 13, 15, 17, 19, 21, 2, 4, 18, 20, 11, 3, 6, 8, 12, 14, 16, 10, 22, 25, 24, 23];
    function validaCF(cf) {
        cf = String(cf || '').replace(/\s/g, '').toUpperCase();
        if (/^\d{11}$/.test(cf)) return validaPIVA(cf);
        if (!/^[A-Z]{6}[A-Z0-9]{2}[A-Z][A-Z0-9]{2}[A-Z][A-Z0-9]{3}[A-Z]$/.test(cf)) return false;
        let s = 0;
        for (let i = 0; i < 15; i++) {
            const c = cf[i]; const v = /\d/.test(c) ? +c : c.charCodeAt(0) - 65;
            s += (i % 2 === 0) ? DISPARI[v] : v;
        }
        return String.fromCharCode(65 + (s % 26)) === cf[15];
    }
    const validaIBAN = (i) => /^IT\d{2}[A-Z]\d{10}[A-Z0-9]{12}$/.test(String(i || '').replace(/\s/g, '').toUpperCase());

    const REGIMI = { RF01: 'RF01 - Ordinario', RF02: 'RF02 - Contribuenti minimi', RF19: 'RF19 - Forfettario', RF18: 'RF18 - Altro' };
    const NATURE = { 'N4': 'N4 - Operazione esente (art. 10 DPR 633/72)', 'N2.2': 'N2.2 - Non soggetta, altri casi (es. regime forfettario)', 'N1': 'N1 - Esclusa (art. 15)' };
    const MODALITA = { MP05: 'Bonifico', MP01: 'Contanti', MP02: 'Assegno', MP08: 'Carta di pagamento' };

    function validaCedente(c) {
        const e = []; c = c || {};
        if (!pulisci(c.denominazione)) e.push('ragione sociale');
        if (!validaPIVA(c.piva)) e.push('partita IVA (11 cifre valide)');
        if (c.cf && !validaCF(c.cf)) e.push('codice fiscale della struttura');
        if (!REGIMI[c.regime]) e.push('regime fiscale');
        if (!pulisci(c.indirizzo)) e.push('indirizzo');
        if (!/^\d{5}$/.test(String(c.cap || ''))) e.push('CAP (5 cifre)');
        if (!pulisci(c.comune)) e.push('comune');
        if (!/^[A-Za-z]{2}$/.test(String(c.prov || ''))) e.push('provincia (2 lettere)');
        if (!NATURE[c.natura]) e.push('natura dell\'operazione (esenzione IVA)');
        if (!pulisci(c.riferimento_normativo)) e.push('riferimento normativo dell\'esenzione');
        if (!MODALITA[c.modalita_pagamento]) e.push('modalità di pagamento');
        if (c.modalita_pagamento === 'MP05' && !validaIBAN(c.iban)) e.push('IBAN (formato italiano)');
        return e;
    }
    function validaCommittente(c) {
        const e = []; c = c || {};
        if (!pulisci(c.nome)) e.push('nome'); if (!pulisci(c.cognome)) e.push('cognome');
        if (!validaCF(c.cf)) e.push('codice fiscale non valido');
        if (!pulisci(c.indirizzo)) e.push('indirizzo');
        if (!/^\d{5}$/.test(String(c.cap || ''))) e.push('CAP');
        if (!pulisci(c.comune)) e.push('comune');
        if (c.prov && !/^[A-Za-z]{2}$/.test(String(c.prov))) e.push('provincia (2 lettere)');
        return e;
    }

    /* ---------- importi ---------- */
    const SOGLIA_BOLLO = 77.47, IMPORTO_BOLLO = 2;
    const aliq = (r) => Number(r && r.aliquota) || 0;
    function totali(f) {
        const righe = f.righe || [];
        const imponibile = r2(righe.reduce((s, r) => s + (Number(r.importo) || 0), 0));
        const esente = r2(righe.filter(r => !aliq(r)).reduce((s, r) => s + (Number(r.importo) || 0), 0));
        const gruppi = {}; righe.filter(r => aliq(r)).forEach(r => { gruppi[aliq(r)] = r2((gruppi[aliq(r)] || 0) + (Number(r.importo) || 0)); });
        const imposta = r2(Object.keys(gruppi).reduce((s, k) => s + r2(gruppi[k] * Number(k) / 100), 0));
        const modo = (f.bollo && f.bollo.modo) || 'nessuno';
        const applica = modo !== 'nessuno' && f.natura !== 'N1' && esente > SOGLIA_BOLLO;
        const bollo = applica ? IMPORTO_BOLLO : 0;
        const bolloCliente = applica && modo === 'cliente';
        return { imponibile, esente, imposta, bollo, bolloCliente, totale: r2(imponibile + imposta + (bolloCliente ? IMPORTO_BOLLO : 0)) };
    }

    const idTrasmittente = (c) => String(c.piva || c.cf).replace(/\s/g, '').toUpperCase();
    const nomeFile = (f) => `IT${idTrasmittente(f.cedente)}_${String(f.progressivo_invio).padStart(5, '0')}.xml`;
    const t = (tag, v) => `<${tag}>${v}</${tag}>`;

    function sede(o) {
        return '<Sede>' + t('Indirizzo', x(o.indirizzo, 60)) + (o.civico ? t('NumeroCivico', x(o.civico, 8)) : '') + t('CAP', x(o.cap, 5)) + t('Comune', x(o.comune, 60))
            + (o.prov ? t('Provincia', x(String(o.prov).toUpperCase(), 2)) : '') + t('Nazione', 'IT') + '</Sede>';
    }

    function costruisciXml(f) {
        const c = f.cedente, cm = f.committente, tot = totali(f);
        const idTrasm = idTrasmittente(c);
        let righe = '', n = 0;
        (f.righe || []).forEach(r => {
            n++;
            righe += '<DettaglioLinee>' + t('NumeroLinea', n) + t('Descrizione', x(r.descrizione, 1000)) + t('Quantita', '1.00') + t('PrezzoUnitario', f2(r.importo))
                + t('PrezzoTotale', f2(r.importo)) + t('AliquotaIVA', f2(aliq(r))) + (aliq(r) ? '' : t('Natura', x(f.natura))) + '</DettaglioLinee>';
        });
        if (tot.bolloCliente) {
            n++;
            righe += '<DettaglioLinee>' + t('NumeroLinea', n) + t('Descrizione', 'Imposta di bollo') + t('Quantita', '1.00') + t('PrezzoUnitario', f2(IMPORTO_BOLLO))
                + t('PrezzoTotale', f2(IMPORTO_BOLLO)) + t('AliquotaIVA', '0.00') + t('Natura', 'N1') + '</DettaglioLinee>';
        }
        let riepilogo = '';
        if (tot.esente > 0 || !(f.righe || []).some(r => aliq(r))) riepilogo += '<DatiRiepilogo>' + t('AliquotaIVA', '0.00') + t('Natura', x(f.natura)) + t('ImponibileImporto', f2(tot.esente)) + t('Imposta', '0.00')
            + t('EsigibilitaIVA', 'I') + t('RiferimentoNormativo', x(f.riferimento_normativo, 100)) + '</DatiRiepilogo>';
        const gr = {}; (f.righe || []).filter(r => aliq(r)).forEach(r => { gr[aliq(r)] = r2((gr[aliq(r)] || 0) + (Number(r.importo) || 0)); });
        Object.keys(gr).sort((a, b) => a - b).forEach(k => { riepilogo += '<DatiRiepilogo>' + t('AliquotaIVA', f2(k)) + t('ImponibileImporto', f2(gr[k])) + t('Imposta', f2(gr[k] * Number(k) / 100)) + t('EsigibilitaIVA', 'I') + '</DatiRiepilogo>'; });
        if (tot.bolloCliente) riepilogo += '<DatiRiepilogo>' + t('AliquotaIVA', '0.00') + t('Natura', 'N1') + t('ImponibileImporto', f2(IMPORTO_BOLLO)) + t('Imposta', '0.00')
            + t('EsigibilitaIVA', 'I') + t('RiferimentoNormativo', 'Escluso art. 15 DPR 633/72') + '</DatiRiepilogo>';

        const rea = (c.rea_ufficio && c.rea_numero)
            ? '<IscrizioneREA>' + t('Ufficio', x(String(c.rea_ufficio).toUpperCase(), 2)) + t('NumeroREA', x(c.rea_numero, 20)) + t('StatoLiquidazione', c.rea_liq === 'LS' ? 'LS' : 'LN') + '</IscrizioneREA>' : '';
        const contatti = (c.tel || c.email) ? '<Contatti>' + (c.tel ? t('Telefono', x(c.tel, 12)) : '') + (c.email ? t('Email', x(c.email, 256)) : '') + '</Contatti>' : '';

        const causali = (f.causale ? [f.causale] : []).map(s => t('Causale', x(s, 200))).join('');
        const bolloXml = tot.bollo ? '<DatiBollo>' + t('BolloVirtuale', 'SI') + t('ImportoBollo', f2(tot.bollo)) + '</DatiBollo>' : '';
        const p = f.pagamento || {};
        const pagamento = '<DatiPagamento>' + t('CondizioniPagamento', 'TP02') + '<DettaglioPagamento>' + t('ModalitaPagamento', x(p.modalita || 'MP05'))
            + (p.scadenza ? t('DataScadenzaPagamento', x(p.scadenza)) : '') + t('ImportoPagamento', f2(tot.totale))
            + (p.modalita === 'MP05' && p.iban ? t('IBAN', x(String(p.iban).replace(/\s/g, '').toUpperCase())) : '') + '</DettaglioPagamento></DatiPagamento>';

        return '<?xml version="1.0" encoding="UTF-8"?>\n'
            + '<p:FatturaElettronica versione="FPR12" xmlns:ds="http://www.w3.org/2000/09/xmldsig#" xmlns:p="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v1.2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v1.2 http://www.fatturapa.gov.it/export/fatturazione/sdi/fatturapa/v1.2/Schema_del_file_xml_FatturaPA_versione_1.2.xsd">\n'
            + '<FatturaElettronicaHeader>'
            + '<DatiTrasmissione><IdTrasmittente>' + t('IdPaese', 'IT') + t('IdCodice', x(idTrasm)) + '</IdTrasmittente>' + t('ProgressivoInvio', x(String(f.progressivo_invio).padStart(5, '0')))
            + t('FormatoTrasmissione', 'FPR12') + t('CodiceDestinatario', '0000000') + (cm.pec ? t('PECDestinatario', x(cm.pec, 256)) : '') + '</DatiTrasmissione>'
            + '<CedentePrestatore><DatiAnagrafici><IdFiscaleIVA>' + t('IdPaese', 'IT') + t('IdCodice', x(String(c.piva).replace(/\s/g, ''))) + '</IdFiscaleIVA>'
            + (c.cf ? t('CodiceFiscale', x(String(c.cf).replace(/\s/g, '').toUpperCase())) : '') + '<Anagrafica>' + t('Denominazione', x(c.denominazione, 80)) + '</Anagrafica>'
            + t('RegimeFiscale', x(c.regime)) + '</DatiAnagrafici>' + sede(c) + rea + contatti + '</CedentePrestatore>'
            + '<CessionarioCommittente><DatiAnagrafici>' + t('CodiceFiscale', x(String(cm.cf).replace(/\s/g, '').toUpperCase())) + '<Anagrafica>' + t('Nome', x(cm.nome, 60)) + t('Cognome', x(cm.cognome, 60)) + '</Anagrafica></DatiAnagrafici>'
            + sede(cm) + '</CessionarioCommittente>'
            + '</FatturaElettronicaHeader>\n'
            + '<FatturaElettronicaBody><DatiGenerali><DatiGeneraliDocumento>' + t('TipoDocumento', 'TD01') + t('Divisa', 'EUR') + t('Data', x(f.data)) + t('Numero', x(f.numero, 20))
            + bolloXml + t('ImportoTotaleDocumento', f2(tot.totale)) + causali + '</DatiGeneraliDocumento></DatiGenerali>'
            + '<DatiBeniServizi>' + righe + riepilogo + '</DatiBeniServizi>' + pagamento + '</FatturaElettronicaBody>\n'
            + '</p:FatturaElettronica>\n';
    }

    const api = { r2, pulisci, validaPIVA, validaCF, validaIBAN, validaCedente, validaCommittente, totali, nomeFile, costruisciXml, REGIMI, NATURE, MODALITA, SOGLIA_BOLLO };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FattureCore = api;
})(typeof window !== 'undefined' ? window : this);
