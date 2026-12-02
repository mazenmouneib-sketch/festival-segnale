async function caricaNotizie() {
  const stato = document.getElementById("notizie-stato");
  const elenco = document.getElementById("notizie-elenco");
  try {
    const righe = await leggiCSV(FONTI_CSV.notizie, ["titolo", "link", "data"]);
    for (const notizia of righe.filter(n => n.titolo && n.link).slice(0, 5)) {
      const url = new URL(notizia.link);
      if (!["https:", "http:"].includes(url.protocol)) continue;
      const voce = document.createElement("li");
      const data = document.createElement("p");
      data.className = "event-meta";
      const giorno = new Date(notizia.data);
      data.textContent = Number.isNaN(giorno.getTime()) ? "Data non disponibile" : giorno.toLocaleDateString("it-IT", {day:"numeric", month:"long", year:"numeric", timeZone:"Europe/Rome"});
      const titolo = document.createElement("h3");
      const link = document.createElement("a");
      link.href = url.href; link.textContent = notizia.titolo;
      link.target = "_blank"; link.rel = "noopener noreferrer";
      titolo.append(link); voce.append(data, titolo); elenco.append(voce);
    }
    stato.textContent = elenco.children.length ? "" : "Nessuna notizia disponibile.";
    stato.hidden = elenco.children.length > 0;
  } catch (errore) {
    elenco.replaceChildren();
    stato.textContent = "Notizie momentaneamente non disponibili.";
    console.error(errore);
  }
}
caricaNotizie();
