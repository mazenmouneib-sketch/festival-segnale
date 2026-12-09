// Info e luoghi: una lettura delle sedi e una degli eventi.
function elementoSede(tag, testo, classe) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (testo !== undefined) el.textContent = testo;
  return el;
}
function mostraIndirizzi(sedi, eventi) {
  const elenco = document.getElementById("indirizzi-elenco");
  elenco.replaceChildren();
  for (const sede of sedi) {
    const scheda = elementoSede("article", undefined, "address-card");
    const link = elementoSede("a", "Indicazioni stradali");
    link.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(sede.indirizzo);
    link.target = "_blank"; link.rel = "noopener noreferrer";
    scheda.append(elementoSede("h3", sede.luogo), elementoSede("p", sede.nome, "event-meta"),
      elementoSede("p", sede.indirizzo), link, elementoSede("h4", "Eventi ospitati"));
    const ospitati = eventi === null ? null : eventi.filter(e => e.sede_id === sede.id);
    if (ospitati === null) scheda.append(elementoSede("p", "Eventi momentaneamente non disponibili."));
    else if (!ospitati.length) scheda.append(elementoSede("p", "Nessun evento in questa sede."));
    else {
      const lista = elementoSede("ul", undefined, "sede-eventi");
      for (const evento of ospitati) lista.append(elementoSede("li", evento.titolo));
      scheda.append(lista);
    }
    elenco.append(scheda);
  }
}
async function caricaSedi() {
  const stato = document.getElementById("sedi-stato");
  const indirizzi = document.getElementById("indirizzi-stato");
  const mappa = document.getElementById("mappa-stato");
  try {
    const sedi = await leggiTabella("sedi");
    if (!sedi.length) {
      stato.textContent = "Nessuna sede disponibile.";
      indirizzi.textContent = "Nessuna sede disponibile.";
      mappa.textContent = "Nessuna sede da visualizzare.";
      return;
    }
    try { mostraGalleria(sedi); stato.hidden = true; }
    catch (errore) { stato.textContent = "Galleria interattiva non disponibile. Le fotografie sono visibili qui sotto."; console.error(errore); }
    mostraMappa(sedi);
    let eventi = null;
    try { eventi = await leggiTabella("eventi"); }
    catch (errore) { console.error(errore); }
    mostraIndirizzi(sedi, eventi);
    indirizzi.hidden = true;
  } catch (errore) {
    stato.textContent = "Impossibile caricare le sedi da Supabase. Riprova più tardi.";
    indirizzi.textContent = "Indirizzi momentaneamente non disponibili.";
    mappa.textContent = "Mappa momentaneamente non disponibile.";
    console.error(errore);
  }
}
caricaSedi();
