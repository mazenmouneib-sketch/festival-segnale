
    async function caricaProgramma() {
      const stato = document.querySelector("#event-status");
      const griglia = document.querySelector("#event-grid");
      try {
        const [eventi, sedi] = await Promise.all([
          leggiCSV(FONTI_CSV.eventi, ["id", "titolo", "data", "orario", "categoria", "descrizione", "immagine", "immagine_alt", "sede_id"]),
          leggiCSV(FONTI_CSV.sedi, ["id", "nome", "indirizzo"])
        ]);
        if (eventi.length === 0) {
          stato.textContent = "Nessun evento in programma.";
          return;
        }
        const formatoData = new Intl.DateTimeFormat("it-IT", {
          weekday: "long", day: "numeric", month: "long", timeZone: "UTC"
        });
        const frammento = document.createDocumentFragment();
        for (const evento of eventi) {
          const sede = sedi.find(s => s.id.trim() === evento.sede_id.trim());
          const scheda = document.createElement("article");
          scheda.className = "event-card";
          const immagine = document.createElement("img");
          immagine.src = evento.immagine;
          immagine.alt = evento.immagine_alt;
          immagine.width = 900;
          immagine.height = 600;
          const corpo = document.createElement("div");
          corpo.className = "event-body";
          const meta = document.createElement("p");
          meta.className = "event-meta";
          const data = formatoData.format(new Date(evento.data + "T00:00:00Z"));
          meta.textContent = `${data[0].toUpperCase() + data.slice(1)} · ${evento.orario} · ${evento.categoria}`;
          const titolo = document.createElement("h3");
          titolo.textContent = evento.titolo;
          const descrizione = document.createElement("p");
          descrizione.textContent = evento.descrizione;
          const luogo = document.createElement("p");
          luogo.className = "event-place";
          const etichetta = document.createElement("strong");
          etichetta.textContent = "Sede:";
          luogo.append(etichetta, " " + (sede ? sede.nome : "Sede da definire"));
          corpo.append(meta, titolo, descrizione, luogo);
          scheda.append(immagine, corpo);
          frammento.append(scheda);
        }
        griglia.replaceChildren(frammento);
        stato.textContent = "";
        stato.hidden = true;
      } catch (errore) {
        stato.textContent = "Impossibile caricare il programma. Verifica gli indirizzi CSV pubblicati su Google Sheets e ricarica la pagina.";
        console.error(errore);
      }
    }
    caricaProgramma();
