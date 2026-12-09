function mostraGalleria(sedi) {
  const contenitore = document.getElementById('galleria-sedi');
  const slider = contenitore.querySelector('.venue-swiper');
  const elenco = document.getElementById('galleria-elenco');
  const precedente = contenitore.querySelector('.venue-prev');
  const successivo = contenitore.querySelector('.venue-next');
  const contatore = contenitore.querySelector('.venue-current');
  const totale = document.getElementById('venue-total');

  if (slider.swiper && !slider.swiper.destroyed) {
    slider.swiper.destroy(true, true);
  }
  contenitore.classList.remove('galleria-fallback');
  slider.className = 'swiper venue-swiper';
  slider.removeAttribute('style');
  elenco.className = 'swiper-wrapper';
  elenco.removeAttribute('style');
  elenco.replaceChildren();
  for (const sede of sedi) {
    const slide = document.createElement('figure');
    slide.className = 'swiper-slide venue-slide';
    const img = document.createElement('img');
    img.src = sede.immagine;
    img.alt = sede.immagine_alt;
    img.width = 1200;
    img.height = 675;
    const didascalia = document.createElement('figcaption');
    const titolo = document.createElement('h3');
    titolo.textContent = sede.luogo;
    const nome = document.createElement('p');
    nome.textContent = sede.nome;
    const indirizzo = document.createElement('p');
    indirizzo.textContent = sede.indirizzo;
    didascalia.append(titolo, nome, indirizzo);
    slide.append(img, didascalia);
    elenco.append(slide);
  }
  const slides = Array.from(elenco.children);
  let indice = 0;
  let swiper = null;
  totale.textContent = slides.length;
  contenitore.hidden = false;

  function aggiornaComandi(i) {
    indice = i;
    contatore.textContent = slides.length ? i + 1 : 0;
    precedente.disabled = i <= 0;
    successivo.disabled = i >= slides.length - 1;
  }

  // Modalità alternativa indipendente da Swiper e dalle sue regole CSS.
  function mostraFoto(i) {
    slides.forEach((slide, n) => { slide.hidden = n !== i; });
    aggiornaComandi(i);
  }
  function modalitaSemplice(i) {
    try {
      if (swiper && !swiper.destroyed) swiper.destroy(true, true);
      else if (slider.swiper && !slider.swiper.destroyed) slider.swiper.destroy(true, true);
    } catch (errore) { console.warn(errore); }
    swiper = null;
    slider.className = 'venue-swiper';
    slider.removeAttribute('style');
    elenco.className = 'venue-elenco-semplice';
    elenco.removeAttribute('style');
    elenco.style.display = 'block';
    slides.forEach(slide => {
      slide.className = 'venue-slide';
      slide.removeAttribute('style');
    });
    contenitore.classList.remove('galleria-fallback');
    mostraFoto(i);
  }

  function fotoVisibile(i) {
    const area = slider.getBoundingClientRect();
    const foto = slides[i].getBoundingClientRect();
    return area.width > 0 && foto.width > 0 &&
      Math.abs(foto.left - (area.left + slider.clientLeft)) < 3;
  }

  function sposta(direzione) {
    const prossimo = indice + direzione;
    if (prossimo < 0 || prossimo >= slides.length) return;
    if (!swiper) { mostraFoto(prossimo); return; }
    try {
      swiper.slideTo(prossimo, 0);
      if (swiper.activeIndex !== prossimo || !fotoVisibile(prossimo)) {
        modalitaSemplice(prossimo);
      } else {
        aggiornaComandi(prossimo);
      }
    } catch (errore) {
      console.warn('Galleria: passaggio alla modalità semplice', errore);
      modalitaSemplice(prossimo);
    }
  }
  precedente.onclick = () => sposta(-1);
  successivo.onclick = () => sposta(1);
  aggiornaComandi(0);
  if (!slides.length) return;

  try {
    if (typeof Swiper !== 'function' || getComputedStyle(elenco).display !== 'flex') {
      throw new Error('Swiper o il suo CSS non disponibili');
    }
    swiper = new Swiper(slider, {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: false,
      speed: 0,
      autoplay: false,
      on: {
        slideChange: function () { aggiornaComandi(this.activeIndex); }
      }
    });
    swiper.update();
    if (swiper.slides.length !== slides.length || !fotoVisibile(0)) {
      throw new Error('Layout delle slide non valido');
    }
  } catch (errore) {
    console.warn('Galleria: modalità semplice', errore);
    modalitaSemplice(0);
  }
}
