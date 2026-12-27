// Previous and next buttons for the presentation slides.
{
  const slides = [...document.querySelectorAll('[data-slide]')];
  const number = document.querySelector('[data-slide-number]');
  let current = 0;

  const show = (index) => {
    slides[current].hidden = true;
    current = (index + slides.length) % slides.length;
    slides[current].hidden = false;
    number.textContent = current + 1;
  };

  document.querySelector('[data-slide-prev]').addEventListener('click', () => show(current - 1));
  document.querySelector('[data-slide-next]').addEventListener('click', () => show(current + 1));
}
