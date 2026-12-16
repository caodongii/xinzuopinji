(() => {
  const overlay = document.querySelector('#intro-overlay');
  const key = 'djw_intro_seen';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem(key) === '1'; } catch {}
  if (seen || reducedMotion) {
    overlay.remove();
    return;
  }

  // Only show the loader when the hero's first meaningful frame is slow.
  const hero = new Image();
  let ready = false;
  let dismissed = false;
  let shownAt = 0;
  let revealTimer, safetyTimer, finishTimer, dotsTimer;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    clearInterval(dotsTimer);
    clearTimeout(revealTimer);
    clearTimeout(safetyTimer);
    if (!shownAt) { overlay.remove(); return; }
    finishTimer = setTimeout(() => {
      overlay.classList.add('is-dismissing');
      setTimeout(() => overlay.remove(), 700);
    }, 0);
  };

  hero.onload = hero.onerror = () => {
    ready = true;
    if (shownAt) dismiss();
    else { clearTimeout(revealTimer); overlay.remove(); }
  };
  hero.src = 'assets/previews/hero-poster.webp';
  if (hero.complete && hero.naturalWidth) { overlay.remove(); return; }

  revealTimer = setTimeout(() => {
    if (ready) return;
    shownAt = performance.now();
    overlay.classList.add('is-visible');
    try { sessionStorage.setItem(key, '1'); } catch {}
    const dots = overlay.querySelector('.intro-dots');
    let count = 0;
    dotsTimer = setInterval(() => { dots.textContent = '.'.repeat(++count % 4); }, 400);
  }, 500);
  safetyTimer = setTimeout(() => { if (!ready) dismiss(); }, 3000);
  window.addEventListener('pagehide', () => {
    clearTimeout(revealTimer);
    clearTimeout(safetyTimer);
    clearTimeout(finishTimer);
    clearInterval(dotsTimer);
  }, { once: true });
})();
