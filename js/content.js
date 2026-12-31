/* ==========================================================
   TEM — content you edit.
   To add a real art object: put the photo in assets/objects/
   and change `img` + the texts below. Order = order on site.
   depth: 0.4 (far, slow) … 1.6 (near, fast) — parallax strength.
   ========================================================== */
window.TEM_CONFIG = {
  address: '56 Định Cư, Nha Trang, Khánh Hòa',
  mapsUrl: 'https://maps.app.goo.gl/Gr3fR3Gr1zMphWoY9',
  mapsEmbed: 'https://maps.google.com/maps?q=TEM%20Art%20Cafe%2056%20%C4%90%E1%BB%8Bnh%20C%C6%B0%20Nha%20Trang&z=16&output=embed',
  grabUrl: 'https://grab.onelink.me/2695613898?af_dp=grab%3A%2F%2Fopen%3FscreenType%3DBOOKING',
  // confirmed by Grigorii 17 Dec 2026
  phone: '0814563786', phoneShow: '081 456 3786',
  zalo: 'https://zalo.me/0814563786',
  instagram: 'https://instagram.com/temcafe56',
  // Social links: an empty string hides the button. Paste the link to switch it on.
  socials: {
    instagram: 'https://instagram.com/temcafe56',
    facebook: 'https://www.facebook.com/VitaBeanCafe/',
    tiktok: 'https://www.tiktok.com/@temcafe2025',
    threads: 'https://www.threads.com/@temcafe.vn'
  },
  hours: '7:00 – 12:30'
};

