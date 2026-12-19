(() => {
  const C = window.TEM_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  window.TEM_renderSocials && window.TEM_renderSocials();

  /* ---------- texts (VI / EN) ---------- */
  const T = {
    en: {
      back: 'TEM', kicker: 'TEM · Signature drink', title1: 'Egg coffee', title2: 'Cà phê trứng',
      sub: "Golden, hand-whisked egg cream over rich Vietnamese coffee. A Hanoi recipe, brewed slowly in Nha Trang.",
      scroll: 'Scroll to brew',
      'story.k': 'Hanoi, 1940s', 'story.h': 'A Vietnamese invention',
      'story.p1': "In the 1940s, a Hanoi barista had a brilliant idea. He whisked fresh egg yolks into a velvety golden cream and spooned it over a cup of rich Vietnamese coffee. The resulting drink became an icon of Hanoi and Vietnamese coffee culture.",
      'story.p2': "It’s a taste of Vietnamese ingenuity in a cup. At TEM, we still make it by hand, one cup at a time, surrounded by art.",
      f1: 'the decade egg coffee was born', f2: 'fresh egg yolk in every cup', f3: 'layers: dark coffee and golden cream',
      steps: [
        ['Separate the yolk', 'Only the yolk of a fresh egg. The white stays out.'],
        ['Warm bath', 'The cup sits in hot water so the cream stays warm to the last sip.'],
        ['Whip', 'Yolk, condensed milk and sugar whipped until pale and thick.'],
        ['Golden cream', 'The cream turns airy and golden, like a soft custard.'],
        ['Layer', 'Strong coffee first, then the cream floats on top.'],
        ['Serve', 'Straight to your table, still warm.']
      ],
      'recipe.k': 'What makes it sing', 'recipe.h': 'Egg cream, coffee and perfect timing',
      ing: [['Luscious egg cream', 'Real fresh eggs, never powder. Rich, fragrant, soft as a cloud.'], ['Vietnamese beans', 'Hand-picked and roasted to bring out chocolate and caramel.'], ['Perfect timing', 'Whipped just long enough to turn pale, thick and silky.'], ['Warm water bath', 'Served in hot water so the aroma blossoms and the taste lingers.']],
      taste: 'Tastes like tiramisu in a cup: warm, sweet, velvety on top and bold underneath.',
      'menu': 'Menu', 'review.k': 'Guests say', 'review.h': 'Come and try it among a hundred art objects',
      'enjoy.k': 'How to enjoy it', 'enjoy.h': "Three steps, eight minutes", 'e1': 'Taste a little custard on top if you like. Then place the spoon on the bottom of the cup.', 'e2': 'Scoop from the bottom up, bringing the coffee and the floating custard together.', 'e3': "Egg coffee tastes best within eight minutes of serving.",
      'cta.map': 'How to get here', 'cta.zalo': 'Message on Zalo', 'cta.artSpace': 'Explore the art space'
    },
    vi: {
      back: 'TEM', kicker: 'TEM · Đồ uống đặc trưng', title1: 'Cà phê trứng', title2: 'Egg coffee',
      sub: "Lớp kem trứng vàng óng đánh tay trên nền cà phê Việt đậm đà. Công thức Hà Nội, pha chậm rãi tại Nha Trang.",
      scroll: 'Cuộn để pha',
      'story.k': 'Hà Nội, thập niên 1940', 'story.h': 'Một phát minh của người Việt',
      'story.p1': "Những năm 1940, người pha chế Hà Nội có một ý tưởng tuyệt vời: đánh bông lòng đỏ trứng gà tươi thành lớp kem vàng mịn như nhung, phủ lên ly cà phê Việt đậm đà. Một thức uống mới ra đời và trở thành biểu tượng của Hà Nội và cà phê Việt Nam.",
      'story.p2': "Đó là sự sáng tạo thuần Việt trong một ly cà phê. Chúng tôi vẫn làm như thế: bằng tay, từng ly một, và giữa một không gian đậm chất nghệ thuật của TEM",
      f1: 'thập niên cà phê trứng ra đời', f2: 'lòng đỏ trứng tươi trong mỗi ly', f3: 'lớp: cà phê đậm và kem vàng',
      steps: [
        ['Tách lòng đỏ', 'Chỉ dùng lòng đỏ của trứng tươi.'],
        ['Ngâm nước nóng', 'Ly được đặt trong nước nóng để kem ấm đến ngụm cuối.'],
        ['Đánh kem', 'Lòng đỏ, sữa đặc và đường được đánh đến khi bông và sánh.'],
        ['Kem vàng', 'Kem bông nhẹ, vàng óng như custard.'],
        ['Xếp lớp', 'Cà phê đậm ở dưới, kem trứng nổi bên trên.'],
        ['Phục vụ', 'Mang ngay đến bàn bạn khi còn ấm.']
      ],
      'recipe.k': 'Bí quyết', 'recipe.h': 'Kem trứng, cà phê và thời gian hoàn hảo',
      ing: [['Kem trứng', 'Từ trứng gà tươi, không phải bột trứng. Thơm ngậy, không tanh, mịn như nhung.'], ['Cà phê Việt', 'Hạt đặc sản tuyển chọn, rang mộc vừa để nổi hương chocolate, caramel.'], ['Thời gian hoàn hảo', 'Đánh vừa đủ để kem bông, sánh và mịn.'], ['Bát nước nóng', 'Phục vụ trong nước nóng để hương thơm tỏa ra và vị ngọt lưu lâu.']],
      taste: 'Vị như tiramisu trong ly: ấm, ngọt, mịn như nhung ở trên và đậm đà ở dưới.',
      'menu': 'Thực đơn', 'review.k': 'Khách nói gì', 'review.h': 'Đến thưởng thức giữa hơn trăm hiện vật nghệ thuật',
      'enjoy.k': 'Cách thưởng thức', 'enjoy.h': "Ba bước, tám phút", 'e1': 'Bạn có thể nếm một chút kem trứng trên bề mặt nếu thích. Sau đó hãy đặt thìa xuống đáy cốc.', 'e2': 'Xúc thìa từ dưới lên, mang theo cà phê và kem trứng bồng bềnh phía trên.', 'e3': "Cà phê trứng ngon nhất khi thưởng thức trong vòng tám phút sau khi phục vụ.",
      'cta.map': 'Đường đến TEM', 'cta.zalo': 'Nhắn Zalo', 'cta.artSpace': 'Khám phá không gian nghệ thuật'
    }
  };
  let lang = (() => { try { const s = localStorage.getItem('tem-lang'); if (T[s]) return s; } catch (e) {} return (navigator.language || 'vi').startsWith('vi') ? 'vi' : 'en'; })();
  const icons = [
    '<svg viewBox="0 0 56 56" class="ico"><ellipse cx="28" cy="30" rx="18" ry="22" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="28" cy="34" r="9" fill="#E9A93A"/></svg>',
    '<svg viewBox="0 0 56 56" class="ico"><rect x="14" y="10" width="28" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M14 24h28" stroke="currentColor" stroke-width="2.5"/></svg>',
    '<svg viewBox="0 0 56 56" class="ico"><ellipse cx="28" cy="28" rx="12" ry="18" fill="#6E4A33"/><path d="M28 12c-4 8 4 24 0 32" stroke="#F2E6C2" stroke-width="2.5" fill="none"/></svg>',
    '<svg viewBox="0 0 56 56" class="ico"><path d="M10 30h36v8a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M20 22c0-4 4-4 4-8M30 22c0-4 4-4 4-8" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>'
  ];

  let splits = [];
  const apply = () => {
    const L = T[lang];
    document.documentElement.lang = lang;
    splits.forEach(s => s.revert()); splits = [];
    $$('[data-t]').forEach(e => { const v = L[e.dataset.t]; if (typeof v === 'string') e.textContent = v; });
    $('.e-steps').innerHTML = L.steps.map((s, i) => `<li><b>0${i + 1}</b><h3></h3><p></p></li>`).join('');
    $$('.e-steps li').forEach((li, i) => { $('h3', li).textContent = L.steps[i][0]; $('p', li).textContent = L.steps[i][1]; });
    $('.e-ing').innerHTML = L.ing.map((x, i) => `<li class="stamp"><div><img class="ico" src="assets/egg/ing-${['yolk','coffee','milk','bath'][i]}.jpg" alt="" loading="lazy"><h3></h3><p></p></div></li>`).join('');
    $$('.e-ing li').forEach((li, i) => { $('h3', li).textContent = L.ing[i][0]; $('p', li).textContent = L.ing[i][1]; });
    const q = $('.e-taste__q'); q.innerHTML = q.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
    $$('.lang button').forEach(b => b.classList.toggle('is-on', b.dataset.lang === lang));
    try { localStorage.setItem('tem-lang', lang); } catch (e) {}
  };
  apply();
  $$('.js-zalo').forEach(e => e.href = C.zalo);
  $$('.js-maps').forEach(e => e.href = C.mapsUrl);
  $$('.js-address').forEach(e => e.textContent = C.address);
  $$('.js-hours').forEach(e => e.textContent = C.hours);
  $$('.js-phone').forEach(e => { e.textContent = C.phoneShow || C.phone; e.href = 'tel:' + C.phone; });

  /* ---------- frame sequence (canvas scrubbing) ---------- */
  const N = 254, canvas = $('.e-canvas'), ctx = canvas.getContext('2d');
  const frames = new Array(N); let loaded = 0, current = -1;
  const src = i => `assets/egg/seq/f${String(i + 1).padStart(3, '0')}.webp`;
  const draw = i => {
    i = Math.max(0, Math.min(N - 1, Math.round(i)));
    let k = i; while (k >= 0 && !(frames[k] && frames[k].complete && frames[k].naturalWidth)) k--;
    if (k < 0 || k === current) return; current = k;
    ctx.drawImage(frames[k], 0, 0, canvas.width, canvas.height);
  };
  const load = $('.e-process__load');
  // load key frames first so scrubbing works early, then fill the gaps
  const order = []; for (let step = 16; step >= 1; step = step / 2 | 0) { for (let i = 0; i < N; i += step) if (!order.includes(i)) order.push(i); if (step === 1) break; }
  let qi = 0;
  const next = () => {
    if (qi >= order.length) return;
    const i = order[qi++], im = new Image();
    im.decoding = 'async'; im.src = src(i);
    im.onload = im.onerror = () => { loaded++; frames[i] = im; if (i === 0) draw(0); load.textContent = loaded < N ? Math.round(loaded / N * 100) + '%' : ''; next(); };
  };
  for (let p = 0; p < 6; p++) next();

  // frame ranges of the six steps (6 fps cut of the real footage)
  const R = [0, 54, 90, 150, 204, 240, 254];
  const state = { f: 0 };
  const steps = () => $$('.e-steps li');
  let active = -1;
  const setStep = f => {
    let s = R.findIndex((v, i) => f >= v && f < R[i + 1]); if (s < 0) s = 5;
    if (s === active) return; active = s;
    steps().forEach((li, i) => gsap.to(li, { opacity: i === s ? 1 : 0, y: i === s ? 0 : (i < s ? -40 : 40), duration: .5, ease: 'power3.out', overwrite: true }));
  };

  if (reduce) { draw(N - 1); return; }

  /* ---------- smooth scroll ---------- */
  const lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1.35, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);

  gsap.to(state, { f: N - 1, ease: 'none',
    scrollTrigger: { trigger: '.e-process', start: 'top top', end: 'bottom bottom', scrub: .4 },
    onUpdate: () => { draw(state.f); setStep(state.f); } });
  gsap.to('.e-rail i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.e-process', start: 'top top', end: 'bottom bottom', scrub: true } });
  gsap.from('.e-process__frame', { scale: .8, rotate: -4, ease: 'none', scrollTrigger: { trigger: '.e-process', start: 'top bottom', end: 'top top', scrub: true } });
  setStep(0);

  /* ---------- hero ---------- */
  const st = SplitText.create('.e-hero__title span', { type: 'words,chars', wordsClass: 'w', charsClass: 'char' });
  splits.push(st);
  gsap.timeline({ delay: .2 })
    .from(st.chars, { yPercent: 120, rotate: 8, opacity: 0, stagger: .04, duration: 1.1, ease: 'expo.out' })
    .from('.e-hero__title em, .e-hero__sub, .e-hero .kicker', { y: 30, opacity: 0, stagger: .1, duration: .9, ease: 'expo.out' }, '-=.7');
  gsap.to('.e-hero__vid', { scale: 1, yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.e-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.e-hero__txt', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.e-hero', start: 'center center', end: 'bottom top', scrub: true } });

  /* ---------- story ---------- */
  gsap.fromTo('.e-story__year', { xPercent: 20 }, { xPercent: -20, ease: 'none', scrollTrigger: { trigger: '.e-story', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('[data-count]').forEach(b => { const o = { v: 0 }, suf = b.dataset.suffix || ''; gsap.to(o, { v: +b.dataset.count, duration: 1.8, ease: 'power3.out', onUpdate: () => b.textContent = Math.round(o.v) + suf, scrollTrigger: { trigger: b, start: 'top 85%' } }); });
  gsap.from('.e-story__body > *', { y: 40, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.e-story__body', start: 'top 80%' } });

  /* ---------- recipe ---------- */
  gsap.from('.e-ing li', { y: 120, rotate: i => [-6, 4, -3, 5][i], opacity: 0, stagger: .1, duration: 1.2, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.e-ing', start: 'top 85%' } });

  /* ---------- taste fallback ---------- */
  if (!CSS.supports('animation-timeline: view()')) gsap.to('.e-taste__q .w', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '.e-taste', start: 'top 70%', end: 'bottom 60%', scrub: true } });

  /* ---------- review ---------- */
  gsap.from('.e-review__vid', { y: 120, rotate: -6, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.e-review', start: 'top 75%' } });

  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    const go = () => { lang = b.dataset.lang; active = -1; apply(); setStep(state.f); ScrollTrigger.refresh(); };
    document.startViewTransition ? document.startViewTransition(go) : go();
  }));
})();
