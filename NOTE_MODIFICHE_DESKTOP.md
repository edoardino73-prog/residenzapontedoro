# Modifiche alla versione desktop - Residenza Servita Ponte D'Oro

## Corretto in questo giro
- **anagrafica_ospiti.html**: il salvataggio non cancella più dieta/allergie e dimissioni (usa update, non set); nuovi campi Tipo di posto (ordinario / pronta accoglienza) con durata massima, data certificato MMG di autosufficienza; blocco se si superano i posti autorizzati (12 + 2); avviso oltre 2 ospiti under 65; audit su creazione/modifica; codici Alloggiati a 9 cifre validati.
- **index.html**: dashboard 0/14, 0/12, 0/2 (prima 30 e 28); limite capienza = autorizzazione (costante POSTI_AUTORIZZATI); testi senza "modulo unico/30 posti" né "Autorizzazione Comune/USL"; eliminazioni di diario, infortuni, uscite, guardaroba, trasporti, animazione con conferma + copia in `archivio_eliminati` + audit; PIN non più salvato nel browser; avviso se si usa il PIN predefinito 9988; pronta accoglienza usa la durata della scheda (non più 30 fisso) ed evidenzia i superamenti.
- **terapia_farmacologica.html / parametri_vitali.html**: rimozioni con copia di archivio + audit; parametri: audit anche sull'inserimento, firma precompilata dall'operatore loggato.
- **qualita_survey.html + questionario_pubblico.html (nuovo)**: il QR apre ora una pagina pubblica che permette solo di inviare il questionario anonimo (senza nome, senza elenco né pulsanti di cancellazione); testo escapato nella tabella interna.
- **alloggiati_web.html**: accenti normalizzati in ASCII (lunghezza record corretta), nati all'estero, controllo codici a 9 cifre, dati mancanti bloccanti.
- **fascicolo_bina_pai.html**: "Certificazione B.I.N.A." rinominata "Scheda di valutazione"; Gemini riceve solo punteggio/esito (senza nome) e richiede conferma.
- **haccp_sicurezza_dash.html**: tolta la dicitura "validato digitalmente ai sensi del D.Lgs 193/07"; soglia cottura in costante SOGLIA_COTTURA_C (75 °C, da allineare al vostro piano HACCP).

## Da fare fuori dai file (non risolvibile solo con HTML)
1. Autenticazione reale (Firebase Auth email/password per operatore) e regole del database: oggi `auth != null` con login anonimo equivale ad accesso libero a chiunque abbia il link.
2. Regole per `gestionale_db/surveys`: consentire la sola scrittura da pagina pubblica, lettura solo a operatori autenticati.
3. Audit log davvero immodificabile (regola `!data.exists()` in scrittura, nessun delete) e copia mensile esterna.
4. Registro dei trattamenti, DPIA, nomine art. 28, eventuale DPO: documenti, non codice.
5. Verifica della soglia BINA (230) e della durata massima di pronta accoglienza con ATI/Comune o Regolamento interno.
6. Verifica dei codici comune Alloggiati (tabella ufficiale del portale) per ogni ospite.

## Aggiunto: conformita_rr16.html (menu «Conformità Residenza Servita»)
- **Riepilogo conformità** con semafori: capienza 12+2, under 65, certificato MMG, valutazione autosufficienza, B.I.N.A. sopra soglia senza accertamento, pronta accoglienza, documenti, personale, coordinatore, rette.
- **Autosufficienza e UVM**: stato per ospite, data accertamento, segnalazione al MMG, convocazione UVM, destinazione, contatore dei giorni (termine 360, modificabile). Compare anche nel cruscotto di index.html.
- **Personale e turni**: registro per turno (giorno/notte) con controllo OSS ogni 15 ospiti di giorno e minimo operatori di notte.
- **Documenti struttura**: autorizzazione, regolamento interno, progetto del servizio, carta dei servizi, nomina coordinatore, contratto tipo, HACCP, DVR, antincendio, agibilità, polizza (con scadenze e scansione).
- **Rette**: importo, servizi compresi ed extra, contratto, variazioni.
- **Registro ospiti** stampabile con tipo posto, autosufficienza e uscita.
- **Parametri** modificabili: termine permanenza (360 gg: fonte stampa regionale dic. 2024, la data di inizio del conteggio va verificata sul testo di legge), rapporto OSS 15, notte 1, under 65 max 2, soglia BINA 230.

