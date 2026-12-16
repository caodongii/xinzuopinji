/* case-reveal.js — scroll reveal + side-TOC highlight for case subpages.
   Same behaviour as dakar.js but without the polaroid hero-pin dependency,
   so it is safe on pages that have a plain header instead of a pin board. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {rootMargin: '100px 0px', threshold: 0.01});
    document.querySelectorAll('[data-reveal]').forEach(el => {el.classList.add('await-reveal'); observer.observe(el);});
  }
  const toc = document.querySelector('.toc');
  const links = [...document.querySelectorAll('.toc a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  function update() {
    if (toc) toc.classList.toggle('revealed', scrollY > 320);
    let active = 0;
    sections.forEach((section, i) => {if (section && section.getBoundingClientRect().top < 180) active = i;});
    links.forEach((link, i) => link.classList.toggle('active', i === active));
  }
  addEventListener('scroll', update, {passive:true}); addEventListener('resize', update); update();
})();
