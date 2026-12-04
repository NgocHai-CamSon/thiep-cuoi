/* =========================================================
   CẤU HÌNH THIỆP CƯỚI – CHỈ CẦN SỬA FILE NÀY
   (Toàn bộ thông tin dưới đây là DỮ LIỆU NHÁP)
   ========================================================= */
window.WEDDING = {
  // --- Cô dâu & chú rể ---
  groom: {
    name: "Đức Minh",
    fullName: "Nguyễn Đức Minh",
    photo: "groom.jpg",
    bio: "Kỹ sư phần mềm, mê cà phê sáng và những chuyến đi xa.",
    parents: { father: "Ông Nguyễn Văn An", mother: "Bà Trần Thị Bình", address: "Cầu Giấy, Hà Nội" }
  },
  bride: {
    name: "Ngọc Hà",
    fullName: "Lê Ngọc Hà",
    photo: "bride.jpg",
    bio: "Cô giáo tiểu học, thích nấu ăn và chụp ảnh.",
    parents: { father: "Ông Lê Văn Cường", mother: "Bà Phạm Thị Dung", address: "Nam Định" }
  },

  // Ngày cưới chính (dùng cho bìa thiệp & đếm ngược nếu link không có ?le=)
  mainDate: "2027-01-17T11:00:00+07:00",
  coverPhoto: "cover.jpg",
  quote: "Yêu nhau không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",
  quoteAuthor: "Antoine de Saint-Exupéry",

  // --- Các sự kiện. Khoá (vu-quy, thanh-hon, tiec-cuoi) dùng trong link: ?le=tiec-cuoi ---
  events: {
    "vu-quy": {
      title: "Lễ Vu Quy",
      side: "Nhà gái",
      datetime: "2027-01-16T09:00:00+07:00",
      lunar: "Nhằm ngày 09 tháng 12 năm Bính Ngọ",
      place: "Tư gia nhà gái",
      address: "Số 12 đường Trần Hưng Đạo, TP. Nam Định",
      mapQuery: "Trần Hưng Đạo, Nam Định"
    },
    "thanh-hon": {
      title: "Lễ Thành Hôn",
      side: "Nhà trai",
      datetime: "2027-01-17T08:30:00+07:00",
      lunar: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
      place: "Tư gia nhà trai",
      address: "Số 45 ngõ 68 Cầu Giấy, Hà Nội",
      mapQuery: "Cầu Giấy, Hà Nội"
    },
    "tiec-cuoi": {
      title: "Tiệc Cưới",
      side: "Nhà trai",
      datetime: "2027-01-17T11:00:00+07:00",
      lunar: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
      place: "Trung tâm Tiệc cưới Hoa Sen – Sảnh Lotus",
      address: "Số 1 Phạm Hùng, Nam Từ Liêm, Hà Nội",
      mapQuery: "Phạm Hùng, Nam Từ Liêm, Hà Nội"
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
    { label: "Mừng cưới chú rể", bank: "Vietcombank", bankCode: "VCB", account: "0000000000", owner: "NGUYEN DUC MINH", qrImage: "qr-groom.png", useVietQR: false },
    { label: "Mừng cưới cô dâu", bank: "Techcombank", bankCode: "TCB", account: "1111111111", owner: "LE NGOC HA",      qrImage: "qr-bride.png", useVietQR: false }
  ],

  // --- Nhạc nền (để trống "" nếu không dùng) ---
  music: "",   // ví dụ: "music/nhac-nen.mp3"

  // --- Xác nhận tham dự & sổ lưu bút ---
  // Dán URL Web App của Google Apps Script vào đây (xem HUONG-DAN.md). Để trống = chế độ demo.
  rsvpEndpoint: "",

  // Lời chúc mẫu hiển thị khi chưa kết nối Google Sheets
  sampleWishes: [
    { name: "Thu Trang", message: "Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui nhé!" },
    { name: "Anh Hoàng", message: "Chúc mừng hạnh phúc! Hẹn gặp ở tiệc cưới." }
  ],

  // Lời mời mặc định khi link không có ?to=
  defaultGuest: "Quý khách",
  thankYou: "Sự hiện diện của quý vị là niềm vinh hạnh cho gia đình chúng tôi."
};
