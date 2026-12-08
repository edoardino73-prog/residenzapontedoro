# ADR-001: Letture per periodo e cache "subito + aggiorna"
**Status:** Proposed  **Date:** 2026-12-08  **Feature:** velocizza-gestionale
## Context
Pagine lente: turni/timbrature ascoltano tutto il nodo 'timbrature'; sw.js è rete-prima; index carica 21 script sincroni.
## Decision
Query RTDB limitate al periodo visualizzato; sw stale-while-revalidate per file propri; defer degli script non critici.
## Alternatives Considered
| Alternativa | Pro | Contro | Perché no |
|---|---|---|---|
| Riscrittura con bundler | massimo guadagno | settimane, rischio | sproporzionata |
| Solo cache sw | semplice | non risolve i dati | guadagno parziale |
## Consequences
+ aperture quasi istantanee, meno dati scaricati. − dopo un aggiornamento la prima apertura mostra ancora la versione precedente (già oggi c'è il pulsante «Nuova versione»).
## Risks
Query per periodo che perdono timbrature a cavallo di mese → test sui confini.
