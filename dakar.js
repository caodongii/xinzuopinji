(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {rootMargin: '100px 0px', threshold: 0.01});
    document.querySelectorAll('.dakar-content [data-reveal]').forEach(el => {el.classList.add('await-reveal'); observer.observe(el);});
  }
  const pin = document.getElementById('heroPin'), board = document.getElementById('board');
  const links = [...document.querySelectorAll('.toc a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  function update() {
    const progress = Math.max(0, Math.min(1, scrollY / Math.max(1, pin.offsetHeight - innerHeight)));
    let active = 0; sections.forEach((section, i) => {if(section && section.getBoundingClientRect().top < 180) active = i;});
    if (!reduced) {board.style.transform = `scale(${1 + .08 * progress})`; board.style.opacity = 1 - Math.min(progress / .8, 1);}
    document.querySelector('.toc').classList.toggle('revealed', scrollY > pin.offsetHeight - innerHeight * .6);
    links.forEach((link, i) => link.classList.toggle('active', i === active));
  }
  let scheduled = false;
  function schedule() { if (scheduled) return; scheduled = true; requestAnimationFrame(() => {scheduled = false; update();}); }
  if (pin && board && document.querySelector('.toc')) { addEventListener('scroll', schedule, {passive:true}); addEventListener('resize', schedule); update(); }
})();
