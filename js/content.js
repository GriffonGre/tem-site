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
  { no: '06', img: 'assets/objects/cassette-deck.jpg', depth: 0.6,
    title: { en: 'Cassette deck', vi: 'Đầu băng cassette' },
    text:  { en: 'Analog sound for slow mornings. Still plays.', vi: 'Âm thanh analog cho những buổi sáng chậm. Vẫn còn chạy.' } },
  { no: '07', img: 'assets/objects/ship-engraving.jpg', depth: 1.1,
    title: { en: 'Ship engraving', vi: 'Bản khắc con tàu' },
    text:  { en: 'A small print on a concrete wall. Look closer.', vi: 'Bản in nhỏ trên bức tường xi măng. Hãy nhìn gần hơn.' } },
  { no: '08', img: 'assets/objects/stamp-case-1.jpg', depth: 0.8,
    title: { en: 'Stamp case I', vi: 'Hộp tem I' },
    text:  { en: 'A glass case of stamps that travelled across continents.', vi: 'Hộp kính chứa những con tem đã đi qua nhiều châu lục.' } },
  { no: '09', img: 'assets/objects/globe-c.jpg', depth: 1.4,
    title: { en: 'Night globe', vi: 'Quả cầu đêm' },
    text:  { en: 'Darker stamps, deeper colours. The one guests photograph most.', vi: 'Tem màu trầm, sắc đậm. Quả cầu được khách chụp nhiều nhất.' } },
  { no: '10', img: 'assets/objects/stamp-case-2.jpg', depth: 0.7,
    title: { en: 'Stamp case II', vi: 'Hộp tem II' },
    text:  { en: 'Birds, flowers and faraway capitals under glass.', vi: 'Chim, hoa và những thủ đô xa xôi dưới lớp kính.' } },
  { no: '11', img: 'assets/objects/globe-d.jpg', depth: 1.2,
    title: { en: 'Garden of stamps', vi: 'Vườn tem' },
    text:  { en: 'Flowers, fruit and birds, collected one stamp at a time.', vi: 'Hoa, trái và chim, sưu tầm từng con tem một.' } },
  { no: '12', img: 'assets/objects/stamp-case-3.jpg', depth: 0.9,
    title: { en: 'Stamp case III', vi: 'Hộp tem III' },
    text:  { en: 'Every stamp here once carried a real letter.', vi: 'Mỗi con tem ở đây từng mang một lá thư thật.' } },
  { no: '13', img: 'assets/objects/globe-a.jpg', depth: 1.3,
    title: { en: 'Red & gold globe', vi: 'Quả cầu đỏ vàng' },
    text:  { en: 'Every stamp travelled on a real letter before it landed here.', vi: 'Mỗi con tem đã đi trên một lá thư thật trước khi đến đây.' } },
  { no: '14', img: 'assets/objects/globe-e.jpg', depth: 0.8,
    title: { en: 'Crystal lantern', vi: 'Đèn pha lê' },
    text:  { en: 'The only light without stamps, so the others shine.', vi: 'Chiếc đèn duy nhất không có tem, để những chiếc khác tỏa sáng.' } },
  { no: '15', img: 'assets/objects/embroidery.jpg', depth: 1.1,
    title: { en: 'Silk garden in a frame', vi: 'Khu vườn lụa trong khung' },
    text:  { en: 'A hand-embroidered tree of flowers, stitch by stitch, behind old glass.', vi: 'Cây hoa thêu tay từng mũi chỉ, sau lớp kính cũ.' } },
  { no: '16', img: 'assets/objects/carved-cabinet.jpg', depth: 0.8,
    title: { en: 'The carved cabinet', vi: 'Tủ gỗ chạm khắc' },
    text:  { en: 'Antique blue-and-white porcelain lives inside a hand-carved wooden cabinet.', vi: 'Gốm men lam cổ nằm trong chiếc tủ gỗ chạm tay.' } },
  { no: '17', img: 'assets/objects/resin-table.jpg', depth: 1.3,
    title: { en: 'Stamp table', vi: 'Bàn tem' },
    text:  { en: 'A tabletop of vintage stamps under resin, with a one-off resin artwork on top.', vi: 'Mặt bàn phủ tem xưa dưới lớp resin, cùng một tác phẩm resin độc bản.' } },
  { no: '18', img: 'assets/objects/painting-stairs.jpg', depth: 0.7,
    title: { en: 'Gallery by the stairs', vi: 'Phòng tranh bên cầu thang' },
    text:  { en: 'Oil paintings, vintage hi-fi and records: the room plays and shows at once.', vi: 'Tranh sơn dầu, dàn âm thanh cổ và đĩa nhạc: căn phòng vừa trưng bày vừa cất tiếng.' } },
  { no: '19', img: 'assets/objects/arch-painting.jpg', depth: 1.2,
    title: { en: 'The arch', vi: 'Mái vòm' },
    text:  { en: 'A gilded painting framed by a green arch, like a chapel of quiet.', vi: 'Bức tranh khung vàng trong mái vòm xanh, như một góc tĩnh lặng.' } },
  { no: '20', img: 'assets/objects/green-shutters.jpg', depth: 0.9,
    title: { en: 'Old shutters', vi: 'Cánh cửa chớp cũ' },
    text:  { en: 'Weathered turquoise shutters, kept exactly as time painted them.', vi: 'Cửa chớp xanh ngọc phai màu, giữ nguyên như thời gian đã vẽ.' } },
  { no: '21', img: 'assets/objects/brick-window.jpg', depth: 1.4,
    title: { en: 'Window in the brick', vi: 'Ô cửa trong tường gạch' },
    text:  { en: 'A tiny turquoise window set into bare brick, a picture of its own.', vi: 'Ô cửa nhỏ xanh ngọc giữa tường gạch trần, tự nó là một bức tranh.' } },
  { no: '22', img: 'assets/objects/pink-qilin.jpg', depth: 1.0,
    title: { en: 'The pink qilin', vi: 'Kỳ lân hồng' },
    text:  { en: 'A hand-made pink qilin guards the window. There is no other like it.', vi: 'Chú kỳ lân hồng làm thủ công canh giữ ô cửa. Không có chú thứ hai.' } },
];

