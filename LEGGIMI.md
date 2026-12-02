# Segnale — nuova consegna
1. Apri https://sheets.google.com e crea «Segnale — dati».
2. Importa dati/eventi.csv e dati/sedi.csv separatamente (Inserisci nuovi fogli; disattiva la conversione automatica). Rinomina le schede eventi e sedi, elimina quella vuota. I dati provengono dal precedente ZIP revisionato: verifica eventuali modifiche successive.
3. Pubblica ogni scheda sul web come CSV e incolla i due URL in config.js. Non usare il link di condivisione.
4. Facoltativo: crea la scheda notizie, intestazioni titolo, link, data e in A2 incolla la formula della consegna. Pubblica CSV e inserisci il terzo URL in config.js.
5. Apri con Live Preview. Verifica sei schede con immagini, modifica di una sede, foglio eventi con sole intestazioni, URL errato, sede_id inesistente. Ripristina dopo ogni prova. Controlla Home e Info.
6. Pubblica i file nella repository. I JSON sono solo copie: il sito non li legge.
Gli URL eventi e sedi sono inseriti in config.js secondo l’ordine ricevuto; verificare le intestazioni nel browser. Anche il link della scheda notizie è configurato. Verificare che il CSV restituisca titolo, link e data. Aggiornamento orario Apps Script non attivato.
