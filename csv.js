// Legge un CSV pubblicato da Google Sheets, senza convertire i valori.
async function leggiCSV(url, campi) {
  if (!url) throw new Error("Indirizzo CSV non configurato");
  if (typeof Papa === "undefined") throw new Error("Papa Parse non disponibile");
  const risposta = await fetch(url, { cache: "no-store" });
  if (!risposta.ok) throw new Error("Errore HTTP " + risposta.status);
  const risultato = Papa.parse(await risposta.text(), {
    header: true, delimiter: ",", skipEmptyLines: "greedy", dynamicTyping: false,
    transformHeader: nome => nome.trim()
  });
  if (risultato.errors.length || !campi.every(c => risultato.meta.fields.includes(c))) {
    throw new Error("CSV non valido o colonne mancanti");
  }
  return risultato.data;
}
