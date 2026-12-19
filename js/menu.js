{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = {
    en: { kicker: 'TEM · Specialty Coffee & Art Space', title: 'Menu', sub: 'Slow mornings, well-made coffee. Prices in thousands of VND.', artSpace: 'TEM', foot: 'Thank you for visiting TEM.', soon: 'Ask us', albumK: 'Turn the pages of our stamp album', albumHint: 'Swipe or drag a corner to turn the page. The full list is below.', cover: 'Menu', back: 'Thank you for visiting TEM', open: 'Open the album' },
    vi: { kicker: 'TEM · Specialty Coffee & Art Space', title: 'Thực đơn', sub: 'Buổi sáng chậm rãi, cà phê chuẩn vị. Giá tính bằng nghìn đồng.', artSpace: 'TEM', foot: 'Cảm ơn bạn đã ghé TEM.', soon: 'Hỏi quầy', albumK: 'Lật từng trang album tem của chúng tôi', albumHint: 'Vuốt hoặc kéo góc trang để lật. Danh sách đầy đủ ở bên dưới.', cover: 'Thực đơn', back: 'Cảm ơn bạn đã ghé TEM', open: 'Mở album' }
  };
  // a photo for each category, and for signature drinks
  // photo pauses between menu sections: real TEM corners
  const BREAKS = { 2: ['assets/life/l10.jpg', { en: 'Tiệm cà phê TEM · since 2019', vi: 'Tiệm cà phê TEM · từ 2019' }],
                   5: ['assets/life/l21.jpg', { en: 'Stamp lanterns over the room', vi: 'Những chiếc đèn dán tem' }],
                   7: ['assets/life/l22.jpg', { en: 'Iced matcha over red beans', vi: 'Matcha đá với đậu đỏ' }],
                   8: ['assets/life/l20.jpg', { en: 'A leaf of matcha by the lotus pot', vi: 'Lá matcha bên chậu sen' }] };
  const CAT_IMG = ['assets/egg/cup.jpg', 'assets/wall/w04.jpg', 'assets/wall/w03.jpg', 'assets/wall/w06.jpg', 'assets/wall/w08.jpg', 'assets/wall/w01.jpg', 'assets/wall/w10.jpg'];
  const ITEM_IMG = {
    'Cold Brew Iced': 'assets/wall/w03.jpg', 'Cold Brew TEM Golden': 'assets/wall/w11.jpg', 'Cold Brew TEM Emerald': 'assets/wall/w10.jpg',
    'Blue Ocean Lemon Tea': 'assets/wall/w01.jpg', 'Refreshing Peach Tea': 'assets/wall/w07.jpg',
    'Jasmine Tea, Pineapple & Palm Seeds': 'assets/wall/w04.jpg', 'Pinky Guava Tea': 'assets/wall/w02.jpg'
  };
  const C = window.TEM_CONFIG || {}, M = window.TEM_MENU || [];
  let lang = (() => { try { const s = localStorage.getItem('tem-lang'); if (T[s]) return s; } catch (e) {} return (navigator.language || 'vi').startsWith('vi') ? 'vi' : 'en'; })();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function priceText(p, offer) {
    if (!offer || Date.now() >= Date.parse(offer.until)) return p === '—' ? T[lang].soon : esc(p);
    const label = lang === 'vi' ? 'Giảm ≈10%' : '≈10% off';
    const end = lang === 'vi' ? 'Đến hết 31/12/2026' : 'Through 31 Dec 2026';
    return `<span class="tem-sale"><span><s>${esc(p)}</s> ${esc(offer.price)}</span><span>${label}</span><small>${end}</small></span>`;
  }
  const tx = o => o[lang] || o.en;


  /* ---------- ALBUM: the menu as a stamp album with real page turns (StPageFlip, MIT) ---------- */
  let flip = null;
  const TEM_album = () => {
    const host = $('[data-book]'); if (!host || !window.St) return;
    if (flip) { try { flip.destroy(); } catch (e) {} flip = null; }
    const stage = $('.q-album__stage'); stage.innerHTML = '<div class="q-book" data-book></div>';
    const book = $('[data-book]');
    const n2 = i => String(i + 1).padStart(2, '0');
    // real stamps cut from the TEM collection photos: [file, left%, top%, width%, rotate]
    const ST = [['machin2',-5,-4,27,-9],['somalia',19,-6,26,7],['canada',41,-3,33,-4],['redq',70,-5,34,10],
      ['flowers',-7,17,24,5],['king',-6,44,25,-8],['ship',-9,70,33,6],['norge',8,85,33,-6],
      ['austral',80,15,26,-7],['twenty',76,43,31,9],['machin',80,64,25,-4],['canada',63,86,34,5],['somalia',38,88,25,-3],
      ['king',29,-7,16,14],['flowers',62,-8,14,-12]];
    const stamps = (list) => `<div class="pg__stamps" aria-hidden="true">${list.map(([f, x, y, w, r], k) => `<img src="assets/stamps/${f}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg;--d:${k * 60}ms">`).join('')}</div>`;
    const pages = [`<div class="pg pg--cover pg--stamped" data-density="hard">${stamps(ST)}<div class="pg__in"><img class="pg__logo" src="assets/tem-art-cream.svg?v=12191437" alt="TEM"><span class="pg__rule"></span><h2>${esc(T[lang].cover)}</h2><p>Specialty Coffee & Art Space · Nha Trang</p><i class="pg__seal">56</i></div></div>`];
    M.forEach((g, i) => {
      pages.push(`<div class="pg pg--photo"><div class="pg__in"><b class="pg__no">${n2(i)}</b><figure class="pg__stamp"><img src="${g.image || CAT_IMG[i % CAT_IMG.length]}" alt=""><span class="pg__corner pg__corner--a"></span><span class="pg__corner pg__corner--b"></span></figure><h3>${esc(tx(g.t))}</h3><span class="pg__pm">TEM · ${n2(i)}</span></div></div>`);
      pages.push(`<div class="pg pg--list"><div class="pg__in"><h4>${esc(tx(g.t))}</h4>${g.note ? `<p class="pg__note">${esc(tx(g.note))}</p>` : ''}<ul>${g.items.map(([n, p, href, offer]) => {
        const price = priceText(p, offer);
        const nmh = href ? `<a href="${href}">${esc(tx(n))}</a>` : esc(tx(n));
        return `<li><span>${nmh}</span><i></i><b>${price}</b></li>`; }).join('')}</ul><span class="pg__folio">${n2(i)}</span></div></div>`);
    });
    pages.push(`<div class="pg pg--cover pg--back pg--stamped" data-density="hard">${stamps(ST.slice(0, 13).reverse().map(([f, x, y, w, r]) => [f, 100 - x - w, y, w, -r]))}<div class="pg__in"><img class="pg__logo" src="assets/tem-art-cream.svg?v=12191437" alt=""><p>${esc(T[lang].back)}</p><p class="pg__addr">56 Định Cư · Nha Trang<br>081 456 3786</p></div></div>`);
    book.innerHTML = pages.join('');
    const W = Math.min(470, Math.max(280, Math.round((stage.clientWidth || 360) * (innerWidth < 760 ? .96 : .46))));
    flip = new St.PageFlip(book, { width: W, height: Math.round(W * 1.38), size: 'fixed', showCover: true, usePortrait: true, mobileScrollSupport: true, maxShadowOpacity: .55, flippingTime: 900, drawShadow: true, autoSize: true });
    flip.loadFromHTML(book.querySelectorAll('.pg'));
    $('[data-chips]').innerHTML = M.map((g, i) => `<button data-p="${1 + i * 2}">${esc(tx(g.t))}</button>`).join('');
    const total = flip.getPageCount(), cnt = $('[data-count]');
    const mark = () => { const c = flip.getCurrentPageIndex(); if (cnt) cnt.textContent = (c + 1) + ' / ' + total; $$('[data-chips] button').forEach(b => { const p = +b.dataset.p; b.classList.toggle('on', c === p || c === p + 1); }); };
    const center = () => { const c = flip.getCurrentPageIndex(), land = flip.getOrientation && flip.getOrientation() === 'landscape';
      book.style.transform = !land ? '' : c === 0 ? 'translateX(-25%)' : c >= total - 1 ? 'translateX(25%)' : ''; };
    book.style.transition = 'transform .9s cubic-bezier(.3,.7,.2,1)';
    flip.on('flip', () => { mark(); center(); }); flip.on('changeOrientation', center); mark(); center();
    $$('[data-chips] button').forEach(b => b.onclick = () => flip.flip(+b.dataset.p));
    if (!window.__albumOpened) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); window.__albumOpened = 1; $('.q-album').classList.add('in'); setTimeout(() => flip && flip.getCurrentPageIndex() === 0 && flip.flipNext(), 2600); } }), { threshold: .6 }).observe(stage);
  };
  $('[data-prev]') && ($('[data-prev]').onclick = () => flip && flip.flipPrev());
  $('[data-next]') && ($('[data-next]').onclick = () => flip && flip.flipNext());
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (Math.abs(innerWidth - (window.__aw || 0)) > 60) { window.__aw = innerWidth; TEM_album(); } }, 300); });
  window.__aw = innerWidth;

  const render = () => {
    document.documentElement.lang = lang;
    $$('[data-q]').forEach(e => e.textContent = T[lang][e.dataset.q]);
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    $('[data-tabs]').innerHTML = M.map((g, i) => `<a href="#c${i}" data-tab="${i}">${esc(tx(g.t))}</a>`).join('');
    $('[data-list]').innerHTML = M.map((g, i) => `
      <section class="q-cat" id="c${i}">
        <div class="q-cat__band"><img src="${g.image || CAT_IMG[i % CAT_IMG.length]}" alt="" loading="lazy"><h2>${esc(tx(g.t))}</h2><span class="q-cat__n">${String(i + 1).padStart(2, '0')}</span></div>
        ${g.note ? `<p class="q-menu-note">${esc(tx(g.note))}</p>` : ''}<ul class="q-items">${g.items.map(([n, p, href, offer]) => {
          const img = g.items.every(x => ITEM_IMG[x[0].en]) ? ITEM_IMG[n.en] : '';
          const price = priceText(p, offer);
          const inner = `${img ? `<span class="q-thumb"><img src="${img}" alt="" loading="lazy"></span>` : ''}<span class="q-name">${esc(tx(n))}</span><span class="q-dots"></span><b class="q-price">${price}</b>`;
          return `<li class="q-item${img ? ' has-img' : ''}">${href ? `<a href="${href}">${inner}</a>` : inner}</li>`;
        }).join('')}</ul>
      </section>${BREAKS[i] ? `<figure class="q-break"><img src="${BREAKS[i][0]}" alt="" loading="lazy"><figcaption>${esc(tx(BREAKS[i][1]))}</figcaption></figure>` : ''}`).join('');
    animate();
    $$('.q-break img').forEach(im => gsap.fromTo(im, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
    TEM_album();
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
          .from(img, { scale: 1.35, filter: 'blur(8px)', duration: 1.6, ease: 'expo.out', clearProps: 'filter' }, 0);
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
