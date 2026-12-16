/* ==========================================================
   TEM — content you edit.
   To add a real art object: put the photo in assets/objects/
   and change `img` + the texts below. Order = order on site.
   depth: 0.4 (far, slow) … 1.6 (near, fast) — parallax strength.
   ========================================================== */
window.TEM_CONFIG = {
  address: '56 Định Cư, Phước Hải, Nha Trang, Khánh Hòa',
  mapsUrl: 'https://maps.app.goo.gl/Gr3fR3Gr1zMphWoY9',
  mapsEmbed: 'https://maps.google.com/maps?q=TEM%20Cafe%2056%20%C4%90%E1%BB%8Bnh%20C%C6%B0%20Nha%20Trang&z=16&output=embed',
  grabUrl: 'https://grab.onelink.me/2695613898?af_dp=grab%3A%2F%2Fopen%3FscreenType%3DBOOKING',
  // TODO: confirm with owner (sign shows 081 456 3786, fnbmaps 0985 659 168)
  phone: '0814563786',
  zalo: 'https://zalo.me/0814563786',
  instagram: 'https://instagram.com/temcafe56',
  // Social links: an empty string hides the button. Paste the link to switch it on.
  socials: {
    instagram: 'https://instagram.com/temcafe56',
    facebook: '',  // TODO: link from Grigorii
    tiktok: ''     // TODO: coming soon
  },
  hours: '7:00 – 13:00' // TODO: confirm (Maps says 12:30)
};

