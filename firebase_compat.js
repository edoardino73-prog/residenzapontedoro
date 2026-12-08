/* Firebase "modulare" sopra la libreria classica 8.10.1 usata da tutto il gestionale.
   La pagina Sicurezza & HACCP era scritta con la libreria nuova (10.x), che ha una sua copia della sessione:
   aprendo la pagina, la sessione del gestionale poteva sparire e veniva chiesto un secondo accesso.
   Con questo file la pagina usa la stessa libreria e la stessa sessione del resto del gestionale. */
(function () {
    'use strict';
    const avvolgiDoc = s => ({ id: s.id, ref: s.ref, exists: () => s.exists, data: () => s.data(), get: k => s.get(k) });
    const avvolgiSnap = s => (s && typeof s.forEach === 'function' && 'docs' in s) ? s : avvolgiDoc(s);
    window.FBX = {
        initializeApp: cfg => (firebase.apps.length ? firebase.app() : firebase.initializeApp(cfg)),
        getAuth: () => firebase.auth(),
        onAuthStateChanged: (auth, cb) => auth.onAuthStateChanged(cb),
        getFirestore: () => firebase.firestore(),
        collection: (db, nome) => db.collection(nome),
        doc: (db, col, id) => db.collection(col).doc(id),
        orderBy: (campo, dir) => ({ __ordine: true, campo, dir: dir || 'asc' }),
        query: (rif, ...vincoli) => vincoli.reduce((q, v) => (v && v.__ordine) ? q.orderBy(v.campo, v.dir) : q, rif),
        onSnapshot: (rif, cb, err) => rif.onSnapshot(s => cb(avvolgiSnap(s)), err || (e => console.error('HACCP lettura:', e && (e.code || e.message)))),
        addDoc: (col, dati) => col.add(dati),
        setDoc: (rif, dati, opz) => opz ? rif.set(dati, opz) : rif.set(dati),
        deleteDoc: rif => rif.delete(),
        getStorage: () => firebase.storage(),
        ref: (st, percorso) => st.ref(percorso),
        uploadBytes: (r, blob, meta) => r.put(blob, meta),
        getDownloadURL: r => r.getDownloadURL()
    };
})();
