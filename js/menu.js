{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = {
    en: { kicker: 'TEM · café-museum', title: 'Menu', sub: 'Slow mornings, serious coffee. Prices in VND, thousand đồng.', museum: 'Museum', foot: 'Thank you for visiting the museum.', soon: 'Ask us' },
    vi: { kicker: 'TEM · cà phê bảo tàng', title: 'Thực đơn', sub: 'Buổi sáng chậm rãi, cà phê nghiêm túc. Giá tính bằng nghìn đồng.', museum: 'Bảo tàng', foot: 'Cảm ơn bạn đã ghé bảo tàng.', soon: 'Hỏi quầy' }
  };
  // a photo for each category, and for signature drinks
  const CAT_IMG = ['assets/egg/cup.jpg', 'assets/wall/w04.jpg', 'assets/wall/w03.jpg', 'assets/wall/w06.jpg', 'assets/wall/w08.jpg', 'assets/wall/w01.jpg', 'assets/wall/w10.jpg'];
  const ITEM_IMG = {
    'Cold Brew Iced': 'assets/wall/w03.jpg', 'Cold Brew TEM Golden': 'assets/wall/w11.jpg', 'Cold Brew TEM Emerald': 'assets/wall/w10.jpg',
    'Blue Ocean Lemon Tea': 'assets/wall/w01.jpg', 'Refreshing Peach Tea': 'assets/wall/w07.jpg',
    'Jasmine Tea, Pineapple & Palm Seeds': 'assets/wall/w04.jpg', 'Pinky Guava Tea': 'assets/wall/w02.jpg'
  };
  const VI = {
    'Black Coffee': 'Cà phê đen', 'Milk Coffee': 'Cà phê sữa', 'White Coffee': 'Bạc xỉu', 'Salt Coffee': 'Cà phê muối',
    'Egg Coffee': 'Cà phê trứng', 'Coconut Coffee': 'Cà phê dừa', 'Cold Brew Iced': 'Cold brew đá',
    'Yunnan / Jasmine Honey Tea': 'Vân Nam / Trà nhài mật ong', 'Melon': 'Dưa lưới',
    'Chamomile Honey Tea': 'Trà hoa cúc mật ong', 'Jasmine Honey Tea': 'Trà nhài mật ong', 'Ginger Tea': 'Trà gừng',
    'Blue Ocean Lemon Tea': 'Trà chanh Biển Xanh', 'Refreshing Peach Tea': 'Trà đào', 'Jasmine Tea, Pineapple & Palm Seeds': 'Trà nhài, dứa & hạt đác',
    'Pinky Guava Tea': 'Trà ổi hồng', 'Strawberry Matcha': 'Matcha dâu', 'Iced / Hot Cocoa': 'Cacao đá / nóng',
    'Plain Yogurt': 'Sữa chua', 'Mixed Yogurt': 'Sữa chua trộn'
  };
  const nm = n => lang === 'vi' && VI[n] ? VI[n] : n;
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
          const img = g.items.every(x => ITEM_IMG[x[0]]) ? ITEM_IMG[n] : '';
          const price = p === '—' ? T[lang].soon : esc(p);
          const inner = `${img ? `<span class="q-thumb"><img src="${img}" alt="" loading="lazy"></span>` : ''}<span class="q-name">${esc(nm(n))}</span><span class="q-dots"></span><b class="q-price">${price}</b>`;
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
      const hasSplit = !!window.SplitText; hasSplit && gsap.registerPlugin(SplitText);
      $$('.q-cat').forEach(sec => {
        const band = $('.q-cat__band', sec), h = $('h2', band), img = $('img', band), n = $('.q-cat__n', band);
        const tl = gsap.timeline({ scrollTrigger: { trigger: band, start: 'top 85%' } });
        tl.fromTo(band, { clipPath: 'inset(18% 8% 18% 8% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.3, ease: 'expo.out' })
          .from(img, { scale: 1.35, filter: 'blur(8px)', duration: 1.6, ease: 'expo.out' }, 0);
        if (hasSplit) {
          const sp = new SplitText(h, { type: 'words,chars', wordsClass: 'q-w' });
          tl.from(sp.chars, { yPercent: 110, rotateX: -80, opacity: 0, stagger: .025, duration: .9, ease: 'expo.out', transformOrigin: '50% 100%' }, .25);
        } else tl.from(h, { y: 40, opacity: 0, duration: 1, ease: 'expo.out' }, .25);
        n && tl.from(n, { opacity: 0, x: 20, duration: .8, ease: 'power3.out' }, .5);
      });
      ScrollTrigger.batch('.q-item', { start: 'top 92%', once: true, onEnter: els => {
        const tl = gsap.timeline();
        els.forEach((li, k) => {
          const at = k * .08, th = $('.q-thumb', li), nm = $('.q-name', li), dots = $('.q-dots', li), pr = $('.q-price', li);
          tl.fromTo(li, { opacity: 0 }, { opacity: 1, duration: .3 }, at);
          th && tl.fromTo(th, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: .9, ease: 'back.out(1.8)' }, at);
          tl.fromTo(nm, { x: -24, opacity: 0, filter: 'blur(6px)' }, { x: 0, opacity: 1, filter: 'blur(0px)', duration: .8, ease: 'power3.out' }, at + .05)
            .fromTo(dots, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: .9, ease: 'power2.inOut' }, at + .15)
            .fromTo(pr, { y: 14, opacity: 0, scale: .8 }, { y: 0, opacity: 1, scale: 1, duration: .6, ease: 'back.out(2.4)' }, at + .45);
        });
      } });
    }
    // active tab follows the scroll
    $$('.q-cat').forEach((sec, i) => ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: s => {
      if (!s.isActive) return;
      $$('[data-tab]').forEach(t => t.classList.toggle('on', +t.dataset.tab === i));
      const on = $(`[data-tab="${i}"]`); on && gsap.fromTo(on, { scale: .9 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.45)' });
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
