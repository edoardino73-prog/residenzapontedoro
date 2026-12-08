/* MANUALE PRIVACY – File 2/3: Allegati A–I */
window.PrivacyDoc = window.PrivacyDoc || { manuale: [], allegati: [] };
(function () {
  const A = window.PrivacyDoc.allegati;
  const F = (t) => `<span class="campo">${t || ''}</span>`;
  const FIRMA = (chi) => `<div class="firme"><div><div class="linea"></div>${chi}<br><small>(luogo e data ____________________)</small></div></div>`;

  /* ---------------- A ---------------- */
  A.push({ id: 'A', titolo: 'Allegato A – Registro delle attività di trattamento (art. 30.1)', html: `
<p><b>Titolare:</b> {{titolare_nome}} – {{titolare_sede}} – C.F./P.IVA {{titolare_cf}} – PEC {{titolare_pec}}. <b>Contitolare:</b> nessuno. <b>DPO:</b> {{dpo_riga}}. <b>Referente:</b> {{referente_nome}}. <b>Aggiornato al:</b> {{data_redazione}} (v. {{versione}}).</p>
<table class="t small"><thead><tr><th>N.</th><th>Trattamento / finalità</th><th>Interessati</th><th>Categorie di dati</th><th>Base giuridica</th><th>Destinatari</th><th>Trasferimenti extra-UE</th><th>Conservazione</th><th>Misure (rif. cap. 7)</th></tr></thead><tbody>
<tr><td>1</td><td>Gestione del rapporto di ospitalità: anagrafica, contratto, condizioni d'ingresso, posti letto</td><td>Ospiti; familiari, tutori, ADS, referenti</td><td>Identificativi, C.F., residenza, contatti, documento d'identità, firme, ISEE/reddito se richiesto</td><td>Art. 6.1.b; 6.1.c</td><td>Personale autorizzato; commercialista; autorità per obblighi</td><td>Nessuno (verifica Storage – cap. 14)</td><td>10 anni dalla dimissione</td><td>Account personali, regole DB, audit</td></tr>
<tr><td>2</td><td>Assistenza socio-sanitaria: diario, B.I.N.A., P.A.I., parametri vitali, terapia e somministrazioni, infortuni/cadute, autosufficienza, diete e allergie</td><td>Ospiti</td><td><b>Salute</b>, disabilità, patologie, farmaci, abitudini</td><td>Art. 6.1.b; art. 9.2.h; art. 2-septies Codice</td><td>Operatori sanitari e OSS; MMG, ASL/UVM, ospedali; familiari delegati</td><td>Nessuno</td><td>10 anni dalla dimissione (da validare)</td><td>Profili per ruolo, audit immutabile, archivio eliminati</td></tr>
<tr><td>3</td><td>Registri OSS: consegne di turno, docce, evacuazioni, programma docce, guardaroba, uscite/rientri, animazione, CUP e trasporti</td><td>Ospiti</td><td>Cura della persona, ritmi, spostamenti, accompagnatori</td><td>Art. 6.1.b; 9.2.h</td><td>Personale; trasportatori</td><td>Nessuno</td><td>5 anni (da validare) o in cartella</td><td>Idem</td></tr>
<tr><td>4</td><td>Comunicazione alla Questura (Alloggiati Web)</td><td>Ospiti</td><td>Anagrafica e documento</td><td>Art. 6.1.c (art. 109 TULPS)</td><td>Polizia di Stato</td><td>Nessuno</td><td>Come previsto dalla norma; copia 5 anni</td><td>Accesso riservato; invio tracciato</td></tr>
<tr><td>5</td><td>Rette, incassi, solleciti, fatture elettroniche</td><td>Ospiti; pagatori/obbligati</td><td>Dati fiscali, importi, pagamenti, IBAN</td><td>Art. 6.1.b; 6.1.c</td><td>Commercialista; SdI/intermediario; banche; Agenzia Entrate</td><td>Nessuno</td><td>10 anni (art. 2220 c.c.)</td><td>Pagina Rette riservata alla gestione</td></tr>
<tr><td>6</td><td>Gestione operatori e accessi: operatori, utenti, nomine privacy, turni, audit log</td><td>Dipendenti; personale {{reload_nome}}; liberi professionisti</td><td>Identificativi, inquadramento, P.IVA, email, log delle operazioni</td><td>Art. 6.1.b; 6.1.c; 6.1.f (sicurezza)</td><td>Consulente del lavoro; {{reload_nome}} (per il proprio personale)</td><td>Nessuno</td><td>Rapporto + 5 anni; log: 10 anni (cartella clinica) – da validare</td><td>Log immutabili; account personale</td></tr>
<tr><td>7</td><td>Portale familiari e galleria fotografica</td><td>Familiari; ospiti (immagini)</td><td>Codici d'accesso, messaggi, fotografie, bacheca</td><td>Art. 6.1.a (consenso)</td><td>Familiari autorizzati</td><td>Nessuno (hosting Cloudflare: file statici)</td><td>Finché dura il consenso/ospitalità</td><td>Accesso a codice; moderazione</td></tr>
<tr><td>8</td><td>Qualità, questionari e reclami</td><td>Ospiti, familiari, personale</td><td>Valutazioni; nome solo se fornito nel reclamo</td><td>Art. 6.1.f</td><td>Direzione</td><td>Nessuno</td><td>3 anni</td><td>Questionario anonimo</td></tr>
<tr><td>9</td><td>Sicurezza alimentare HACCP e documenti di struttura</td><td>Personale</td><td>Registrazioni operative; nominativi operatori</td><td>Art. 6.1.c</td><td>ASL, consulenti</td><td>Verificare Firestore</td><td>3–5 anni</td><td>Accesso con account</td></tr>
<tr><td>10</td><td>Archivio storico (dimessi) e archivio eliminati</td><td>Ospiti dimessi/deceduti</td><td>Copia di anagrafica e cartella</td><td>Art. 6.1.c e 6.1.f; 9.2.f</td><td>Direzione</td><td>Nessuno</td><td>Fino a scadenza dell'Allegato L</td><td>Accesso alla sola gestione</td></tr>
<tr><td>11</td><td>Archivi cartacei: contratti firmati, cartelle, registri</td><td>Come 1–3</td><td>Come 1–3</td><td>Come 1–3</td><td>Come 1–3</td><td>Nessuno</td><td>Come Allegato L</td><td>Armadi chiusi</td></tr>
<tr><td>12</td><td>Immagini e video (se previsti): sicurezza e promozione</td><td>Ospiti, personale, visitatori</td><td>Immagini</td><td>Art. 6.1.a (promozione); 6.1.f (sicurezza, previa verifica art. 4 Statuto lavoratori)</td><td>—</td><td>Nessuno</td><td>Promozione: fino a revoca; sicurezza: max 72 ore</td><td>Cartelli informativi; accesso limitato</td></tr>
</tbody></table>
<p class="nota">Il registro è un documento interno, da esibire all'autorità su richiesta (art. 30.4). Il Titolare lo aggiorna in occasione di ogni revisione del Manuale.</p>` });

  /* ---------------- A-bis ---------------- */
  A.push({ id: 'A-bis', titolo: 'Allegato A-bis – Registro del Responsabile (art. 30.2): schema per {{reload_nome}}', html: `
<p>Documento da far compilare a <b>{{reload_nome}}</b> in qualità di responsabile del trattamento per conto di {{titolare_nome}} e da conservare agli atti. Per ogni categoria di trattamento svolta per conto del Titolare:</p>
<table class="t"><thead><tr><th>Voce</th><th>Contenuto da indicare</th></tr></thead><tbody>
<tr><td>Nome e contatti del responsabile, del suo DPO e del rappresentante</td><td>${F()}</td></tr>
<tr><td>Nome e contatti del Titolare</td><td>{{titolare_nome}} – {{titolare_sede}} – {{titolare_pec}}</td></tr>
<tr><td>Categorie di trattamenti svolti per conto del Titolare</td><td>Assistenza alla persona e attività socio-sanitarie presso la {{struttura}}; consultazione e registrazione dati nel gestionale; contatto con familiari ({{reload_oggetto}})</td></tr>
<tr><td>Trasferimenti verso Paesi terzi e garanzie</td><td>${F('Nessuno / specificare')}</td></tr>
<tr><td>Misure di sicurezza adottate (descrizione generale)</td><td>${F()}</td></tr>
<tr><td>Sub-responsabili autorizzati</td><td>${F('Nessuno / elenco')}</td></tr>
</tbody></table>
${FIRMA('{{reload_nome}} – il legale rappresentante')}` });

  /* ---------------- B ---------------- */
  A.push({ id: 'B', titolo: 'Allegato B – Informativa agli ospiti (artt. 13–14 GDPR)', html: `
<p class="center"><b>INFORMATIVA SUL TRATTAMENTO DEI DATI PERSONALI DELL'OSPITE</b><br><small>Regolamento (UE) 2016/679 – D.Lgs. 196/2003 e s.m.i.</small></p>
<p><b>1. Titolare del trattamento.</b> {{titolare_nome}}, C.F./P.IVA {{titolare_cf}}, sede legale in {{titolare_sede}}, gestore della {{struttura}}. Contatti: tel. {{titolare_tel}}, email {{titolare_email}}, PEC {{titolare_pec}}. <b>Referente interno:</b> {{referente_nome}}. <b>DPO:</b> {{dpo_riga}}.</p>
<p><b>2. Quali dati trattiamo.</b> Dati anagrafici e di contatto; codice fiscale; documento di identità; dati dei familiari, tutori o referenti; dati economici e di pagamento; <b>dati relativi alla salute</b> (diagnosi, terapie, parametri, autonomia, allergie e intolleranze, cadute e infortuni) e informazioni sulla vita quotidiana necessarie all'assistenza (igiene, alimentazione, abitudini, preferenze, uscite); immagini, solo se Lei ha dato il consenso specifico.</p>
<p><b>3. Perché e su quale base.</b></p>
<table class="t small"><thead><tr><th>Finalità</th><th>Base giuridica</th></tr></thead><tbody>
<tr><td>Eseguire il contratto di ospitalità e fatturare</td><td>Art. 6.1.b e 6.1.c GDPR (contratto; obblighi fiscali e contabili)</td></tr>
<tr><td>Assistenza socio-sanitaria, cura e tutela della salute, gestione della cartella</td><td>Art. 6.1.b e 6.1.c; art. 9.2.h GDPR e art. 2-septies D.Lgs. 196/2003. <b>Per questa finalità non è richiesto il consenso.</b></td></tr>
<tr><td>Comunicazione alla Questura delle persone alloggiate</td><td>Art. 6.1.c (art. 109 R.D. 773/1931)</td></tr>
<tr><td>Sicurezza, qualità, tutela dei diritti in sede giudiziaria e assicurativa</td><td>Art. 6.1.f; art. 9.2.f</td></tr>
<tr><td>Fotografie, video, portale familiari, comunicazioni ai familiari non strettamente necessarie</td><td>Art. 6.1.a e 9.2.a: <b>solo con il suo consenso facoltativo</b>, separato (Allegato E), revocabile in ogni momento</td></tr>
</tbody></table>
<p><b>4. Natura del conferimento.</b> Il conferimento dei dati per contratto, assistenza e obblighi di legge è necessario: senza di essi non possiamo accogliere l'ospite. Il conferimento dei dati per le finalità facoltative è libero e il rifiuto non ha conseguenze.</p>
<p><b>5. A chi comunichiamo i dati.</b> Personale autorizzato della Residenza, compreso il personale di {{reload_nome}} che opera in appalto in qualità di responsabile del trattamento; medico di medicina generale, ASL, ospedali, servizi di trasporto sanitario e altri professionisti coinvolti nella cura; commercialista e consulenti; fornitori di servizi informatici (Google – Firebase; Cloudflare); istituti bancari; Agenzia delle Entrate e Sistema di Interscambio; Polizia di Stato; autorità giudiziarie e di controllo. I dati sanitari sono comunicati solo se necessari. I dati non sono diffusi.</p>
<p><b>6. Dove sono i dati.</b> Su archivi cartacei custoditi in locali chiusi e su sistemi informatici protetti (accesso personale con password, tracciamento degli accessi). I server principali sono situati in Unione europea. {{trasferimenti_frase}}</p>
<p><b>7. Per quanto tempo.</b> Per la durata del rapporto e, dopo la dimissione, per {{ret_cartella}} (cartella e contratto) e per {{ret_contabile}} (documenti contabili e fiscali), salvo contenziosi in corso o obblighi di legge; poi i dati sono cancellati o anonimizzati.</p>
<p><b>8. I suoi diritti.</b> Può chiedere accesso, rettifica, cancellazione (nei limiti degli obblighi di conservazione), limitazione, portabilità e opposizione; può revocare in ogni momento i consensi facoltativi senza pregiudicare i trattamenti precedenti; può proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it). Per esercitare i diritti: {{titolare_email}} o PEC {{titolare_pec}}; risposta entro un mese.</p>
<p><b>9. Decisioni automatizzate.</b> Non sono effettuate decisioni basate unicamente su trattamenti automatizzati né profilazione.</p>
<div class="box"><p>Il/La sottoscritto/a ${F('________________________________')} nella qualità di ${F('ospite / rappresentante legale / amministratore di sostegno')} dell'ospite ${F('________________________________')} dichiara di aver ricevuto copia della presente informativa in data ${F('__/__/____')}. <i>(La firma attesta solo la ricezione, non costituisce consenso al trattamento.)</i></p>
${FIRMA('Firma per ricevuta')}</div>` });

  /* ---------------- C ---------------- */
  A.push({ id: 'C', titolo: 'Allegato C – Informativa a familiari, tutori, referenti e utenti del portale', html: `
<p class="center"><b>INFORMATIVA PER FAMILIARI, TUTORI, REFERENTI E UTENTI DEL PORTALE FAMILIARI</b></p>
<p><b>Titolare:</b> {{titolare_nome}} ({{titolare_sede}} – {{titolare_email}} – {{titolare_pec}}). <b>DPO:</b> {{dpo_riga}}.</p>
<p><b>Dati trattati:</b> nome, cognome, rapporto con l'ospite, recapiti, eventuali dati di legale rappresentanza (tutela, curatela, ADS), codice d'accesso al portale, messaggi, ora e data degli accessi.</p>
<p><b>Finalità e basi:</b> (a) tenere i contatti e comunicare con Lei per l'assistenza dell'ospite e l'esecuzione del contratto (art. 6.1.b); (b) ricevere le informazioni sullo stato dell'ospite nei limiti della delega indicata dall'ospite o dal suo rappresentante; (c) accesso al portale familiari: base art. 6.1.a, consenso revocabile; (d) obblighi di legge e tutela dei diritti (art. 6.1.c e 6.1.f).</p>
<p><b>Comunicazione:</b> i dati non sono diffusi; sono accessibili al personale autorizzato e ai fornitori tecnici (Google Firebase, Cloudflare). Le immagini nella galleria sono visibili solo ai familiari autorizzati e solo se è stato prestato il consenso dell'ospite o del suo rappresentante.</p>
<p><b>Regole d'uso del portale:</b> non diffondere a terzi né sui social le foto e le informazioni dell'ospite o di altri ospiti presenti nelle immagini; non condividere il proprio codice di accesso; segnalare subito smarrimenti o accessi non riconosciuti.</p>
<p><b>Conservazione:</b> per la durata del rapporto di ospitalità e successivamente per il periodo indicato nell'informativa dell'ospite. <b>Diritti e reclamo:</b> come nell'informativa all'ospite (Allegato B, punto 8).</p>
${FIRMA('Firma per ricevuta (familiare / referente)')}` });

  /* ---------------- D ---------------- */
  A.push({ id: 'D', titolo: 'Allegato D – Informativa al personale e agli operatori in appalto', html: `
<p class="center"><b>INFORMATIVA AL PERSONALE (DIPENDENTI, COLLABORATORI, LIBERI PROFESSIONISTI E LAVORATORI DI {{reload_nome}})</b></p>
<p><b>Titolare:</b> {{titolare_nome}}, {{titolare_sede}}. Per i lavoratori di {{reload_nome}}, quest'ultima è titolare autonomo dei dati relativi al rapporto di lavoro con il proprio personale (paghe, malattie, sorveglianza sanitaria, formazione) e {{titolare_nome}} tratta soltanto i dati necessari ad abilitare il lavoratore al servizio e a garantire la sicurezza dei dati degli ospiti.</p>
<table class="t small"><thead><tr><th>Dati</th><th>Finalità</th><th>Base</th><th>Conservazione</th></tr></thead><tbody>
<tr><td>Nome, cognome, qualifica, email, inquadramento, P.IVA/ditta, scadenza incarico</td><td>Creare e gestire il profilo di accesso e le nomine</td><td>Art. 6.1.b e 6.1.f</td><td>Durata dell'incarico + 5 anni</td></tr>
<tr><td>Registro delle operazioni (audit log): data, ora, account, modulo, ospite interessato, tipo di operazione</td><td>Tracciabilità clinica, sicurezza, accertamento di violazioni, difesa in giudizio</td><td>Art. 6.1.c e 6.1.f (art. 32 GDPR); art. 4 L. 300/1970 per gli strumenti di lavoro</td><td>Come la cartella clinica a cui si riferiscono (10 anni – da validare)</td></tr>
<tr><td>Atto di nomina e firma digitale su tablet</td><td>Prova dell'autorizzazione al trattamento</td><td>Art. 6.1.c</td><td>Durata dell'incarico + 10 anni</td></tr>
<tr><td>Presenze e turni (se utilizzati nel gestionale)</td><td>Organizzazione del servizio</td><td>Art. 6.1.b</td><td>5 anni</td></tr>
</tbody></table>
<p>Il registro delle operazioni <b>non è utilizzato per il controllo a distanza dell'attività</b> dei lavoratori. L'eventuale uso per finalità disciplinari avviene solo nei limiti e con le garanzie previste dall'art. 4 L. 300/1970, previa informazione.</p>
<p>I dati sono comunicati a: Direzione, referente privacy, consulenti, fornitori informatici e autorità competenti. Diritti ex artt. 15–22 e reclamo al Garante: come nell'Allegato B, punto 8; per i lavoratori di Reload ci si può rivolgere anche al datore di lavoro.</p>
${FIRMA('Firma per ricevuta (operatore)')}` });

  /* ---------------- E ---------------- */
  A.push({ id: 'E', titolo: 'Allegato E – Consensi facoltativi e deleghe dell\'ospite o del suo rappresentante', html: `
<p class="center"><b>MODULO DI CONSENSI FACOLTATIVI E DELEGHE</b><br><small>Il rifiuto non incide in alcun modo sull'ospitalità né sull'assistenza.</small></p>
<p>Il/La sottoscritto/a ${F('________________________________')}, nato/a il ${F('__/__/____')}, in qualità di ${F('ospite / tutore / ADS / familiare con delega')} di ${F('________________________________')},</p>
<h4>1. Fotografie e video</h4>
<table class="t small"><thead><tr><th>Utilizzo</th><th>Acconsento</th><th>Non acconsento</th></tr></thead><tbody>
<tr><td>Fotografie in attività della vita quotidiana, conservate nell'archivio interno</td><td>☐</td><td>☐</td></tr>
<tr><td>Pubblicazione di fotografie sul portale familiari (accesso riservato ai familiari autorizzati)</td><td>☐</td><td>☐</td></tr>
<tr><td>Pubblicazione di fotografie/video su sito, social o materiale promozionale della Residenza (volto riconoscibile)</td><td>☐</td><td>☐</td></tr>
</tbody></table>
<h4>2. Portale familiari</h4>
<table class="t small"><tbody><tr><td>Attivazione dell'accesso al portale per i seguenti familiari: ${F('________________________________')}</td><td>☐ Sì &nbsp; ☐ No</td></tr></tbody></table>
<h4>3. Delega alle informazioni sanitarie e di vita quotidiana</h4>
<table class="t small"><thead><tr><th>Persona delegata (nome e rapporto)</th><th>Recapito</th><th>Informazioni autorizzate (sanitarie / organizzative / amministrative)</th></tr></thead><tbody>
<tr><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr><tr><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr>
</tbody></table>
<p class="nota">Se l'ospite non ha indicato nessuno, le informazioni sanitarie sono date al solo rappresentante legale. In situazioni di emergenza sanitaria è possibile informare i familiari anche in assenza di delega nei limiti dell'art. 9.2.c GDPR (interesse vitale).</p>
<p><b>Revoca.</b> Posso revocare ogni consenso in qualsiasi momento, senza alcuna spiegazione, comunicandolo alla Residenza; la revoca non pregiudica i trattamenti già effettuati. Ho ricevuto l'informativa (Allegato B/C).</p>
${FIRMA('Firma dell\'interessato / rappresentante legale')}` });

  /* ---------------- F ---------------- */
  A.push({ id: 'F', titolo: 'Allegato F – Atto di nomina del Responsabile del trattamento (art. 28 GDPR) – {{reload_nome}}', html: `
<p class="center"><b>ATTO DI DESIGNAZIONE A RESPONSABILE DEL TRATTAMENTO DEI DATI PERSONALI</b><br>(art. 28 Regolamento UE 2016/679)</p>
<p>Tra <b>{{titolare_nome}}</b>, C.F./P.IVA {{titolare_cf}}, con sede in {{titolare_sede}}, rappresentata da {{legale_rappresentante}} (di seguito «Titolare»)</p>
<p>e <b>{{reload_nome}}</b>, con sede in {{reload_sede}}, C.F./P.IVA {{reload_cf}}, rappresentata da {{reload_rapp}} (di seguito «Responsabile»), appaltatore dei servizi di cui al contratto del {{reload_contratto_data}} ({{reload_oggetto}}) (di seguito «Contratto»),</p>
<p class="nota">Dati societari del Responsabile: da confermare con visura camerale (cap. 4 del Manuale).</p>
<h4>Premesse</h4>
<p>Per l'esecuzione del Contratto il Responsabile mette a disposizione personale che tratta dati personali, anche relativi alla salute, di ospiti della {{struttura}}, per conto e nell'interesse del Titolare. Il Responsabile dichiara di presentare garanzie sufficienti per mettere in atto misure tecniche e organizzative adeguate (art. 28.1).</p>
<h4>Art. 1 – Oggetto, durata, natura e finalità</h4>
<p>Il Responsabile tratta i dati esclusivamente per eseguire il Contratto: consultazione, inserimento e aggiornamento dei dati nel gestionale e nei registri cartacei; comunicazioni di servizio. La durata coincide con quella del Contratto. <b>Tipo di dati:</b> identificativi, di contatto, economico-sociali, relativi alla salute. <b>Interessati:</b> ospiti, loro familiari/referenti. Il Titolare resta titolare delle finalità e dei mezzi.</p>
<h4>Art. 2 – Obblighi del Responsabile</h4>
<ol type="a">
 <li>trattare i dati solo su istruzione documentata del Titolare (Allegati G e M), anche per eventuali trasferimenti extra-UE, che sono vietati senza autorizzazione scritta;</li>
 <li>garantire che le persone autorizzate al trattamento si siano impegnate alla riservatezza o abbiano un obbligo legale di riservatezza; fornire loro istruzioni scritte e formazione; comunicare al Titolare l'elenco aggiornato e <b>ogni variazione prima</b> dell'attivazione o della cessazione dell'accesso;</li>
 <li>adottare tutte le misure di sicurezza dell'art. 32, almeno equivalenti a quelle descritte nel cap. 7 del Manuale, incluso l'uso esclusivo di credenziali personali;</li>
 <li>non ricorrere a un altro responsabile (sub-responsabile) senza autorizzazione scritta, specifica o generale, del Titolare; in caso di autorizzazione generale informare di modifiche previste dando la possibilità di opporsi; imporre al sub-responsabile gli stessi obblighi;</li>
 <li>assistere il Titolare, con misure tecniche e organizzative adeguate, nel dare seguito alle richieste degli interessati: inoltrare al Titolare <b>entro 2 giorni lavorativi</b> ogni richiesta ricevuta, senza rispondere direttamente;</li>
 <li>assistere il Titolare nel garantire il rispetto degli artt. 32–36 (sicurezza, violazioni, DPIA, consultazione preventiva);</li>
 <li>notificare al Titolare ogni violazione dei dati senza ingiustificato ritardo e <b>comunque entro 24 ore</b> dalla conoscenza, con le informazioni dell'art. 33.3 e collaborare alla gestione;</li>
 <li>a scelta del Titolare, cancellare o restituire tutti i dati al termine del Contratto e cancellare le copie esistenti, salvo obbligo di conservazione di legge, rilasciando dichiarazione scritta; <b>disattivare i profili di accesso il giorno di cessazione</b>;</li>
 <li>mettere a disposizione del Titolare tutte le informazioni necessarie per dimostrare il rispetto degli obblighi e consentire e contribuire ad audit, ispezioni e verifiche (almeno una l'anno, con preavviso di 7 giorni, salvo urgenza);</li>
 <li>tenere il registro dei trattamenti svolti per conto del Titolare (art. 30.2 – Allegato A-bis) e, se tenuto, designare il proprio DPO;</li>
 <li>informare il Titolare se ritiene che un'istruzione violi il GDPR (art. 28.3).</li>
</ol>
<h4>Art. 3 – Obblighi del Titolare</h4>
<p>Il Titolare fornisce istruzioni documentate, informa gli interessati, rende disponibili gli strumenti e le formazioni di sistema, e risponde ai diritti degli interessati e alle autorità.</p>
<h4>Art. 4 – Responsabilità e danni</h4>
<p>Il Responsabile risponde per il danno causato dal trattamento solo se non ha adempiuto agli obblighi del GDPR specificamente diretti ai responsabili o ha agito in modo difforme o contrario alle legittime istruzioni del Titolare (art. 82.2). {{clausola_manleva}}</p>
<h4>Art. 5 – Autonomia dei rapporti</h4>
<p>Per i dati dei propri lavoratori il Responsabile agisce in qualità di titolare autonomo. Resta ferma la responsabilità del Responsabile quale datore di lavoro per formazione, salute e sicurezza e retribuzioni.</p>
<h4>Art. 6 – Efficacia e modifiche</h4>
<p>Il presente atto integra il Contratto e prevale in caso di conflitto sulle materie di protezione dati. Modifiche solo per iscritto.</p>
<p>Luogo e data ${F('________________')}</p>
<div class="firme"><div><div class="linea"></div>Il Titolare – {{titolare_nome}}</div><div><div class="linea"></div>Il Responsabile – {{reload_nome}}</div></div>
<p class="nota">Documento modello, da sottoporre al consulente legale insieme al contratto di appalto prima della sottoscrizione. Per accettazione specifica delle clausole artt. 2.d, 2.g, 2.i, 4 (artt. 1341–1342 c.c., se applicabili): firma ${F('____________')}</p>` });

  /* ---------------- G ---------------- */
  A.push({ id: 'G', titolo: 'Allegato G – Autorizzazione al trattamento e istruzioni operative alle persone autorizzate (art. 29 GDPR; art. 2-quaterdecies Codice)', html: `
<p class="center"><b>LETTERA DI AUTORIZZAZIONE E ISTRUZIONI AL TRATTAMENTO</b></p>
<p>{{titolare_nome}}, titolare del trattamento, autorizza ${F('Sig./Sig.ra _______________________')}, con incarico di ${F('________')}, inquadrato/a ${F('Interno / Reload S.p.A. / Libero professionista')}, a trattare i dati personali, anche relativi alla salute, degli ospiti e dei loro familiari per le sole finalità e nell'ambito dei moduli del gestionale corrispondenti al proprio profilo (cap. 8 del Manuale), seguendo le istruzioni seguenti.</p>
<ol>
 <li><b>Segreto e riservatezza.</b> Mantenere il segreto sui dati e sulle informazioni apprese, anche dopo la cessazione dell'incarico.</li>
 <li><b>Credenziali.</b> Usare solo le proprie credenziali; non comunicarle né salvarle in modo visibile; cambiare la password se sospetta compromissione; non lasciare la sessione aperta (il sistema la chiude dopo 5 minuti).</li>
 <li><b>Minimo necessario.</b> Consultare solo i dati degli ospiti che segue; non cercare dati per curiosità; non estrarre elenchi senza necessità.</li>
 <li><b>Correttezza.</b> Registrare dati veritieri, pertinenti e aggiornati; le rettifiche si fanno nel sistema e restano tracciate.</li>
 <li><b>Comunicazioni.</b> Fornire informazioni sanitarie solo all'ospite, al rappresentante legale e ai delegati indicati in anagrafica; per telefono verificare l'identità. Nessuna notizia a conoscenti, giornalisti, altre persone.</li>
 <li><b>Canali e dispositivi.</b> Divieto di WhatsApp, SMS, social, email personali e fotografie con smartphone personale per dati o immagini degli ospiti; divieto di copiare dati su chiavette o dispositivi non autorizzati.</li>
 <li><b>Stampe e carta.</b> Stampare solo se necessario; non lasciare documenti incustoditi; riporli negli armadi o distruggerli con il tritadocumenti.</li>
 <li><b>Incidenti.</b> Segnalare <b>immediatamente</b> al referente privacy o alla Direzione ogni perdita, errore di invio, accesso anomalo, tablet smarrito (pulsante «Segnala incidente privacy» o telefono).</li>
 <li><b>Richieste degli interessati.</b> Inoltrare al referente privacy senza rispondere nel merito.</li>
 <li><b>Controlli.</b> L'uso del sistema è tracciato (audit log). I dati dei log sono usati per sicurezza, tracciabilità clinica e difesa in giudizio, e per verifiche disciplinari solo nei limiti dell'art. 4 L. 300/1970.</li>
 <li><b>Formazione.</b> Partecipare alla formazione iniziale e annuale. Il mancato rispetto delle istruzioni può comportare conseguenze disciplinari e responsabilità civili e penali.</li>
</ol>
<p><b>Per i lavoratori di {{reload_nome}}:</b> la presente autorizzazione è conferita in esecuzione dell'atto art. 28 (Allegato F) e non sostituisce le istruzioni del datore di lavoro.</p>
<p>Data ${F('__/__/____')}</p>
<div class="firme"><div><div class="linea"></div>Il Titolare / Referente delegato</div><div><div class="linea"></div>Per presa visione e accettazione – l'autorizzato</div></div>
<h4>Designazione del referente interno privacy (delega organizzativa)</h4>
<p>Il Titolare designa {{referente_nome}} quale referente interno privacy con i compiti del cap. 3 del Manuale (gestione registri, richieste, violazioni, nomine, formazione, rapporti con l'autorità). La designazione non comporta la qualifica di responsabile del trattamento (art. 28) né di DPO e non solleva il Titolare dalle proprie responsabilità.</p>
${FIRMA('Il Titolare / per accettazione il referente')}
<p class="nota">La stampa dell'atto individuale, con firma su tablet, si ottiene dalla pagina «Registro Privacy &amp; Audit › Atti di nomina».</p>` });

  /* ---------------- H ---------------- */
  A.push({ id: 'H', titolo: 'Allegato H – Procedura di gestione delle violazioni (data breach) e modulo di valutazione', html: `
<h4>1. Flusso decisionale</h4>
<ol>
 <li><b>Rilevazione</b> → <b>Segnalazione</b> al referente (tempo zero = conoscenza da parte di chiunque nell'organizzazione).</li>
 <li><b>Contenimento</b>: bloccare l'account, recuperare il dispositivo, ritirare il documento, avvisare il destinatario errato e chiederne la cancellazione.</li>
 <li><b>Valutazione del rischio</b> con la matrice (punto 2).</li>
 <li><b>Notifica al Garante entro 72 ore</b> se il rischio non è «improbabile»; notifica a mezzo del servizio online (<i>garanteprivacy.it › Notifica di una violazione dei dati personali</i>).</li>
 <li><b>Comunicazione agli interessati</b> se il rischio è elevato.</li>
 <li><b>Registrazione</b> nel registro violazioni e <b>azioni correttive</b> (formazione, modifica di procedure, misure tecniche).</li>
</ol>
<h4>2. Matrice di valutazione</h4>
<table class="t small"><thead><tr><th>Fattore</th><th>Domande</th><th>Punteggio (1–3)</th></tr></thead><tbody>
<tr><td>Tipo di dati</td><td>Salute? Documenti? Immagini? Credenziali?</td><td>3 se salute/immagini/credenziali</td></tr>
<tr><td>Numero interessati</td><td>Uno, pochi o tutti gli ospiti?</td><td>1–3</td></tr>
<tr><td>Identificabilità</td><td>Gli interessati sono facilmente identificabili?</td><td>1–3</td></tr>
<tr><td>Natura della violazione</td><td>Riservatezza / integrità / disponibilità</td><td>1–3</td></tr>
<tr><td>Destinatario</td><td>Persona affidabile, terzo ignoto, pubblico?</td><td>1–3</td></tr>
<tr><td>Vulnerabilità degli interessati</td><td>Anziani non autosufficienti</td><td>3 (sempre)</td></tr>
<tr><td>Rimedi</td><td>Dato recuperato o cifrato? Rimosso in tempo?</td><td>Riduce di 1</td></tr>
</tbody></table>
<p>Punteggio ≤ 8: rischio basso (solo registrazione, motivata); 9–14: rischio (notifica al Garante); ≥ 15: rischio elevato (notifica + comunicazione agli interessati). Il referente può sempre scegliere un livello superiore.</p>
<h4>3. Contenuto minimo della notifica (art. 33.3)</h4>
<ul><li>Natura della violazione, categorie e numero (anche approssimativo) di interessati e di registrazioni;</li><li>nome e contatti del DPO o del referente;</li><li>probabili conseguenze;</li><li>misure adottate o proposte; l'indicazione dei motivi di un eventuale ritardo.</li></ul>
<h4>4. Esempi pratici</h4>
<table class="t small"><thead><tr><th>Caso</th><th>Esito di norma</th></tr></thead><tbody>
<tr><td>Foto di un ospite inviata per errore in un gruppo WhatsApp</td><td>Rischio: registrazione + valutazione; probabile notifica; richiesta di cancellazione ai membri del gruppo</td></tr>
<tr><td>Tablet smarrito con sessione scaduta e dispositivo protetto</td><td>Rischio basso se verificato il blocco; registrazione, cambio password</td></tr>
<tr><td>Email con dati sanitari all'indirizzo sbagliato</td><td>Notifica; richiesta di cancellazione</td></tr>
<tr><td>Ex operatore accede dopo la cessazione</td><td>Notifica; verifica dell'audit; disattivazione immediata</td></tr>
</tbody></table>
<p class="nota">Il registro dinamico si compila dalla pagina Privacy › Violazioni, che calcola la scadenza delle 72 ore. Il modulo di segnalazione è disponibile anche da tablet.</p>` });

  /* ---------------- I ---------------- */
  A.push({ id: 'I', titolo: 'Allegato I – Procedura e modulo per l\'esercizio dei diritti degli interessati', html: `
<p class="center"><b>MODULO DI RICHIESTA DI ESERCIZIO DEI DIRITTI (artt. 15–22 GDPR)</b></p>
<p>Al Titolare: {{titolare_nome}} – {{titolare_email}} – PEC {{titolare_pec}}</p>
<p>Il/La sottoscritto/a ${F('________________________________')}, nato/a a ${F('____________')} il ${F('__/__/____')}, C.F. ${F('________________')}, in qualità di ${F('interessato / rappresentante legale / delegato')} di ${F('________________________________')} (allegare documento d'identità e, se del caso, titolo di rappresentanza o delega), chiede di esercitare il seguente diritto:</p>
<p>☐ Accesso ai dati (art. 15) &nbsp; ☐ Rettifica (art. 16) &nbsp; ☐ Cancellazione (art. 17) &nbsp; ☐ Limitazione (art. 18) &nbsp; ☐ Portabilità (art. 20) &nbsp; ☐ Opposizione (art. 21) &nbsp; ☐ Revoca di consenso (art. 7.3)</p>
<p>Dettagli della richiesta: ${F('_____________________________________________________________')}</p>
<p>Modalità di ricezione della risposta: ☐ email &nbsp; ☐ PEC &nbsp; ☐ ritiro presso la Residenza</p>
${FIRMA('Firma del richiedente')}
<h4>Scheda interna di gestione</h4>
<table class="t small"><tbody>
<tr><td>Data di ricevimento (giorno 0)</td><td>${F()}</td><td>Scadenza (1 mese)</td><td>${F()}</td></tr>
<tr><td>Identità verificata con</td><td>${F()}</td><td>Titolo di rappresentanza</td><td>${F()}</td></tr>
<tr><td>Esito</td><td colspan="3">☐ Accolta &nbsp; ☐ Accolta in parte &nbsp; ☐ Respinta (motivo: __________) &nbsp; ☐ Proroga comunicata il __/__/____</td></tr>
<tr><td>Data risposta</td><td>${F()}</td><td>Operatore / referente</td><td>${F()}</td></tr>
</tbody></table>
<p class="nota">Registrazione e conteggio dei termini nella pagina Privacy › Richieste. Il diritto di reclamo al Garante va sempre indicato nella risposta.</p>` });
})();
