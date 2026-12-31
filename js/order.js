/* TEM menu: a drink picker and "my order", shown to us at the counter in Vietnamese and English. */
(() => {
  const M = window.TEM_MENU || [], KEY = 'tem-order', TTL = 6 * 36e5;
  const T = {
    vi: { pickK: 'Chưa biết chọn gì?', add: 'Thêm vào món của tôi', mine: 'Món của tôi', show: 'Đưa quán xem', total: 'Tổng', clear: 'Xóa hết', hint: 'Đưa màn hình này cho chúng tôi ở quầy. Đơn chưa được gửi đi.' },
    en: { pickK: 'Not sure what to drink?', add: 'Add to my order', mine: 'My order', show: 'Show at the counter', total: 'Total', clear: 'Clear all', hint: 'Show this screen to us at the counter. Nothing has been sent yet.' }
  };
  // moods → drinks, by their English names in TEM_MENU
  const MOODS = [
    [{ vi: 'Đậm cà phê', en: 'Strong coffee' }, ['Black Coffee', 'Espresso / Americano', 'Cold Brew Iced']],
    [{ vi: 'Êm và có sữa', en: 'Soft and milky' }, ['White Coffee', 'Cappuccino / Latte', 'Oat Milk Latte']],
    [{ vi: 'Riêng của TEM', en: 'Only at TEM' }, ['Egg Coffee', 'Cold Brew TEM Golden', 'Cold Brew TEM Emerald']],
    [{ vi: 'Không cà phê', en: 'No coffee' }, ['Strawberry Matcha', 'Coconut Taro', 'Cacao (iced or hot)']],
    [{ vi: 'Mát lạnh', en: 'Fresh and cold' }, ['Iced Passion Fruit Soda', 'Iced Guava Juice', 'Coconut Water']],
    [{ vi: 'Trà ấm', en: 'Warm tea' }, ['Chamomile Honey Tea', 'Jasmine Honey Tea', 'Ginger Tea']]
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ALL = {};
  M.forEach(g => g.items.forEach(([n, p, , offer]) => {
    const now = offer && Date.now() < Date.parse(offer.until) ? offer.price : p;
    // the specialty line lists brewing styles only, so the card has to say it is specialty coffee
    const special = g.t.en === 'Specialty coffee';
    ALL[n.en] = { vi: special ? 'Cà phê đặc sản' : n.vi, en: special ? 'Specialty coffee' : n.en, k: parseInt(now, 10), note: special };
  }));
  let cart = {};
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Date.now() - s.t < TTL) Object.entries(s.c).forEach(([k, q]) => { if (ALL[k]) cart[k] = q; }); } catch (e) {}
  const L = () => T[TEM_lang()];
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const sum = () => Object.entries(cart).reduce((a, [k, q]) => a + ALL[k].k * q, 0);
  const set = (k, q) => {
    const first = !count();
    if (q > 0) cart[k] = Math.min(q, 20); else delete cart[k];
    if (first && count()) TEM_track('order-start');
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), c: cart })); } catch (e) {}
    paint();
  };

  const bar = document.createElement('button');
  bar.type = 'button'; bar.className = 'obar'; document.body.appendChild(bar);
  const pick = document.querySelector('[data-pick]');
  let mood = -1;

  const btn = k => `<button class="oadd" type="button" data-add="${esc(k)}"></button>`;
  const paint = () => {
    const n = count(), t = L();
    document.body.classList.toggle('has-order', n > 0);
    bar.innerHTML = `<b>${n}</b><span><u>${t.mine} · </u>${sum()}k</span><em>${t.show}</em>`;
    document.querySelectorAll('[data-add]').forEach(b => {
      const q = cart[b.dataset.add] || 0;
      b.classList.toggle('on', q > 0); b.textContent = q || '+';
      b.setAttribute('aria-label', `${t.add}: ${ALL[b.dataset.add][TEM_lang()]}${q ? ' (' + q + ')' : ''}`);
    });
  };
  const paintPick = () => {
    if (!pick) return;
    const l = TEM_lang();
    pick.innerHTML = `<h2>${L().pickK}</h2><div class="opick__chips">${MOODS.map(([n], i) => `<button type="button" data-mood="${i}" aria-pressed="${i === mood}">${n[l]}</button>`).join('')}</div>
      ${mood < 0 ? '' : `<ul class="opick__res">${MOODS[mood][1].filter(k => ALL[k]).map(k => `<li><span>${esc(ALL[k][l])}</span><b>${ALL[k].k}k</b>${btn(k)}</li>`).join('')}</ul>`}`;
  };
  // menu.js redraws the list on every language change; hook the buttons in after each redraw
  const hook = () => {
    let i = 0; const names = M.flatMap(g => g.items.map(x => x[0].en));
    document.querySelectorAll('.q-item').forEach(li => { li.insertAdjacentHTML('beforeend', btn(names[i++])); });
    paintPick(); paint();
  };
  new MutationObserver(hook).observe(document.querySelector('[data-list]'), { childList: true });
  hook();

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'), m = e.target.closest('[data-mood]');
    if (a) { set(a.dataset.add, (cart[a.dataset.add] || 0) + 1); }
    if (m) { mood = +m.dataset.mood === mood ? -1 : +m.dataset.mood; if (mood >= 0) TEM_track('pick-drink'); paintPick(); paint(); }
  });

  bar.addEventListener('click', () => {
    TEM_track('order-show');
    const d = TEM_sheet('<div data-o></div>', 'sheet--order'), box = d.querySelector('[data-o]');
    const draw = () => {
      if (!count()) return d.close();
      const t = L();
      box.innerHTML = `<p class="sheet__k">Cho mình gọi · I’d like to order</p>
        <ul class="olist">${Object.entries(cart).map(([k, q]) => `<li><div><b>${esc(ALL[k].vi)}</b><span lang="en">${esc(ALL[k].en)}</span></div>
          <div class="oqty"><button type="button" data-q="-1" data-k="${esc(k)}" aria-label="−1">−</button><strong>${q}</strong><button type="button" data-q="1" data-k="${esc(k)}" aria-label="+1">+</button></div><i>${ALL[k].k * q}k</i></li>`).join('')}</ul>
        <p class="osum"><span>Tổng · Total</span><b>${(sum() * 1000).toLocaleString('vi-VN')}đ</b></p>
        <p class="ohint">${t.hint}</p><button class="olink" type="button" data-clear>${t.clear}</button>`;
    };
    box.addEventListener('click', e => {
      const q = e.target.closest('[data-q]');
      if (q) { set(q.dataset.k, (cart[q.dataset.k] || 0) + +q.dataset.q); draw(); }
      if (e.target.closest('[data-clear]')) { cart = {}; set('', 0); draw(); }
    });
    draw();
  });
})();
