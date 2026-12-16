// Shared script for Zalo Ads landing pages.
(() => {
  const C = window.TEM_CONFIG;
  // keep ad params (utm_*, zarsrc) so Zalo / GA can attribute the visit
  const qs = location.search;
  document.querySelectorAll('[data-zalo]').forEach(a => a.href = C.zalo);
  document.querySelectorAll('[data-maps]').forEach(a => a.href = C.mapsUrl);
  document.querySelectorAll('[data-home]').forEach(a => a.href = '../' + qs);
  document.querySelectorAll('[data-addr]').forEach(e => e.textContent = C.address);
  document.querySelectorAll('[data-hours]').forEach(e => e.textContent = C.hours);
  // simple event hook: replace with Zalo Pixel / GA4 when IDs are ready
  document.querySelectorAll('[data-track]').forEach(a => a.addEventListener('click', () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'lp_click', target: a.dataset.track, page: location.pathname });
  }));
  if (!CSS.supports('animation-timeline: view()')) {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('on')), { threshold: .15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
})();
