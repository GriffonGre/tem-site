(() => {
  const C = window.TEM_CONFIG, OBJ = window.TEM_OBJECTS, VID = window.TEM_VIDEOS, I18N = window.TEM_I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 761px)');

  gsap.registerPlugin(ScrollTrigger, SplitText);
  window.TEM_renderSocials && window.TEM_renderSocials();

  /* ---------------- language ---------------- */
  const pick = () => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
    const s = localStorage.getItem('tem-lang');
    if (s && I18N[s]) return s;
    const n = (navigator.language || 'vi').slice(0, 2);
    return I18N[n] ? n : 'en';
  };
  let lang = pick();
  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || '';
  const tx = (o) => (o && (o[lang] || o.en)) || '';

  /* ---------------- static links ---------------- */
  $$('.js-address').forEach(e => e.textContent = C.address);
  $$('.js-hours').forEach(e => e.textContent = C.hours);
  $$('.js-phone').forEach(e => { e.textContent = C.phoneShow || C.phone; e.href = 'tel:' + C.phone; });
  $$('.js-zalo').forEach(e => e.href = C.zalo);
  $$('.js-insta').forEach(e => e.href = C.instagram);
  $$('.js-maps').forEach(e => e.href = C.mapsUrl);
  $$('.js-grab').forEach(e => e.href = C.grabUrl);
  $$('.js-call').forEach(e => e.href = 'tel:' + C.phone);

  /* ---------------- build DOM from content ---------------- */
  // hero field: objects scattered around the logo, each with its own depth
  const heroSlots = [
    { x: '2%',  y: '8%',  w: 'clamp(120px,16vw,240px)', ar: '4/5' },
    { x: '22%', y: '62%', w: 'clamp(110px,13vw,200px)', ar: '4/3' },
    { x: '78%', y: '6%',  w: 'clamp(120px,15vw,230px)', ar: '3/4' },
    { x: '84%', y: '58%', w: 'clamp(110px,14vw,210px)', ar: '4/5' },
    { x: '40%', y: '2%',  w: 'clamp(80px,9vw,140px)',  ar: '1/1' },
    { x: '58%', y: '74%', w: 'clamp(90px,10vw,160px)', ar: '3/4' },
    { x: '-2%', y: '64%', w: 'clamp(90px,11vw,170px)', ar: '1/1' },
    { x: '64%', y: '30%', w: 'clamp(70px,7vw,110px)',  ar: '3/4' },
    { x: '16%', y: '34%', w: 'clamp(70px,7vw,110px)',  ar: '4/5' },
    { x: '30%', y: '84%', w: 'clamp(66px,7vw,110px)',  ar: '3/4' },
    { x: '88%', y: '36%', w: 'clamp(62px,6vw,100px)',  ar: '4/5' },
    { x: '3%',  y: '42%', w: 'clamp(62px,6vw,96px)',   ar: '3/4' },
    { x: '46%', y: '88%', w: 'clamp(58px,6vw,96px)',   ar: '1/1' },
    { x: '26%', y: '6%',  w: 'clamp(58px,6vw,96px)',   ar: '4/5' },
    { x: '68%', y: '14%', w: 'clamp(58px,5vw,90px)',   ar: '1/1' },
    { x: '90%', y: '84%', w: 'clamp(62px,6vw,100px)',  ar: '3/4' }
  ];
  const HERO_LIFE = ['l15','l27','l04','l26','l13','l25','l07','l19','l22','l17','l24','l23','l05','l06','l28','l14'];
  const field = $('[data-hero-field]');
  heroSlots.forEach((s, i) => {
    const o = { img: 'assets/life/' + HERO_LIFE[i % HERO_LIFE.length] + '.jpg', depth: OBJ[i % OBJ.length].depth };
    const el = document.createElement('div');
    el.className = 'hero__obj';
    el.style.cssText = `--x:${s.x};--y:${s.y};--w:${s.w};--ar:${s.ar}`;
    el.dataset.depth = o.depth;
    el.innerHTML = `<div class="stamp"><img src="${o.img}" alt="" loading="eager"></div>`;
    field.appendChild(el);
  });

  // intro stack: three stamps at different depths
  const stack = $('[data-intro-stack]');
  [{ i: 2, x: '4%', y: '6%', w: '52%', ar: '3/4', s: .6, r: -6 },
   { i: 6, x: '42%', y: '30%', w: '50%', ar: '4/5', s: 1.3, r: 5 },
   { i: 4, x: '14%', y: '58%', w: '36%', ar: '1/1', s: 2, r: -3 }].forEach(c => {
    const img = 'assets/life/' + ['l30','l29','l03'][[2,6,4].indexOf(c.i)] + '.jpg';
    stack.insertAdjacentHTML('beforeend', `<div class="st" data-speed="${c.s}" style="--x:${c.x};--y:${c.y};--w:${c.w};--ar:${c.ar};rotate:${c.r}deg"><div class="stamp"><img src="${img}" alt="" loading="lazy"></div><span class="cap">No. ${OBJ[c.i % OBJ.length].no}</span></div>`);
  });

  // atlas cards
  const track = $('[data-atlas]');
  const widths = ['clamp(240px,24vw,380px)', 'clamp(280px,30vw,460px)', 'clamp(220px,20vw,320px)'];
  OBJ.forEach((o, i) => {
    const a = document.createElement('article');
    a.className = 'card' + (o.full ? ' card--full' : ''); // full: whole photo, no crop or parallax inside the frame
    const ar = o.full ? '4/5' : ['4/5', '3/4', '1/1', '4/3'][i % 4], arv = o.full ? .8 : [.8, .75, 1, 4 / 3][i % 4];
    // width also capped by viewport height so photo + full caption always fit on screen
    // caption column keeps its width (forced lines stay single); only the photo shrinks to fit the screen height
    a.style.setProperty('--cw', `max(340px, ${widths[i % 3]})`);
    a.style.setProperty('--iw', `min(100%, calc((100svh - 380px) * ${arv}))`);
    a.style.setProperty('--ar', ar);
    if (desktop.matches) a.style.marginTop = (i % 2 ? '4vh' : '-4vh');
    a.dataset.depth = o.depth;
    a.innerHTML = `<span class="card__no">${o.no}</span>
      <div class="card__stamp stamp"><img class="card__img" src="${o.img}" data-hd="${o.img.replace('objects/', 'objects/hd/')}" alt="" loading="lazy"></div>
      <h3 data-obj-title="${i}"></h3><p data-obj-text="${i}"></p>`;
    track.appendChild(a);
  });

  // object of the week = first object (change index here)
  const WEEK = 0;
  $('[data-week-img]').src = OBJ[WEEK].img;

  // wall: 4 columns, objects repeated
  const wall = $('[data-wall]');
  for (let c = 0; c < 4; c++) {
    const col = document.createElement('div');
    col.className = 'wall__col';
    col.dataset.speed = [-.35, .25, -.55, .15][c];
    for (let k = 0; k < 6; k++) {
      const WALL = window.TEM_WALL || [];
      const src = WALL[(k * 4 + c) % WALL.length];
      col.insertAdjacentHTML('beforeend', `<div class="stamp"><img src="${src}" alt="" loading="lazy"></div>`);
    }
    wall.appendChild(col);
  }

  // videos
  const vrow = $('[data-videos]');
  VID.forEach((v, i) => {
    vrow.insertAdjacentHTML('beforeend', `<figure class="vid${v.land ? ' vid--land' : ''}${v.sound ? ' vid--sound' : ''}">
      <div class="vid__frame stamp"><video src="${v.src}" poster="${v.poster}" muted loop playsinline preload="none"></video>
      ${v.sound ? '<span class="vid__snd"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4zM16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="1.6" fill-opacity="1"/></svg></span>' : ''}<span class="vid__play"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M4 2l12 7-12 7z" fill="currentColor"/></svg></span></div>
      <h3 data-vid-title="${i}"></h3></figure>`);
  });

  /* ---------------- i18n apply + split text ---------------- */
  let splits = [];
  const renderPrices = () => {
    const box = $('[data-price-menu]'); if (!box || !window.TEM_MENU) return;
    box.innerHTML = window.TEM_MENU.map(g => `<section><h4>${tx(g.t)}</h4>${g.note ? `<p>${tx(g.note)}</p>` : ''}<ul>${g.items.map(([n, p, href]) =>
      `<li>${href ? `<a href="${href}">${tx(n)}</a>` : tx(n)}<span></span><b>${p}</b></li>`).join('')}</ul></section>`).join('');
  };
  const applyLang = () => {
    renderPrices();
    document.documentElement.lang = lang;
    splits.forEach(s => s.revert()); splits = [];
    $$('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
    $$('[data-obj-title]').forEach(e => e.textContent = tx(OBJ[e.dataset.objTitle].title));
    $$('[data-obj-text]').forEach(e => { const v = tx(OBJ[e.dataset.objText].text) || '';
      if (!v.includes('\n')) { e.textContent = v; e.classList.remove('has-ln'); e.style.fontSize = ''; return; }
      e.classList.add('has-ln'); e.innerHTML = ''; v.split('\n').forEach(l => { const s = document.createElement('span'); s.className = 'ln'; s.textContent = l; e.appendChild(s); });
      e.style.fontSize = ''; const fit = () => { e.style.fontSize = ''; let f = parseFloat(getComputedStyle(e).fontSize), k = 0; const f0 = f; e.classList.remove('ln-wrap'); while (e.scrollWidth > e.clientWidth + 1 && f > 12.5 && k++ < 20) { f -= .5; e.style.fontSize = f + 'px'; } if (e.scrollWidth > e.clientWidth + 1) { e.style.fontSize = f0 + 'px'; e.classList.add('ln-wrap'); } }; requestAnimationFrame(fit); document.fonts && document.fonts.ready.then(fit); e._fit = fit; });
    $$('[data-vid-title]').forEach(e => e.textContent = tx(VID[e.dataset.vidTitle].title));
    $('[data-week-title]').textContent = tx(OBJ[WEEK].title);
    $('[data-week-text]').textContent = tx(OBJ[WEEK].text);
    $$('[data-words]').forEach(e => { const t = e.textContent, br = t.includes('\n'); e.classList.toggle('has-br', br); e.innerHTML = t.split('\n').map(l => { const ws = l.trim().split(' ').map(w => `<span class="w">${w}</span>`).join(' '); return br ? `<span class="ln">${ws}</span>` : ws; }).join(br ? '' : ' '); });
    // split headings may carry Grigorii's own line breaks: \n = always, \n~ = phones only
    $$('[data-split][data-i18n]').forEach(e => { const t = e.textContent; if (!t.includes('\n')) return;
      e.innerHTML = t.split('\n').map((l, i) => (i ? (l.startsWith('~') ? (matchMedia('(max-width:820px)').matches ? '<br>' : ' ') : '<br>') : '') + l.replace(/^~/, '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])).join(''); });
    $$('.lang button').forEach(b => b.classList.toggle('is-on', b.dataset.lang === lang));
    localStorage.setItem('tem-lang', lang);
  };
  applyLang();

  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    const go = () => { lang = b.dataset.lang; applyLang(); setupText(); ScrollTrigger.refresh(); };
    document.startViewTransition ? document.startViewTransition(go) : go();
  }));

  /* ---------------- smooth scroll (Lenis + ScrollTrigger) ---------------- */
  let lenis = null;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1.35, touchMultiplier: 1.4, smoothWheel: true }); window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (target) => lenis ? lenis.scrollTo(target, { duration: 1.6, offset: 0 }) : $(target)?.scrollIntoView({ behavior: 'smooth' });

  /* ---------------- menu ---------------- */
  const burger = $('.burger'), menu = $('#menu');
  const menuTl = gsap.timeline({ paused: true, defaults: { ease: 'expo.inOut' } })
    .to('.menu__bg', { clipPath: 'circle(150% at calc(100% - 80px) 40px)', duration: 1.1 })
    .to('.menu__list a', { y: 0, duration: .9, stagger: .06, ease: 'expo.out' }, .45)
    .fromTo('.menu__stamp', { opacity: 0, y: 40, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .9, stagger: .12, ease: 'power3.out' }, .4)
    .to('.menu__tag, .menu__note', { opacity: 1, duration: .6, stagger: .15 }, .8);
  let open = false;
  const setMenu = (v) => {
    open = v;
    document.body.classList.toggle('menu-open', v);
    burger.setAttribute('aria-expanded', v);
    menu.setAttribute('aria-hidden', !v);
    burger.setAttribute('aria-label', v ? t('nav.close') : 'Navigation');
    if (v) { lenis && lenis.stop(); menuTl.timeScale(1).play(); }
    else { lenis && lenis.start(); menuTl.timeScale(1.8).reverse(); }
  };
  burger.addEventListener('click', () => setMenu(!open));
  addEventListener('keydown', e => e.key === 'Escape' && open && setMenu(false));
  $$('[data-link]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href');
    if (!h || !h.startsWith('#')) return;
    e.preventDefault();
    if (open) { setMenu(false); setTimeout(() => scrollTo(h), 500); } else scrollTo(h);
  }));

  /* ---------------- text animations ---------------- */
  let textTriggers = [];
  function setupText() {
    textTriggers.forEach(s => s.kill()); textTriggers = [];
    if (reduce) return;
    $$('[data-split]').forEach(el => {
      const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
      splits.push(s);
      const tw = gsap.from(s.lines, {
        yPercent: 110, duration: 1.1, stagger: .08, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
      textTriggers.push(tw.scrollTrigger);
    });
    if (!CSS.supports('animation-timeline: view()')) {
      $$('.intro__text').forEach(el => {
        const tw = gsap.to($$('.w', el), { opacity: 1, stagger: .05, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
        textTriggers.push(tw.scrollTrigger);
      });
    }
  }

  /* ---------------- loader → hero intro ---------------- */
  const intro = () => {
    const tl = gsap.timeline();
    if (!reduce) {
      tl.from('.loader__stamp', { scale: .97, duration: .65, ease: 'power2.out' })
        .to('.loader', { autoAlpha: 0, duration: .7, ease: 'power2.inOut' })
        .from('.hero__obj', { opacity: 0, scale: .4, rotate: () => gsap.utils.random(-25, 25), duration: 1.4, stagger: .06, ease: 'expo.out' }, '-=.6')
        .from('.hero__logo', { opacity: 0, y: 40, scale: .9, duration: 1.2, ease: 'expo.out' }, '<.2')
        .from('.hero__center .kicker, .hero__title, .hero__scroll', { opacity: 0, y: 20, duration: .8, stagger: .1 }, '<.3');
    }
    tl.set('.loader', { display: 'none' });
  };
  if (document.readyState === 'complete') intro(); else addEventListener('load', intro);

  setupText();
  if (reduce) return;

  /* ---------------- HERO: mouse depth + scroll scatter ---------------- */
  const heroObjs = $$('.hero__obj');
  heroObjs.forEach((el, i) => {
    const d = +el.dataset.depth;
    gsap.set(el, { rotate: gsap.utils.random(-8, 8) });
    el._qx = gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' });
    el._qy = gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' });
    // idle float
    gsap.to(el.firstElementChild, { y: gsap.utils.random(-14, 14), rotate: gsap.utils.random(-3, 3), duration: gsap.utils.random(3, 5), yoyo: true, repeat: -1, ease: 'sine.inOut' });
    // scroll: fly outward from the centre, nearer objects faster
    const r = el.getBoundingClientRect();
    const dx = (r.left + r.width / 2) - innerWidth / 2, dy = (r.top + r.height / 2) - innerHeight / 2;
    gsap.to(el, {
      xPercent: dx / 3 * d, yPercent: dy / 3 * d - 120 * d, scale: 1 + d * .35, rotate: '+=' + (dx > 0 ? 12 : -12) * d,
      ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  });
  addEventListener('pointermove', e => {
    if (scrollY > innerHeight) return;
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    heroObjs.forEach(el => { const d = +el.dataset.depth; el._qx(-nx * 60 * d); el._qy(-ny * 60 * d); });
  });
  gsap.to('.hero__center', { yPercent: 40, opacity: 0, scale: .9, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // device tilt on phones
  addEventListener('deviceorientation', e => {
    if (e.gamma == null || scrollY > innerHeight) return;
    const nx = gsap.utils.clamp(-1, 1, e.gamma / 30) / 2, ny = gsap.utils.clamp(-1, 1, (e.beta - 45) / 30) / 2;
    heroObjs.forEach(el => { const d = +el.dataset.depth; el._qx(-nx * 50 * d); el._qy(-ny * 50 * d); });
  });

  /* ---------------- INTRO: marquee, stacked stamps, postmark ---------------- */
  const introST = { trigger: '.intro', start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo('.intro__marquee span', { xPercent: 0 }, { xPercent: -45, ease: 'none', scrollTrigger: introST });
  $$('.intro__stack .st').forEach(el => {
    const sp = +el.dataset.speed;
    const amp = desktop.matches ? 160 : 50;
    gsap.fromTo(el, { y: amp * sp }, { y: -amp * sp, ease: 'none', scrollTrigger: introST });
    gsap.from($('.stamp', el), { scale: .7, rotate: sp * 10, opacity: 0, duration: 1.4, ease: 'expo.out',
      scrollTrigger: { trigger: '.intro__stack', start: 'top 85%' } });
  });
  gsap.fromTo('.postmark', { rotate: -90, y: 30 }, { rotate: 200, y: -30, ease: 'none', scrollTrigger: introST });

  /* ---------------- ATLAS: pinned horizontal scroll with inner parallax ---------------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    const h = gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.atlas', start: 'top top', end: () => '+=' + dist() * .45, pin: true, scrub: .6, invalidateOnRefresh: true } });
    gsap.to('.atlas__head', { opacity: 0, x: -120, ease: 'none',
      scrollTrigger: { trigger: '.atlas', start: 'top top', end: () => '+=' + innerWidth * .5, scrub: true } });
    $$('.card').forEach(card => {
      const d = +card.dataset.depth;
      gsap.fromTo($('.card__img', card), { xPercent: -8 * d, yPercent: -8 }, { xPercent: 8 * d, yPercent: 0, ease: 'none',
        scrollTrigger: { trigger: card, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } });
      gsap.fromTo(card, { y: 24 * d, rotate: -2 * d }, { y: -24 * d, rotate: 2 * d, ease: 'none',
        scrollTrigger: { trigger: card, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } });
    });
  });
  mm.add('(max-width: 760px)', () => {
    $$('.card').forEach(card => {
      gsap.fromTo($('.card__img', card), { yPercent: -12 }, { yPercent: 0, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(card, { y: 80, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%' } });
    });
  });

  /* ---------------- WEEK: clip-path zoom ---------------- */
  gsap.timeline({ scrollTrigger: { trigger: '.week', start: 'top top', end: 'bottom bottom', scrub: 1 } })
    .fromTo('.week__frame', { clipPath: 'inset(30% 36% 30% 36% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 })
    .to('.week__frame img', { scale: 1, ease: 'none', duration: 1 }, 0)
    .to('.week__caption', { opacity: 1, y: 0, duration: .4 }, .35)
    .to({}, { duration: .3 });

  /* ---------------- ROUTE: draw the path and drop the cards in ---------------- */
  (() => {
    const path = $('.route__line path'); if (!path) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: '2 12', clipPath: 'inset(0 100% 0 0)' });
    gsap.to(path, { clipPath: 'inset(0 0% 0 0)', ease: 'none',
      scrollTrigger: { trigger: '.route__track', start: 'top 80%', end: 'bottom 60%', scrub: true } });
    gsap.from('.route__steps li', { y: 80, opacity: 0, rotate: (i) => i % 2 ? 6 : -6, stagger: .15, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.route__track', start: 'top 75%' } });
  })();

  /* buttons and map rise in */
  ScrollTrigger.batch('.btn', { start: 'top 92%', once: true,
    onEnter: b => gsap.from(b, { y: 24, opacity: 0, scale: .96, stagger: .07, duration: .7, ease: 'back.out(1.6)' }) });

  /* ---------------- LIGHTBOX: full-screen, high-res, tap to zoom ---------------- */
  (() => {
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.innerHTML = '<button class="lb__x" aria-label="Close">×</button><div class="lb__stage"><img alt=""></div><p class="lb__cap"></p>';
    document.body.appendChild(lb);
    const img = lb.querySelector('img'), cap = lb.querySelector('.lb__cap');
    let zoom = false;
    const close = () => { lb.classList.remove('on'); zoom = false; img.style.transform = ''; lenis && lenis.start && lenis.start(); };
    $$('.card').forEach(c => c.addEventListener('click', () => {
      const im = $('.card__img', c);
      img.src = im.src; const hd = new Image(); hd.onload = () => { img.src = hd.src; }; hd.src = im.dataset.hd;
      cap.textContent = ($('h3', c).textContent || '') + ' · No. ' + ($('.card__no', c).textContent || '');
      lb.classList.add('on'); lenis && lenis.stop && lenis.stop();
    }));
    img.addEventListener('click', e => {
      zoom = !zoom;
      if (zoom) { const r = img.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; img.style.transform = 'scale(2.4)'; }
      else img.style.transform = '';
    });
    img.addEventListener('mousemove', e => { if (!zoom) return; const r = img.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; });
    lb.querySelector('.lb__x').addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb__stage')) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  })();

  /* ---------------- WALL: columns at different speeds ---------------- */
  $$('.wall__col').forEach(col => {
    const s = +col.dataset.speed;
    gsap.fromTo(col, { yPercent: s * -30 }, { yPercent: s * 30, ease: 'none',
      scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------------- VIDEOS ---------------- */
  $$('.vid').forEach(f => {
    const v = $('video', f);
    f.addEventListener('click', () => {
      if (f.classList.contains('vid--sound') && v.muted) { $$('video').forEach(x => { if (x !== v) x.muted = true; }); v.muted = false; v.currentTime = 0; v.play(); f.classList.add('is-playing', 'has-sound'); return; }
      if (v.paused) { v.play(); f.classList.add('is-playing'); } else { v.pause(); f.classList.remove('is-playing'); }
    });
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = $('video', e.target);
    if (e.isIntersecting) { v.preload = 'auto'; v.play().then(() => e.target.classList.add('is-playing')).catch(() => {}); }
    else { v.pause(); e.target.classList.remove('is-playing'); }
  }), { threshold: .6 });
  $$('.vid').forEach(f => io.observe(f));
  gsap.from('.vid', { y: 120, rotate: (i) => [-4, 3, -2][i % 3], opacity: 0, stagger: .12, duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: '.videos__row', start: 'top 85%' } });

  /* ---------------- COFFEE stamps drop in ---------------- */
  gsap.from('.coffee__list li', { y: 140, rotate: (i) => [-8, 6, -4][i], opacity: 0, stagger: .12, duration: 1.2, ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '.coffee__list', start: 'top 85%' } });

  /* ---------------- VISIT ---------------- */
  gsap.from('.visit__pin', { y: -200, opacity: 0, duration: 1.2, ease: 'bounce.out', scrollTrigger: { trigger: '.visit__map', start: 'top 70%' } });
  gsap.from('.visit__steps li', { x: -40, opacity: 0, stagger: .1, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: '.visit__steps', start: 'top 85%' } });

  /* ---------------- footer waves ---------------- */
  gsap.from('.foot__waves path', { strokeDasharray: 420, strokeDashoffset: 420, stagger: .1, duration: 1.4, ease: 'power2.out',
    scrollTrigger: { trigger: '.foot', start: 'top 85%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* ---------------- LETTER: envelope with TEM stamp travels to 56 Dinh Cu ---------------- */
(() => {
  const sec = document.querySelector('.letter'); if (!sec || !window.gsap) return;
  if (matchMedia('(max-width:820px)').matches) sec.querySelector('.letter__map').setAttribute('preserveAspectRatio', 'xMidYMid slice');
  const path = sec.querySelector('.letter__path'), draw = sec.querySelector('.letter__draw');
  const env = sec.querySelector('.letter__env'), envIn = sec.querySelector('.letter__envin');
  const flap = sec.querySelector('.letter__flap'), card = sec.querySelector('.letter__card'), cam = sec.querySelector('.letter__cam');
  const closeG = sec.querySelector('.letter__closeg'), HM = [290, 430], ZM = 1.12, smallPm = [...sec.querySelectorAll('.letter__cam .pm')];
  const caps = [...sec.querySelectorAll('.letter__caps li')], pms = [...sec.querySelectorAll('.pm')];
  const L = path.getTotalLength(), stops = [0.02, 0.36, 0.7, 0.97];
  draw.style.strokeDasharray = L; draw.style.strokeDashoffset = L;
  gsap.set(pms, { scale: 1.8, opacity: 0, transformOrigin: 'center', transformBox: 'fill-box' });
  gsap.set(card, { y: 40, opacity: 0 });
  const hit = pms.map(() => false); let ang = 0, step = -1, open = false;
  const place = (p) => {
    const d = Math.min(L, Math.max(0, p * L));
    const a = path.getPointAtLength(d), b = path.getPointAtLength(Math.min(L, d + 2));
    let t = Math.atan2(b.y - a.y, b.x - a.x) * 57.3; t = t > 90 ? t - 180 : t < -90 ? t + 180 : t;
    ang += (Math.max(-28, Math.min(28, t)) - ang) * .25;
    const q = Math.max(0, Math.min(1, (p - .7) / .26)), e = q * q * (3 - 2 * q), z = 1 + (ZM - 1) * e;
    if (closeG) closeG.setAttribute('opacity', '0');
    if (cam) cam.setAttribute('transform', `translate(${(e * (300 - HM[0] * z)).toFixed(2)} ${(e * (450 - HM[1] * z)).toFixed(2)}) scale(${z.toFixed(3)})`);
    env.setAttribute('transform', `translate(${a.x} ${a.y - 6 - 58 * e}) scale(${(1 / Math.pow(z, .6)).toFixed(3)})`);
    envIn.setAttribute('transform', `rotate(${ang.toFixed(2)})`);
    draw.style.strokeDashoffset = L - d;
  };
  place(0);
  ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: (st) => {
      const p = Math.min(1, st.progress / .92); place(p);
      stops.forEach((s, i) => {
        const on = p >= s;
        if (on !== hit[i]) { hit[i] = on;
          gsap.to(pms[i], on ? { scale: 1, opacity: .95, rotation: i === 3 ? -14 : gsap.utils.random(-12, 12), duration: .35, ease: 'back.out(3)' }
                             : { scale: 1.8, opacity: 0, duration: .25 });
          if (on) gsap.fromTo(envIn, { scale: .9 }, { scale: 1, duration: .4, ease: 'elastic.out(1,.4)', transformOrigin: 'center', transformBox: 'fill-box' });
        }
      });
      const k = stops.reduce((n, s, i) => p >= s ? i : n, 0);
      if (k !== step) { step = k; caps.forEach((c, i) => c.classList.toggle('is-on', i === k)); }
      const o = p >= .99;
      if (o !== open) { open = o;
        gsap.to(flap, { attr: { d: o ? 'M-52 -34 L0 -70 L52 -34Z' : 'M-52 -34 L0 6 L52 -34Z' }, duration: .5, ease: 'power2.inOut' });
        gsap.to(card, { y: o ? 0 : 40, opacity: o ? 1 : 0, duration: .6, ease: 'power3.out' });
      }
    } });
})();

/* ACTS: action buttons rise in together, perfectly aligned */
(() => {
  const acts = document.querySelector('.acts'); if (!acts || !window.gsap) return;
  gsap.from(acts.querySelectorAll('.act'), { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'expo.out', clearProps: 'transform,opacity',
    scrollTrigger: { trigger: acts, start: 'top 88%' } });
})();

/* Safety net: if a scroll reveal never fired (anchor jumps, late layout), show the element anyway */
addEventListener('load', () => setTimeout(() => {
  if (!window.gsap) return;
  window.ScrollTrigger && ScrollTrigger.refresh();
  const els = [...document.querySelectorAll('main [style*="opacity: 0"]')].filter(e => !e.closest('.letter,#mapx,#menu,.hero'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
    setTimeout(() => { const el = e.target; if (parseFloat(getComputedStyle(el).opacity) < .05) gsap.to(el, { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: .8, ease: 'power3.out' }); }, 900); }), { threshold: .15 });
  els.forEach(e => io.observe(e));
}, 1500));

/* Social tiles next to Zalo/Grab/Instagram: TikTok and Facebook appear once their links are set in content.js */
(() => {
  const row = document.querySelector('.acts__row'); if (!row) return;
  const S = (window.TEM_CONFIG || {}).socials || {};
  const tmp = document.createElement('div'); tmp.setAttribute('data-socials', ''); window.TEM_renderSocials && (document.body.appendChild(tmp), TEM_renderSocials());
  ['tiktok', 'facebook'].forEach(k => { if (!S[k]) return;
    const ic = tmp.querySelector(`a[href="${S[k]}"] i`); if (!ic) return;
    const a = document.createElement('a'); a.className = 'act'; a.href = S[k]; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = `<span class="act__ic app app--${k === 'facebook' ? 'fb' : 'tiktok'}">${ic.innerHTML}</span><b>${k === 'facebook' ? 'Facebook' : 'TikTok'}</b>`;
    row.appendChild(a); });
  tmp.remove();
  row.style.setProperty('grid-template-columns', `repeat(${row.children.length},1fr)`, 'important');
})();

/* 19 Dec: Grigorii's photos as small stamp stickers in the background of existing blocks (no new blocks) */
(() => {
  const P = n => 'assets/life/' + n + '.jpg';
  const S = {
    '.intro':  [['l01', 31, 15, 70, -8, 16], ['l21', 93, 14, 74, 6, 16], ['l10', 49, 84, 66, 7, 16], ['l11', 8, 97, 54, -5, 6]],
    '.visit':  [['l12', 90, 4, 84, 8], ['l16', 46, 2, 70, -6], ['l31', 4, 90, 76, 5], ['l18', 94, 60, 78, 6], ['l20', 30, 96, 70, -4]],
    '.foot':   [['l32', 88, 10, 64, -8], ['l08', 6, 14, 60, 6]]
  };
  Object.entries(S).forEach(([sel, list]) => {
    const host = document.querySelector(sel); if (!host) return;
    host.classList.add('stk-host');
    list.forEach(([n, x, y, w, r, mv], i) => {
      const el = document.createElement('div');
      el.className = 'stk';
      el.style.cssText = `left:${x}%;top:${y}%;--w:${w}px;rotate:${r}deg`;
      el.innerHTML = `<div class="stamp"><img src="${P(n)}" alt="" loading="lazy"></div>`;
      host.appendChild(el);
      const t = mv ?? (60 + i * 30);
      // keep the whole sticker inside its section over the full parallax travel (never sliced by the section edge)
      const keep = () => { const H = host.offsetHeight, h = el.offsetHeight || w * 4 / 3, lo = t + 12, hi = H - h - t - 12; el.style.top = Math.max(lo, Math.min(hi, y / 100 * H)) + 'px'; };
      keep(); addEventListener('resize', keep); addEventListener('load', keep);
      if (window.gsap && window.ScrollTrigger) gsap.fromTo(el, { y: t }, { y: -t, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
})();

/* re-fit forced caption lines on resize */
addEventListener('resize', () => document.querySelectorAll('[data-obj-text].has-ln').forEach(e => e._fit && e._fit()));

/* hero tagline spotlight + parallax */
(() => {
  const t = document.querySelector('.hero__title'); if (!t || !window.gsap) return;
  const qx = gsap.quickTo(t, 'x', { duration: 1.4, ease: 'power3.out' }), qy = gsap.quickTo(t, 'y', { duration: 1.4, ease: 'power3.out' });
  const rx = gsap.quickTo(t, 'rotationY', { duration: 1.4, ease: 'power3.out' }), ry = gsap.quickTo(t, 'rotationX', { duration: 1.4, ease: 'power3.out' });
  const L = { x: innerWidth / 2, y: innerHeight * .45 }, cur = { x: L.x, y: L.y };
  const paint = () => t.querySelectorAll('.line').forEach(l => { const r = l.getBoundingClientRect(); l.style.setProperty('--sx', (cur.x - r.left) + 'px'); l.style.setProperty('--sy', (cur.y - r.top) + 'px'); });
  const move = (x, y) => { L.x = x; L.y = y; const nx = x / innerWidth - .5, ny = y / innerHeight - .5; qx(nx * 22); qy(ny * 14); rx(nx * 10); ry(-ny * 8); };
  gsap.ticker.add(() => { if (scrollY > innerHeight) return; cur.x += (L.x - cur.x) * .12; cur.y += (L.y - cur.y) * .12; paint(); });
  let idle = true;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { idle = false; move(e.clientX, e.clientY); } });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; idle = false; move(innerWidth * (.5 + gsap.utils.clamp(-1, 1, e.gamma / 30) / 2), innerHeight * (.5 + gsap.utils.clamp(-1, 1, (e.beta - 45) / 30) / 2)); });
  // phones / no mouse: light slowly sweeps across the words
  const o = { p: 0 };
  gsap.to(o, { p: 1, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut', onUpdate: () => { if (!idle) return; const r = t.getBoundingClientRect(); L.x = r.left + r.width * (.1 + .8 * o.p); L.y = r.top + r.height * (.35 + .3 * Math.sin(o.p * Math.PI)); } });
})();

/* intro stack: hide a "No." caption when another photo covers it */
(() => {
  const chk = () => document.querySelectorAll('.intro__stack .cap').forEach(c => {
    c.style.visibility = '';
    const r = c.getBoundingClientRect(); if (!r.width) return;
    const own = c.closest('.st'), sts = [...document.querySelectorAll('.intro__stack .st')], later = sts.slice(sts.indexOf(own) + 1);
    const covered = later.some(o => { const q = o.querySelector('.stamp').getBoundingClientRect(); return q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; });
    if (covered) c.style.visibility = 'hidden';
  });
  if (window.ScrollTrigger) ScrollTrigger.create({ trigger: '.intro', start: 'top 80%', end: 'bottom 20%', onUpdate: chk, onEnter: chk, onEnterBack: chk }); addEventListener('load', chk); setTimeout(chk, 1500);
})();
