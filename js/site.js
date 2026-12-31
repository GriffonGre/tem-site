/* TEM — shared helpers for every page: click counting, social links, "show this screen" cards.
   Loads after content.js. No second counter: clicks go to the same Metricool account as page visits. */
(() => {
  const C = window.TEM_CONFIG || {};
  const HASH = 'f3d8090df48e7efff3d823d792d709a3';

  /* ---------- clicks: Metricool only knows pages, so each click is sent as a small "page" /click/<name> ---------- */
  const LIVE = /(^|\.)temcafe\.vn$/.test(location.hostname);
  const page = (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  window.TEM_track = (name) => {
    const u = 'https://temcafe.vn/click/' + name + '?from=' + page;
    (window.TEM_clicks = window.TEM_clicks || []).push(u);
    if (!LIVE) return; // previews and local copies never touch the statistics
    const q = new URLSearchParams({ hash: HASH, u, bw: innerWidth, bh: innerHeight });
    fetch('https://tracker.metricool.com/c3po.jpg?' + q, { mode: 'no-cors', keepalive: true }).catch(() => {});
  };
  const KIND = [[/^tel:/, 'phone'], [/zalo\.me/, 'zalo'], [/maps\.app\.goo\.gl|google\.[a-z.]+\/maps/, 'directions'], [/grab\./, 'grab'],
    [/instagram\.com/, 'instagram'], [/facebook\.com/, 'facebook'], [/tiktok\.com/, 'tiktok'], [/threads\.(com|net)/, 'threads']];
  addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a) { const k = KIND.find(([re]) => re.test(a.href)); if (k) TEM_track(k[1]); }
    else if (e.target.closest && e.target.closest('.js-mapx')) TEM_track('live-map');
  }, true);

  window.TEM_lang = () => document.documentElement.lang === 'en' ? 'en' : 'vi';
  window.TEM_renderSocials && !document.querySelector('.socials a') && TEM_renderSocials();

  /* ---------- full-screen card (order, address for the driver) ---------- */
  window.TEM_sheet = (html, cls = '') => {
    const d = document.createElement('dialog');
    d.className = 'sheet ' + cls;
    d.innerHTML = `<div class="sheet__in" data-lenis-prevent><button class="sheet__x" type="button" aria-label="${TEM_lang() === 'vi' ? 'Đóng' : 'Close'}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>${html}</div>`;
    document.body.appendChild(d);
    window.lenis && lenis.stop();
    d.addEventListener('close', () => { window.lenis && lenis.start(); d.remove(); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.sheet__x')) d.close(); });
    d.showModal();
    return d;
  };

  /* ---------- address card to show a taxi driver ---------- */
  document.querySelectorAll('.js-driver').forEach(b => b.addEventListener('click', () => {
    TEM_track('driver-card');
    const vi = TEM_lang() === 'vi';
    const d = TEM_sheet(`
      <p class="sheet__k">Đưa cho tài xế xem · Show this to your driver</p>
      <p class="sheet__say">Anh/chị cho em đến:</p>
      <p class="sheet__addr">56 Định Cư<br>Nha Trang</p>
      <p class="sheet__sub">TEM · cổng sắt màu xanh, bên trong có quán cà phê<br><span lang="en">TEM · the café behind the green iron gate</span></p>
      <p class="sheet__tel"><a href="tel:${C.phone}">${C.phoneShow}</a></p>
      <button class="sheet__btn" type="button" data-copy>${vi ? 'Sao chép địa chỉ' : 'Copy the address'}</button>`, 'sheet--driver');
    d.querySelector('[data-copy]').addEventListener('click', async e => {
      try { await navigator.clipboard.writeText('56 Định Cư, Nha Trang, Khánh Hòa'); e.target.textContent = vi ? 'Đã sao chép' : 'Copied'; }
      catch (err) { const r = document.createRange(); r.selectNodeContents(d.querySelector('.sheet__addr')); getSelection().removeAllRanges(); getSelection().addRange(r); }
    });
  }));
})();