window.TEM_OBJECTS = [
  { no: '01', img: 'assets/objects/stamp-globes.jpg', depth: 1.2,
    title: { en: "Stamp Globes", vi: "Những quả cầu tem" },
    text:  { en: "Globe-shaped lamps decorated by hand with tens of thousands of stamps from around the world.", vi: "Những chiếc đèn hình cầu\nđược dán thủ công bằng\nhàng vạn con tem từ khắp thế giới." } },
  { no: '02', img: 'assets/objects/machin-frame.jpg', depth: 0.7,
    title: { en: "The Queen in Colour", vi: "Nữ hoàng muôn màu" },
    text:  { en: "Hundreds of colourful stamps featuring the British Queen, arranged in an old wooden frame.", vi: "Hàng trăm con tem Nữ hoàng Anh\nnhiều màu sắc, xếp trong khung gỗ cũ." } },
  { no: '03', img: 'assets/objects/collector-shelf.jpg', depth: 1.4,
    title: { en: "The Collector’s Shelf", vi: "Kệ của nhà sưu tầm" },
    text:  { en: "Stamp albums, a bejewelled owl, an old clock and crystals that have stood the test of time.", vi: "Album tem,\nchú cú đính đá, chiếc đồng hồ cũ,\ntinh thể đá đã chứng kiến lịch sử." } },
  { no: '04', img: 'assets/objects/golden-vessel-3.jpg', depth: 0.9, full: true,
    title: { en: "The Antique Vessel", vi: "Chiếc bình cổ" },
    text:  { en: "Treasure #8, an artwork by artist Luu Tuyen, displayed in an olive-green alcove.", vi: "Tác phẩm “Báu vật #8” của họa sĩ Lưu Tuyền\ntrưng bày trong vòm màu xanh ô liu." } },
  { no: '05', img: 'assets/objects/globe-b.jpg', depth: 1.3,
    title: { en: "The Large Globe", vi: "Quả cầu lớn" },
    text:  { en: "Cartoons, landscapes, royalty and birds appear on stamps across a single globe.", vi: "Tem hoạt hình, phong cảnh, vua chúa và chim muông trên cùng một quả cầu." } },
  { no: '06', img: 'assets/objects/stamp-case-2.jpg', depth: 0.7,
    title: { en: "Stamp Table II", vi: "Chiếc bàn tem II" },
    text:  { en: "Birds, flowers and faraway capitals in an old window, behind glass.", vi: "Chim, hoa và những thủ đô xa xôi\ntrong ô cửa cũ sau lớp kính." } },
  { no: '07', img: 'assets/objects/globe-a.jpg', depth: 1.3,
    title: { en: "The Floating Globe", vi: "Quả cầu bay" },
    text:  { en: "Every stamp travelled with a letter before it arrived at TEM.", vi: "Mỗi con tem đã đi một chặng đường\ncùng một lá thư trước khi đến TEM." } },
  { no: '08', img: 'assets/objects/embroidery-2.jpg', depth: 1.1,
    title: { en: "Flowers in a Silk Frame", vi: "Hoa nở trong khung lụa" },
    text:  { en: "A Flowering Plant and an Elephant Skeleton, meticulously embroidered by hand on traditional Vietnamese silk.", vi: "Bức tranh Cây hoa và bộ xương con voi,\nthêu tay tỉ mỉ từng mũi chỉ,\ntrên lớp lụa Việt Nam truyền thống." } },
  { no: '09', img: 'assets/objects/resin-table.jpg', depth: 1.3,
    title: { en: "The Art Table", vi: "Chiếc bàn nghệ thuật" },
    text:  { en: "A tabletop made from an old window frame, a vintage teapot and a work of art.", vi: "Mặt bàn được làm từ khung cửa sổ cũ,\nấm trà xưa cũ và tác phẩm nghệ thuật." } },
  { no: '10', img: 'assets/objects/painting-stairs.jpg', depth: 0.7,
    title: { en: "Art by the Iron Staircase", vi: "Nghệ thuật bên cầu thang sắt" },
    text:  { en: "A corner of the room comes into view and comes to life with sound. Paintings, sculptures, a vintage sound system and records.", vi: "Một góc phòng vừa hiện lên, vừa cất tiếng: Tranh, tượng, dàn âm thanh cũ, đĩa nhạc." } },
  { no: '11', img: 'assets/objects/arch-painting.jpg', depth: 1.2, full: true,
    title: { en: "The Green Alcove", vi: "Vòm xanh lá" },
    text:  { en: "The painting Heritage #8 in the green alcove: a focal point, a quiet corner to find your way back to memories.", vi: "Bức tranh “Di sản #8” trong vòm xanh lá - một điểm nhấn,\nmột góc tĩnh lặng để tìm về ký ức." } },
  { no: '12', img: 'assets/objects/green-shutters.jpg', depth: 0.9,
    title: { en: "The Old Shutters", vi: "Cánh cửa chớp cũ" },
    text:  { en: "Faded turquoise shutters that keep the peeling layers time has painted.", vi: "Cửa chớp xanh ngọc phai màu, giữ nguyên\nnhững lớp bong tróc do thời gian đã vẽ." } },
  { no: '13', img: 'assets/objects/brick-window.jpg', depth: 1.4,
    title: { en: "A Bowl in the Window", vi: "Chiếc bát  trong ô cửa" },
    text:  { en: "A work by artist Luu Tuyen. A treasured antique bowl in a small turquoise window, nestled in an exposed brick wall.", vi: "Một tác phẩm của nghệ sĩ Lưu Tuyền.\nChiếc bát cổ quý giá trong ô cửa nhỏ xanh ngọc\nnằm gọn trên bức tường gạch trần." } },
  { no: '14', img: 'assets/objects/pink-qilin.jpg', depth: 1.0,
    title: { en: "The Fire Dragon", vi: "Chú rồng lửa" },
    text:  { en: "An impressive sculpture by a contemporary Vietnamese sculptor. A proud, one-of-a-kind dragon.", vi: "Một tác phẩm điêu khắc ấn tượng\ncủa nhà điêu khắc đương đại Việt Nam.\nChú rồng hiên ngang và duy nhất." } },
];

