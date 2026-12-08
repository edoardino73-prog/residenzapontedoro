/* Aspetto stagionale delle pagine rivolte all'esterno (portale familiari e questionario pubblico).
   Nessuna dipendenza: i colori sono variabili CSS (--t-*) che le pagine usano al posto dei colori fissi.
   Il periodo è automatico (date qui sotto, Pasqua calcolata ogni anno) oppure scelto a mano dalla struttura. */
(function () {
    'use strict';

    /* Palette controllate per contrasto (testo su sfondo almeno 4,5:1; testo bianco su primario e accento almeno 4,5:1). */
    const TEMI = {
        standard: { nome: 'Standard', emoji: ['🏡'], saluto: '', particelle: null,
            v: { primario: '#0f766e', scuro: '#115e59', accento: '#b45309', sfondo: '#f4f6f9', card: '#ffffff', soft: '#e6f4f2', testo: '#1e293b', tenue: '#475569', bordo: '#cbd5e1', h1: '#0f766e', h2: '#115e59' } },
        natale: { nome: 'Natale', emoji: ['🎄', '⭐', '🎁', '⭐', '🎄'], saluto: 'Buone feste da tutti noi!', particelle: '❄️',
            v: { primario: '#9b1c2c', scuro: '#6f1220', accento: '#166534', sfondo: '#fbf3ea', card: '#ffffff', soft: '#fbe4e4', testo: '#2b2323', tenue: '#5b4a4a', bordo: '#e5c9c9', h1: '#9b1c2c', h2: '#166534' } },
        halloween: { nome: 'Halloween', emoji: ['🎃', '🍂', '🦇', '🍂', '🎃'], saluto: 'Un allegro Halloween in compagnia!', particelle: '🍂',
            v: { primario: '#c2410c', scuro: '#7c2d12', accento: '#5b21b6', sfondo: '#fff1e0', card: '#ffffff', soft: '#ffe4cc', testo: '#2a1a10', tenue: '#5a4030', bordo: '#f1c9a5', h1: '#c2410c', h2: '#5b21b6' } },
        pasqua: { nome: 'Pasqua', emoji: ['🐣', '🌷', '🥚', '🌷', '🐣'], saluto: 'Buona Pasqua!', particelle: '🌷',
            v: { primario: '#6d28d9', scuro: '#4c1d95', accento: '#15803d', sfondo: '#fffbe6', card: '#ffffff', soft: '#ede9fe', testo: '#2a2540', tenue: '#4f4a68', bordo: '#d8d0f0', h1: '#6d28d9', h2: '#15803d' } },
        primavera: { nome: 'Primavera', emoji: ['🌸', '🌼', '🦋', '🌼', '🌸'], saluto: 'Buona primavera!', particelle: '🌸',
            v: { primario: '#15803d', scuro: '#166534', accento: '#be185d', sfondo: '#f3fbf1', card: '#ffffff', soft: '#dcfce7', testo: '#1f2a1f', tenue: '#435443', bordo: '#bfe3c7', h1: '#15803d', h2: '#be185d' } },
        estate: { nome: 'Estate', emoji: ['☀️', '🌻', '🍉', '🌻', '☀️'], saluto: 'Buona estate!', particelle: null,
            v: { primario: '#0369a1', scuro: '#075985', accento: '#b45309', sfondo: '#f0f9ff', card: '#ffffff', soft: '#e0f2fe', testo: '#10263a', tenue: '#3d566e', bordo: '#bae0f5', h1: '#0369a1', h2: '#b45309' } },
        autunno: { nome: 'Autunno', emoji: ['🍂', '🍁', '🌰', '🍁', '🍂'], saluto: 'Buon autunno!', particelle: '🍁',
            v: { primario: '#9a3412', scuro: '#7c2d12', accento: '#854d0e', sfondo: '#fbf5ea', card: '#ffffff', soft: '#fde9cf', testo: '#2c2018', tenue: '#5a4636', bordo: '#ecd2b0', h1: '#9a3412', h2: '#854d0e' } },
        /* Compleanno: non fa parte del calendario; il portale lo applica da solo nel giorno del compleanno dell'ospite */
        compleanno: { nome: 'Compleanno', emoji: ['🎂', '🎈', '🎉', '🎈', '🎂'], saluto: 'Tanti auguri!', particelle: '🎉',
            v: { primario: '#be185d', scuro: '#831843', accento: '#7e22ce', sfondo: '#fff5fa', card: '#ffffff', soft: '#fce7f3', testo: '#2a1020', tenue: '#6b3050', bordo: '#f5c2dc', h1: '#be185d', h2: '#7e22ce' } },
        inverno: { nome: 'Inverno', emoji: ['❄️', '⛄', '☕', '⛄', '❄️'], saluto: 'Buon inverno!', particelle: '❄️',
            v: { primario: '#1d4ed8', scuro: '#1e3a8a', accento: '#0e7490', sfondo: '#eef4fb', card: '#ffffff', soft: '#dbeafe', testo: '#0f1f33', tenue: '#3f5470', bordo: '#c3d5ee', h1: '#1d4ed8', h2: '#0e7490' } }
    };
    const ORDINE = ['standard', 'natale', 'halloween', 'pasqua', 'primavera', 'estate', 'autunno', 'inverno'];

    /* Pasqua (algoritmo gregoriano) */
    function pasqua(anno) {
        const a = anno % 19, b = Math.floor(anno / 100), c = anno % 100, d = Math.floor(b / 4), e = b % 4;
        const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
        const mese = Math.floor((h + l - 7 * m + 114) / 31), giorno = ((h + l - 7 * m + 114) % 31) + 1;
        return new Date(anno, mese - 1, giorno);
    }
    const g0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const piu = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
    const md = (d) => (d.getMonth() + 1) * 100 + d.getDate(); // 1031 = 31 ottobre

    /* Periodi automatici. Hanno la precedenza, nell'ordine: Natale, Halloween, Pasqua; poi le stagioni. */
    function periodi(anno) {
        const p = pasqua(anno);
        return [
            { tema: 'natale', da: new Date(anno, 11, 1), a: new Date(anno, 11, 31), nota: '1 dicembre – 6 gennaio' },
            { tema: 'natale', da: new Date(anno, 0, 1), a: new Date(anno, 0, 6), nota: '1 dicembre – 6 gennaio' },
            { tema: 'halloween', da: new Date(anno, 9, 20), a: new Date(anno, 10, 1), nota: '20 ottobre – 1 novembre' },
            { tema: 'pasqua', da: piu(p, -14), a: piu(p, 1), nota: 'due settimane prima di Pasqua fino a Pasquetta (' + p.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) + ')' }
        ];
    }
    function auto(data) {
        const d = g0(data || new Date());
        for (const p of periodi(d.getFullYear())) if (d >= p.da && d <= p.a) return p.tema;
        const x = md(d);
        if (x >= 107 && x <= 319) return 'inverno';
        if (x >= 320 && x <= 620) return 'primavera';
        if (x >= 621 && x <= 922) return 'estate';
        if (x >= 923 && x <= 1130) return 'autunno';
        return 'inverno'; // 21–31 dicembre sono già coperti da Natale
    }
    function calendario(anno) {
        const p = pasqua(anno);
        return [
            { tema: 'inverno', nota: '7 gennaio – 19 marzo' },
            { tema: 'pasqua', nota: 'dal ' + piu(p, -14).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) + ' al ' + piu(p, 1).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) + ' (Pasqua ' + anno + ')' },
            { tema: 'primavera', nota: '20 marzo – 20 giugno (tranne il periodo di Pasqua)' },
            { tema: 'estate', nota: '21 giugno – 22 settembre' },
            { tema: 'autunno', nota: '23 settembre – 19 ottobre e 2 – 30 novembre' },
            { tema: 'halloween', nota: '20 ottobre – 1 novembre' },
            { tema: 'natale', nota: '1 dicembre – 6 gennaio' }
        ];
    }

    /* cfg = { modalita: 'auto' | 'manuale' | 'spento', tema: '...' } ; ?tema=natale nell'indirizzo forza un'anteprima */
    function risolvi(cfg, data) {
        try {
            const q = new URLSearchParams(location.search).get('tema');
            if (q && TEMI[q]) return q;
        } catch (e) {}
        cfg = cfg || {};
        if (cfg.modalita === 'spento') return 'standard';
        if (cfg.modalita === 'manuale' && TEMI[cfg.tema]) return cfg.tema;
        return auto(data);
    }

    function stile() {
        if (document.getElementById('tema-stile')) return;
        const st = document.createElement('style');
        st.id = 'tema-stile';
        st.textContent = `
            .tema-particelle{position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;overflow:hidden;z-index:0}
            .tema-particelle span{position:absolute;top:-8%;animation:tema-cade linear infinite;will-change:transform}
            @keyframes tema-cade{to{transform:translateY(115vh) rotate(300deg)}}
            @media (prefers-reduced-motion: reduce){.tema-particelle{display:none}}
            .tema-fascia{font-size:26px;letter-spacing:10px;text-align:center;line-height:1.3}
            .tema-saluto{font-weight:700;text-align:center}`;
        document.head.appendChild(st);
    }

    /* opzioni: { radice: elemento su cui impostare i colori (predefinito: tutta la pagina), senzaParticelle: true } */
    function applica(id, opzioni) {
        opzioni = opzioni || {};
        const t = TEMI[id] || TEMI.standard;
        const radice = opzioni.radice || document.documentElement;
        const r = radice.style;
        Object.keys(t.v).forEach(k => r.setProperty('--t-' + k, t.v[k]));
        radice.setAttribute('data-tema', id);
        stile();
        const vecchie = document.querySelector('.tema-particelle');
        if (vecchie) vecchie.remove();
        if (t.particelle && !opzioni.senzaParticelle) {
            const w = document.createElement('div');
            w.className = 'tema-particelle'; w.setAttribute('aria-hidden', 'true');
            for (let i = 0; i < 14; i++) {
                const s = document.createElement('span');
                s.textContent = t.particelle;
                s.style.left = (Math.round(i * 7.3 + (i % 3) * 2) % 98) + '%';
                s.style.fontSize = (14 + (i * 5) % 14) + 'px';
                s.style.opacity = '0.45';
                s.style.animationDuration = (14 + (i * 3) % 11) + 's';
                s.style.animationDelay = '-' + ((i * 2.3) % 14).toFixed(1) + 's';
                w.appendChild(s);
            }
            document.body.appendChild(w);
        }
        // Decorazioni nei segnaposto della pagina
        const area = opzioni.radice || document;
        area.querySelectorAll('[data-tema-fascia]').forEach(el => { el.className = 'tema-fascia'; el.setAttribute('aria-hidden', 'true'); el.textContent = t.emoji.join(' '); });
        area.querySelectorAll('[data-tema-saluto]').forEach(el => { el.className = 'tema-saluto'; el.textContent = t.saluto; el.style.display = t.saluto ? '' : 'none'; });
        return id;
    }

    window.TemaStagionale = { TEMI, ORDINE, pasqua, auto, calendario, risolvi, applica, carica: (cfg, data, opzioni) => applica(risolvi(cfg, data), opzioni) };
})();
