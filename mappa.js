// Leaflet: coordinate in ordine latitudine, longitudine.
function mostraMappa(sedi) {
  const contenitore = document.getElementById("mappa-sedi");
  const stato = document.getElementById("mappa-stato");
  try {
    const valide = sedi.filter(s => Number.isFinite(s.latitudine) && Number.isFinite(s.longitudine)
      && Math.abs(s.latitudine) <= 90 && Math.abs(s.longitudine) <= 180);
    if (!valide.length) { stato.textContent = "Nessuna sede con coordinate disponibili."; return; }
    if (typeof L === "undefined") throw new Error("Leaflet non disponibile");
    contenitore.hidden = false;
    const mappa = L.map(contenitore, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mappa);
    const punti = [];
    for (const sede of valide) {
      const posizione = [sede.latitudine, sede.longitudine];
      const testo = document.createElement("div");
      const titolo = document.createElement("strong");
      titolo.textContent = sede.nome;
      const indirizzo = document.createElement("p");
      indirizzo.textContent = sede.luogo + " · " + sede.indirizzo;
      testo.append(titolo, indirizzo);
      L.marker(posizione).addTo(mappa).bindPopup(testo);
      punti.push(posizione);
    }
    if (punti.length === 1) mappa.setView(punti[0], 15);
    else mappa.fitBounds(punti, { padding: [30, 30], maxZoom: 15 });
    stato.hidden = valide.length === sedi.length;
    if (!stato.hidden) stato.textContent = "Alcune sedi non hanno coordinate valide.";
  } catch (errore) {
    contenitore.hidden = true;
    stato.textContent = "Mappa momentaneamente non disponibile.";
    console.error(errore);
  }
}
