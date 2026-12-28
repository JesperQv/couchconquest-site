// The sparks drifting up behind the page. The glow itself is a picture (img/glow.webp).
(() => {
  const canvas = document.createElement('canvas');
  canvas.className = 'sparks';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const draw = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PER_SPARK = 11000;        // one spark per this many square pixels
  const SPEED = [7, 24];          // pixels per second, upwards
  const between = (a, b) => a + Math.random() * (b - a);

  // One soft dot per colour, drawn once and reused
  const dot = (colour) => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const d = c.getContext('2d');
    const g = d.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${colour}, 1)`);
    g.addColorStop(0.13, `rgba(${colour}, .95)`);
    g.addColorStop(0.24, `rgba(${colour}, .26)`);
    g.addColorStop(1, `rgba(${colour}, 0)`);
    d.fillStyle = g;
    d.fillRect(0, 0, 64, 64);
    return c;
  };
  const amber = dot('255, 178, 84');
  const teal = dot('84, 232, 228');

  let width = 0;
  let height = 0;
  let sparks = [];
  let text = null;                // where the text is: sparks dim behind it

  function newSpark() {
    const x = Math.random();
    return {
      x: x * width,
      y: Math.random() * height,
      size: [3.2, 4.6, 6.6, 9][Math.random() < 0.4 ? 0 : Math.random() < 0.6 ? 1 : Math.random() < 0.72 ? 2 : 3],
      speed: between(...SPEED),
      sway: between(4, 16),
      pace: between(0.2, 0.6),
      phase: between(0, 6.28),
      light: between(0.35, 1),
      flicker: between(0.5, 1.8),
      picture: Math.random() < (x < 0.5 ? 0.85 : 0.5) ? amber : teal,   // copper left, teal right
    };
  }

  // 1 far from the text, down to 0.15 behind it
  function clearOfText(x, y) {
    if (!text) return 1;
    const dx = Math.max(text.left - x, x - text.right, 0);
    const dy = Math.max(text.top - y, y - text.bottom, 0);
    return Math.min(1, 0.15 + Math.hypot(dx, dy) / 70);
  }

  function findText() {
    const box = document.querySelector('.about p').getBoundingClientRect();
    const top = canvas.getBoundingClientRect().top;
    text = { left: box.left, right: box.right, top: box.top - top - 90, bottom: box.bottom - top + 50 };
  }

  function resize() {
    findText();
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === width && h === height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    draw.setTransform(ratio, 0, 0, ratio, 0, 0);
    sparks.forEach((s) => { s.x *= w / (width || w); });
    width = w;
    height = h;
    const count = Math.round((w * h) / PER_SPARK);
    while (sparks.length < count) sparks.push(newSpark());
    sparks.length = count;
    paint(0);
  }

  function paint(time) {
    draw.clearRect(0, 0, width, height);
    for (const s of sparks) {
      const x = s.x + Math.sin(time * s.pace + s.phase) * s.sway;
      const edge = Math.min(1, s.y / 90, (height - s.y) / 320);   // fade in at the bottom, out at the top
      const alpha = edge * clearOfText(x, s.y) * s.light * (0.72 + 0.28 * Math.sin(time * s.flicker + s.phase * 3));
      if (alpha <= 0.01) continue;
      draw.globalAlpha = alpha;
      const r = s.size * 2;
      draw.drawImage(s.picture, x - r, s.y - r, r * 2, r * 2);
    }
  }

  let last = 0;
  let running = 0;
  function frame(now) {
    const seconds = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    for (const s of sparks) {
      s.y -= s.speed * seconds;
      if (s.y < 0) Object.assign(s, newSpark(), { y: height });
    }
    paint(now / 1000);
    running = requestAnimationFrame(frame);
  }

  resize();
  addEventListener('resize', resize);
  addEventListener('load', findText);     // the fonts can move the text a little
  if (calm) return;                       // less motion asked for: they stay still
  // Rest while scrolled out of sight
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(running);
    last = 0;
    if (e.isIntersecting) running = requestAnimationFrame(frame);
  }).observe(canvas);
})();
