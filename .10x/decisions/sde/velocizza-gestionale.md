# Costruito (08/12/2026)
Misure di partenza (Chrome, utente collegato): HTML 177 ms; ogni script proprio ~600 ms perché il service worker aspettava la rete (DCL 815 ms);
getAccountInfo di Google 260 ms – 3,5 s; dati cruscotto pronti a 2,2–5,0 s. Dati totali ~700 KB, di cui audit_logs 368 KB (474 ms).
Timbrature: solo 30 record (8 KB) → non è la causa oggi, ma lo diventerà crescendo.
- sw.js (desktop+tablet): file propri cache-prima per VERSIONE (202612080300). Obbligo: cambiare VERSIONE a ogni pubblicazione.
- index.html: audit_logs fuori dal primo caricamento (ascolto separato, ultimi 500).
- timbrature.html, turni.html (Presenze): orderByChild('ts').startAt(inizio periodo − 3 gg), si riallarga per periodi più vecchi.
Non fatto: defer degli script del cruscotto (inutile con la cache), aggiornamento SDK Firebase (rischio alto; la lentezza di getAccountInfo è lato Google).
