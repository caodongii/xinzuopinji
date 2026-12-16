(() => {
  // Instant feedback + latency hiding for every same-origin, cross-document
  // navigation — including the top-left logo (index.html#top), which the
  // previous version skipped because of its hash. Without this the old page
  // sits frozen for 2–3s while index.html's heavy first paint (autoplay hero
  // video + large preload images + render-blocking CSS) loads.
  let panel;
  window.addEventListener('pageshow', () => {
    panel?.remove();
    panel = null;
  });

  const isProject = (pathname) => /\/(?:case-[\w-]+|about)\.html$/.test(pathname);

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    let target;
    try { target = new URL(link.href, location.href); } catch { return; }
    if (target.origin !== location.origin) return;            // mailto / external
    if (target.pathname === location.pathname) return;        // same-doc anchor or reload
    // Any real cross-document navigation gets the curtain (hash no longer blocks it).

    if (panel) return;
    panel = document.createElement('div');
    panel.setAttribute('role', 'status');
    panel.setAttribute('aria-live', 'polite');
    panel.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#f7f7f5;display:grid;place-content:center;text-align:center;color:#777;font:15px/1.6 system-ui,sans-serif;cursor:progress';
    panel.textContent = isProject(target.pathname) ? '正在加载项目…' : '正在加载…';
    document.body.appendChild(panel);
    // Let the browser follow the link immediately; do not wait for animations
    // or change history before the destination document has loaded.
  });

})();
