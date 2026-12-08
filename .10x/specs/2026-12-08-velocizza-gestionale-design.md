# Velocizza il gestionale – design (08/12/2026)

## Obiettivo
Ridurre i tempi percepiti in: accesso, apertura cruscotto, cambio schermata, Turni, Timbrature, tablet operatori (desktop e tablet).
Successo = tempi misurati in Chrome prima/dopo, nessuna perdita di dati o di funzioni.

## Metodo
1. Misura di base in Chrome (utente accede lui): Navigation Timing + tempo fino a "dati pronti" per: accesso, cruscotto, turni.html, timbrature.html, cambio schermata; tablet (index tablet).
2. Correzioni, in ordine di guadagno atteso:
   a. Timbrature: non più tutto lo storico. turni.html e timbrature.html leggono solo il periodo visualizzato (query sulla chiave / data) e caricano altro solo quando si cambia periodo.
   b. Service worker (desktop + tablet): per i file propri "cache subito, aggiorna in background" (stale-while-revalidate) con nuova VERSIONE; le pagine HTML continuano a ricevere aggiornamenti al successivo avvio. I dati Firebase restano sempre dalla rete.
   c. Cruscotto: script non necessari al primo disegno caricati con defer / dopo il primo disegno; nessun cambio di logica.
   d. Accesso: individuare attese fisse (timeout, attese sequenziali) dopo la misura.
3. Rimisura e confronto.

## Vincoli
- Nessun dato HACCP o clinico modificato; solo letture ottimizzate.
- Ogni file cambiato si pubblica con il metodo Direct Upload già in uso; la versione precedente resta su Cloudflare (rollback = ripubblicare il manifest precedente).
- Niente PIN/password digitati da Claude.

## Fuori ambito
Riscrittura, bundler, cambio di database.
