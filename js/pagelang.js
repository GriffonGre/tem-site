/* Language switch for the simple pages (videos, postcard). Page texts live in window.PAGE_T = {vi:{}, en:{}}. */
(() => {
  const T = window.PAGE_T;
  const q = new URLSearchParams(location.search).get('lang');
  let s = null; try { s = localStorage.getItem('tem-lang'); } catch (e) {}
  const start = T[q] ? q : T[s] ? s : (navigator.language || 'vi').startsWith('vi') ? 'vi' : 'en';
  const set = (l) => {
    document.documentElement.lang = l;
    try { localStorage.setItem('tem-lang', l); } catch (e) {}
    document.querySelectorAll('[data-q]').forEach(e => { e.textContent = T[l][e.dataset.q]; });
    document.querySelectorAll('[data-qp]').forEach(e => { e.placeholder = T[l][e.dataset.qp]; });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('is-on', b.dataset.lang === l));
    document.dispatchEvent(new Event('tem:lang'));
  };
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
  addEventListener('DOMContentLoaded', () => set(start));
  document.querySelectorAll('.js-zalo').forEach(e => { e.href = TEM_CONFIG.zalo; });
})();