window.TEM_OBJECTS = [
  { no: '01', img: 'assets/objects/stamp-globes.jpg', depth: 1.2,
    title: { en: 'Stamp globes', vi: 'Những quả cầu tem' },
    text:  { en: 'Lanterns covered by hand with hundreds of real postage stamps from around the world.', vi: 'Những chiếc đèn được dán tay bằng hàng trăm con tem thật từ khắp thế giới.' } },
  { no: '02', img: 'assets/objects/machin-frame.jpg', depth: 0.7,
    title: { en: 'The Queen in colour', vi: 'Nữ hoàng muôn màu' },
    text:  { en: 'Hundreds of British Machin stamps, arranged by colour in an old wooden frame.', vi: 'Hàng trăm con tem Machin của Anh, xếp theo màu trong khung gỗ cũ.' } },
  { no: '03', img: 'assets/objects/collector-shelf.jpg', depth: 1.4,
    title: { en: "Collector's shelf", vi: 'Kệ của nhà sưu tầm' },
    text:  { en: 'A stamp album, a carved owl, an old clock and a bear who has seen a lot.', vi: 'Album tem, chú cú gỗ, chiếc đồng hồ cũ và chú gấu đã chứng kiến nhiều điều.' } },
  { no: '04', img: 'assets/objects/golden-vessel.jpg', depth: 0.9,
    title: { en: 'The golden vessel', vi: 'Chiếc bình vàng' },
    text:  { en: 'An oil painting that glows in the green arch, like a museum piece.', vi: 'Bức tranh sơn dầu tỏa sáng trong vòm xanh, như một hiện vật bảo tàng.' } },
  { no: '05', img: 'assets/objects/globe-b.jpg', depth: 1.3,
    title: { en: 'The big globe', vi: 'Quả cầu lớn' },
    text:  { en: 'Cartoon stamps, landscapes, kings and birds on one sphere.', vi: 'Tem hoạt hình, phong cảnh, vua chúa và chim muông trên một quả cầu.' } },
  { no: '06', img: 'assets/objects/stamp-case-2.jpg', depth: 0.7,
    title: { en: 'Stamp case II', vi: 'Hộp tem II' },
    text:  { en: 'Birds, flowers and faraway capitals under glass.', vi: 'Chim, hoa và những thủ đô xa xôi dưới lớp kính.' } },
  { no: '07', img: 'assets/objects/globe-a.jpg', depth: 1.3,
    title: { en: 'Red & gold globe', vi: 'Quả cầu đỏ vàng' },
    text:  { en: 'Every stamp travelled on a real letter before it landed here.', vi: 'Mỗi con tem đã đi trên một lá thư thật trước khi đến đây.' } },
  { no: '08', img: 'assets/objects/embroidery.jpg', depth: 1.1,
    title: { en: 'Silk garden in a frame', vi: 'Khu vườn lụa trong khung' },
    text:  { en: 'A hand-embroidered tree of flowers, stitch by stitch, behind old glass.', vi: 'Cây hoa thêu tay từng mũi chỉ, sau lớp kính cũ.' } },
  { no: '09', img: 'assets/objects/carved-cabinet.jpg', depth: 0.8,
    title: { en: 'The carved cabinet', vi: 'Tủ gỗ chạm khắc' },
    text:  { en: 'Antique blue-and-white porcelain lives inside a hand-carved wooden cabinet.', vi: 'Gốm men lam cổ nằm trong chiếc tủ gỗ chạm tay.' } },
  { no: '10', img: 'assets/objects/resin-table.jpg', depth: 1.3,
    title: { en: 'Stamp table', vi: 'Bàn tem' },
    text:  { en: 'A tabletop of vintage stamps under resin, with a one-off resin artwork on top.', vi: 'Mặt bàn phủ tem xưa dưới lớp resin, cùng một tác phẩm resin độc bản.' } },
  { no: '11', img: 'assets/objects/painting-stairs.jpg', depth: 0.7,
    title: { en: 'Gallery by the stairs', vi: 'Phòng tranh bên cầu thang' },
    text:  { en: 'Oil paintings, vintage hi-fi and records: the room plays and shows at once.', vi: 'Tranh sơn dầu, dàn âm thanh cổ và đĩa nhạc: căn phòng vừa trưng bày vừa cất tiếng.' } },
  { no: '12', img: 'assets/objects/arch-painting.jpg', depth: 1.2,
    title: { en: 'The arch', vi: 'Mái vòm' },
    text:  { en: 'A gilded painting framed by a green arch, like a chapel of quiet.', vi: 'Bức tranh khung vàng trong mái vòm xanh, như một góc tĩnh lặng.' } },
  { no: '13', img: 'assets/objects/green-shutters.jpg', depth: 0.9,
    title: { en: 'Old shutters', vi: 'Cánh cửa chớp cũ' },
    text:  { en: 'Weathered turquoise shutters, kept exactly as time painted them.', vi: 'Cửa chớp xanh ngọc phai màu, giữ nguyên như thời gian đã vẽ.' } },
  { no: '14', img: 'assets/objects/brick-window.jpg', depth: 1.4,
    title: { en: 'Window in the brick', vi: 'Ô cửa trong tường gạch' },
    text:  { en: 'A tiny turquoise window set into bare brick, a picture of its own.', vi: 'Ô cửa nhỏ xanh ngọc giữa tường gạch trần, tự nó là một bức tranh.' } },
  { no: '15', img: 'assets/objects/pink-qilin.jpg', depth: 1.0,
    title: { en: 'The pink qilin', vi: 'Kỳ lân hồng' },
    text:  { en: 'A hand-made pink qilin guards the window. There is no other like it.', vi: 'Chú kỳ lân hồng làm thủ công canh giữ ô cửa. Không có chú thứ hai.' } },
];

