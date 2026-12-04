/* =========================================================
   CẤU HÌNH THIỆP CƯỚI – CHỈ CẦN SỬA FILE NÀY
   (Toàn bộ thông tin dưới đây là DỮ LIỆU NHÁP)
   ========================================================= */
window.WEDDING = {
  // --- Cô dâu & chú rể ---
  groom: {
    name: "Ngọc Hải",
    fullName: "Lê Ngọc Hải",
    photo: "groom.jpg",
    bio: "Chú bộ đội – vững vàng, chu đáo và luôn là chỗ dựa bình yên.",
    parents: { father: "Ông Lê Duy Thi", mother: "Bà Phạm Thị Luyến", address: "Tiền Hải – Hưng Yên" }
  },
  bride: {
    name: "Cẩm Sơn",
    fullName: "Cẩm Sơn",
    photo: "bride.jpg",
    bio: "Cô giáo – dịu dàng, yêu trẻ và luôn mang đến nụ cười.",
    parents: { father: "Ông Lê Văn Cường", mother: "Bà Phạm Thị Dung", address: "Tiền Hải – Hưng Yên" }
  },

  // Ngày cưới chính (dùng cho bìa thiệp & đếm ngược nếu link không có ?le=)
  mainDate: "2027-01-01T11:00:00+07:00",
  coverPhoto: "cover.jpg",
  quote: "Yêu nhau không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",
  quoteAuthor: "Antoine de Saint-Exupéry",

  // --- Các sự kiện. Khoá (vu-quy, thanh-hon, tiec-cuoi) dùng trong link: ?le=tiec-cuoi ---
  events: {
    "nha-gai": {
      title: "Tiệc Cưới Nhà Gái",
      side: "Nhà gái",
      datetime: "2027-01-01T11:00:00+07:00",
      lunar: "Nhằm ngày 24 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà gái",
      address: "Xóm 2, thôn Lê Lợi, xã Tiền Hải, tỉnh Hưng Yên",
      mapQuery: "Thôn Lê Lợi, Tiền Hải, Hưng Yên"
    },
    "nha-trai": {
      title: "Tiệc Cưới Nhà Trai",
      side: "Nhà trai",
      datetime: "2027-01-01T11:00:00+07:00",
      lunar: "Nhằm ngày 24 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà trai",
      address: "Xóm 2, thôn Lê Lợi, xã Tiền Hải, tỉnh Hưng Yên",
      mapQuery: "Thôn Lê Lợi, Tiền Hải, Hưng Yên"
    }
  },
  dressCode: "Gợi ý trang phục: tông trắng – hồng pastel",

  // --- Chuyện tình ---
  story: [
    { time: "Mùa xuân 2021", title: "Lần đầu gặp gỡ", text: "Gặp nhau trong một buổi workshop nhiếp ảnh ở Hồ Gươm.", photo: "story1.jpg" },
    { time: "Mùa hè 2021",  title: "Hẹn hò",          text: "Buổi hẹn đầu tiên là ly cà phê trứng và một cơn mưa bất chợt.", photo: "story2.jpg" },
    { time: "2022 – 2026",  title: "Những chuyến đi", text: "Đà Lạt, Hội An, Sa Pa… và rất nhiều kỷ niệm đáng nhớ.", photo: "story3.jpg" },
    { time: "Mùa thu 2026", title: "Lời cầu hôn",     text: "Một chiếc nhẫn nhỏ và câu trả lời “Em đồng ý”.", photo: "story4.jpg" }
  ],

  // --- Album ảnh ---
  album: ["album1.jpg","album2.jpg","album3.jpg","album4.jpg","album5.jpg","album6.jpg","album7.jpg","album8.jpg","album9.jpg"],

  // --- Mừng cưới ---
  // useVietQR = true: tự sinh mã QR từ số tài khoản (dịch vụ img.vietqr.io). false: dùng ảnh qrImage.
  gift: [
    { label: "Mừng cưới chú rể", bank: "Vietcombank", bankCode: "VCB", account: "0000000000", owner: "LE NGOC HAI", qrImage: "qr-groom.png", useVietQR: false },
    { label: "Mừng cưới cô dâu", bank: "Techcombank", bankCode: "TCB", account: "1111111111", owner: "CAM SON",      qrImage: "qr-bride.png", useVietQR: false }
  ],

  // --- Nhạc nền (để trống "" nếu không dùng) ---
  music: "",   // file mp3 riêng (để trống khi dùng YouTube bên dưới)
  // Nhạc nền từ YouTube: Canon In Love – Ariel Tsai. start/end = giây bắt đầu/kết thúc đoạn điệp khúc (lặp lại liên tục)
  youtube: { id: "dQxKgELNZ7w", start: 60, end: 0 },

  // --- Xác nhận tham dự & sổ lưu bút ---
  // Dán URL Web App của Google Apps Script vào đây (xem HUONG-DAN.md). Để trống = chế độ demo.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbzY7EPFoSlGYZWKgqJCIVxTS3ATCNRcFWy1VPKtB5C8x6oMyT1t6cZiB0uHIKsHtd31/exec",

  // Lời chúc mẫu hiển thị khi chưa kết nối Google Sheets
  sampleWishes: [
    { name: "Thu Trang", message: "Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui nhé!" },
    { name: "Anh Hoàng", message: "Chúc mừng hạnh phúc! Hẹn gặp ở tiệc cưới." }
  ],

  // Lời mời mặc định khi link không có ?to=
  defaultGuest: "Quý khách",
  thankYou: "Sự hiện diện của quý vị là niềm vinh hạnh cho gia đình chúng tôi."
};
