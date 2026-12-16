(() => {
  const connection = navigator.connection;
  if (connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType))) return;
  const assets = {"case-cctvnews.html":["case-nav.js","dakar.js"],"case-corridor.html":["case-nav.js?v=fast-1","dakar.js"],"case-dakar.html": ["case-fonts.css", "dakar.css?v=grid-6", "site-cursor.css?v=pointer-2", "case-nav.js?v=fast-1", "case-music-player.js?v=fast-1", "case-hand-frame.js", "dakar.js"], "case-yiwu.html": ["case-common.css?v=fast-1", "case-hero.css?v=1", "case-nav.js?v=fast-1", "dakar.js"], "case-neworiental.html": ["case-common.css?v=fast-1", "case-hero.css?v=1", "case-nav.js?v=fast-1", "dakar.js"], "case-paris.html": ["case-common.css?v=fast-1", "case-hero.css?v=1", "case-nav.js?v=fast-1", "dakar.js"], "case-fosun.html": ["case-common.css?v=fast-1", "case-hero.css?v=1", "case-nav.js?v=fast-1", "dakar.js"], "case-milan.html": ["case-common.css?v=fast-1", "case-hero.css?v=1", "case-nav.js?v=fast-1", "dakar.js"]};
  const seen = new Set();
  function prefetch(path) {
    const url = new URL(path, location.href);
    if (url.origin !== location.origin || seen.has(url.href)) return;
    seen.add(url.href);
    const link = document.createElement('link');
    link.rel = 'prefetch'; link.href = url.href;
    link.setAttribute('fetchpriority', 'low');
    document.head.appendChild(link);
  }
  function warm(card) {
    const name = card.getAttribute('href');
    if (!assets[name]) return;
    prefetch(name);
    assets[name].forEach(prefetch);
  }
  const cards = document.querySelectorAll('.project-card[href]');
  cards.forEach(card => {
    card.addEventListener('pointerenter', () => warm(card), {once:true});
    card.addEventListener('focus', () => warm(card), {once:true});
    card.addEventListener('touchstart', () => warm(card), {once:true, passive:true});
  });
  const observe = () => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { warm(entry.target); observer.unobserve(entry.target); }
    }), {threshold:0.1});
    cards.forEach(card => observer.observe(card));
  };
  const idle = () => 'requestIdleCallback' in window ? requestIdleCallback(observe) : setTimeout(observe, 500);
})();