window.TEM_VIDEOS = [
  { src: 'assets/video/review-egg.mp4', poster: 'assets/video/review-egg.jpg',
    title: { en: 'Egg coffee, first sip', vi: 'Ngụm cà phê trứng đầu tiên' } },
  { src: 'assets/video/pour-over.mp4', poster: 'assets/video/pour-over.jpg',
    title: { en: 'Geisha pour-over', vi: 'Geisha pha tay' } },
  { src: 'assets/video/review-egg.mp4', poster: 'assets/video/review-egg.jpg',
    title: { en: 'Guests about TEM', vi: 'Khách nói về TEM' } }
];

// Wall: drinks and corners of the café (photos from the owner)
window.TEM_WALL = Array.from({length:12},(_,i)=>'assets/wall/w'+String(i+1).padStart(2,'0')+'.jpg');

// Renders social buttons into every [data-socials] element
window.TEM_renderSocials = function () {
  const S = (window.TEM_CONFIG || {}).socials || {};
  const ico = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6H17l.6-4h-4.1V8.8c0-.5.3-.8.5-.8z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2.2 1.7 3.7 4 3.9v3.4c-1.5 0-2.8-.4-4-1.2v6.1c0 3.4-2.6 5.8-5.8 5.8S5 18.6 5 15.4c0-3.3 2.8-5.9 6.2-5.6v3.5c-1.4-.3-2.8.7-2.8 2.1 0 1.2 1 2.2 2.2 2.2 1.3 0 2.3-1 2.3-2.4V3h3.6z"/></svg>'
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
