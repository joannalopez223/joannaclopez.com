// The emotion grid: a dot and two sliders set how pleasant and how excited, and a face matches.
{
  const grid = document.getElementById('emotion-grid');
  const dot = document.getElementById('emotion-dot');
  const word = document.getElementById('emotion-word');
  const pleasant = document.getElementById('val');
  const excited = document.getElementById('aro');
  const face = (part) => document.querySelectorAll(`[data-face="${part}"]`);

  const nameFor = (v, a) => {
    if (Math.abs(v) < 18 && Math.abs(a) < 18) return 'Neutral';
    if (a >= 0) return v >= 0 ? 'Delighted' : 'Tense';
    return v >= 0 ? 'Peaceful' : 'Gloomy';
  };

  const draw = () => {
    const v = Number(pleasant.value);
    const a = Number(excited.value);
    dot.setAttribute('cx', 200 + v * 1.7);
    dot.setAttribute('cy', 200 - a * 1.7);
    const name = nameFor(v, a);
    if (word.textContent !== name) word.textContent = name;

    const corner = 256 - v * 0.12;
    const brow = 124 - a * 0.16;
    const tilt = v < 0 ? -v * 0.16 : 0;
    face('mouth')[0].setAttribute('d', `M136 ${corner}Q200 ${256 + v * 0.62} 264 ${corner}`);
    face('brow-left')[0].setAttribute('d', `M116 ${brow}Q144 ${brow - 14} 172 ${brow + tilt}`);
    face('brow-right')[0].setAttribute('d', `M228 ${brow + tilt}Q256 ${brow - 14} 284 ${brow}`);
    face('eye').forEach((eye) => eye.setAttribute('ry', 20 + a * 0.11));
  };

  const place = (event) => {
    const box = grid.getBoundingClientRect();
    pleasant.value = Math.round(((event.clientX - box.left) / box.width) * 200 - 100);
    excited.value = Math.round(100 - ((event.clientY - box.top) / box.height) * 200);
    draw();
  };
  grid.addEventListener('pointerdown', place);
  grid.addEventListener('pointermove', (event) => {
    if (event.buttons) place(event);
  });
  pleasant.addEventListener('input', draw);
  excited.addEventListener('input', draw);
  draw();
}
