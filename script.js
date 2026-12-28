// Screenshots open large on top of the page. Without this script they are plain links.
const dialog = document.querySelector('dialog');
const stage = dialog.querySelector('.stage');
document.querySelectorAll('.shots a').forEach((link) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const shown = document.createElement('img');
  Object.assign(shown, { src: link.href, alt: link.querySelector('img').alt });
  stage.replaceChildren(shown);
  dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === stage) dialog.close(); });
dialog.addEventListener('close', () => stage.replaceChildren());
