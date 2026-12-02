const venueCounter = document.querySelector(".venue-current");

    const venueSwiper = new Swiper(".venue-swiper", {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: false,
      autoplay: false,
      navigation: {
        nextEl: ".venue-next",
        prevEl: ".venue-prev"
      },
      on: {
        init: function () {
          venueCounter.textContent = this.realIndex + 1;
        },
        slideChange: function () {
          venueCounter.textContent = this.realIndex + 1;
        }
      }
    });
