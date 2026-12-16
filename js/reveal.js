/* Text reveal for every page: headings wipe up, copy fades in with a soft blur. Language-safe (no DOM splitting). */
window.TEM_reveal = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const skip = '.q-cat__band, .hero, .e-hero, .lb, .menu, .bar, .intro__copy, .card, .route__steps, .q-hero, .letter, .q-items';
  const els = [...document.querySelectorAll('main h2, main h3, main p, main .kicker, section h2, section h3, section p, section .kicker, section li, footer p')]
    .filter(el => !el.closest(skip) && !el.closest('.btns') && !el.hasAttribute('data-split') && !el.dataset.rv);
  els.forEach(el => { el.dataset.rv = el.tagName === 'H2' ? 'h' : 't'; });
  const io = new IntersectionObserver(list => {
    let n = 0;
    list.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.transitionDelay = (n++ * 70) + 'ms';
      e.target.classList.add('rv-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => io.observe(el));
};
window.TEM_reveal();
