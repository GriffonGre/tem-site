{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = {
    en: { kicker: 'TEM · café-museum', title: 'Menu', sub: 'Slow mornings, serious coffee. Prices in VND, thousand đồng.', museum: 'Museum', foot: 'Thank you for visiting the museum.', soon: 'Ask us' },
    vi: { kicker: 'TEM · cà phê bảo tàng', title: 'Thực đơn', sub: 'Buổi sáng chậm rãi, cà phê nghiêm túc. Giá tính bằng nghìn đồng.', museum: 'Bảo tàng', foot: 'Cảm ơn bạn đã ghé bảo tàng.', soon: 'Hỏi quầy' }
  };
  // a photo for each category, and for signature drinks
  const CAT_IMG = ['assets/egg/cup.jpg', 'assets/wall/w04.jpg', 'assets/wall/w03.jpg', 'assets/wall/w06.jpg', 'assets/wall/w08.jpg', 'assets/wall/w01.jpg', 'assets/wall/w10.jpg'];
  const ITEM_IMG = {
    'Egg Coffee': 'assets/egg/cup.jpg', 'Lemon Americano': 'assets/wall/w04.jpg', 'Cold Brew TEM Golden': 'assets/wall/w11.jpg',
    'Cold Brew Iced': 'assets/wall/w03.jpg', 'Ethiopia': 'assets/wall/w06.jpg', 'Blue Ocean Lemon Tea': 'assets/wall/w01.jpg',
    'Pinky Guava Tea': 'assets/wall/w02.jpg', 'Refreshing Peach Tea': 'assets/wall/w05.jpg'
  };
  const C = window.TEM_CONFIG || {}, M = window.TEM_MENU || [];
  let lang = (() => { try { const s = localStorage.getItem('tem-lang'); if (T[s]) return s; } catch (e) {} return (navigator.language || 'vi').startsWith('vi') ? 'vi' : 'en'; })();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tx = o => o[lang] || o.en;

  const render = () => {
    document.documentElement.lang = lang;
    $$('[data-q]').forEach(e => e.textContent = T[lang][e.dataset.q]);
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    $('[data-tabs]').innerHTML = M.map((g, i) => `<a href="#c${i}" data-tab="${i}">${esc(tx(g.t))}</a>`).join('');
    $('[data-list]').innerHTML = M.map((g, i) => `
      <section class="q-cat" id="c${i}">
        <div class="q-cat__band"><img src="${CAT_IMG[i % CAT_IMG.length]}" alt="" loading="lazy"><h2>${esc(tx(g.t))}</h2><span class="q-cat__n">${String(i + 1).padStart(2, '0')}</span></div>
        <ul class="q-items">${g.items.map(([n, p, href]) => {
          const img = ITEM_IMG[n];
          const price = p === '—' ? T[lang].soon : esc(p);
          const inner = `${img ? `<span class="q-thumb"><img src="${img}" alt="" loading="lazy"></span>` : ''}<span class="q-name">${esc(n)}</span><span class="q-dots"></span><b class="q-price">${price}</b>`;
          return `<li class="q-item${img ? ' has-img' : ''}">${href ? `<a href="${href}">${inner}</a>` : inner}</li>`;
        }).join('')}</ul>
      </section>`).join('');
    animate();
    window.TEM_reveal && window.TEM_reveal();
  };

  const animate = () => {
    ScrollTrigger.getAll().forEach(t => t.kill());
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      gsap.to('.q-hero__img img', { yPercent: 18, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.q-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.from('.q-hero h1', { yPercent: 110, opacity: 0, duration: 1.2, ease: 'expo.out', delay: .1 });
      gsap.from('.q-hero__k, .q-hero__sub', { y: 20, opacity: 0, duration: 1, stagger: .15, ease: 'power3.out', delay: .35 });
      $$('.q-cat__band img').forEach(img => gsap.fromTo(img, { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
      $$('.q-cat').forEach(sec => {
        gsap.from($('.q-cat__band h2', sec), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 80%' } });
      });
    }
    // active tab follows the scroll
    $$('.q-cat').forEach((sec, i) => ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: s => {
      if (!s.isActive) return;
      $$('[data-tab]').forEach(t => t.classList.toggle('on', +t.dataset.tab === i));
      const t = $(`[data-tab="${i}"]`); t && t.parentNode.scrollTo({ left: t.offsetLeft - 20, behavior: 'smooth' });
    } }));
  };

  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; try { localStorage.setItem('tem-lang', lang); } catch (e) {}
    document.startViewTransition ? document.startViewTransition(render) : render();
  }));
  $$('.js-zalo').forEach(e => e.href = C.zalo);
  render();
}