## Consegne OSS per argomento: registri docce ed evacuazioni (nuovo)
- Nuova pagina `registri_oss.html` (voce di menu "Registri OSS: Docce & Evacuazioni"), con tre schede:
  - **Registro docce**: griglia settimanale ospiti x giorni (Fatta / Fatta con aiuto / Rifiutata, con iniziali dell'operatore), stato settimana Completata / Da fare / In ritardo / Mancata, elenco delle registrazioni, stampa.
  - **Registro evacuazioni**: registrazioni del giorno (ora, tipo, nota, operatore), riepilogo settimanale e segnalazione dei giorni consecutivi senza evacuazione.
  - **Altri argomenti**: igiene, capelli, rilevazione parametri, alimentazione, idratazione (somma dei bicchieri, 200 ml ciascuno).
- Dati letti da `gestionale_db/consegne_argomento` (una riga per ospite per registrazione). Parametri modificabili in `gestionale_db/configurazione_oss`: docce minime a settimana (default 1), giorno da cui segnalare il ritardo (default giovedì), giorni senza evacuazione da segnalare (default 3).
- L'eliminazione di una riga conserva una copia in `archivio_eliminati` e scrive l'audit; anche il salvataggio dei parametri è tracciato.
- Il controllo "giorni senza evacuazione" parte dalla prima registrazione presente nel sistema: non è una valutazione clinica, serve a avvisare l'infermiere.

## Terapia: farmaci al bisogno e dosi saltate (nuovo)
- `terapia_farmacologica.html`: per i farmaci "Al bisogno" il medico/infermiere indica dosi massime in 24 ore, intervallo minimo tra le dosi e indicazione (campo `prn` nella prescrizione).
- Il prospetto giornaliero ha un selettore del giorno e mostra per ogni dose: somministrata (ora e iniziali), non somministrata (con motivo), "Non registrata" (orario superato senza alcuna registrazione) o "Da dare". Nuove schede "Dosi non somministrate o non registrate (ultimi 7 giorni)" e "Farmaci al bisogno: dosi registrate (ultimi 7 giorni)" con il conteggio delle ultime 24 ore e l'evidenza delle dosi oltre i limiti.
- Le dosi si registrano dal tablet (nodo `gestionale_db/somministrazioni`); dal desktop non si cancellano. Le dosi non registrate si contano solo dal giorno e dall'ora della prescrizione in avanti.
- Parametro "Tolleranza orario terapia" (minuti, predefinito 60) nella pagina Registri OSS.
- Nessun registro stupefacenti: confermato che la struttura non li gestisce.

## Scadenzario unico (nuovo)
- `scadenzario.html` + `scadenze_core.js` (da tenere nella stessa cartella di index.html): documenti struttura, sicurezza e manutenzioni (Firestore), incarichi del personale, certificato MMG, autosufficienza e termine di permanenza, rivalutazione B.I.N.A./P.A.I. (intervallo interno, predefinito 180 giorni, modificabile), fine pronta accoglienza, dosi di terapia non registrate oggi, rette scadute.
- Riquadro "Scadenzario: da gestire" nella dashboard (esclude le scadenze di sicurezza, presenti nella pagina dedicata). Nessun invio automatico di email o SMS: richiederebbe un servizio esterno.

## Rette (nuovo)
- `rette.html` (accesso riservato ad Amministrazione, Proprietà, Direzione: controllo lato browser, non sostituisce un vero login): generazione mensile delle rette con proporzione ai giorni di presenza, addebiti extra, incassi, saldo del mese e arretrato, pagatori con quote, solleciti stampabili (registrati), estratto conto annuale, esportazione CSV per il commercialista.
- Nodi: `rette` (importo e pagatori, stessa scheda della pagina Conformità, che ora aggiorna senza cancellare i pagatori), `rette_addebiti`, `rette_incassi`, `rette_solleciti`. Eliminazione con copia in `archivio_eliminati` e audit. La fatturazione elettronica resta al commercialista.

## Accesso personale con email e password (nuovo) – vedi GUIDA_ACCESSO_E_SICUREZZA.md
- Nuovo `auth_gate.js` (condiviso, in ogni cartella): login email/password, collegamento account→operatore in `gestionale_db/utenti/<uid>` (`operatore_id`, `attivo`, `gestione`), blocco per inattività (5 min, anche a pagina chiusa e riaperta), uid dell'account dentro ogni riga di audit, creazione accessi senza uscire dalla propria sessione.
- Tutte le pagine del personale ora richiedono una sessione valida (altrimenti tornano alla pagina di accesso). `questionario_pubblico.html` e `portale.html` usano un'istanza separata dell'app e non toccano la sessione del personale.
- Team: pulsanti 🔑 Crea accesso / ✉️ Reimposta password / 🧹 Rimuovi i vecchi PIN; il PIN è stato eliminato dai profili. La sezione Team è visibile solo ai profili di gestione.
- `fascicolo_bina_pai.html`: "Firma come altro operatore" verifica email e password del collega. `registro_privacy_audit.html`: niente più PIN, accesso in base all'incarico della sessione.
- Cartella `sicurezza/`: `database.rules.json`, `firestore.rules`, `storage.rules` (da pubblicare solo a fine attivazione).

## Portale familiari e aspetto stagionale (nuovo)
- `portale_familiari.html` (gestionale): accessi per familiare con consenso registrato (chi lo ha rilasciato, data, storico), codice casuale di 16 caratteri, link/QR e lettera stampabile, revoca immediata. Contenuti: informazioni e orari, menù settimanale, bacheca (con foto e conferma di consenso all'immagine), messaggi ai familiari, voci della sintesi della giornata. Nodi: `portale_accessi`, `portale_contenuti`, `portale_messaggi`.
- `portale.html` (pubblica, sola lettura): ogni familiare legge solo la propria "vetrina" `portale/<codice>`, preparata dal gestionale con i soli contenuti consentiti. Sintesi della giornata = pasti, bevande, cura della persona, attività; mai evacuazioni, parametri, terapie, diario. Retta solo con consenso. Se in anagrafica l'ospite nega la comunicazione ai referenti, sintesi e retta non vengono pubblicate.
- Aggiornamento delle vetrine: pulsante "Pubblica aggiornamento", a ogni salvataggio e, in automatico, ogni 30 minuti mentre il gestionale è aperto.
- `tema_stagionale.js`: Natale (1/12–6/1), Inverno, Pasqua (due settimane prima fino a Pasquetta, data calcolata ogni anno), Primavera, Estate, Autunno, Halloween (20/10–1/11); modalità automatica / scelta manuale / spento, anteprima nella pagina del portale. Si applica a `portale.html` e `questionario_pubblico.html`; palette con contrasto controllato e decorazioni animate disattivate per chi ha scelto di ridurre i movimenti. `portale.html`, `questionario_pubblico.html` e `tema_stagionale.js` devono essere raggiungibili da internet.

## Condizioni di ingresso (nuovo)
- `condizioni_ingresso.html` (anche nella cartella tablet): le condizioni di ingresso (testo del documento "Condizioni di ingresso Residenza Ponte d'Oro") da compilare a video. I dati dell'ospite si precompilano dall'anagrafica (familiare, A.d.s., medico, residenza, ingresso).
- Firma autografa dal tablet: ogni riquadro di firma si tocca e si firma con il dito o con la penna; la firma è salvata come immagine in Storage (`uploads/condizioni_ingresso/<id>/`) con data, nome del firmatario e impronta SHA-256. "Conferma e blocca" chiude il documento (impronta complessiva, non più modificabile; "Nuova versione" per cambiarlo).
- In alternativa: stampa/PDF del documento compilato, firma su carta e caricamento della foto o del PDF come allegato ("Contratto firmato"); gli allegati si aprono e si stampano dalla pagina. Altri allegati: documento d'identità, certificazione del medico curante.
- Retta: pulsante che calcola i due versamenti dalla data di ingresso e dalla retta mensile (30 giorni, giornaliera = mensile ÷ 30, secondo periodo fino a fine mese); tutti i valori restano modificabili.
- Sezione 6 (uscita dalla struttura) è "SOSPESA" come nel modello: si attiva con una casella solo se serve.
- Aggiunte rispetto al modello: blocco "Dati di chi sottoscrive", caselle dei documenti consegnati (allegato 10), caselle dei presidi medici (tutte spuntate come nel testo).
- Nodo `gestionale_db/condizioni_ingresso/<id>` (aggiunto a `sicurezza/database.rules.json`: da ripubblicare se usi le regole rigorose). Ogni creazione, firma, blocco, allegato è scritto nel registro audit (modulo CONDIZIONI_INGRESSO).
- Il testo del contratto è stato riportato com'è nel documento fornito (comprese le diciture "Nuova Villa Silvana" nella sezione 2).

## Compleanni, foto dei lavoretti e layout di compleanno sul portale (nuovo)
- `compleanni_core.js` (da tenere accanto a index.html): calcola i compleanni dalla data di nascita dell'anagrafica (chi è nato il 29 febbraio festeggia il 28 negli anni non bisestili).
- Avviso compleanni: da 4 giorni prima (costante `GIORNI_PREAVVISO`), evidenziato il giorno stesso. Compare nella dashboard del desktop, in cima alla sezione Animazione, e sul tablet nella schermata iniziale, nel riquadro Animazione e con un contatore sul riquadro.
- `galleria_core.js`: foto dei lavoretti e delle giornate, caricabili da Animazione (desktop e tablet). Le foto vengono ridotte a 1280 px, hanno data, titolo, ospiti indicati oppure "tutte le famiglie", e la conferma del consenso. Nodo `gestionale_db/portale_contenuti/galleria/<id>` (già coperto dalle regole). Da Animazione desktop si possono togliere dal portale, ripubblicare o eliminare (copia in `archivio_eliminati`).
- Il portale mostra a ogni famiglia solo le foto degli ospiti indicati o quelle "per tutte le famiglie"; mai per ospiti senza consenso foto (`privacy.foto_archivio`) o senza consenso alle comunicazioni ai referenti. Gli ospiti senza consenso non sono selezionabili.
- La pubblicazione sul portale parte subito dopo il caricamento (anche dal tablet, che ora include `portale_core.js`); se non ci sono accessi attivi non fa nulla.
- Layout di compleanno: nel giorno del compleanno dell'ospite la pagina della sua famiglia diventa di festa (tema "Compleanno" in `tema_stagionale.js`, riquadro di auguri, saluto personalizzato). Si può spegnere con una casella in Portale familiari › Aspetto stagionale, dove c'è anche l'anteprima. Funziona anche con il tema stagionale spento. Anteprima diretta: `portale.html?c=CODICE&tema=compleanno`.
- Il portale riceve solo il giorno del prossimo compleanno e gli anni compiuti, non la data di nascita. Le vetrine si aggiornano come prima (ogni 30 minuti con il gestionale aperto e a ogni salvataggio): perché il layout di festa compaia il giorno giusto, basta che il gestionale sia stato aperto almeno una volta nei giorni precedenti.
- Corretto `pubblicaSeNecessario(0)`, che prima trattava 0 come 30 minuti.

---

## Posti letto, camere e prenotazioni (nuova pagina `posti_letto.html`)

Voce nuova nel menu: **🛏️ Posti letto e camere** (desktop: barra laterale; tablet: tessera in dashboard).

**Cosa fa**
- **Camere e letti**: pianta con ogni camera e i suoi letti, colorati per stato (occupato / libero / prenotato / fuori servizio). Click su un letto: assegna un ospite presente, sposta in un altro letto, libera (dimissione, decesso, trasferimento…), prenota, metti fuori servizio. Ricerca per ospite o camera, filtri, stampa della pianta.
- **Riepilogo** in alto: posti autorizzati (12 ordinari + 2 pronta accoglienza, da `configurazione_capienza`), letti occupati/prenotati/liberi, ospiti senza letto.
- **Avvisi**: ospiti presenti senza letto; letti ancora occupati da ospiti dimessi; prenotazioni in scadenza (5 gg) o scadute; ingressi previsti nei prossimi 3 giorni; letti configurati oltre la capienza autorizzata; tipo di posto diverso tra anagrafica e letto.
- **Prenotazioni**: nominativo, riferimento, telefono, ingresso previsto, tipo di posto, letto riservato, caparra e data di versamento (scadenza automatica a +30 giorni, modificabile). «Arrivato» collega la prenotazione alla scheda ospite creata in anagrafica, assegna il letto e propone di compilare le condizioni di ingresso.
- **Storico** di assegnazioni, spostamenti, liberazioni, prenotazioni.
- **Configura camere** (solo Amministrazione, Proprietà, Direzione, Coordinatore): creazione singola o rapida di più camere, modifica nomi/letti, tipo di posto per letto, eliminazione (solo se libere).

**Dati**: tutto in `gestionale_db/posti_letto` (camere, occupazioni, prenotazioni, storico). L'anagrafica ospiti NON viene modificata. Ogni operazione scrive nel registro audit (modulo POSTI_LETTO).

**Da fare una sola volta**
1. Pubblicare le regole aggiornate (`sicurezza/database.rules.json`, nodo `posti_letto`).
2. Aprire la pagina, scheda «Configura camere», inserire le camere e i letti.
3. Assegnare gli ospiti presenti ai rispettivi letti (compaiono nell'avviso arancione).

---

## Fatture elettroniche dalla pagina Rette (nuova scheda «🧾 Fatture»)

- **Dati fiscali della struttura** (ragione sociale, P.IVA, regime, natura/riferimento dell'esenzione IVA, sede, IBAN, bollo, prefisso e ultimo numero già usato): compilati una volta, con controllo della partita IVA e dell'IBAN.
- **Prepara le fatture**: dagli addebiti del mese non ancora fatturati crea una fattura per ogni pagatore (con le quote % se i pagatori sono due). Nome, cognome, codice fiscale (controllato) e indirizzo si correggono nella tabella e vengono ricordati per i mesi seguenti.
- **Emetti**: numerazione progressiva per anno (`n/anno`, anche con prefisso), bollo da € 2,00 oltre € 77,47, addebiti marcati come fatturati (nessun doppione). Una fattura emessa non si cancella.
- **Registro**: scarica il file **XML FatturaPA (FPR12)** con il nome standard `IT<partitaIVA>_<progressivo>.xml`, singolo o tutti insieme; stampa la **copia di cortesia** con il logo PAT; segna «Inviata» la data in cui hai trasmesso il file.
- **Trasmissione al SdI**: non automatica. Il file va importato/inviato dal software o intermediario, oppure dal portale «Fatture e Corrispettivi» dell'Agenzia delle Entrate. Prima dell'uso reale verifica con il commercialista regime, esenzione IVA e obbligo di fatturazione per le prestazioni verso persone fisiche.
- Il file XML è controllato come struttura e come ordine degli elementi, ma non è stato validato con lo schema ufficiale dell'Agenzia: fai una prova con una fattura reale nel tuo software prima di emettere le altre.
- File nuovi: `fatture_core.js` (generazione XML e controlli), `logo_pat.js` (logo incorporato). Regole: aggiunti i nodi `rette_fatturazione` e `rette_fatture` (queste ultime non cancellabili).

### Fatture: retta divisa in quota assistenziale e alberghiera
- Nelle fatture la retta del mese è divisa in due righe: «Quota Assistenziale <Mese Anno> Residenza ponte d'oro» (30% della retta) e «Quota Alberghiera <Mese Anno> Residenza ponte d'oro» (il resto, 70%). Il mese si aggiorna da solo con il mese fatturato; in caso di retta parziale si aggiunge «(15/31 giorni)». Gli addebiti extra restano su una riga con il mese.
- Percentuale e IVA della quota alberghiera si impostano in «Dati fiscali della struttura» (default 30% e IVA come la quota assistenziale, cioè esente). Se la quota alberghiera ha un'aliquota (5/10/22%), l'XML riporta due riepiloghi IVA e il totale comprende l'imposta. Il bollo si calcola solo sulla parte esente. Confermare le aliquote con il commercialista.

### Spese extra fuori fattura
- In «Nuovo movimento» (addebito) c'è la casella «Spesa extra: si aggiunge alla retta ma non compare in fattura» e la voce «Spese extra» (che la spunta da sola). L'importo entra nei saldi, negli incassi, nei solleciti, nell'estratto conto e nell'esportazione CSV, ma **non** nelle fatture: nella scheda Fatture è mostrato solo come promemoria sotto l'ospite.
- Per le spese anticipate in nome e per conto dell'ospite (es. visite, farmaci) conservare la documentazione del costo; per ogni altro servizio, confermare col commercialista se va fatturato.

---

## Svuotamento del database e importazione dall'anagrafica

**Svuota database** (`svuota_database.html`, menu «🧹 Svuota database (consegna)», solo Amministrazione/Proprietà)
- Passo 1: scarica la copia di sicurezza completa (JSON): senza copia il pulsante resta bloccato.
- Passo 2: scegli cosa cancellare (ospiti, cartelle e assistenza, condizioni di ingresso, rette, fatture, posti letto, portale, questionari; facoltativi: camere, numerazione fatture, impostazioni, file caricati, registri HACCP). Per ogni voce è mostrato il numero di elementi.
- Passo 3: scrivi SVUOTA e reinserisci la tua password. L'operazione e il suo esito sono registrati nell'audit.
- **Non vengono mai cancellati**: operatori, account di accesso, nomine privacy. **Non cancellabili dall'app**: registro audit e archivio delle registrazioni eliminate (si azzerano dalla console Firebase).
- Regole: ripubblicare `sicurezza/database.rules.json` (aggiunta la scrittura sul nodo `surveys` e sul nodo `rette_fatture` per gli account di gestione, altrimenti il cancellamento è negato).

**Importazione in Anagrafica** (desktop e tablet, riquadro «📥 Recupera i dati da una scheda già in uso»)
- Legge il modulo «Dati generali» di una cartella clinica esistente: Word (.docx e .doc), PDF, testo. Riconosce cognome, nome, codice fiscale (controllato), data e comune di nascita, residenza, data di ricovero, familiare di riferimento e telefono, medico e relativi recapiti.
- I dati vengono solo proposti nel modulo (campi in verde): restano da compilare a mano i codici Alloggiati Web, il documento d'identità e le province. Avvisa se il codice fiscale è già in anagrafica o se la scheda riporta una data di dimissione/decesso.
- PDF scansionati: lettura con riconoscimento del testo (OCR) che scarica al momento pdf.js e tesseract.js da internet; funziona sulla scrittura stampata, non su quella a mano. Il file non lascia mai il dispositivo.
- File nuovo: `import_cartella.js`.

## Dashboard: alert apribili
Ogni alert della dashboard si apre con un clic, sulla riga o sulla testata del riquadro:
- documenti scaduti, pronta accoglienza oltre la durata → scheda dell'ospite in Anagrafica (si apre direttamente in modifica);
- parametri vitali anomali → Parametri vitali, con l'ospite già selezionato;
- BINA/PAI e conformità → pagina Conformità;
- scadenze → la pagina collegata (Conformità, Anagrafica o Scadenzario);
- trasporti, consegne, compleanni, presenze, cadute → la relativa sezione della dashboard.
Anche i riquadri numerici in alto (presenze, BINA critici, cadute) sono cliccabili.

## Anagrafica: salvataggio anche se incompleta + dati Alloggiati Web
- Per salvare una scheda bastano Cognome e Nome. Se mancano dati richiesti da Alloggiati Web (CF, data e luogo di nascita, codici a 9 cifre, documento, data ingresso) compare un elenco di ciò che manca e si può scegliere di salvare comunque.
- Le schede incomplete sono segnalate con il badge «⚠️ Anagrafica incompleta», con un avviso sopra l'elenco ospiti e con un alert in dashboard (cliccabile: apre la scheda da completare). Sul tablet c'è anche il badge sulla mattonella Anagrafica.
- Digitando il Codice Fiscale, data di nascita e sesso si compilano da soli (solo se i campi sono vuoti, evidenziati in verde: da controllare).
- Le pagine Alloggiati Web continuano a escludere le schede senza i dati obbligatori.
- I codici a 9 cifre di comuni/stati si compilano scegliendo il comune dall'elenco (vedi sezione successiva).

## Anagrafica: ricerca di comuni e stati con compilazione automatica
- Nuovo file `comuni_alloggiati.js` (da pubblicare insieme alle pagine): tabella dei comuni italiani (anche soppressi, per le nascite storiche) e degli stati esteri con i codici a 9 cifre di Alloggiati Web.
- Scrivendo le prime lettere del comune (nascita, residenza, rilascio documento) compare l'elenco; scegliendo una voce si compilano comune, provincia e codice (verde = compilato in automatico). Se si scrive il nome per intero senza scegliere, la scheda lo completa da sola quando il nome è univoco.
- Per i nati o i documenti esteri si sceglie lo stato (provincia «EE»); per la residenza solo comuni italiani.
- Dopo la lettura di una cartella clinica (importazione) i codici si completano da soli quando il comune è riconosciuto.
- La tabella è una copia: se il portale Alloggiati Web aggiorna i comuni (fusioni, nuovi comuni), vanno aggiornati anche i dati del file.

## Consegne OSS: avvisi e stampa dei registri
- **Avvisi (dashboard desktop e tablet).** Dalle Consegne OSS per argomento si calcolano, con gli stessi parametri del registro (Parametri dei registri OSS): *docce in ritardo* (ospiti presenti con meno docce della settimana di quelle previste, dal giorno di ritardo impostato; le «Rifiutata» non contano) ed *evacuazioni da segnalare* (giorni consecutivi completi, fino a ieri, senza evacuazioni, per gli ospiti che hanno già registrazioni). Desktop: riquadro «Registri OSS: docce ed evacuazioni» in dashboard, cliccabile (apre il registro giusto). Tablet: badge «n da fare» sulla mattonella Consegne OSS e riquadro in cima alla pagina con il pulsante «Registra ora», che sceglie l'argomento e preseleziona gli ospiti da segnare.
- **Stampa registri (solo desktop, Registri OSS → 🖨️ Stampa registri…).** Si scelgono uno o più registri (docce, evacuazioni, igiene, capelli, rilevazione parametri, alimentazione, idratazione) e il periodo (settimana visualizzata, mese intero oppure intervallo fino a 62 giorni). Ogni registro esce su una pagina A4 in orizzontale con intestazione della struttura, periodo, griglia ospiti × giorni (descrittiva per una settimana, a sigle con legenda per periodi più lunghi), totali (docce fatte/minimo, evacuazioni e massimo di giorni senza, bicchieri), elenco dettagliato facoltativo delle registrazioni, data e utente di stampa e riga per la firma del responsabile. Ogni stampa è annotata nel registro accessi. Il pulsante «Stampa questa vista» stampa invece la schermata così com'è.
- File nuovo da pubblicare (desktop e tablet): `oss_alert_core.js`. `registri_oss.html` si apre anche direttamente su una scheda (`registri_oss.html#evac`).

## Programma settimanale delle docce
- **Desktop → Registri OSS → scheda «📅 Programma docce».** Per ogni ospite presente si spuntano i giorni della settimana (lun-dom) e si può aggiungere una nota (es. preferenza di orario). «Distribuisci automaticamente» ripartisce le docce minime a settimana (parametro dei registri) a rotazione sui giorni lun-sab, per avere un carico simile ogni giorno; il programma si può poi correggere a mano. Si salva con «Salva programma». Sotto la tabella c'è il riepilogo di chi fa la doccia ogni giorno. «Stampa programma» produce il foglio A4 (anche dalla finestra «Stampa registri…», voce «Programma settimanale docce»).
- **Registro docce.** Nelle celle dei giorni programmati compaiono «📅 prevista», «📅 oggi» o «Mancata» (giorno passato senza doccia registrata). Per gli ospiti con programma l'obiettivo sono i loro giorni; per gli altri vale ancora la regola generale.
- **Avvisi.** Con il programma, una doccia è «in ritardo» quando i giorni programmati già trascorsi sono più delle docce fatte nella settimana (le «Rifiutata» non contano). Il riquadro Registri OSS della dashboard mostra anche «📅 Docce di oggi da fare».
- **Tablet (Consegne OSS).** In cima compare «📅 Docce in programma oggi» con il pulsante «Registra ora» (sceglie «Docce» e preseleziona gli ospiti), e scegliendo l'argomento Docce gli ospiti programmati oggi hanno il 📅.
- **Da fare per la pubblicazione:** ripubblicare le regole del database (`desktop/sicurezza/database.rules.json`, nuovo nodo `programma_docce`), altrimenti il salvataggio del programma viene rifiutato. Aggiornato anche `oss_alert_core.js` (desktop e tablet).


## Manuale Privacy (GDPR) e registri – NOVITÀ

**Nuova pagina `privacy_manuale.html`** (menu: *Privacy & Conformità GDPR › 📘 Manuale Privacy & Registri*), con 10 schede:
- **Stato di conformità**: 16 controlli calcolati sui dati reali (nomine operatori e Reload, informativa degli ospiti, incarichi scaduti, violazioni entro 72 h, richieste degli interessati entro 1 mese, formazione, fornitori/DPA, riesame, DPIA/DPO, ecc.). Le voci rosse/gialle compaiono anche nel riquadro **🛡️ Privacy & GDPR** della dashboard, con clic per aprire la pagina giusta.
- **Manuale** (19 capitoli) e **Allegati A–S** (registro trattamenti, informative ospiti/familiari/personale, consensi, atto art. 28 con Reload, nomine, procedura violazioni, diritti degli interessati, DPIA, valutazione DPO, conservazione, disciplinare, formazione, checklist art. 32, fascicolo ispettivo, amministratori di sistema, registro dispositivi, verbale di riesame/audit). Stampa singola, dossier completo o esportazione Word.
- **Configurazione**: titolare (PAT S.r.l.s., precompilato dal contratto), referente, DPO, amministratori di sistema, dati di Reload S.p.A., termini di conservazione. Tutto il testo si aggiorna da solo.
- **Registri** (violazioni con conto alla rovescia di 72 ore, richieste degli interessati con scadenza a 1 mese, formazione, fornitori con DPA – pulsante «Carica elenco consigliato», verifiche e riesami, versioni/approvazioni).

**Reload S.p.A.**: i dati societari trovati in rete (sede, amministratore, attività) sono riportati nel cap. 4 con lo stato di verifica; nei documenti compaiono con † finché non si spunta «Dati di Reload verificati con visura camerale».

**Anagrafica ospiti** (desktop e tablet): nuovi campi *Informativa consegnata il / a*, consensi facoltativi *Portale familiari* e *Foto/video promozionali*; testi A e D riscritti (il trattamento sanitario non si basa sul consenso); stampa del consenso con le nuove voci.

**Regole del database**: aggiunto il nodo `privacy` (scrittura ai soli profili di gestione; le segnalazioni di violazione possono essere create da qualunque operatore abilitato). **Pubblicare di nuovo `sicurezza/database.rules.json`** in Firebase › Realtime Database › Regole, altrimenti il salvataggio dei registri dà PERMISSION_DENIED.

File nuovi: `privacy_manuale.html`, `privacy_core.js`, `privacy_c1.js`, `privacy_c2.js`, `privacy_c3.js`.

## Fatturazione: allineamento alle fatture già emesse (FatturaElettronica APP)
- Riferimento esenzione predefinito "Art.10 DPR 633/72" (natura N4) alla prima apertura delle impostazioni.
- Riga bollo "Imposta di bollo"; dicitura "assolto ai sensi del Decreto MEF 28 dicembre 2018" a piè fattura (stampa).
- Nuovo campo "Dopo la barra" nella numerazione (es. FE → 156/FE; vuoto = anno).
- Il numero resta da allineare con "Ultimo numero già usato quest'anno" (es. 155).

## Guardaroba: inventario capi con giacenza, ausili, firma, riconsegna (adattato dai moduli "inventario effetti personali")
- Nuovo `guardaroba_core.js` (logica condivisa desktop/tablet): 15 voci di capi, giacenza calcolata dai movimenti, ausili/protesi/oggetti.
- Movimenti: CARICO, SCARICO, RICONSEGNA (dimissione/decesso: scarica tutta la giacenza e registra a chi, documento, mancanti), AUSILI (ultima registrazione = stato attuale).
- I vecchi movimenti (maglie/pantaloni/intimo/pigiami) restano validi: contati come T-shirt, Pantalone, Mutande, Pigiama.
- Desktop: riepilogo di tutti gli ospiti (capi, ausili, consegna firmata), firma a mano libera, avviso se si ritira più di quanto in giacenza, modulo inventario in bianco da stampare.
- Nessuna regola nuova: usa il nodo `guardaroba` già presente.

## App installabile (PWA)
- Aggiunti `manifest.webmanifest`, `sw.js` (rete prima, cache di riserva; dati Firebase mai in cache), `pwa.js` (tasto Installa, avviso nuova versione), `_headers`, cartella `icone/`. Tutte le pagine collegano manifest e pwa.js. Vedi GUIDA_INSTALLAZIONE_APP.md.

## Pagine nella stessa finestra del cruscotto + sessione condivisa
- Le voci del menu laterale e i link alle pagine aprono un visore dentro il cruscotto (barra: ← Indietro, 🏠 Cruscotto, titolo, ↗ Nuova scheda, ⟳). Ctrl+clic o clic centrale aprono ancora una scheda nuova.
- Freccia Indietro del browser: chiude la pagina aperta (history.pushState), non esce dal gestionale.
- Nuovo `desktop_embed.js` in tutte le pagine secondarie: dentro il visore i link interni restano nel visore, "torna al gestionale" è nascosto, l'attività viene inoltrata al cruscotto.
- Inattività: il timer del cruscotto legge il contatore condiviso di auth_gate (`ponte_doro_ultima_attivita`), quindi lavorare in una pagina aperta (o in un'altra scheda) non fa più scattare il blocco e la richiesta di password dopo 5 minuti.
- `auth_gate.proteggi()`: se una pagina nel visore perde la sessione torna al cruscotto del padre invece di caricare il login nel riquadro.

## Correzioni 18/11: visore e fascicolo B.I.N.A./P.A.I.
- Visore: spostato fuori dall'area scorrevole del cruscotto; quando una pagina è aperta il cruscotto viene nascosto (niente più sovrapposizioni se la dashboard era scrollata).
- B.I.N.A./P.A.I.: un solo ospite per entrambe le schede (selettori collegati, ?id= nell'indirizzo, memoria di sessione); pulsante "Passa al P.A.I. di questo ospite" e proposta automatica dopo il salvataggio della B.I.N.A.
- Modifica di schede già firmate: "✏️ Modifica" crea una nuova versione precompilata (firme da riapporre); la scheda firmata resta in archivio marcata "SOSTITUITA" (campi `sostituisce` / `sostituita_da`), con riga di audit. Storico ordinato dal più recente; il badge del P.A.I. mostra l'ultima B.I.N.A. valida.

## Ritorno del PIN di accesso (verificato da Firebase)
- Nuovo `pin_ui.js` (tastierino e tessere dei profili) e funzioni PIN in `auth_gate.js`: il PIN (4-6 cifre) diventa la password dell'account Firebase (trasformata con l'email): non è salvato da nessuna parte, la verifica la fa Firebase con blocco dei tentativi.
- Schermata di accesso: tessere degli operatori già entrati su questo dispositivo → tocca il nome → PIN. "Altro operatore" = email + PIN (o password).
- Dopo un accesso con password viene proposto di impostare il PIN; tasto "🔑 Cambia PIN" in alto. Creazione accesso operatore dalla Configurazione: con PIN iniziale oppure email.
- Firma come altro operatore (B.I.N.A./P.A.I.): accetta il PIN.

## Importa da CIE (chip NFC)
- `cie_import.js` + pulsante "🪪 Importa da CIE (chip)" in Anagrafica: legge il JSON "nvs-cie/1" prodotto dall'app Android NVS Lettore CIE e compila anche i campi Alloggiati (codici luogo).
- Desktop senza NFC: "📥 Ricevi dal tablet" con codice di 6 cifre; il tablet invia con "📤 Invia al computer" (nodo `cie_inbox`, cancellato subito dopo l'import). Nuova regola in database.rules.json: RIPUBBLICARE.
- App in `strumenti/NVS-Lettore-CIE.apk`; guida in GUIDA_LETTURA_CIE.md.

## Correzione accesso con PIN (18/11)
- Il tasto Invio del PIN arrivava anche alla tessera del profilo e riapriva il tastierino: ora il tastierino trattiene i tasti.
- Il service worker non si attiva più da solo (niente ricarica automatica della pagina subito dopo l'accesso): la nuova versione si applica dal pulsante "Nuova versione" o alla riapertura.

## Lettura CIE integrata nella scheda ospite
- Riquadro "🪪 Lettura documento" dentro Anagrafica (come la sezione TS di Villa Silvana): Leggi CIE (NFC) / Incolla lettura / Ricevi dal tablet + campo per pistola del codice a barre o CF.
- Sul tablet Android: dopo "Leggi CIE" la pagina resta in attesa; tornando dall'app NVS Lettore CIE legge da sola gli appunti e compila (poi li svuota).

## Lettura CIE dal computer con lettore NFC USB
- "💳 Leggi CIE (NFC)" sul computer: istruzioni per il programma NVS Lettore CIE PC e importazione automatica dagli appunti al ritorno sulla finestra (stesso formato nvs-cie/1).

## Importazione CIE: logica di NVS / Villa Silvana (versione 153)
- `cie_import.js` riscritto sul modello di `nvs_cie_import.js`: pulsante «📇 Importa da CIE (chip)», collegamento diretto con il programma NVS Lettore CIE PC (127.0.0.1:8765, /api/stato, /api/leggi-cie, avvio con nvscie://), anteprima con avvisi e «Applica»; appunti/file come alternativa. Campi mappati su anagrafica_ospiti.html e codici luogo Alloggiati.
- Tolti il riquadro precedente e il passaggio tablet→computer (nodo cie_inbox rimosso dalle regole).

## Terapia: Amministrazione, colori per sesso, sospensione e modifica dei farmaci
- Prescrivere, modificare e sospendere: medici, infermieri, coordinatore, direzione e ora anche Amministrazione (e ogni profilo di gestione). Gli altri profili vedono la scheda in sola lettura.
- Ospiti distinti per sesso: ♂ celeste / ♀ rosa nel selettore e nella fascia con il nome.
- ✏️ Modifica di un farmaco (stesso farmaco, dosi già registrate collegate): versione precedente in storico_modifiche; i giorni passati si controllano con gli orari di allora; audit con le differenze.
- ⏸️ Sospendi (motivo obbligatorio, dal / fino al facoltativo, disposto da) e ▶️ Riprendi; storico_sospensioni. Durante la sospensione: niente dose da dare sul tablet (anche al bisogno), niente avviso "dose non registrata", prospetto con "Sospeso", lettera di dimissione con "(SOSPESO dal …)".

## Elenco ospiti: uomini celeste, donne rosa
- Elenco Ospiti & Presidi (desktop e tablet): schede intere colorate (celeste / rosa); tabella dell'Anagrafica: righe colorate con ♂/♀. Ospiti dimessi/deceduti restano grigi.

## Terapia: tolto il controllo delle dosi non somministrate
- Nella residenza servita la somministrazione non è prevista: tolta la sezione «Dosi non somministrate o non registrate (ultimi 7 giorni)», tolti gli avvisi «Non registrata» nel prospetto e l'avviso «dosi senza registrazione dal tablet» nel cruscotto/scadenzario (scadenze_core.js, desktop e tablet).

## Colore degli ospiti in tutti i menu
- Nuovo `colore_ospiti.js` (desktop e tablet), incluso in tutte le pagine: ogni menu a tendina con gli ospiti colora le voci (uomini celeste, donne rosa) e il menu stesso quando è scelto un ospite (bordo sinistro blu/rosa); anche i pulsanti ospite del tablet (.ca-guest). Non cambia testi né valori. Verificato su 14 pagine con menu ospiti (desktop 9, tablet 5), nessun menu non-ospite colorato per errore.

## Turni del personale (dalla pagina di Villa Silvana)
- Nuova pagina `turni.html` (menu Generale → 📅 Turni del personale), con `turni_core.js` (controlli e conteggi, identico a Villa Silvana), `turni_xlsx.js` (Excel) e `turni_rtdb.js` (collegamento al database di Ponte D'Oro).
- Schede: Griglia (clic o tastiera, copia dal mese precedente, pubblica / torna a bozza, variazioni sul previsto in blu, coperture minime in fondo), Controlli (riposo 11 h, giorni di fila, ore settimanali, smonto notte), Conteggi, Richieste (ferie, permessi, scambi dal tablet, con l'effetto sulle coperture), Impostazioni (persone, sigle e orari, coperture, regole, festivi).
- Impostazioni → «👥 Aggiungi dagli operatori»: crea le righe dei turni dagli operatori del gestionale (gruppo proposto dall'incarico).
- Chi modifica: la Direzione (profili di gestione) e gli operatori spuntati in «Chi prepara i turni». Un responsabile non può approvare le proprie richieste. Gli altri vedono solo i mesi pubblicati, in sola lettura.
- Non portate: «Economia» (tariffe e costi: il database è leggibile da tutti gli operatori attivi) e «Presenze reali» (a Ponte D'Oro non c'è il registro timbrature).
- Dati: gestionale_db/turni_config, turni_mesi/<AAAA-MM>, turni_richieste, turni_responsabili. Regole aggiornate in sicurezza/database.rules.json: vanno ripubblicate.

## Turni: scheda «Economia» (solo Direzione)
- Portata anche la scheda 💶 Economia di Villa Silvana: tariffa oraria, premio orario, importo fisso e note per persona; totale = ore conteggio × (tariffa + premio) + fisso (si aggiorna mentre scrivi); Excel dei costi del mese.
- Riservatezza: le tariffe NON stanno in gestionale_db (leggibile da tutti gli operatori attivi) ma nel nodo separato `gestionale_riservato/turni_economia`, che le regole fanno leggere e scrivere solo ai profili di gestione. Regole aggiornate: vanno ripubblicate.

## Fascicoli anagrafici registrati: pagina a sé
- Nuova pagina `fascicoli_registrati.html` (menu: 📂 Fascicoli registrati, sotto Anagrafica): elenco degli ospiti in struttura con ricerca per nome o CF, avviso delle schede incomplete, allegati, stato del consenso. ✏️ Modifica apre l'Anagrafica sulla scheda (?modifica=ID), 📄 Stampa consenso apre l'Anagrafica con la stampa pronta (?stampa=ID).
- Nell'Anagrafica al posto della tabella c'è un riquadro con il conteggio e il pulsante «Apri l'elenco dei fascicoli»; l'avviso delle schede incomplete resta.

## Lettura CIE: anche la fotografia
- cie_import.js: la foto letta dal chip (JPEG, o JPEG2000 già convertita dal programma «NVS Lettore CIE PC» / dall'app) va nel campo «Foto Tessera» con anteprima e «togli»; al Salva si carica come una foto scelta a mano (leggiFile usa anche la riserva _fileCie per i browser che non permettono di riempire il campo file).
- Se la foto non è leggibile o convertibile, l'anteprima della CIE spiega il motivo.
- Anteprima anche per la foto scelta a mano; la foto in sospeso si azzera passando a un altro ospite o con Annulla.

## Anagrafica: tolto «📥 Recupera i dati da una scheda già in uso»
- Rimosso il riquadro di importazione da Word/PDF/testo, le sue funzioni (importaDaFile, applicaImportAlModulo) e il file import_cartella.js. Restano la lettura della CIE e la compilazione a mano.

## Glicemia: pagina a parte (glicemia.html)
- Tolta la glicemia (HGT) dai Parametri vitali del tablet (campo, pulsante del grafico, colonna della tabella); al suo posto un rimando alla nuova pagina.
- Nuova pagina «💧 Glicemia» (tablet: icona dopo Parametri, visibile anche agli OSS; computer: menu sotto Parametri Vitali): più misurazioni al giorno con data, ora, momento (digiuno, pre/post pranzo, pre/post cena, notte, altro — proposto dall'ora), valore e note; avviso sotto 70 e sopra 250.
- Vista mensile o quindicinale (1–15 / 16–fine mese): grafico con soglie 70/180/250 e punti colorati, riepilogo (media, minimo, massimo, n. fuori soglia), tabella giorno × momento con l'ora di ogni valore e la media del giorno.
- 🖨️ Stampa A4 orizzontale: intestazione con ospite e periodo, grafico e riepilogo nella prima pagina, tabella nella seconda con spazio per la firma.
- Correzioni: «Annulla» con motivo (chi l'ha registrata o la Direzione); resta visibile barrata. Tutto nel registro audit (modulo GLICEMIA).
- Le glicemie registrate in passato nei Parametri vitali compaiono qui in sola lettura.
- Dati: gestionale_db/glicemie (regola aggiunta in sicurezza/database.rules.json). Grafico con Chart.js in copia locale (lib/).

## Terapia: importazione dalla vecchia scheda terapia (Word .docx)
- Nuovo pulsante «📥 Importa dalla vecchia scheda (Word)» nel riquadro di prescrizione (stessi permessi: medico, infermiere, coordinatore, Direzione). File: terapia_import_scheda.js + lib/jszip-3.10.1.min.js (copia locale, licenza MIT).
- Si possono scegliere più schede insieme. L'ospite è riconosciuto dall'intestazione «Scheda Terapia di …» (modificabile). Per ogni farmaco: nome, posologia composta da dose segnata + forma + via + frequenza + ore (es. «1 cp · per os · 1 al die · ore 8»), fasce dalle ore (8→Colazione, 12→Pranzo, 18–20→Cena, 21–5→Notte; le ore 16 vanno scelte a mano), «AL BISOGNO» → Al bisogno.
- Anteprima modificabile, nulla viene salvato prima di «Importa» e della conferma. Avvisi: farmaco già presente (non selezionato), giorni non tutti segnati, nessun orario, anno della scheda vecchio.
- I farmaci importati sono farmaci nuovi della terapia con `importata_da` (scheda, nome in scheda, data, operatore) e la scheda Word allegata (facoltativo); registro audit. Per i farmaci al bisogno i limiti vanno completati con «Modifica».
- Solo .docx (i vecchi .doc vanno prima salvati come .docx; le scansioni/PDF non sono leggibili).

## Terapia: stampa del solo schema farmaci
- «🖨️ Stampa schema farmaci» stampa solo un foglio A4 verticale (non più tutta la pagina): intestazione della residenza, ospite (data di nascita, CF), data; tabella Farmaco | Posologia/via | 08:00 | 12:00 | 19:00 | 22:00 | Al bisogno (limiti); farmaci sospesi in un riquadro a parte; firme del medico curante e del direttore sanitario/infermiere. La stampa va nel registro audit.

## Revisione di tutte le stampe (19/11/2026)
Controllate con dati di prova 55 stampe (computer e tablet), generando il PDF di ciascuna. Correzioni:
- Lettera di dimissione rifatta: data di dimissione corretta nel testo (non più «in data odierna»), data di nascita, residenza, medico curante, familiare/AdS; riquadri da compilare prima della stampa (destinatario, sintesi, condizioni, indicazioni) già proposti e salvati nella scheda dell'ospite (ospiti/<id>/lettera_dimissione); dati clinici automatici (allergie, dieta, ultimi parametri, ultima glicemia, BINA); terapia a colonne orarie con sospesi a parte; elenco documenti consegnati (spuntabile, senza link); versione per decesso; margini A4 e una pagina.
- Consenso privacy: niente più «undefined» (C.F., qualifica, estremi nomina), firme allineate, sta in una pagina.
- Attestazione di decesso (elenco ospiti, archivio storico, tablet): la pagina di stampa resta pronta fino alla chiusura della finestra di stampa (prima su tablet/Safari poteva uscire bianca); titolo su una riga.
- Scheda BINA: aggiunta la tabella dei 10 item (area, condizione rilevata, punti); firme non spezzate.
- Atto di nomina dalla dashboard: ora con le istruzioni complete (come nel registro privacy) e la firma del Titolare; orario di sottoscrizione nell'ora italiana (prima un'ora indietro), anche nei registri audit/nomine.
- Registro privacy: «Stampa elenco nomine» stampa davvero l'elenco nomine (prima poteva stampare il registro audit).
- Parametri vitali: intestazione ufficiale, ospite, grafico stampato come immagine (solo se è scelto un ospite), elenco ordinato per data, firme; Chart.js in copia locale.
- Fascicoli registrati: la stampa usciva bianca; ora «🖨️ Stampa elenco» in A4 orizzontale senza pulsanti.
- Locandina del questionario: A4 curata, codice QR generato sul computer (prima da un sito esterno). Portale familiari: libreria QR in copia locale (lib/qrcodejs).
- Modulo guardaroba in bianco: in una pagina. Dashboard: i riquadri degli avvisi non vengono più tagliati in stampa.
- Finestre di stampa (fatture, solleciti, estratti conto, ricette, documenti): codifica UTF-8 dichiarata (€ e accentate corrette anche salvando in PDF); la ricetta non è più intestata «copia conforme».

## Terapia: tolte le miniature delle ricette
- La sezione «Elenco Farmaci Prescritti & Miniature Ricette MMG» diventa «📋 Farmaci prescritti»: farmaco, posologia, fasce orarie, inserito da, azioni (Modifica, Sospendi/Riprendi, Elimina). Tolta la colonna con le miniature delle ricette; gli allegati già salvati restano nel database.

## Animazione dal tablet → P.A.I. automatico (19/11/2026)
- Tablet, «Animazione»: inserimento guidato in 3 passi. 1) tocca l'attività (catalogo di 12 attività comuni + le più usate degli ultimi 90 giorni ⭐ + «Altra attività») e il tipo; 2) data e durata a pulsanti; 3) tocca gli ospiti presenti (colori uomo/donna; chi è fuori struttura non si può scegliere; «Tutti i presenti») e per ciascuno 😀 attivo / 🙂 partecipa / 😐 solo presente. Sotto: le ultime 5 attività.
- Il record salva anche partecipanti_id e partecipazione per ospite (oltre ai nomi, per compatibilità con le pagine esistenti).
- animazione_core.js (computer e tablet): catalogo, riconoscimento dell'ospite anche nei record vecchi (per nome), sintesi per il P.A.I.
- P.A.I. (computer e tablet): scegliendo ospite e data compare il riquadro «🎨 Dall'animazione» (periodo: dal P.A.I. precedente, al massimo 90 giorni). L'area socio-relazionale si compila da sola con un blocco automatico (partecipazione su attività proposte, frequenza settimanale, ambiti, attività preferite, tipo di partecipazione, obiettivo suggerito), che resta aggiornato; il testo scritto a mano fuori dal blocco non viene toccato. Al salvataggio il P.A.I. conserva l'istantanea «animazione»; la stampa mostra il testo e una tabella riassuntiva. «Genera bozza» locale usa questi dati.
- Stampa P.A.I. più compatta (una pagina con le firme).

## Menu laterale riorganizzato (21/11/2026)
- Sei sezioni ben separate (titolo in riquadro con icona e colore dell'area, linea di divisione), tutte le voci in grassetto e dello stesso colore; voce attiva/hover con il colore della sezione; «Svuota database» in rosso.
- Generale (Cruscotto, Registro presenze, Scadenzario, Turni) · Ospiti (Card ospiti, Anagrafica, Fascicoli, Condizioni, Posti letto, Alloggiati, Portale familiari, Archivio dimessi) · Area sanitaria (BINA & PAI, Terapia, Parametri, Glicemia, Diario, Cadute) · Assistenza quotidiana (Consegne, Registri OSS, Guardaroba, Uscite, Animazione, Diete, CUP e trasporti) · Amministrazione (Rette, Qualità, Conformità RR 16, HACCP) · Privacy & sistema.
- Stessi id, link e permessi; cambiati solo ordine, aspetto e alcuni nomi («Terapia farmacologica», «Card ospiti & presidi», «Registri OSS», «Archivio dimessi»…), allineati anche nei titoli delle pagine aperte.

## Card ospiti più piccole e Registro presenze come «registro delle persone alloggiate» (21/11/2026)
- Elenco ospiti (computer e tablet): card circa il 35–45% più piccole (4 per riga invece di 3 su uno schermo da 1366 px; foto, testi e pulsanti ridotti; sul tablet i pulsanti restano a misura di dito).
- Registro presenze rifatto sul modello dei registri delle persone alloggiate (arrivi e partenze, dati come Alloggiati Web / DM 7/1/2013): numero d'ordine per data di ingresso (stabile), data di arrivo (con pronta accoglienza), cognome e nome con CF, sesso, luogo e data di nascita, cittadinanza (dedotta dal luogo di nascita), residenza, documento d'identità (tipo, numero, rilascio, scadenza; «mancante» in rosso), camera/letto (da Posti letto), data e motivo di partenza, persona di riferimento con telefono e AdS, presenza oggi (presente / assente temporaneo con uscita aperta / dimesso).
- Scelta: ospiti in struttura oggi, tutti gli ospiti dell'anno (anche dimessi), registro completo. Riepilogo: in carico su posti autorizzati, presenti, assenti, pronta accoglienza, arrivi e partenze dell'anno.
- Stampa in A4 orizzontale con intestazione e firme.

## 21/11/2026 — Firme d'équipe B.I.N.A. / P.A.I.: PIN, blocco, revoca solo Amministrazione
- Nuovo `firme_core.js` (uguale su desktop e tablet) + `pin_ui.js` caricati in `fascicolo_bina_pai.html`.
- **Firma con PIN**: «✍️ Firma come…» apre il tastierino; il PIN è verificato sul server e deve appartenere all'operatore che firma (per il collega con «🔄 Firma come altro operatore» si usa la sua email). Nella scheda si salva `firme_meta/<ruolo>` = {operatore_id, auth_uid, nome, incarico, data_ora, metodo:'PIN'}.
- **Blocco**: firma apposta = pulsante «🔒 Firmato — bloccato»; con almeno una firma il contenuto della scheda (punteggi BINA, testi PAI, data, ospite, bozza AI, aggiornamento automatico animazione) non è più modificabile. Prima del salvataggio si possono ritirare solo le firme appena apposte («↩️ Annulla le firme non ancora salvate»). Al salvataggio vengono scartate le firme non confermate con PIN o revocate nel frattempo.
- **Revoca**: pulsante «🔓 Revoca firma» nello storico, visibile solo ai profili Amministrazione/Direzione/Titolare; scelta della firma, motivo obbligatorio, conferma con PIN dell'amministratore. La firma revocata resta in `firme_revocate` (mostrata nello storico) e nel registro attività (REVOCA FIRMA); la scheda torna in stand-by.
- **Carattere**: tolto il corsivo «Caveat»; firme in Times New Roman (schermo e stampa); in stampa sotto ogni firma «Firma elettronica confermata con PIN personale».
- Limite: il blocco è nell'interfaccia; le regole del database non distinguono ancora i singoli campi firma.

## 21/11/2026 — Anagrafica: documenti con menu a tendina per tipo
- Nuovo `documenti_ospite.js` (uguale su desktop e tablet). La sezione 4 di `anagrafica_ospiti.html` ora ha: menu «Tipo di documento» (CIE/documento d'identità, Codice fiscale/Tessera sanitaria, Certificato di autosufficienza, Piano presidi, Certificato patologie, Fogli di dimissione, Referti di analisi, Visite specialistiche, Contratto d'ingresso), scelta di uno o più file (foto o PDF), data del documento, nota, «➕ Aggiungi».
- I documenti compaiono raggruppati per tipo con miniatura (apri/stampa); quelli aggiunti restano tratteggiati in arancione finché non si salva la scheda; ✖ toglie un documento (effettivo al salvataggio).
- Dati: `ospiti/<id>/documenti/<chiave>` = {tipo, nome, dati, data_documento, nota, caricato_il, caricato_da}; file in Storage `uploads/documenti_ospiti/<tipo>/`. I vecchi allegati (`ospiti/<id>/allegati`) restano e si vedono nella stessa lista (Doc. identità → CIE, Tessera → Codice fiscale, Certificato → Autosufficienza, Contratto).
- `fascicoli_registrati.html` mostra le miniature di tutti i documenti (vecchi e nuovi).

## 21/11/2026 — Amministrazione: accesso a tutto
- `auth_gate.js`: nuovo `AuthCore.eAdmin()` = incarico che contiene «amministra» (Amministrazione o Amministratore), Proprietà, Titolare, Direzione, oppure flag `gestione` dell'account. `GESTIONE_RE` ora riconosce anche «Amministratore».
- Controlli di ruolo allineati (Amministrazione sempre abilitata): elenco ospiti (dimissioni), archivio storico, registro privacy/audit, portale familiari, terapia, rette, posti letto (configurazione), svuota database, cruscotto.
- Restano legate alla qualifica professionale solo le firme d'équipe di B.I.N.A./P.A.I. (l'Amministrazione le revoca, non firma al posto di infermiere, OSS o medico).

## 21/11/2026 — Velocità
- Nuovo `db_nodi.js` (`DbNodi.on` / `DbNodi.una`): le pagine non scaricano più l'intero `gestionale_db` ma solo le sezioni che usano (un ascolto per sezione). Il ridisegno è raggruppato (al massimo una volta ogni 150 ms) e scatta solo quando cambia una sezione che la pagina usa. Il registro attività (audit_logs), che cresce sempre, ora lo scaricano solo il Registro privacy & audit e, limitato agli ultimi 500, il cruscotto desktop. Export CSV e backup del cruscotto leggono comunque tutto al momento del clic.
- Pagine convertite: desktop index, archivio storico, conformità, BINA/PAI, lettera dimissioni, parametri vitali, registro privacy/audit, rette, scadenzario, terapia; tablet index, conformità, BINA/PAI, lettera dimissioni, scadenzario, terapia. `svuota_database.html` legge ancora tutto (gli serve).
- Tolto il carattere «Caveat» non più usato (era un `@import` che bloccava la prima visualizzazione del cruscotto desktop).
- `sw.js`: le librerie con la versione nel nome (Firebase 8.10.1, lib/…) si prendono subito dalla cache; pagine e script del gestionale restano «rete prima», quindi gli aggiornamenti arrivano subito. Versione cache 202611210900.

## 21/11/2026 — Alloggiati Web: file per la Questura rivisto sul manuale ufficiale
- Nuovo `alloggiati_core.js` (costruzione riga + controlli + verifica finale del file), usato da `alloggiati_web.html`.
- Correzioni al tracciato: tipo documento con i codici della tabella ufficiale (CIE → IDELE, prima IDENT; Passaporto → PASOR, prima PASSP che non esiste; Carta d'identità → IDENT; Patente → PATEN). Nessun a capo dopo l'ultima riga (righe separate da CR+LF). Cittadinanza dal nuovo campo dell'anagrafica: prima per i nati all'estero veniva messa uguale allo stato di nascita e per tutti gli altri «Italia».
- Controlli prima del file: data di arrivo solo oggi o ieri (il portale rifiuta le altre), giorni 1-30, cognome e nome separati, sesso, data di nascita, codici comune/stato presenti nella tabella Alloggiati, provincia di nascita coerente con il comune (corretta automaticamente), nato in Italia → serve il comune, nato all'estero → comune e provincia vuoti e cittadinanza obbligatoria, numero documento ripulito (solo lettere e cifre, max 20), luogo di rilascio, documento scaduto (avviso), max 1000 righe. Verifica finale indipendente del file (posizioni, lunghezza 168, caratteri).
- Pagina: «👁️ Anteprima» con il file e il righello delle posizioni; modifiche alle singole righe conservate quando i dati si aggiornano; «Nuovi ingressi» mostra solo gli entrati oggi o ieri; colonna «Ultimo file» (`ospiti/<id>/alloggiati_ultimo_file`, in rosso se sono passati i giorni dichiarati); registro attività «ESPORTAZIONE – ALLOGGIATI WEB».
- Anagrafica: nuovo campo «Cittadinanza» con ricerca tra gli stati (predefinito Italia), salvato in `cittadinanza` + `cittadinanza_alloggiati`; la lettura CIE lo compila. `comuni_alloggiati.js`: opzione `soloEstero`.

## 21/11/2026 — Vaccinazioni antinfluenzali (dalla pagina di Villa Silvana)
- Nuova pagina `vaccinazioni.html` (desktop: menu «💉 Vaccinazioni» sotto Glicemia; tablet: riquadro «💉 Vaccinazioni», non visibile all'OSS).
- Stagione (da settembre conta la nuova), copertura ospiti e operatori (vaccinati, rifiuti, controindicazioni, da vaccinare).
- Dati della seduta scritti una volta (data, vaccino, lotto, scadenza lotto, sede, somministratore, note; restano sul dispositivo) e «💉 Vaccinato» singolo o su più selezionati; Rifiuta / Controindicato (motivo obbligatorio) / Già vaccinato altrove (data e dove).
- Controlli: data non futura e dentro la stagione, lotto non scaduto alla data, già vaccinato nella stagione, consenso dell'ospite (NO blocca, non indicato chiede conferma). Consenso alle vaccinazioni modificabile dalla colonna Consenso (`ospiti/<id>/consenso_vaccinazioni`).
- Registro della stagione con annullamento motivato (la registrazione resta, barrata). Registrano medico, infermiere, coordinatore e Amministrazione; gli altri consultano. Tutto nel registro attività (modulo VACCINAZIONI).
- Stampe: «Registro delle vaccinazioni antinfluenzali» (una riga per ospite presente durante la campagna: data, medico curante, chi l'ha eseguita, note; righe vuote per la firma) e «tutte le registrazioni» con le coperture.
- Dati: `gestionale_db/vaccinazioni/<id>`. Regole database aggiornate (nodo `vaccinazioni`): **da ripubblicare**.

## 21/11/2026 (pomeriggio) — Velocità, secondo passaggio
- Pagine pronte al ritorno: chiudendo una pagina del visore (Home, Indietro) l'iframe resta in memoria nascosto; riaprendola compare all'istante, già collegata e aggiornata. Massimo 6 pagine, le meno usate si chiudono; se cambia l'operatore collegato si ricaricano da capo (`CACHE_PAGINE`, `parcheggiaPagina`, `riprendiPagina`, `svuotaCachePagine()`). «Ricarica» del visore resta disponibile.
- `innerHTML +=` nei cicli (ricostruiva la tabella a ogni riga) sostituito con `insertAdjacentHTML('beforeend', …)` in 15 pagine (18 punti nel solo cruscotto desktop).
- `index.html`: `preconnect` verso database, autenticazione e librerie Firebase.
- Tablet: Chart.js dalla copia locale `lib/chart-4.4.1` (prima dal CDN senza versione, bloccante); SortableJS a versione fissa 1.15.2 caricato in parallelo (non blocca più l'apertura), il riordino delle icone si attiva appena arriva.
- `sw.js`: versione cache 202611211500.

## 21/11/2026 — Timbrature dei dipendenti (timbratrice su telefono con badge NFC)
- `timbratrice.html` (sito desktop): pagina a tutto schermo per il telefono all'ingresso (Samsung S7 con Chrome). Accesso anonimo del dispositivo + autorizzazione dall'Amministrazione (codice a 6 caratteri). Badge NFC letti con Web NFC (NTAG213/215), scelta ENTRATA/USCITA con quella consigliata evidenziata, conferma grande con suono/vibrazione, blocco delle doppie timbrature (3 min), PIN personale per chi ha dimenticato il badge (verificato su Firebase Auth), registrazione dei badge dal telefono (⚙️, con PIN dell'Amministrazione). Ora del server; coda locale se manca la rete; schermo sempre acceso (Wake Lock).
- `timbrature.html` (desktop, solo Amministrazione; menu «⏱️ Timbrature» sotto Turni): Registro (filtri, timbratura manuale con motivo, annullamento con motivo, segnalazione «inviata dopo»), Riepilogo del mese (ore per dipendente, anomalie, dettaglio giornaliero, stampa cartellini, CSV per il consulente), Dipendenti e badge, Dispositivi (autorizza/revoca).
- `timbrature_core.js` (desktop e tablet): coppie entrata/uscita (la notte appartiene al giorno dell'entrata), ore, proposte.
- Turni (desktop), scheda «Presenze»: ora legge le timbrature reali (collegamento per operatore). Tablet «I miei turni»: riquadro «🕘 Le mie timbrature».
- Dati alla radice: `timbrature`, `timbrature_anagrafica`, `timbrature_dispositivi`. Regole del database aggiornate: **da ripubblicare**. Serve l'accesso anonimo attivo in Firebase Authentication (già usato dal portale familiari).

## 21/11/2026 — Timbratrice come app in modalità chiosco
- `timbratrice.webmanifest` (app separata dal gestionale: id/scope `timbratrice.html`, schermo intero, verticale) + icone `icone/timbratrice-*.png`. Dal telefono, Chrome propone «📲 Installa la timbratrice come app».
- `timbratrice.html`: service worker registrato (si riapre anche senza rete), tasto Indietro neutralizzato, schermo intero al primo tocco se aperta nel browser, niente menu a pressione lunga, ricarica automatica alle 3:30 quando è ferma e non ha timbrature in coda, nuova versione del service worker attivata subito.
- `sw.js` (desktop e tablet): senza rete le pagine si cercano in cache anche ignorando i parametri dell'indirizzo; la timbratrice ripiega su sé stessa e non sulla Home. Versione cache 202611211640.

## 21/11/2026 — Correzione: rientro continuo alla scelta del profilo
- Causa: `timbratrice.html` usava l'app Firebase predefinita per l'accesso anonimo; la sessione è condivisa da tutte le pagine dello stesso sito, quindi con la timbratrice aperta in un'altra scheda (o sullo stesso dispositivo) l'accesso anonimo sostituiva l'accesso con PIN e il gestionale tornava ai profili.
- `timbratrice.html` ora usa un'app Firebase con nome proprio ('timbratrice'), con sessione separata (come portale familiari e questionario). Il telefono della timbratrice va riautorizzato una volta (nuovo codice).
- `auth_gate.js`: se nella sessione del gestionale trova un accesso anonimo lo chiude subito, invece di restare bloccato.
- Regole del database controllate: rispetto a ieri ci sono solo aggiunte (vaccinazioni, timbrature), nessuna regola d'accesso cambiata.

## 22/11/2026 — Timbratrice: lettore badge spento («Nuovo tag acquisito / tag vuoto»)
- Se il lettore NFC della pagina non è attivo, Android si prende il badge e apre la sua finestra «tag vuoto». Ora la timbratrice copre la schermata con «📵 Lettore dei badge spento» e un pulsante grande per attivarlo, con il motivo: permesso da concedere, permesso negato (come riattivarlo), NFC del telefono spento, browser Samsung Internet (che non legge i badge: serve Chrome). Indicatore «📶 lettore badge attivo» in basso. Il lettore si riattiva da solo tornando alla schermata d'attesa.

## 22/11/2026 — Tesserini di riconoscimento (Timbrature → «🖨️ Tesserini di riconoscimento»)
- Contenuto secondo art. 18 c.1 lett. u) e art. 26 c.8 D.Lgs. 81/2008 e art. 5 L. 136/2010: foto, cognome e nome, data (e luogo) di nascita, data di assunzione, datore di lavoro (ragione sociale, sede, P.IVA), eventuale autorizzazione al subappalto; in più mansione, luogo di lavoro/committente, numero tessera, codice univoco e QR.
- Datore di lavoro predefinito: Reload S.p.A., Via delle Sette Chiese 144, 00145 Roma; amministratore Fabrizio Musumeci; P.IVA da inserire (non verificata in rete). Modificabile e salvato in `tesserini/datore`.
- Per dipendente: foto (dalla fotocamera o da file, ritagliata 3:4, in Storage `uploads/tesserini/`), nascita, luogo, assunzione, mansione → `tesserini/persone/<operatore_id>`. Stampa formato carta di credito 85,6×54 mm, 10 per A4 con linea di taglio; stampa solo i tesserini completi.
- Regole database: nuovo nodo `tesserini` (lettura personale attivo, scrittura Amministrazione) — **da ripubblicare**.

## 22/11/2026 — Timbratrice: foto di chi timbra
- Appoggiando il badge (o dopo il PIN) la timbratrice mostra la foto del tesserino sopra il nome; resta, più piccola, nella conferma. Senza foto: iniziali.
- La foto è copiata in `timbrature_anagrafica/<id>/foto` quando si salva il tesserino o con «🔄 Aggiorna nomi ed email». Nessuna foto scattata al momento.

## 22/11/2026 — App Android «Timbratrice» (chiosco) + supporto nella pagina
- Progetto Android (Java, minSdk 26) su GitHub `edoardino73-prog/timbratura-`, ramo `app-chiosco`: WebView sulla timbratrice, lettura badge con il lettore NFC del telefono (reader mode, anche MIFARE), Device Owner → lock task, barra di stato disattivata, niente schermata di blocco, app come Home, avvio all'accensione, schermo sempre acceso in carica, restrizioni (modalità provvisoria, ripristino, data/ora). Uscita: angolo in alto a sinistra 5 s → PIN Amministrazione (verificato dalla pagina) o PIN di emergenza (salvato nel telefono, SHA-256 con sale). Menu manutenzione. GitHub Actions costruisce e pubblica l'APK firmato (segreti KEYSTORE_B64, KEYSTORE_PASS, KEY_ALIAS). Istruzioni: ISTRUZIONI.md nel ramo.
- `timbratrice.html`: riconosce l'app (`window.TimbratriceNativa`): badge da `window.badgeNativo(codice)`, stato da `window.statoNativo()`, uscita con `window.uscitaAmministrazione()` → `TimbratriceNativa.esciDalChiosco()`. Nel browser funziona come prima.

## 22/11/2026 — App Timbratrice: installazione semplificata
- Firma: chiave salvata nel progetto privato (`firma/`), niente segreti da inserire su GitHub. APK 1.0.4 costruito da GitHub Actions e copiato in `app/timbratrice.apk` sul sito desktop.
- Nuova pagina `configura_timbratrice.html`: istruzioni + codice QR di configurazione Android (Device Owner con download dell'APK dal sito, checksum del certificato di firma). Sullo S7: ripristino → 6 tocchi sulla prima schermata → wifi → QR. L'app parte da sola a configurazione finita (`onProfileProvisioningComplete`).
- Nuove versioni dell'app: ogni modifica al ramo `app-chiosco` produce un APK in Releases; per distribuirle sostituire `app/timbratrice.apk` (stessa chiave di firma).

## 22/11/2026 — Piano presidi con alert in dashboard
- Nuova pagina `presidi.html` (desktop: menu «🩲 Piano presidi» sotto Glicemia; tablet: riquadro «🩲 Piano presidi», non per l'OSS) + `presidi_core.js`.
- Per ospite: tipo (pannoloni, mutandine, sagomati, traverse, stick glicemia, lancette, aghi penna, cateteri, sacche, stomia, medicazioni, altro), modello/taglia, quantità al giorno/settimana/mese, fornito da (ASL/Famiglia/Struttura), n. autorizzazione, validità, preavviso (giorni), giacenza contata. Scorta stimata = giacenza − consumo previsto dai giorni trascorsi. Azioni: 📦 scorta (contati o arrivati), ✏️ modifica, 🔁 rinnova (il vecchio piano si chiude), ✖ chiudi con motivo. Riquadri cliccabili: attivi, scaduti, in scadenza, scorta bassa.
- Stampe: piano per ospite (con firme) e fabbisogno dei prossimi 30 giorni per presidio (pezzi, scorta stimata, da ordinare).
- Dashboard desktop: nuovo alert «🩲 Presidi: piani in scadenza e scorte» (scaduti in rosso, in scadenza entro il preavviso e scorta ≤ 7 giorni in arancio), clic → pagina presidi sull'ospite.
- Dati: `gestionale_db/presidi/<id>`; regole del database aggiornate: **da ripubblicare**.

## 22/11/2026 — Timbratrice: segnali acustici
- Suoni distinti: entrata (due note che salgono), uscita (due note che scendono), avviso — già timbrato, badge sconosciuto o non letto — (due bip), errore — timbratura non salvata, badge già usato — (tre bip gravi lunghi). Nel browser con Web Audio (sbloccato al primo tocco); nell'app Android con il telefono (canale sveglia, volume al massimo). Vibrazione dove disponibile.
- App Android 1.0.6 (metodo `suona` nel ponte), copiata in `app/timbratrice.apk`.

## 22/11/2026 — Allarme timbratura mancante (dai turni pubblicati)
- `timbrature_core.js`: nuova funzione `mancanti()` che confronta i turni pubblicati (oggi e ieri, anche notturni) con le timbrature. Entrata mancante: nessuna entrata dal turno −3 h e passati 15 minuti dall'inizio. Uscita mancante: entrata senza uscita e passati 30 minuti dalla fine (fino a 18 h dopo). Contano solo le persone dei turni collegate a un dipendente (colonna «collegato» nella configurazione dei Turni).
- Timbratrice: riquadro rosso «⚠️ Manca la timbratura di entrata» sulla schermata d'attesa con nome, turno e minuti di ritardo; sirena quando compare e un promemoria a 30 minuti. Sparisce da solo quando la persona timbra.
- Dashboard desktop: nuovo riquadro «⏱️ Timbrature mancanti» (entrate in rosso, uscite dimenticate in arancio), visibile solo a chi può leggere le timbrature; aggiornato ogni minuto.
- App Android 1.0.7: nuovo tono «mancata» (copiata in `app/timbratrice.apk`). Le app già installate si aggiornano da Manutenzione o reinstallando; con la 1.0.6 il segnale è un bip semplice.
- Regole: il telefono timbratrice autorizzato può leggere `gestionale_db/turni_config` e `gestionale_db/turni_mesi` (solo lettura): **da ripubblicare**.

## 22/11/2026 — Timbratrice: icona del badge
- L'emoji 📶 (sul Samsung un quadrato giallo con le tacche) sostituita da un disegno del badge con le onde NFC, in azzurro, nel cerchio centrale, nella registrazione del badge, nel pulsante «TOCCA QUI» e nel piede della pagina.

## 22/11/2026 — App Timbratrice 1.0.8: anche su Android 6 e 7
- Versione minima scesa da Android 8 ad Android 6 (minSdk 23) per poterla usare su un Samsung Galaxy J5 2016. Nessun'altra modifica; stessa firma, il QR di configurazione resta valido. APK copiato in `app/timbratrice.apk`.
- Serve un J5 con NFC (sul retro della batteria o nelle impostazioni «NFC e pagamento»). Su Android 7 la configurazione col QR potrebbe non essere supportata: in quel caso si usa il metodo col computer (adb) descritto in ISTRUZIONI.md.

## 23/11/2026 — App Timbratrice v1.0.9: di nuovo solo per S7
- Annullata la modifica per il Galaxy J5 2016: versione minima di nuovo Android 8 (minSdk 26), pagina di configurazione di nuovo intestata al Samsung S7. Tutto il resto resta com'era nella 1.0.7 (tono per la timbratura mancante incluso). APK copiato in `app/timbratrice.apk`.

## 23/11/2026 — App Timbratrice v1.0.11: suoni più affidabili
- I segnali non usano più i toni di sistema (su alcuni Samsung restano muti): l'app genera le note da sé (le stesse melodie della pagina) e le suona sul canale SVEGLIA, che si sente anche col telefono in silenzioso o in «Non disturbare». Il volume della sveglia viene rimesso al massimo prima di ogni suono. Se la generazione non riesce, si ripiega sui toni di sistema.
- Manutenzione: nuova voce «🔊 Prova i suoni» che fa sentire entrata, uscita, avviso, errore e timbratura mancante e mostra il volume della sveglia.
- Ricordare: i suoni nell'app esistono dalla 1.0.6. Il numero di versione si vede nel titolo del menu Manutenzione.

## 23/11/2026 — Timbratrice: bip alla lettura e voce (app 1.0.13)
- Bip corto appena il badge viene letto, prima della scelta Entrata/Uscita.
- Dopo l'entrata il telefono dice «Buon lavoro», dopo l'uscita «Buon riposo» (sintesi vocale italiana del telefono, sul volume della sveglia). Nel browser senza app usa la sintesi vocale del browser, se presente.
- App 1.0.13: nuova funzione `parla` nel ponte con la pagina; la voce di Manutenzione diventa «🔊 Prova i suoni e la voce» e avvisa se manca la voce italiana. APK in `app/timbratrice.apk`.
- Da pubblicare con `desktop_da_pubblicare.zip` (file nella cartella principale, non dentro «desktop/»).

## 23/11/2026 — Timbratrice più colorata
- Sfondo con sfumature viola, verde acqua e rosa; ora con colori sfumati (azzurro → viola → rosa); cerchio del badge con anello multicolore; pulsante del PIN viola/fucsia.
- Pulsanti ENTRATA (verde sfumato) e USCITA (rosa/rosso sfumato) con ombra colorata; schermate di esito con sfumature verde (ok), rossa (errore) e arancio (avviso).
- Solo CSS: nessun cambiamento al funzionamento, l'app non va reinstallata.

## 23/11/2026 — Timbratrice: stile «Giorno» (chiaro)
- Scelto dall'utente tra 5 proposte. Sfondo chiaro verde menta con sfumatura azzurra, ora verde scuro, cerchio del badge bianco con anello verde e icona blu, pulsante del PIN blu.
- ENTRATA verde e USCITA rossa; quella consigliata ha il bordo blu scuro. Esito: verde pieno (ok), rosso (errore), arancio (avviso) con testo bianco.
- Solo aspetto (CSS): l'app non va reinstallata.


## 27/11/2026 — Glicemia: inserimento rapido (stessa logica)
- Ospiti come pulsanti (✅ e 💧N = misurazioni di oggi, contatore), momento con icone (🌅 digiuno, 🍝 pre pranzo, 🍽️ post pranzo, 🌇 pre cena, 🍲 post cena, 🌙 notte, ➕ altro), riquadro grande del valore con tastierino numerico e ultima misurazione dell ospite come riferimento.
- Colori con le stesse fasce della pagina: 🟢 70–180, 🟡 181–250, 🔴 sotto 70 o sopra 250.
- Logica invariata: la nuova interfaccia scrive negli stessi campi (ospite, momento, valore); salvataggio, controlli, avvisi, doppioni, grafico, tabella e stampa sono quelli di prima.


## 05/12/2026 — Foto dei documenti nei controlli di sicurezza e nel Pest Control
- Nuovo file `foto_documenti.js` (uguale su tablet e desktop): «📸 Scatta foto» e «🖼️ Galleria o PDF», più allegati per controllo (fino a 8), anteprime con ✕ per toglierle; le foto vengono ridotte (lato lungo 1800 px) prima del caricamento. File salvati in Storage `uploads/sicurezza/` e `uploads/pest_control/`, elenco nel campo `foto` [{nome, url, tipo}] del registro.
- Tablet, Sicurezza 81/08: pulsanti di controllo rapido (ascensore, impianto elettrico, messa a terra, estintori, idranti e naspi, porte REI e uscite, luci di emergenza, rilevazione fumi, caldaia, climatizzazione, elettromedicali, prova di evacuazione) che compilano nome e categoria; nuovi campi «Data del controllo» e «Prossima scadenza»; se manca la foto chiede conferma prima di salvare; ora anche la firma resta nel registro.
- Tablet, Pest Control: foto del rapporto o della postazione.
- Desktop, dashboard HACCP e sicurezza: stessi allegati nei moduli di inserimento; nelle tabelle compaiono la data del controllo e le miniature cliccabili delle foto/PDF. Corretto lo storageBucket della pagina (era il vecchio appspot.com).

## 05/12/2026 – Sicurezza & HACCP: niente più doppio accesso
- La pagina HACCP, aperta dentro il gestionale, non carica più la pagina di accesso dentro la cornice: usa la sessione già aperta. Se la sessione manca davvero torna al cruscotto (l'accesso si fa una volta sola, dal gestionale).
- Il blocco per inattività dentro il gestionale lo gestisce solo il gestionale (prima lo faceva anche la pagina HACCP, che apriva un secondo accesso nella cornice).
- I registri si leggono solo dopo che la sessione è confermata (prima le letture partivano subito e potevano essere rifiutate); durante l'attesa compare «Caricamento dei registri HACCP…».
- Se la sessione si interrompe e torna, la pagina ricarica da sola i registri, senza chiedere un nuovo accesso.
- Aperta da sola in una scheda, la pagina si comporta come prima (senza sessione va alla pagina di accesso).

## 05/12/2026 (sera) – Causa vera del doppio accesso
- auth_gate.js: una pagina aperta da più di 5 minuti si considerava «scaduta» per sempre e, quando l'operatore rientrava (in qualsiasi scheda), chiudeva subito la nuova sessione di tutto il browser. Ora la «scadenza all'apertura» vale solo finché nessuno rientra.
- Sicurezza & HACCP ora usa la stessa libreria Firebase (8.10.1) del resto del gestionale, tramite il nuovo file firebase_compat.js.
- Verificato in Chrome: dopo l'accesso la sessione resta aperta e la pagina HACCP si apre senza secondo accesso.
- Firebase: le regole Firestore pubblicate erano quelle di Villa Silvana (chiedono il profilo in Firestore utenti/<uid>, che Ponte D'Oro non usa) e bloccavano tutta la pagina HACCP. Il 05/12 sono state ripubblicate le regole di sicurezza/firestore.rules (solo account personale). Le versioni precedenti restano nella cronologia della console Firebase.

## 06/12/2026 – Turni: persone e svuota mese
- Impostazioni → Persone: ogni riga ha il cestino 🗑️ per togliere la persona (chiede conferma; poi «Salva impostazioni»). Le persone si aggiungono con il pulsante già presente; il collegamento al profilo operatore resta una scelta manuale.
- Griglia: nuovo pulsante «🧹 Svuota il mese». Cancella tutte le celle del mese visualizzato e lo riporta a bozza; chiede conferma e la parola SVUOTA. L'operazione resta nel registro modifiche (SVUOTATO). Utile dopo un'importazione del mese sbagliato.

## 08/12/2026 – Velocità
Misure in Chrome con utente collegato (prima → dopo):
- pagina pronta a mostrarsi (DOMContentLoaded): 815 ms → 170 ms; HTML: 177 ms → 31 ms;
- dati del cruscotto visibili: 2,2–5,0 s → circa 1,9 s.
Modifiche:
- sw.js (desktop e tablet), VERSIONE 202612080300: pagine e script dell'app si aprono subito dalla memoria del dispositivo; i dati arrivano sempre dal server. Prima ogni file aspettava la rete (~0,6 s ciascuno), anche a ogni cambio di schermata.
  ATTENZIONE: a ogni nuova pubblicazione cambiare VERSIONE in sw.js (data e ora), altrimenti i dispositivi continuano a usare i file vecchi. Con la versione nuova compare il pulsante «Nuova versione».
- Cruscotto: il registro attività (ultimi 500, il dato più pesante, ~370 KB) arriva per conto suo e non ritarda più la prima schermata.
- Timbrature (e scheda Presenze dei turni): scaricano solo il periodo scelto (meno 3 giorni di margine), non tutto lo storico; scegliendo date più vecchie si riallarga da solo. Verificato: dal 01/11 la pagina mostra 25 timbrature, come la lettura completa.
- Resta fuori dal nostro controllo il controllo dell'account fatto da Google all'avvio (0,25–3,5 s secondo il momento).

## 08–09/12/2026
- Gestionale da PC riservato a Direzione, amministrazione, coordinatori, infermieri e medici (OSS, cucina e animazione esclusi).
- Dashboard HACCP: registrazioni annullate dal tablet barrate con motivo; registrazioni modificate segnalate.
- Glicemia: unità di insulina (rapida e a rilascio prolungato), anche senza glicemia; totali nel riepilogo.
- Lettera di dimissione: ignora le registrazioni di sola insulina.
