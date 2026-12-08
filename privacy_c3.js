/* MANUALE PRIVACY – File 3/3: Allegati J–S */
window.PrivacyDoc = window.PrivacyDoc || { manuale: [], allegati: [] };
(function () {
  const A = window.PrivacyDoc.allegati;
  const F = (t) => `<span class="campo">${t || ''}</span>`;
  const FIRMA = (chi) => `<div class="firme"><div><div class="linea"></div>${chi}<br><small>(luogo e data ____________________)</small></div></div>`;

  /* ---------------- J ---------------- */
  A.push({ id: 'J', titolo: 'Allegato J – Valutazione d\'impatto sulla protezione dei dati (DPIA, art. 35)', html: `
<p><b>Trattamento valutato:</b> gestione informatizzata e cartacea dell'assistenza e dell'amministrazione degli ospiti della {{struttura}} (gestionale desktop e tablet, portale familiari). <b>Titolare:</b> {{titolare_nome}}. <b>Data:</b> {{data_redazione}} – v. {{versione}}. <b>DPO:</b> {{dpo_riga}}.</p>
<h4>1. Descrizione sistematica</h4>
<ul>
 <li><b>Natura:</b> raccolta, registrazione, consultazione, comunicazione, conservazione di dati; archivi in cloud (Google Firebase: Realtime Database in europe-west1; Storage e Firestore) con interfaccia web pubblicata su Cloudflare Pages.</li>
 <li><b>Ambito:</b> {{posti}} posti; dati relativi alla salute; anziani anche non autosufficienti; familiari; personale interno e di {{reload_nome}}; durata fino a 10 anni.</li>
 <li><b>Contesto:</b> soggetti vulnerabili che non sempre possono esercitare i propri diritti; stretta dipendenza dal personale; utilizzo di tablet in reparto.</li>
 <li><b>Finalità:</b> assistenza, tutela della salute, adempimenti di legge, amministrazione.</li>
</ul>
<h4>2. Necessità e proporzionalità</h4>
<p>Base giuridica 6.1.b/6.1.c e 9.2.h (cure); minimizzazione (accessi per profilo; maschera di oscuramento); limitazione della conservazione (Allegato L); informazione (Allegati B–E); diritti (Allegato I); responsabili vincolati da contratto (Allegato F); trasferimenti extra-UE: da escludere o garantire (cap. 14).</p>
<h4>3. Rischi per gli interessati e misure</h4>
<table class="t small"><thead><tr><th>Rischio</th><th>Probab.</th><th>Gravità</th><th>Misure esistenti</th><th>Rischio residuo / Azioni</th></tr></thead><tbody>
<tr><td>Accesso non autorizzato ai dati sanitari (credenziali condivise, tablet incustodito)</td><td>Media</td><td>Alta</td><td>Account personali; blocco in 5 min; regole DB; audit; formazione</td><td>Medio → attivare MFA per la gestione; vista ridotta per OSS</td></tr>
<tr><td>Divulgazione accidentale (foto, messaggi, WhatsApp)</td><td>Media</td><td>Alta</td><td>Disciplinare; consensi separati; portale con codice</td><td>Medio → controlli a campione, formazione, divieto smartphone personali</td></tr>
<tr><td>Perdita o alterazione dei dati</td><td>Bassa</td><td>Alta</td><td>Archivio eliminati; audit immutabile; cloud ridondato</td><td>Medio → backup periodico documentato; prova di ripristino</td></tr>
<tr><td>Indisponibilità del sistema durante l'assistenza</td><td>Bassa</td><td>Media</td><td>Procedura cartacea di emergenza; export</td><td>Basso → stampa quotidiana di terapia e diete</td></tr>
<tr><td>Accesso da Paesi extra-UE (supporto fornitori)</td><td>Bassa</td><td>Media</td><td>DPA con SCC/DPF; RTDB in UE</td><td>Medio → verificare località Storage/Firestore</td></tr>
<tr><td>Accessi non revocati (fine appalto, cessazione)</td><td>Media</td><td>Alta</td><td>Sospensione profilo; scadenza incarico; revisione semestrale</td><td>Basso con controllo di processo</td></tr>
<tr><td>Uso improprio dei log per controllo dei lavoratori</td><td>Bassa</td><td>Media</td><td>Informativa D; limiti art. 4 L. 300/1970</td><td>Basso → eventuale accordo/autorizzazione se si usano controlli</td></tr>
</tbody></table>
<h4>4. Esito</h4>
<p>Con le misure in essere e con le azioni di miglioramento programmate (cap. 8 e Allegato O), il rischio residuo è considerato <b>accettabile</b>. Non risulta necessaria la consultazione preventiva del Garante (art. 36) finché le azioni sono completate; in caso contrario il Titolare sentirà il DPO.</p>
<p>Parere del DPO: ${F('_____________________________')} &nbsp; Parere degli interessati o dei loro rappresentanti (se raccolto): ${F('________')}</p>
<p>Riesame: ogni 12 mesi o a ogni modifica sostanziale.</p>
${FIRMA('Il Titolare')}
<div class="avviso">Valutazione preparata sulla base delle caratteristiche note del gestionale; i giudizi di probabilità e gravità vanno confermati dal Titolare con il consulente.</div>` });

  /* ---------------- K ---------------- */
  A.push({ id: 'K', titolo: 'Allegato K – Valutazione sulla designazione del DPO (art. 37)', html: `
<table class="t small"><thead><tr><th>Criterio art. 37.1</th><th>Analisi</th><th>Esito</th></tr></thead><tbody>
<tr><td>(a) autorità o organismo pubblico</td><td>{{titolare_nome}} è un soggetto privato.</td><td>No</td></tr>
<tr><td>(b) attività principali che richiedono monitoraggio regolare e sistematico su larga scala</td><td>Non c'è osservazione sistematica degli interessati oltre alla registrazione assistenziale necessaria.</td><td>No (salvo videosorveglianza estesa)</td></tr>
<tr><td>(c) attività principali = trattamento su larga scala di categorie particolari di dati</td><td>Il trattamento di dati sanitari è l'attività principale. Fattori di «larga scala» (WP243): numero degli interessati ({{posti}} posti ma turnover nel tempo, familiari collegati), volume e varietà, durata (fino a 10 anni), portata geografica (locale). Il Garante (7 marzo 2019) ha indicato come obbligati ospedali privati, case di cura, RSA e non i singoli professionisti.</td><td>Valutazione di confine</td></tr>
<tr><td>Altri elementi</td><td>Soggetti vulnerabili; appaltatore appartenente a un gruppo di grandi dimensioni; uso di cloud; intensità del trattamento.</td><td>Aggravanti</td></tr>
</tbody></table>
<p><b>Conclusione tecnica:</b> la designazione non è strettamente obbligatoria con certezza per una struttura di {{posti}} posti, ma il criterio (c) è di confine e l'attività è assimilabile a quella delle RSA. In caso di controllo, sostenere l'assenza di DPO richiede una motivazione solida. <b>Raccomandazione del Manuale: designare un DPO esterno</b> (art. 37.6) e comunicarne i dati al Garante; in alternativa, conservare questa valutazione firmata e riesaminarla ogni anno.</p>
<p><b>Decisione del Titolare:</b> {{dpo_decisione}}</p>
<p>☐ Designato DPO: ${F('________')} in data ${F('__/__/____')} – dati di contatto pubblicati nelle informative e comunicati al Garante.<br>☐ Non designato: motivazione documentata ${F('________')} – riesame il ${F('__/__/____')}</p>
${FIRMA('Il Titolare')}` });

  /* ---------------- L ---------------- */
  A.push({ id: 'L', titolo: 'Allegato L – Piano di conservazione e di scarto', html: `
<h4>1. Termini proposti</h4>
<table class="t small"><thead><tr><th>Documento / dato</th><th>Termine</th><th>Fonte / criterio</th><th>Dopo la scadenza</th></tr></thead><tbody>
<tr><td>Contratto, condizioni d'ingresso, anagrafica, consensi</td><td>{{ret_cartella}} dalla dimissione</td><td>Prescrizione ordinaria art. 2946 c.c.; tutela dei diritti</td><td>Cancellazione / anonimizzazione</td></tr>
<tr><td>Cartella socio-sanitaria (diario, B.I.N.A., P.A.I., parametri, terapie, infortuni)</td><td>{{ret_cartella}} dalla dimissione (da validare con normativa regionale)</td><td>Responsabilità sanitaria (art. 2236 c.c.; L. 24/2017) e indicazioni regionali</td><td>Cancellazione con verbale</td></tr>
<tr><td>Registri OSS e giornalieri</td><td>5 anni (o in cartella)</td><td>Fini di controllo di qualità</td><td>Cancellazione</td></tr>
<tr><td>Fatture, rette, incassi, scritture contabili</td><td>{{ret_contabile}}</td><td>Art. 2220 c.c.; art. 22 DPR 600/1973</td><td>Cancellazione</td></tr>
<tr><td>Alloggiati Web (ricevute di invio)</td><td>5 anni</td><td>Prassi di controllo di P.S.</td><td>Cancellazione</td></tr>
<tr><td>Dati personale (profilo, nomine)</td><td>Durata + 10 anni (nomine); 5 anni (resto)</td><td>Difesa in giudizio; sicurezza</td><td>Cancellazione</td></tr>
<tr><td>Audit log</td><td>Come la cartella di riferimento (non meno di 6 mesi per gli accessi degli amministratori di sistema)</td><td>Provv. Garante 27/11/2008; tracciabilità clinica</td><td>Cancellazione</td></tr>
<tr><td>Reclami e questionari</td><td>3 anni</td><td>Qualità</td><td>Cancellazione</td></tr>
<tr><td>Fotografie nell'archivio interno</td><td>Fino a revoca o 2 anni dalla dimissione</td><td>Consenso</td><td>Cancellazione</td></tr>
<tr><td>Video di sicurezza (se presenti)</td><td>Massimo 72 ore</td><td>Provv. Garante videosorveglianza; EDPB 3/2019</td><td>Sovrascrittura</td></tr>
<tr><td>Registro violazioni, richieste interessati, formazione, nomine, verbali</td><td>10 anni</td><td>Accountability</td><td>Cancellazione</td></tr>
</tbody></table>
<div class="avviso"><b>Da validare con il consulente:</b> il termine di 10 anni è prudenziale. Un termine più breve è difendibile solo se la valutazione del rischio di contenzioso lo consente. Modificare in modo coerente informative (Allegati B–D) e variabili del Manuale.</div>
<h4>2. Procedura di scarto</h4>
<ol><li>Ogni gennaio il referente estrae dall'Archivio storico gli ospiti dimessi/deceduti il cui termine è scaduto.</li><li>La Direzione verifica l'assenza di contenziosi o richieste di autorità.</li><li>Cancellazione dei dati dal gestionale e dalle copie di sicurezza, distruzione dei documenti cartacei, annotazione nel verbale.</li></ol>
<h4>3. Verbale di scarto</h4>
<table class="t small"><thead><tr><th>Data</th><th>Elenco (iniziali/ID)</th><th>Categoria</th><th>Modalità</th><th>Firma</th></tr></thead><tbody>
<tr><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr>
</tbody></table>` });

  /* ---------------- M ---------------- */
  A.push({ id: 'M', titolo: 'Allegato M – Disciplinare per l\'uso degli strumenti e per la sicurezza dei dati', html: `
<h4>1. Postazioni e tablet</h4>
<ul><li>Accedere solo con la propria email e password; la password deve avere almeno 12 caratteri, non essere riutilizzata e non essere scritta su post-it.</li><li>Bloccare/uscire dal gestionale se ci si allontana (la sessione si chiude comunque dopo 5 minuti).</li><li>I tablet restano nei locali assistenziali, in custodia, mai in auto o a casa; in caso di smarrimento avvisare subito la Direzione per sospendere gli accessi.</li><li>Non installare app, non collegare chiavette né dispositivi personali.</li></ul>
<h4>2. Comunicazioni</h4>
<ul><li>Informazioni sanitarie solo a persone autorizzate (delega in anagrafica). Per telefono verificare l'identità e richiamare se necessario.</li><li><b>Vietati</b> WhatsApp, Telegram, social, SMS ed email personali per dati o immagini degli ospiti. Per le comunicazioni ai familiari usare il portale o i canali ufficiali della Residenza.</li><li>Non parlare di ospiti in luoghi aperti o in presenza di visitatori.</li></ul>
<h4>3. Fotografie e video</h4>
<ul><li>Si scattano solo con il dispositivo della Residenza e solo per ospiti con il consenso (Allegato E). Chi non ha consentito non appare nell'immagine.</li><li>È vietato pubblicare immagini o notizie sui social a titolo personale.</li></ul>
<h4>4. Carta</h4>
<ul><li>Cartelle e registri negli armadi chiusi; scrivania libera a fine turno; stampe distrutte con il tritadocumenti.</li></ul>
<h4>5. Uso corretto del gestionale</h4>
<ul><li>Aprire le schede solo degli ospiti di cui ci si occupa; inserire dati veritieri; non cancellare ma rettificare (tutte le azioni sono tracciate).</li><li>Il «Privacy Shield» oscura i dati in presenza di terzi.</li></ul>
<h4>6. Segnalazioni</h4>
<ul><li>Ogni incidente o dubbio va segnalato subito (pulsante «Segnala incidente privacy» o al referente). Segnalare non comporta sanzioni; nascondere sì.</li></ul>
<p>Il lavoratore dichiara di aver letto e ricevuto il Disciplinare.</p>
<div class="firme"><div><div class="linea"></div>L'operatore<br><small>(nome e data)</small></div></div>` });

  /* ---------------- N ---------------- */
  A.push({ id: 'N', titolo: 'Allegato N – Piano di formazione e verbale di formazione', html: `
<h4>1. Piano annuale</h4>
<table class="t small"><thead><tr><th>Destinatari</th><th>Contenuti</th><th>Durata</th><th>Periodicità</th></tr></thead><tbody>
<tr><td>Tutto il personale (compreso Reload) al primo accesso</td><td>Principi GDPR; segreto; uso del gestionale e dei tablet; incidenti; ruolo degli interessati; Disciplinare</td><td>2 ore</td><td>Prima dell'attivazione</td></tr>
<tr><td>Tutto il personale</td><td>Aggiornamento: casi reali, errori frequenti (WhatsApp, foto), novità normative</td><td>1–2 ore</td><td>Annuale</td></tr>
<tr><td>Direzione e referente</td><td>Registro, DPIA, violazioni, diritti, ispezioni</td><td>4 ore</td><td>Annuale</td></tr>
<tr><td>Amministratori di sistema</td><td>Sicurezza dei dati, regole del database, backup</td><td>2 ore</td><td>Annuale</td></tr>
</tbody></table>
<h4>2. Verbale di formazione</h4>
<p>Data ${F('__/__/____')} – Durata ${F('____')} – Docente ${F('____________')} – Argomenti ${F('______________________________')}</p>
<table class="t small"><thead><tr><th>N.</th><th>Nome e cognome</th><th>Inquadramento</th><th>Firma</th></tr></thead><tbody>
<tr><td>1</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr><tr><td>2</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr><tr><td>3</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr><tr><td>4</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr><tr><td>5</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr><tr><td>6</td><td>${F()}</td><td>${F()}</td><td>${F()}</td></tr>
</tbody></table>
<p class="nota">Registrare la sessione anche nella pagina Privacy › Formazione: il sistema avvisa quando un operatore non ha formazione negli ultimi 12 mesi.</p>` });

  /* ---------------- O ---------------- */
  A.push({ id: 'O', titolo: 'Allegato O – Checklist misure di sicurezza (art. 32) e piano di miglioramento', html: `
<table class="t small"><thead><tr><th>N.</th><th>Misura</th><th>Stato</th><th>Evidenza / azione</th><th>Scadenza</th></tr></thead><tbody>
<tr><td>1</td><td>Account personali per tutti gli operatori</td><td>✔ Attuato</td><td>Team</td><td>—</td></tr>
<tr><td>2</td><td>Blocco automatico di sessione (5 min)</td><td>✔ Attuato</td><td>auth_gate.js</td><td>—</td></tr>
<tr><td>3</td><td>Regole DB pubblicate in Firebase (console ‑ Regole)</td><td>☐ Da verificare</td><td>Firebase › Realtime Database › Regole = <code>database.rules.json</code> più recente (incluso nodo <code>privacy</code>)</td><td>Subito</td></tr>
<tr><td>4</td><td>Regole Firestore e Storage pubblicate</td><td>☐ Da verificare</td><td>Console Firebase</td><td>Subito</td></tr>
<tr><td>5</td><td>Audit log immutabile</td><td>✔ Attuato</td><td>Regole <code>audit_logs</code></td><td>—</td></tr>
<tr><td>6</td><td>Autenticazione a due fattori per profili di gestione</td><td>☐ Da attivare</td><td>Firebase Authentication › MFA (richiede piano Identity Platform) o policy equivalente</td><td>entro 6 mesi</td></tr>
<tr><td>7</td><td>Località dei dati Storage/Firestore in UE</td><td>☐ Da verificare</td><td>Console › Impostazioni progetto</td><td>Subito</td></tr>
<tr><td>8</td><td>Backup periodico documentato e prova di ripristino</td><td>☐ Da attuare</td><td>Esportazione mensile del database; prova annuale</td><td>Subito</td></tr>
<tr><td>9</td><td>Profili con accesso limitato per area (OSS non vedono diagnosi/economico)</td><td>☐ Parziale</td><td>Piano cap. 8</td><td>entro 6 mesi</td></tr>
<tr><td>10</td><td>Nomina firmata per ogni operatore, anche Reload</td><td>☐ Da verificare</td><td>Pannello Stato di conformità</td><td>Subito</td></tr>
<tr><td>11</td><td>Atto art. 28 con Reload firmato</td><td>☐ Da fare</td><td>Allegato F</td><td>Subito</td></tr>
<tr><td>12</td><td>Informativa consegnata a tutti gli ospiti presenti</td><td>☐ Da verificare</td><td>Pannello Stato di conformità</td><td>Subito</td></tr>
<tr><td>13</td><td>Formazione privacy svolta e registrata</td><td>☐ Da fare</td><td>Allegato N</td><td>entro 60 giorni</td></tr>
<tr><td>14</td><td>Registro violazioni attivo e personale informato</td><td>✔ Attuato con la pagina Privacy</td><td>Privacy › Violazioni</td><td>—</td></tr>
<tr><td>15</td><td>Armadi chiusi per documentazione cartacea</td><td>☐ Da verificare</td><td>Sopralluogo</td><td>Subito</td></tr>
<tr><td>16</td><td>Disattivazione account alla cessazione</td><td>☐ Procedura da adottare</td><td>Cap. 8</td><td>Subito</td></tr>
<tr><td>17</td><td>Cifratura dei dispositivi (tablet, PC)</td><td>☐ Da verificare</td><td>Impostazioni dispositivi</td><td>entro 3 mesi</td></tr>
</tbody></table>` });

  /* ---------------- P ---------------- */
  A.push({ id: 'P', titolo: 'Allegato P – Fascicolo ispettivo: documenti da esibire e risposte tipiche', html: `
<h4>1. Documenti da avere pronti</h4>
<table class="t small"><thead><tr><th>N.</th><th>Documento</th><th>Dove</th><th>☐</th></tr></thead><tbody>
<tr><td>1</td><td>Manuale privacy firmato e relativi allegati</td><td>Pagina Privacy › Manuale (stampa)</td><td>☐</td></tr>
<tr><td>2</td><td>Registro dei trattamenti (All. A)</td><td>Manuale</td><td>☐</td></tr>
<tr><td>3</td><td>Atto art. 28 con Reload firmato e visura aggiornata</td><td>Archivio fornitori</td><td>☐</td></tr>
<tr><td>4</td><td>Atti di nomina firmati di tutti gli operatori</td><td>Registro Privacy &amp; Audit › Atti di nomina</td><td>☐</td></tr>
<tr><td>5</td><td>Informative e consensi di un campione di ospiti</td><td>Anagrafica › «Stampa consenso»</td><td>☐</td></tr>
<tr><td>6</td><td>Registro violazioni e richieste degli interessati</td><td>Privacy › registri</td><td>☐</td></tr>
<tr><td>7</td><td>DPIA e valutazione DPO</td><td>Manuale (All. J, K)</td><td>☐</td></tr>
<tr><td>8</td><td>Piano di formazione e verbali firmati</td><td>Privacy › Formazione</td><td>☐</td></tr>
<tr><td>9</td><td>Registro fornitori e contratti/DPA (Google, Cloudflare, commercialista…)</td><td>Privacy › Fornitori</td><td>☐</td></tr>
<tr><td>10</td><td>Verbali di riesame e audit</td><td>Privacy › Verifiche</td><td>☐</td></tr>
<tr><td>11</td><td>Designazione amministratori di sistema</td><td>Registro nomine</td><td>☐</td></tr>
<tr><td>12</td><td>Prova della pubblicazione delle regole di sicurezza</td><td>Console Firebase (schermata) + <code>sicurezza/</code></td><td>☐</td></tr>
</tbody></table>
<h4>2. Domande frequenti e risposte</h4>
<table class="t small"><thead><tr><th>Domanda</th><th>Risposta e riferimento</th></tr></thead><tbody>
<tr><td>Chi è il titolare? Chi risponde della privacy?</td><td>{{titolare_nome}}; referente {{referente_nome}} (cap. 3).</td></tr>
<tr><td>Chi accede ai dati sanitari?</td><td>Solo operatori con account personale e atto di nomina; profili e matrice al cap. 8; accessi tracciati.</td></tr>
<tr><td>Come tracciate gli accessi?</td><td>Audit log immutabile con account, data, modulo e ospite (cap. 7).</td></tr>
<tr><td>Che ruolo ha Reload?</td><td>Responsabile art. 28 per il personale in appalto; atto F, nomine degli operatori, audit annuale (cap. 4).</td></tr>
<tr><td>Dove sono i dati?</td><td>Realtime Database in UE (Belgio); Storage/Firestore come da registro fornitori; hosting Cloudflare (file statici) (cap. 14).</td></tr>
<tr><td>Cosa fate se un operatore lascia l'incarico?</td><td>Sospensione del profilo il giorno stesso, disattivazione in Authentication (cap. 8).</td></tr>
<tr><td>Come gestite una violazione?</td><td>Procedura in 72 ore, registro e matrice (cap. 11, All. H).</td></tr>
<tr><td>Come gestite i consensi alle foto?</td><td>Modulo separato E, registrato in anagrafica con data e firma, revocabile (cap. 9).</td></tr>
<tr><td>Avete un DPO?</td><td>{{dpo_riga}}; valutazione All. K.</td></tr>
<tr><td>Fate la DPIA?</td><td>Sì, All. J, riesaminata annualmente.</td></tr>
<tr><td>Per quanto tempo conservate i dati?</td><td>Piano All. L; informative coerenti (cap. 13).</td></tr>
</tbody></table>` });

  /* ---------------- Q ---------------- */
  A.push({ id: 'Q', titolo: 'Allegato Q – Designazione degli amministratori di sistema', html: `
<p class="center"><b>LETTERA DI DESIGNAZIONE DELL'AMMINISTRATORE DI SISTEMA</b><br><small>Provvedimento del Garante del 27 novembre 2008 e s.m.i.</small></p>
<p>{{titolare_nome}} designa ${F('________________________')} (${F('ruolo')}) amministratore di sistema per i seguenti ambiti: ☐ console Firebase (Authentication, Realtime Database, Storage, Firestore) ☐ hosting Cloudflare Pages ☐ gestione degli account del gestionale ☐ postazioni e tablet ☐ altro ${F('________')}.</p>
<p>L'amministratore di sistema: (1) opera con credenziali nominali e, per la console, con autenticazione a più fattori ove disponibile; (2) non condivide gli accessi; (3) può accedere ai dati solo per le finalità tecniche; (4) segnala subito le violazioni; (5) gestisce le regole di sicurezza solo dopo averle provate nel simulatore; (6) conserva i log di accesso amministrativo (Google Cloud audit log) per almeno 6 mesi; (7) viene sottoposto a verifica annuale della propria attività da parte del Titolare.</p>
<p>Elenco degli amministratori di sistema: {{adm_sistema}}. L'elenco è comunicato ai lavoratori nell'informativa e conservato agli atti.</p>
<div class="firme"><div><div class="linea"></div>Il Titolare</div><div><div class="linea"></div>L'amministratore di sistema</div></div>` });

  /* ---------------- R ---------------- */
  A.push({ id: 'R', titolo: 'Allegato R – Registro dei dispositivi e dei supporti', html: `
<table class="t small"><thead><tr><th>N.</th><th>Dispositivo (PC / tablet / telefono / chiavetta)</th><th>Identificativo</th><th>Assegnatario / reparto</th><th>Blocco schermo e cifratura</th><th>Data consegna</th><th>Data ritiro</th></tr></thead><tbody>
<tr><td>1</td><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>☐ sì</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>2</td><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>☐ sì</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>3</td><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>☐ sì</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>4</td><td>${F()}</td><td>${F()}</td><td>${F()}</td><td>☐ sì</td><td>${F()}</td><td>${F()}</td></tr>
</tbody></table>` });

  /* ---------------- S ---------------- */
  A.push({ id: 'S', titolo: 'Allegato S – Verbale di riesame annuale e di audit sul Responsabile (Reload)', html: `
<p><b>Data:</b> ${F('__/__/____')} &nbsp; <b>Partecipanti:</b> ${F('________')} &nbsp; <b>Documento riesaminato:</b> Manuale v. {{versione}}</p>
<table class="t small"><thead><tr><th>Punto</th><th>Esito (OK / rilievo)</th><th>Azione / responsabile / scadenza</th></tr></thead><tbody>
<tr><td>Cambiamenti normativi o provvedimenti del Garante</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Cambiamenti in trattamenti, moduli, fornitori</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Registro trattamenti aggiornato</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Violazioni e richieste dell'anno</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Formazione svolta</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Account attivi, nomine, scadenze incarichi</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Prova di ripristino dei dati</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>DPIA e DPO riesaminate</td><td>${F()}</td><td>${F()}</td></tr>
<tr><td>Piano di miglioramento (All. O)</td><td>${F()}</td><td>${F()}</td></tr>
</tbody></table>
<h4>Audit su {{reload_nome}}</h4>
<table class="t small"><thead><tr><th>Controllo</th><th>Esito</th><th>Note</th></tr></thead><tbody>
<tr><td>Elenco nominativo del personale in servizio = profili attivi</td><td>☐ OK ☐ Rilievo</td><td>${F()}</td></tr>
<tr><td>Atti di nomina firmati e formazione svolta</td><td>☐ OK ☐ Rilievo</td><td>${F()}</td></tr>
<tr><td>Nessun uso di canali non autorizzati (WhatsApp, foto personali)</td><td>☐ OK ☐ Rilievo</td><td>${F()}</td></tr>
<tr><td>Violazioni notificate entro 24 ore</td><td>☐ OK ☐ Rilievo</td><td>${F()}</td></tr>
<tr><td>Visura camerale, DURC e dati societari aggiornati</td><td>☐ OK ☐ Rilievo</td><td>${F()}</td></tr>
<tr><td>Registro art. 30.2 tenuto (Allegato A-bis)</td><td>☐ OK ☐ Rilievo</td><td>${F()}</td></tr>
</tbody></table>
<div class="firme"><div><div class="linea"></div>Il Titolare</div><div><div class="linea"></div>Il referente privacy</div><div><div class="linea"></div>Il DPO / consulente</div></div>` });
})();
