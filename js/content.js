/* ==========================================================
   TEM — content you edit.
   To add a real art object: put the photo in assets/objects/
   and change `img` + the texts below. Order = order on site.
   depth: 0.4 (far, slow) … 1.6 (near, fast) — parallax strength.
   ========================================================== */
window.TEM_CONFIG = {
  address: '56 Định Cư, Phước Hải, Nha Trang, Khánh Hòa',
  mapsUrl: 'https://maps.google.com/?q=TEM+Cafe+56+%C4%90%E1%BB%8Bnh+C%C6%B0+Nha+Trang',
  mapsEmbed: 'https://maps.google.com/maps?q=TEM%20Cafe%2056%20%C4%90%E1%BB%8Bnh%20C%C6%B0%20Nha%20Trang&z=16&output=embed',
  grabUrl: 'https://grab.onelink.me/2695613898?af_dp=grab%3A%2F%2Fopen%3FscreenType%3DBOOKING',
  // TODO: confirm with owner (sign shows 081 456 3786, fnbmaps 0985 659 168)
  phone: '0814563786',
  zalo: 'https://zalo.me/0814563786',
  instagram: 'https://instagram.com/temcafe56',
  hours: '7:00 – 13:00' // TODO: confirm (Maps says 12:30)
};

window.TEM_OBJECTS = [
  { no: '01', img: 'assets/objects/stamp-globes.jpg', depth: 1.2,
    title: { en: 'Stamp globes', vi: 'Những quả cầu tem' },
    text:  { en: 'Lanterns covered by hand with hundreds of real postage stamps from around the world.', vi: 'Những chiếc đèn được dán tay bằng hàng trăm con tem thật từ khắp thế giới.' } },
  { no: '02', img: 'assets/objects/globe-b.jpg', depth: 0.7,
    title: { en: 'The big globe', vi: 'Quả cầu lớn' },
    text:  { en: 'Cartoon stamps, landscapes, kings and birds on one sphere.', vi: 'Tem hoạt hình, phong cảnh, vua chúa và chim muông trên một quả cầu.' } },
  { no: '03', img: 'assets/objects/globe-a.jpg', depth: 1.5,
    title: { en: 'Red & gold globe', vi: 'Quả cầu đỏ vàng' },
    text:  { en: 'Every stamp travelled on a real letter before it landed here.', vi: 'Mỗi con tem đã đi trên một lá thư thật trước khi đến đây.' } },
  { no: '04', img: 'assets/objects/globe-c.jpg', depth: 0.9,
    title: { en: 'Night globe', vi: 'Quả cầu đêm' },
    text:  { en: 'Darker stamps, deeper colours. The one guests photograph most.', vi: 'Tem màu trầm, sắc đậm. Quả cầu được khách chụp nhiều nhất.' } },
  { no: '05', img: 'assets/objects/globe-d.jpg', depth: 1.3,
    title: { en: 'Garden of stamps', vi: 'Vườn tem' },
    text:  { en: 'Flowers, fruit and birds, collected one stamp at a time.', vi: 'Hoa, trái và chim, sưu tầm từng con tem một.' } },
  { no: '06', img: 'assets/objects/globe-e.jpg', depth: 0.6,
    title: { en: 'Crystal lantern', vi: 'Đèn pha lê' },
    text:  { en: 'The only light without stamps, so the others shine.', vi: 'Chiếc đèn duy nhất không có tem, để những chiếc khác tỏa sáng.' } },
  { no: '07', img: 'assets/objects/obj-07.jpg', depth: 1.1,
    title: { en: 'Framed pictures', vi: 'Tranh trong khung' },
    text:  { en: 'Collected one by one, never in a hurry.', vi: 'Sưu tầm từng bức, chẳng bao giờ vội.' } },
  { no: '08', img: 'assets/objects/obj-08.jpg', depth: 0.8,
    title: { en: 'Wooden staircase', vi: 'Cầu thang gỗ' },
    text:  { en: 'Leads to the quietest table.', vi: 'Dẫn tới chiếc bàn yên tĩnh nhất.' } },
  { no: '09', img: 'assets/objects/obj-09.jpg', depth: 1.4,
    title: { en: 'The mixer', vi: 'Bàn mixer' },
    text:  { en: 'Morning DJ sets, right by the bar.', vi: 'DJ buổi sáng, ngay cạnh quầy.' } },
  { no: '10', img: 'assets/objects/obj-10.jpg', depth: 0.7,
    title: { en: 'Coffee bar', vi: 'Quầy cà phê' },
    text:  { en: 'Where the egg coffee is born.', vi: 'Nơi ly cà phê trứng ra đời.' } },
  { no: '11', img: 'assets/objects/obj-11.jpg', depth: 1.2,
    title: { en: 'Handmade chairs', vi: 'Ghế thủ công' },
    text:  { en: 'Wood and iron, made to stay longer.', vi: 'Gỗ và sắt, để bạn ngồi lâu hơn.' } },
  { no: '12', img: 'assets/objects/obj-12.jpg', depth: 0.9,
    title: { en: 'The postmark', vi: 'Con dấu bưu điện' },
    text:  { en: 'Five waves. Our signature.', vi: 'Năm đường sóng. Chữ ký của chúng tôi.' } }
];

window.TEM_VIDEOS = [
  { src: 'assets/video/review-egg.mp4', poster: 'assets/video/review-egg.jpg',
    title: { en: 'Egg coffee, first sip', vi: 'Ngụm cà phê trứng đầu tiên' } },
  { src: 'assets/video/pour-over.mp4', poster: 'assets/video/pour-over.jpg',
    title: { en: 'Geisha pour-over', vi: 'Geisha pha tay' } },
  { src: 'assets/video/review-egg.mp4', poster: 'assets/video/review-egg.jpg',
    title: { en: 'Guests about TEM', vi: 'Khách nói về TEM' } }
];
