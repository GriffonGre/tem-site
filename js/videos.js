/* TEM videos page. To add a video: mp4 + webp cover with the same id in assets/reels/, then one entry here. */
window.PAGE_T = {
  vi: { back: 'TEM', kicker: 'TEM · Video', title: 'Xem TEM', sub: 'Cà phê, khách ghé quán và âm nhạc, quay tại 56 Định Cư.', foot: 'Theo dõi TEM để xem video mới.' },
  en: { back: 'TEM', kicker: 'TEM · Videos', title: 'Watch TEM', sub: 'Coffee, guests and live music, filmed at 56 Định Cư.', foot: 'Follow TEM for new videos.' }
};
(() => {
  const IG = 'https://www.instagram.com/reel/';
  const GO = {
    maps: [{ vi: 'Chỉ đường', en: 'Directions' }, TEM_CONFIG.mapsUrl],
    menu: [{ vi: 'Xem thực đơn', en: 'See the menu' }, 'menu.html'],
    egg: [{ vi: 'Cách pha cà phê trứng', en: 'How we make it' }, 'egg-coffee.html'],
    art: [{ vi: 'Xem bộ sưu tập', en: 'See the collection' }, 'index.html#objects'],
    card: [{ vi: 'Gửi bưu thiếp', en: 'Send a postcard' }, 'postcard.html']
  };
  const V = [
    { id: 'newyear', k: 'people', ig: 'DhmgrNtv2aH', go: 'art', t: { vi: 'Chúc mừng năm mới 2027', en: 'Happy New Year 2027' } },
    { id: 'sway', k: 'music', ig: 'DhmmhHhOcu5', go: 'maps', t: { vi: 'Sway', en: 'Sway' } },
    { id: 'find', k: 'go', ig: 'DhalScOMgcj', go: 'maps', t: { vi: 'Đường đến TEM', en: 'How to find TEM' } },
    { id: 'egg', k: 'coffee', ig: 'DhDQ2bpSFgx', go: 'egg', t: { vi: 'Cà phê trứng', en: 'Egg coffee' } },
    { id: 'song3', k: 'music', ig: 'DhkpVV0S8Mx', go: 'maps', t: { vi: 'Bài hát Nga về khu rừng', en: 'A Russian forest song' } },
    { id: 'song2', k: 'music', ig: 'Dhhm0k-B10i', go: 'maps', t: { vi: 'The End of the World', en: 'The End of the World' } },
    { id: 'song1', k: 'music', ig: 'Dhfn-dxypkV', go: 'maps', t: { vi: 'Một bản tình ca Việt', en: 'A Vietnamese love song' } },
    { id: 'matcha', k: 'coffee', ig: 'DhXjKuuyZR0', go: 'menu', t: { vi: 'Matcha: uống trọn cả lá trà', en: 'Matcha: you drink the whole leaf' } },
    { id: 'beaches', k: 'go', ig: 'DhaZHb7hiYY', go: 'maps', t: { vi: 'Nha Trang không chỉ có biển', en: 'Nha Trang is not just beaches' } },
    { id: 'artist', k: 'people', ig: 'DhF_9Iiy53p', go: 'art', t: { vi: 'TEM trong mắt nghệ sĩ Mai Đại Lưu', en: 'TEM through artist Mai Đại Lưu’s eyes' } },
    { id: 'tuan', k: 'people', ig: 'DhIgJ7TyFO8', go: 'art', t: { vi: 'Anh Tuấn, 23 năm ở Nga', en: 'Anh Tuấn, 23 years in Russia' } },
    { id: 'letter', k: 'people', ig: 'DhXlbzrSKjR', go: 'card', t: { vi: 'Lá thư từ TEM', en: 'A letter from TEM' } }
  ];
  const KINDS = { all: { vi: 'Tất cả', en: 'All' }, coffee: { vi: 'Cà phê', en: 'Coffee' }, music: { vi: 'Nhạc sống', en: 'Live music' }, people: { vi: 'Khách và chuyện kể', en: 'Guests and stories' }, go: { vi: 'Đến TEM', en: 'Getting here' } };
  const grid = document.querySelector('[data-grid]'), chips = document.querySelector('[data-kinds]');
  let kind = 'all';
  const list = () => V.filter(v => kind === 'all' || v.k === kind);
  const draw = () => {
    const l = TEM_lang();
    chips.innerHTML = Object.entries(KINDS).map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${n[l]}</button>`).join('');
    grid.innerHTML = list().map(v => `<li><button type="button" data-v="${v.id}"><span class="vthumb stamp"><img src="assets/reels/${v.id}.webp" alt="" width="720" height="1280" loading="lazy"><i><svg viewBox="0 0 18 18"><path d="M5 3l10 6-10 6z" fill="currentColor"/></svg></i></span><b>${v.t[l]}</b></button></li>`).join('');
  };
  document.addEventListener('tem:lang', draw);
  chips.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; draw(); } });

  const open = (id) => {
    const L = list(); let i = Math.max(0, L.findIndex(v => v.id === id));
    const d = TEM_sheet('<div class="vplay"></div>', 'sheet--video'), box = d.querySelector('.vplay');
    const show = () => {
      const v = L[i], l = TEM_lang(), go = GO[v.go], ext = go[1].startsWith('http');
      box.innerHTML = `<video src="assets/reels/${v.id}.mp4" poster="assets/reels/${v.id}.webp" controls playsinline autoplay></video>
        <div class="vplay__txt"><h2>${v.t[l]}</h2><div class="vplay__acts">
        <a class="sheet__btn" href="${go[1]}"${ext ? ' target="_blank" rel="noopener"' : ''}>${go[0][l]}</a>
        <a class="vplay__ig" href="${IG + v.ig}/" target="_blank" rel="noopener">${l === 'vi' ? 'Mở trên Instagram' : 'Open on Instagram'}</a></div>
        <div class="vplay__nav"><button type="button" data-s="-1" aria-label="${l === 'vi' ? 'Video trước' : 'Previous video'}"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><span>${i + 1} / ${L.length}</span><button type="button" data-s="1" aria-label="${l === 'vi' ? 'Video sau' : 'Next video'}"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div></div>`;
      box.querySelector('video').play().catch(() => {});
      history.replaceState(null, '', '#' + v.id);
      TEM_track('video-' + v.id);
    };
    box.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { i = (i + +b.dataset.s + L.length) % L.length; show(); } });
    d.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
    show();
  };
  grid.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) open(b.dataset.v); });
  // a link such as videos.html#egg opens that video straight away
  // the address is read once, here: a tap made before the page finishes loading also changes it, and must not open a second player
  const first = location.hash.slice(1);
  if (V.some(v => v.id === first)) addEventListener('load', () => { if (!document.querySelector('dialog[open]')) open(first); });
})();
