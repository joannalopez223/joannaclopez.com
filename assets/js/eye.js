// The eye on the home page follows the cursor.
{
  const area = document.querySelector('[data-eye-area]');
  const eye = document.querySelector('[data-eye]');
  const limit = (n, max) => Math.round(Math.max(-max, Math.min(max, n)));

  area.addEventListener('pointermove', (event) => {
    const box = area.getBoundingClientRect();
    // On a phone the eye sits below the text instead of to its right.
    const stacked = box.height > box.width;
    const x = (event.clientX - box.left) / box.width - (stacked ? 0.5 : 0.8);
    const y = (event.clientY - box.top) / box.height - (stacked ? 0.8 : 0.5);
    eye.setAttribute('transform', `translate(${limit(x * 230, 100)} ${limit(y * 120, 42)})`);
  });
}
