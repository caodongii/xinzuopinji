(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  // Existing visitors must switch to the new documents after a publish.
  // An initial installation already used network HTML and needs no reload.
  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    location.reload();
  });
  const connection = navigator.connection;
  const limited = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || '');
  let worker;
  const sent = new Set();
  const warm = (href, priority = false) => {
    if (!worker || limited) return;
    const url = new URL(href, location.href);
    if (url.origin !== location.origin || !/\/(?:index|about|case-[\w-]+)\.html$/.test(url.pathname)) return;
    if (sent.has(url.pathname)) return;
    sent.add(url.pathname);
    worker.postMessage({type: 'WARM_PAGE', path: url.pathname, priority});
  };
  navigator.serviceWorker.register('site-sw.js', {updateViaCache: 'none'})
    .then(() => navigator.serviceWorker.ready)
    .then(registration => {
      worker = registration.active;
      warm(location.pathname === '/' ? 'index.html' : location.href, true);
    }).catch(() => {});
  const intent = event => {
    const link = event.target.closest?.('a[href]');
    if (link) warm(link.href, true);
  };
  document.addEventListener('pointerover', intent, {passive: true});
  document.addEventListener('focusin', intent);
  document.addEventListener('touchstart', intent, {passive: true});
})();
