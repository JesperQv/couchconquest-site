// Screenshots open large on top of the page, and flip left / right from there:
// the arrows, the arrow keys or a swipe. Without this script they are plain links.
const dialog = document.querySelector('dialog');
const stage = dialog.querySelector('.stage');
const picture = stage.querySelector('img');
const links = [...document.querySelectorAll('.shots a')];
let current = 0;

function show(index) {
  current = (index + links.length) % links.length;   // round from the last to the first
  picture.src = links[current].href;
  picture.alt = links[current].querySelector('img').alt;
  // Fetch the ones next to it, so flipping is instant
  for (const step of [1, -1]) new Image().src = links[(current + step + links.length) % links.length].href;
}

links.forEach((link, index) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  show(index);
  dialog.showModal();
}));

dialog.querySelector('.previous').addEventListener('click', () => show(current - 1));
dialog.querySelector('.next').addEventListener('click', () => show(current + 1));
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});

// Swipe with one finger (two fingers zoom)
let start = null;
stage.addEventListener('touchstart', (event) => {
  const touch = event.touches[0];
  start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
stage.addEventListener('touchend', (event) => {
  if (!start) return;
  const x = event.changedTouches[0].clientX - start.x;
  const y = event.changedTouches[0].clientY - start.y;
  start = null;
  if (window.visualViewport?.scale > 1.05) return;   // zoomed in: the finger moves the picture
  if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) show(current + (x < 0 ? 1 : -1));
}, { passive: true });

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === stage) dialog.close(); });