window.TEM_VIDEOS = [
  { src: 'assets/video/v-owl.mp4', poster: 'assets/video/v-owl.jpg', land: true,
    title: { en: "The Bejewelled Owl and Friend", vi: "Chú cú đính đá và một người bạn" } },
  { src: 'assets/video/v-film-1.mp4', poster: 'assets/video/v-film-1.jpg', land: true,
    title: { en: "Stamp-Covered Lantern", vi: "Đèn lồng phủ tem" } },
  { src: 'assets/video/v-puppets.mp4', poster: 'assets/video/v-puppets.jpg', land: true,
    title: { en: "Traditional Vietnamese Water Puppet", vi: "Con rối nước truyền thống Việt Nam" } },
  { src: 'assets/video/v-film-3.mp4', poster: 'assets/video/v-film-3.jpg', land: true,
    title: { en: "The Fire Dragon", vi: "Chú rồng lửa" } },
  { src: 'assets/video/v-film-4.mp4', poster: 'assets/video/v-film-4.jpg',
    title: { en: "The Iron Staircase and Paintings", vi: "Cầu thang sắt và tranh nghệ thuật" } },
  { src: 'assets/video/v-resin.mp4', poster: 'assets/video/v-resin.jpg', land: true,
    title: { en: "Resin and Stamps", vi: "Resin và tem" } },
  { src: 'assets/video/v-film-2.mp4', poster: 'assets/video/v-film-2.jpg', land: true,
    title: { en: "A Work by Luu Tuyen", vi: "Tác phẩm của Lưu Tuyền" } },
  { src: 'assets/video/v-film-6.mp4', poster: 'assets/video/v-film-6.jpg',
    title: { en: "A Refreshing Drink With Naturally Bright Colours", vi: "Ly nước mát và đầy màu sắc từ tự nhiên" } }
];

// Wall: drinks and corners of the café (photos from the owner)
window.TEM_WALL = ['assets/wall/w01.jpg','assets/life/l01.jpg','assets/wall/w02.jpg','assets/life/l05.jpg','assets/wall/w03.jpg','assets/life/l06.jpg','assets/wall/w04.jpg','assets/life/l09.jpg','assets/wall/w05.jpg','assets/life/l10.jpg','assets/wall/w06.jpg','assets/life/l11.jpg','assets/wall/w07.jpg','assets/life/l14.jpg','assets/wall/w08.jpg','assets/life/l17.jpg','assets/wall/w09.jpg','assets/life/l18.jpg','assets/wall/w10.jpg','assets/life/l23.jpg','assets/wall/w11.jpg','assets/life/l24.jpg','assets/wall/w12.jpg','assets/life/l02.jpg'];

// Renders social buttons into every [data-socials] element
window.TEM_renderSocials = function () {
  const S = (window.TEM_CONFIG || {}).socials || {};
  const ico = {
    instagram: '<i class="appi app--insta"><svg viewBox="0 0 24 24"><path fill="#fff" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></i>',
    facebook: '<i class="appi app--fb"><svg viewBox="0 0 24 24"><path fill="#fff" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg></i>',
    tiktok: '<i class="appi app--tiktok"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></i>'
    ,threads: '<i class="appi app--threads"><svg viewBox="0 0 24 24"><path fill="#fff" d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg></i>'
  };
  const names = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', threads: 'Threads' };
  document.querySelectorAll('[data-socials]').forEach(el => {
    el.innerHTML = Object.keys(names).filter(k => S[k]).map(k =>
      `<a class="social" href="${S[k]}" target="_blank" rel="noopener" aria-label="${names[k]}">${ico[k]}<span>${names[k]}</span></a>`).join('');
  });
};

