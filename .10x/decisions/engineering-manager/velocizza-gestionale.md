# Piano – velocizza-gestionale
T1 timbrature.html: ascolto 'timbrature' da (inizio periodo − 3 gg) con orderByKey().startAt; si riallarga se l'utente sceglie date precedenti. Togliere attesa fissa 400 ms.
T2 turni.html (scheda Presenze): stessa query, da min(inizio mese mostrato, giorno scelto) − 3 gg.
T3 sw.js desktop+tablet: stale-while-revalidate per file propri, nuova VERSIONE.
T4 index.html: defer degli script non necessari al primo disegno (dopo verifica dipendenze).
T5 accesso: attese fisse in auth_gate/pin_ui dopo misura.
T6 misura prima/dopo in Chrome, deploy desktop+tablet, note+zip.
