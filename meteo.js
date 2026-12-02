async function caricaMeteo() {
      const stato = document.querySelector("#meteo-stato");
      try {
        const risposta = await fetch("https://api.open-meteo.com/v1/forecast?latitude=45.0703&longitude=7.6869&current=temperature_2m,wind_speed_10m&timezone=Europe%2FRome");
        if (!risposta.ok) throw new Error("Richiesta meteo non riuscita");
        const dati = await risposta.json();
        const attuale = dati.current;
        if (!attuale || !Number.isFinite(attuale.temperature_2m) || !Number.isFinite(attuale.wind_speed_10m) || !attuale.time) {
          throw new Error("Dati meteo incompleti");
        }
        document.querySelector("#meteo-temperatura").textContent = `${attuale.temperature_2m} ${dati.current_units.temperature_2m}`;
        document.querySelector("#meteo-vento").textContent = `${attuale.wind_speed_10m} ${dati.current_units.wind_speed_10m}`;
        const [giorno, ora] = attuale.time.split("T");
        document.querySelector("#meteo-ora").textContent = `${giorno.split("-").reverse().join("/")} · ${ora}`;
        document.querySelector("#meteo-dati").hidden = false;
        stato.textContent = "";
        stato.hidden = true;
      } catch (errore) {
        stato.textContent = "Meteo momentaneamente non disponibile. Riprova più tardi.";
        console.error(errore);
      }
    }
    caricaMeteo();
