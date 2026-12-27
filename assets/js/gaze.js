// "Where do you look?": a spotlight moves over a hidden picture and records its path.
{
  const WIDTH = 800;
  const HEIGHT = 460;
  const START = { x: 400, y: 230 };
  const STEP = 40; // how far one arrow key press moves the spotlight

  const scene = document.getElementById('gaze-scene');
  const cover = document.getElementById('gaze-cover');
  const line = document.getElementById('gaze-line');
  const dots = document.getElementById('gaze-dots');
  const message = document.getElementById('gaze-message');

  let spot = START;
  let path = [];
  let answer = '';

  const circle = (x, y, r) =>
    `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

  const draw = () => {
    cover.setAttribute('d', `M0 0H${WIDTH}V${HEIGHT}H0Z${circle(spot.x, spot.y, 92)}`);
    cover.setAttribute('opacity', answer ? 0 : 0.93);
    line.setAttribute('d', answer && path.length > 1 ? 'M' + path.map((p) => `${p.x} ${p.y}`).join('L') : 'M0 0');
    dots.setAttribute('d', answer && path.length ? path.map((p) => circle(p.x, p.y, p.r)).join('') : 'M0 0');
    if (!answer) message.textContent = 'Take your time, then choose.';
    else if (path.length) message.textContent = `You said it looks ${answer}. The dots show your path. Bigger dots mean you stayed longer.`;
    else message.textContent = `You said it looks ${answer}. Start over and move the spotlight to see your path.`;
  };

  const moveTo = (x, y) => {
    const now = Date.now();
    const last = path[path.length - 1];
    if (!last || Math.hypot(last.x - x, last.y - y) > 70) {
      if (path.length < 40) path.push({ x, y, r: 9, time: now });
    } else {
      // Staying near the last dot makes it grow.
      last.r = Math.min(34, 9 + (now - last.time) / 60);
    }
    spot = { x, y };
    draw();
  };

  const follow = (event) => {
    if (answer) return;
    const box = scene.getBoundingClientRect();
    moveTo(
      Math.round(((event.clientX - box.left) / box.width) * WIDTH),
      Math.round(((event.clientY - box.top) / box.height) * HEIGHT)
    );
  };
  scene.addEventListener('pointermove', follow);
  scene.addEventListener('pointerdown', follow);

  scene.addEventListener('keydown', (event) => {
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!direction || answer) return;
    event.preventDefault();
    moveTo(
      Math.max(0, Math.min(WIDTH, spot.x + direction[0] * STEP)),
      Math.max(0, Math.min(HEIGHT, spot.y + direction[1] * STEP))
    );
  });

  document.querySelectorAll('[data-gaze-answer]').forEach((button) => {
    button.addEventListener('click', () => {
      answer = button.dataset.gazeAnswer;
      draw();
    });
  });

  document.getElementById('gaze-reset').addEventListener('click', () => {
    spot = START;
    path = [];
    answer = '';
    draw();
  });
}
