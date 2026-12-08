# Approccio
- Chiavi di 'timbrature' = String(Date.now() del dispositivo) + 3 cifre: ordinate nel tempo, 16 caratteri. startAt(String(ms)) include tutto ciò che è stato creato dopo ms. Manuali con data passata hanno chiave recente → incluse. Margine 3 giorni per turni a cavallo di mezzanotte e orologi sbagliati.
- Nessuna modifica alle regole (le query per chiave non richiedono indici).
