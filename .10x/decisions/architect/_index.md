# Architect [DISCOVERED]
- App statica multi-pagina (Cloudflare Pages desktoppontedoro / tabletresidenzapontedoro), pagine caricate in iframe dal cruscotto index.html (CACHE_PAGINE).
- Firebase 8.10.1 compat: RTDB (gestionale_db/*, timbrature*), Auth, Storage; Firestore solo per HACCP.
- index.html (229 KB) carica 21 script sincroni prima di mostrare il cruscotto.
- Molte pagine si abbonano a nodi interi con .on('value') (es. 'timbrature' in turni.html e timbrature.html: tutta la storia).
