const progressCircle = document.querySelector('.inciarSlider .autoplay-progress svg');
const progressContent = document.querySelector('.inciarSlider .autoplay-progress span');

new Swiper('.inciarSlider', {
  spaceBetween: 0,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.inciarSlider .swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.inciarSlider .swiper-button-next',
    prevEl: '.inciarSlider .swiper-button-prev',
  },
  on: {
    autoplayTimeLeft(_s, time, progress) {
      if (progressCircle) {
        progressCircle.style.setProperty('--progress', 1 - progress);
      }
      if (progressContent) {
        progressContent.textContent = `${Math.ceil(time / 1000)}s`;
      }
    },
  },
});
