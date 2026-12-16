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
  { no: '01', img: 'assets/objects/obj-01.jpg', depth: 1.2,
    title: { en: 'The red deer', vi: 'Chú hươu đỏ', ru: 'Красный олень' },
    text:  { en: 'Watches over the art room since day one.', vi: 'Canh giữ phòng nghệ thuật từ ngày đầu tiên.', ru: 'Сторожит арт-комнату с первого дня.' } },
  { no: '02', img: 'assets/objects/obj-02.jpg', depth: 0.7,
    title: { en: 'The stamp wall', vi: 'Bức tường tem', ru: 'Стена марок' },
    text:  { en: 'The collection that gave TEM its name.', vi: 'Bộ sưu tập đã đặt tên cho TEM.', ru: 'Коллекция, давшая TEM имя.' } },
  { no: '03', img: 'assets/objects/obj-03.jpg', depth: 1.5,
    title: { en: 'Round mirror', vi: 'Gương tròn', ru: 'Круглое зеркало' },
    text:  { en: 'Every guest becomes part of the exhibit.', vi: 'Mỗi vị khách trở thành một phần triển lãm.', ru: 'Каждый гость становится частью экспозиции.' } },
  { no: '04', img: 'assets/objects/obj-04.jpg', depth: 0.9,
    title: { en: 'Arched door', vi: 'Cửa vòm', ru: 'Арочная дверь' },
    text:  { en: 'Green frame, morning light.', vi: 'Khung xanh, nắng sớm.', ru: 'Зелёная рама, утренний свет.' } },
  { no: '05', img: 'assets/objects/obj-05.jpg', depth: 1.3,
    title: { en: 'The clock', vi: 'Chiếc đồng hồ', ru: 'Часы' },
    text:  { en: 'Time slows down here. Deliberately.', vi: 'Thời gian chậm lại ở đây. Có chủ ý.', ru: 'Здесь время замедляется. Специально.' } },
  { no: '06', img: 'assets/objects/obj-06.jpg', depth: 0.6,
    title: { en: 'Figurine shelf', vi: 'Kệ tượng nhỏ', ru: 'Полка фигурок' },
    text:  { en: 'Small characters, big stories.', vi: 'Nhân vật nhỏ, câu chuyện lớn.', ru: 'Маленькие герои, большие истории.' } },
  { no: '07', img: 'assets/objects/obj-07.jpg', depth: 1.1,
    title: { en: 'Framed pictures', vi: 'Tranh trong khung', ru: 'Картины в рамах' },
    text:  { en: 'Collected one by one, never in a hurry.', vi: 'Sưu tầm từng bức, chẳng bao giờ vội.', ru: 'Собраны по одной, без спешки.' } },
  { no: '08', img: 'assets/objects/obj-08.jpg', depth: 0.8,
    title: { en: 'Wooden staircase', vi: 'Cầu thang gỗ', ru: 'Деревянная лестница' },
    text:  { en: 'Leads to the quietest table.', vi: 'Dẫn tới chiếc bàn yên tĩnh nhất.', ru: 'Ведёт к самому тихому столику.' } },
  { no: '09', img: 'assets/objects/obj-09.jpg', depth: 1.4,
    title: { en: 'The mixer', vi: 'Bàn mixer', ru: 'Диджейский пульт' },
    text:  { en: 'Morning DJ sets, right by the bar.', vi: 'DJ buổi sáng, ngay cạnh quầy.', ru: 'Утренние диджей-сеты прямо у бара.' } },
  { no: '10', img: 'assets/objects/obj-10.jpg', depth: 0.7,
    title: { en: 'Coffee bar', vi: 'Quầy cà phê', ru: 'Кофейная стойка' },
    text:  { en: 'Where the egg coffee is born.', vi: 'Nơi ly cà phê trứng ra đời.', ru: 'Здесь рождается яичный кофе.' } },
  { no: '11', img: 'assets/objects/obj-11.jpg', depth: 1.2,
    title: { en: 'Handmade chairs', vi: 'Ghế thủ công', ru: 'Стулья ручной работы' },
    text:  { en: 'Wood and iron, made to stay longer.', vi: 'Gỗ và sắt, để bạn ngồi lâu hơn.', ru: 'Дерево и металл, чтобы задержаться.' } },
  { no: '12', img: 'assets/objects/obj-12.jpg', depth: 0.9,
    title: { en: 'The postmark', vi: 'Con dấu bưu điện', ru: 'Почтовый штемпель' },
    text:  { en: 'Five waves. Our signature.', vi: 'Năm đường sóng. Chữ ký của chúng tôi.', ru: 'Пять волн. Наша подпись.' } }
];

window.TEM_VIDEOS = [
  { src: 'assets/video/review-egg.mp4', poster: 'assets/video/review-egg.jpg',
    title: { en: 'Egg coffee, first sip', vi: 'Ngụm cà phê trứng đầu tiên', ru: 'Первый глоток яичного кофе' } },
  { src: 'assets/video/pour-over.mp4', poster: 'assets/video/pour-over.jpg',
    title: { en: 'Geisha pour-over', vi: 'Geisha pha tay', ru: 'Гейша, пуровер' } },
  { src: 'assets/video/review-egg.mp4', poster: 'assets/video/review-egg.jpg',
    title: { en: 'Guests about TEM', vi: 'Khách nói về TEM', ru: 'Гости о TEM' } }
];
