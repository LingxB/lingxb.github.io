// Tap a photo to view it large; swipe, arrow keys or the side buttons move between photos.
const links = [...document.querySelectorAll('.photos a')].sort((a, b) => a.dataset.i - b.dataset.i);
const dlg = document.querySelector('.viewer');
if (dlg && dlg.showModal) {
  const img = dlg.querySelector('img');
  let i = 0;
  const show = n => { i = (n + links.length) % links.length; const t = links[i].querySelector('img'); img.src = links[i].href; img.alt = t.alt; };
  links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); show(n); dlg.showModal(); }));
  dlg.querySelector('.prev').onclick = () => show(i - 1);
  dlg.querySelector('.next').onclick = () => show(i + 1);
  dlg.querySelector('.close').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('keydown', e => { if (!dlg.open) return; if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  let x0 = null;
  dlg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1); x0 = null; });
  if (links.length < 2) dlg.querySelectorAll('.prev,.next').forEach(b => b.hidden = true);
}
