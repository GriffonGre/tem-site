/* TEM postcard: everything is drawn in the visitor's browser, photos never leave the phone. */
window.PAGE_T = {
  vi: { back: 'TEM', kicker: 'Bưu thiếp TEM', title: 'Gửi một tấm bưu thiếp', sub: '“Tem” là con tem. Chọn ảnh, viết vài dòng rồi gửi cho người bạn nhớ.',
    photo: 'Ảnh', own: 'Ảnh của tôi', stamp: 'Con tem', to: 'Gửi đến', toP: 'Tên người nhận', msg: 'Lời nhắn', msgP: 'Viết vài dòng…', from: 'Từ', fromP: 'Tên của bạn',
    send: 'Gửi bưu thiếp', save: 'Lưu ảnh', priv: 'Bưu thiếp được tạo ngay trên điện thoại của bạn. TEM không nhận ảnh hay lời nhắn.', foot: 'Hẹn gặp bạn tại TEM.' },
  en: { back: 'TEM', kicker: 'TEM postcard', title: 'Send a postcard', sub: '“Tem” means stamp in Vietnamese. Pick a photo, write a few words and send it to someone you miss.',
    photo: 'Photo', own: 'My photo', stamp: 'Stamp', to: 'To', toP: 'Their name', msg: 'Message', msgP: 'Write a few words…', from: 'From', fromP: 'Your name',
    send: 'Send the postcard', save: 'Save the picture', priv: 'The postcard is made on your phone. TEM never receives your photo or message.', foot: 'See you at TEM.' }
};
(() => {
  const PH = ['l21', 'l09', 'l19', 'l11', 'l13', 'l23', 'l07', 'l30'], ST = ['machin2', 'austral', 'flowers', 'canada', 'ship', 'king'];
  const IDEAS = { vi: ['Ước gì bạn ở đây!', 'Sáng nay mình uống cà phê giữa hàng vạn con tem.', 'Lần sau mình đi cùng nhé?'], en: ['Wish you were here!', 'I had coffee among tens of thousands of stamps this morning.', 'Next time, come with me?'] };
  const $ = s => document.querySelector(s), cv = $('#card'), x = cv.getContext('2d'), W = 1080, H = 1350;
  const s = { photo: 'assets/life/l21.jpg', stamp: 'machin2', own: null };
  const cache = {}, load = src => cache[src] = cache[src] || new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  $('[data-photos]').insertAdjacentHTML('afterbegin', PH.map((p, i) => `<button type="button" data-p="assets/life/${p}.jpg" aria-label="${i + 1}" aria-pressed="${!i}"><img src="assets/life/${p}.jpg" alt="" loading="lazy"></button>`).join(''));
  $('[data-stamps]').innerHTML = ST.map((p, i) => `<button type="button" data-s="${p}" aria-label="${i + 1}" aria-pressed="${!i}"><img src="assets/stamps/${p}.webp" alt=""></button>`).join('');

  const perf = (px, py, w, h, r) => { // perforated stamp edge
    x.beginPath(); x.rect(px, py, w, h); x.fill();
    x.save(); x.globalCompositeOperation = 'destination-out';
    const nx = Math.round(w / (r * 2.9)), ny = Math.round(h / (r * 2.9));
    for (let i = 0; i <= nx; i++) for (const yy of [py, py + h]) { x.beginPath(); x.arc(px + w * i / nx, yy, r, 0, 7); x.fill(); }
    for (let i = 1; i < ny; i++) for (const xx of [px, px + w]) { x.beginPath(); x.arc(xx, py + h * i / ny, r, 0, 7); x.fill(); }
    x.restore();
  };
  const cover = (im, a, b, w, h) => { const k = Math.max(w / im.width, h / im.height), sw = w / k, sh = h / k; x.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, a, b, w, h); };
  const wrap = (t, w) => { const out = []; t.split('\n').forEach(par => { let l = ''; par.split(/\s+/).forEach(word => { while (x.measureText(word).width > w) { let n = word.length; while (x.measureText(word.slice(0, n)).width > w) n--; if (l) { out.push(l); l = ''; } out.push(word.slice(0, n)); word = word.slice(n); } const t2 = l ? l + ' ' + word : word; if (x.measureText(t2).width > w) { out.push(l); l = word; } else l = t2; }); out.push(l); }); return out; };

  let job = 0;
  const draw = async () => {
    const me = ++job, l = TEM_lang(), ink = '#17382B';
    const [ph, st, lg] = await Promise.all([load(s.own || s.photo), load(`assets/stamps/${s.stamp}.webp`), load('assets/tem-art-green.svg?v=12211529'),
      document.fonts.load('48px "Patrick Hand"', 'Ước gì a'), document.fonts.load('600 26px Montserrat', 'Đ a')]);
    if (me !== job) return;
    x.clearRect(0, 0, W, H);
    x.fillStyle = '#FBF3E2'; perf(24, 24, W - 48, H - 48, 13);   // the card itself is a stamp
    x.save(); x.beginPath(); x.rect(74, 74, W - 148, 700); x.clip(); cover(ph, 74, 74, W - 148, 700); x.restore();
    // left: message, right: postage and address
    x.fillStyle = ink; x.textBaseline = 'alphabetic';
    const msg = $('#msg').value.trim() || IDEAS[l][0]; let size = 58, lines;
    do { x.font = `${size}px "Patrick Hand"`; lines = wrap(msg, 520); size -= 2; } while (lines.length * (size + 2) * 1.18 > 330 && size > 26);
    lines.forEach((t, i) => x.fillText(t, 84, 860 + i * (size + 2) * 1.18));
    x.fillStyle = '#17382b33'; x.fillRect(640, 820, 2, 400);
    const sw = st.width > st.height ? 210 : 170, sh = sw * st.height / st.width; x.save(); x.shadowColor = '#0005'; x.shadowBlur = 14; x.shadowOffsetY = 5; x.drawImage(st, 1004 - sw, 812, sw, sh); x.restore();
    x.save(); x.translate(762, 912); x.rotate(-.2); x.strokeStyle = x.fillStyle = '#6E4A33'; x.globalAlpha = .85; x.lineWidth = 4;
    [74, 56].forEach(r => { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); });
    x.textAlign = 'center'; x.font = '700 17px Montserrat'; x.fillText('NHA TRANG', 0, -6, 104); x.font = '600 17px Montserrat';
    x.fillText(new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }), 0, 20, 100);
    x.lineWidth = 3; for (let i = 0; i < 5; i++) { x.beginPath(); for (let k = 0; k <= 60; k++) { const a = 82 + k * 2, b = -34 + i * 17 + Math.sin(k / 5) * 5; k ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke(); } x.restore();
    const row = (lab, val, y) => { x.textAlign = 'left'; x.fillStyle = '#17382b99'; x.font = '600 19px Montserrat'; x.fillText(lab, 676, y - 48); x.fillStyle = ink; let z = 42; do { x.font = `${z}px "Patrick Hand"`; z -= 2; } while (x.measureText(val).width > 316 && z > 18); x.fillText(val, 676, y - 6); x.fillStyle = '#17382b44'; x.fillRect(676, y + 6, 320, 2); };
    row(PAGE_T[l].to, $('#to').value.trim(), 1116); row(PAGE_T[l].from, $('#from').value.trim(), 1212);
    x.drawImage(lg, 84, 1204, 122, 122 * 684 / 1260); x.fillStyle = ink; x.font = '600 22px Montserrat'; x.textAlign = 'left';
    x.fillText('56 Định Cư, Nha Trang', 232, 1232); x.fillText('temcafe.vn', 232, 1262);
  };
  let t; const later = () => { clearTimeout(t); t = setTimeout(draw, 120); };
  const press = (box, b) => box.querySelectorAll('button').forEach(e => e.setAttribute('aria-pressed', e === b));
  $('[data-photos]').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; s.photo = b.dataset.p; s.own = null; press(e.currentTarget, b); $('.pc__own').classList.remove('on'); draw(); });
  $('[data-stamps]').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; s.stamp = b.dataset.s; press(e.currentTarget, b); draw(); });
  $('#own').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f);
    load(u).then(() => { s.own = u; press($('[data-photos]'), null); $('.pc__own').classList.add('on'); draw(); }, () => { e.target.value = ''; }); });
  ['#to', '#msg', '#from'].forEach(q => $(q).addEventListener('input', later));
  $('[data-ideas]').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('#msg').value = b.textContent; draw(); } });
  document.addEventListener('tem:lang', () => { $('[data-ideas]').innerHTML = IDEAS[TEM_lang()].map(i => `<button type="button">${i}</button>`).join(''); draw(); });

  const blob = async () => { await draw(); const o = document.createElement('canvas'); o.width = W; o.height = H; const c = o.getContext('2d'); c.fillStyle = '#17382B'; c.fillRect(0, 0, W, H); c.drawImage(cv, 0, 0); return new Promise(ok => o.toBlob(ok, 'image/jpeg', .92)); };
  const save = b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'TEM-postcard.jpg'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); };
  const probe = new File(['x'], 'a.jpg', { type: 'image/jpeg' });
  const canShare = !!(navigator.canShare && navigator.canShare({ files: [probe] }));
  if (!canShare) $('[data-send]').hidden = true;
  $('[data-send]').addEventListener('click', async () => {
    const f = new File([await blob()], 'TEM-postcard.jpg', { type: 'image/jpeg' });
    try { await navigator.share({ files: [f] }); TEM_track('postcard-send'); } catch (err) { if (err.name !== 'AbortError') save(f); }
  });
  $('[data-save]').addEventListener('click', async () => { save(await blob()); TEM_track('postcard-save'); });
})();
