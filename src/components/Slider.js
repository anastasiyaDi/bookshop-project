const slide1 = require('../images/slide1.png');
const slide2 = require('../images/slide2.png');
const slide3 = require('../images/slide3.png');

module.exports = function Slider(container) {
  const slider = document.createElement('section');
  slider.className = 'slider';

  slider.innerHTML = `
    <div class="slider__slide active">
      <img src="${slide1}" alt="slide">
    </div>
    <div class="slider__slide">
      <img src="${slide2}" alt="slide">
    </div>
    <div class="slider__slide">
      <img src="${slide3}" alt="slide">
    </div>

    <div class="slider__dots">
      <span class="dot active"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    </div>
  `;

  container.appendChild(slider);

  const slides = slider.querySelectorAll('.slider__slide');
  const dots = slider.querySelectorAll('.dot');
  let index = 0;

  setInterval(() => {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    index = (index + 1) % slides.length;

    slides[index].classList.add('active');
    dots[index].classList.add('active');
  }, 4000);
};