window.TEM_VIDEOS = [
  { src: 'assets/video/v-owl.mp4', poster: 'assets/video/v-owl.jpg', land: true,
    title: { en: 'The golden owl and friends', vi: 'Chú cú vàng và những người bạn' } },
  { src: 'assets/video/v-film-1.mp4', poster: 'assets/video/v-film-1.jpg', land: true,
    title: { en: 'Lanterns covered in stamps', vi: 'Đèn lồng phủ tem' } },
  { src: 'assets/video/v-puppets.mp4', poster: 'assets/video/v-puppets.jpg', land: true,
    title: { en: 'Water puppets', vi: 'Múa rối nước' } },
  { src: 'assets/video/v-film-3.mp4', poster: 'assets/video/v-film-3.jpg', land: true,
    title: { en: 'The pink qilin', vi: 'Kỳ lân hồng' } },
  { src: 'assets/video/v-film-4.mp4', poster: 'assets/video/v-film-4.jpg',
    title: { en: 'Up the painted stairs', vi: 'Cầu thang và tranh' } },
  { src: 'assets/video/v-resin.mp4', poster: 'assets/video/v-resin.jpg', land: true,
    title: { en: 'Resin and stamps', vi: 'Resin và tem' } },
  { src: 'assets/video/v-film-2.mp4', poster: 'assets/video/v-film-2.jpg', land: true,
    title: { en: 'The golden vessel', vi: 'Chiếc bình vàng' } },
  { src: 'assets/video/v-film-6.mp4', poster: 'assets/video/v-film-6.jpg',
    title: { en: 'Embroidery and a cold drink', vi: 'Tranh thêu và ly nước mát' } }
];

// Wall: drinks and corners of the café (photos from the owner)
window.TEM_WALL = Array.from({length:12},(_,i)=>'assets/wall/w'+String(i+1).padStart(2,'0')+'.jpg');

// Renders social buttons into every [data-socials] element
window.TEM_renderSocials = function () {
  const S = (window.TEM_CONFIG || {}).socials || {};
  const ico = {
    instagram: '<i class="appi app--insta"><svg viewBox="0 0 24 24"><path fill="#fff" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></i>',
    facebook: '<i class="appi app--fb"><svg viewBox="0 0 24 24"><path fill="#fff" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg></i>',
    tiktok: '<i class="appi app--tiktok"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></i>'
  };
  const names = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };
  document.querySelectorAll('[data-socials]').forEach(el => {
    el.innerHTML = Object.keys(names).filter(k => S[k]).map(k =>
      `<a class="social" href="${S[k]}" target="_blank" rel="noopener" aria-label="${names[k]}">${ico[k]}<span>${names[k]}</span></a>`).join('');
  });
};

// Drinks menu with prices (from the café's Instagram MENU highlight, Dec 2026). Prices in VND thousands.
window.TEM_MENU = [
  { t: { en: 'Vietnamese coffee', vi: 'Cà phê Việt' }, items: [
    ['Black Coffee','25k'],['Milk Coffee','30k'],['White Coffee','35k'],['Salt Coffee','35k'],['Egg Coffee','45k','egg-coffee.html'],['Coconut Coffee','40k'] ] },
  { t: { en: 'Italian coffee', vi: 'Cà phê Ý' }, items: [
    ['Espresso / Americano','35k / 40k'],['Cappuccino / Latte','45k'],['Frappuccino','45k'],['Lemon Americano','45k'] ] },
  { t: { en: 'Cold brew', vi: 'Cold brew' }, items: [
    ['Cold Brew Iced','30k'],['Cold Brew TEM Golden','40k'],['Cold Brew TEM Emerald','40k'] ] },
  { t: { en: 'Pour over', vi: 'Pour over' }, items: [
    ['Ethiopia','70k'],['Yunnan / Jasmine Honey Tea','70k'],['Melon','60k'],['Java Lạc Dương','60k'],['Yellow Lạc Dương','60k'] ] },
  { t: { en: 'Hot tea', vi: 'Trà nóng' }, items: [
    ['Chamomile Honey Tea','35k'],['Jasmine Honey Tea','35k'],['Ginger Tea','35k'] ] },
  { t: { en: 'Tropical fruit tea', vi: 'Trà trái cây' }, items: [
    ['Blue Ocean Lemon Tea','40k'],['Refreshing Peach Tea','40k'],['Jasmine Tea, Pineapple & Palm Seeds','40k'],['Pinky Guava Tea','40k'] ] },
  { t: { en: 'Other drinks', vi: 'Đồ uống khác' }, items: [
    ['Affo bean','40k'],['Strawberry Matcha','40k'],['Matcha Latte','40k'],['Matcha Frappé','40k'],['Iced / Hot Cocoa','—'],['Plain Yogurt','30k'],['Mixed Yogurt','40k'] ] }
];