// Drinks menu from the December review. Prices are in thousands of VND.
window.TEM_MENU = [
  { t: {"en": "Vietnamese coffee", "vi": "Cà phê Việt"}, items: [
    [{"en": "Black Coffee", "vi": "Cà phê đen"}, "25k"],
    [{"en": "Milk Coffee", "vi": "Cà phê sữa"}, "30k"],
    [{"en": "White Coffee", "vi": "Bạc xỉu"}, "35k"],
    [{"en": "Egg Coffee", "vi": "Cà phê trứng"}, "45k", "egg-coffee.html"]
  ] },
  { t: {"en": "Italian coffee", "vi": "Cà phê Ý"}, items: [
    [{"en": "Espresso / Americano", "vi": "Cà phê espresso / americano"}, "40k"],
    [{"en": "Lemon Americano", "vi": "Cà phê americano chanh"}, "45k"],
    [{"en": "Cappuccino / Latte", "vi": "Cà phê cappuccino / latte"}, "45k"],
    [{"en": "Caramel Latte Macchiato", "vi": "Cà phê latte macchiato vị caramel"}, "45k"],
    [{"en": "Oat Milk Latte", "vi": "Cà phê latte sữa yến mạch"}, "45k"],
    [{"en": "Frappuccino", "vi": "Cà phê đá xay"}, "45k"]
  ] },
  { t: {"en": "Cold brew", "vi": "Cà phê ủ lạnh"}, items: [
    [{"en": "Cold Brew Iced", "vi": "Cà phê ủ lạnh dùng với đá"}, "35k"],
    [{"en": "Cold Brew TEM Golden", "vi": "Cà phê ủ lạnh TEM Golden"}, "45k"],
    [{"en": "Cold Brew TEM Emerald", "vi": "Cà phê ủ lạnh TEM Emerald"}, "45k"]
  ] },
  { t: {"en": "Specialty coffee", "vi": "Cà phê đặc sản"}, note: {"en": "Seasonal beans from Ethiopia, Kenya, Colombia and Yunnan.", "vi": "Hạt theo mùa từ Ethiopia, Kenya, Colombia và Vân Nam."}, items: [
    [{"en": "Espresso, cappuccino, latte, Americano or pour-over", "vi": "Espresso, cappuccino, latte, americano hoặc pha thủ công"}, "68k", null, {price:"62k", until:"2027-01-01T00:00:00+07:00"}]
  ] },
  { t: {"en": "Hot tea", "vi": "Trà nóng"}, items: [
    [{"en": "Chamomile Honey Tea", "vi": "Trà hoa cúc mật ong"}, "35k"],
    [{"en": "Jasmine Honey Tea", "vi": "Trà hoa nhài mật ong"}, "35k"],
    [{"en": "Ginger Tea", "vi": "Trà gừng"}, "35k"]
  ] },
  { t: {"en": "Fruit sodas", "vi": "Soda trái cây"}, items: [
    [{"en": "Iced Lemon Soda", "vi": "Soda chanh đá"}, "30k"],
    [{"en": "Iced Pineapple Soda", "vi": "Soda dứa đá"}, "30k"],
    [{"en": "Iced Mint Soda", "vi": "Soda bạc hà đá"}, "30k"],
    [{"en": "Iced Passion Fruit Soda", "vi": "Soda chanh dây đá"}, "30k"],
    [{"en": "Iced Kiwi Soda", "vi": "Soda kiwi đá"}, "30k"]
  ] },
  { t: {"en": "Juices and coconut water", "vi": "Nước trái cây và nước dừa"}, image: 'assets/menu/orange-juice.webp', items: [
    [{"en": "Iced Lemon Juice", "vi": "Nước chanh đá"}, "25k"],
    [{"en": "Iced Pineapple Juice", "vi": "Nước ép dứa đá"}, "25k"],
    [{"en": "Iced Passion Fruit Juice", "vi": "Nước chanh dây đá"}, "25k"],
    [{"en": "Iced Orange Juice", "vi": "Nước cam đá"}, "25k"],
    [{"en": "Iced Guava Juice", "vi": "Nước ổi đá"}, "25k"],
    [{"en": "Coconut Water", "vi": "Nước dừa"}, "25k"]
  ] },
  { t: {"en": "Taro and matcha", "vi": "Khoai môn và matcha"}, image: 'assets/menu/iced-matcha.webp', items: [
    [{"en": "Coconut Taro", "vi": "Khoai môn cốt dừa"}, "45k"],
    [{"en": "Oat Milk Taro", "vi": "Khoai môn sữa yến mạch"}, "45k"],
    [{"en": "Strawberry Matcha", "vi": "Matcha dâu"}, "45k"],
    [{"en": "Blueberry Matcha", "vi": "Matcha việt quất"}, "45k"],
    [{"en": "Coconut Matcha", "vi": "Matcha dừa"}, "45k"]
  ] },
  { image: "assets/menu/matcha-latte.webp", t: {"en": "Cacao and matcha lattes", "vi": "Ca cao và matcha latte"}, items: [
    [{"en": "Cacao (iced or hot)", "vi": "Ca cao (đá hoặc nóng)"}, "40k"],
    [{"en": "Matcha Latte", "vi": "Matcha latte"}, "40k"],
    [{"en": "Oat Milk Matcha", "vi": "Matcha sữa yến mạch"}, "40k"]
  ] }
];
