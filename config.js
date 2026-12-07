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
    fullName: "Nguyễn Thị Cẩm Sơn",
    photo: "bride.jpg",
    bio: "Cô giáo – dịu dàng, yêu trẻ và luôn mang đến nụ cười.",
    parents: { father: "Ông Nguyễn Anh Tuấn", mother: "Bà Phạm Thị Thanh", address: "Lạc Phượng – Hải Phòng" }
  },

  // Ngày cưới chính (dùng cho bìa thiệp & đếm ngược nếu link không có ?le=)
  mainDate: "2027-01-02T11:00:00+07:00",
  dateText: "02 – 03.01.2027",   // ngày hiển thị ở bìa thiệp
  coverPhoto: "cover.jpg",
  quote: "Yêu nhau không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",
  quoteAuthor: "Antoine de Saint-Exupéry",

  // --- Các sự kiện. Khoá (vu-quy, thanh-hon, tiec-cuoi) dùng trong link: ?le=tiec-cuoi ---
  events: {
    "nha-gai": {
      title: "Tiệc Cưới Nhà Gái",
      side: "Nhà gái",
      datetime: "2027-01-02T11:00:00+07:00",
      lunar: "Nhằm ngày 25 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà gái",
      address: "Xóm Cửa Hàng, Thôn An Vĩnh, Xã Lạc Phượng, Thành phố Hải Phòng",
      mapQuery: "Thôn An Vĩnh, Lạc Phượng, Hải Phòng"
    },
    "nha-trai": {
      title: "Tiệc Cưới Nhà Trai",
      side: "Nhà trai",
      datetime: "2027-01-03T11:00:00+07:00",
      lunar: "Nhằm ngày 26 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà trai",
      address: "Xóm 2, Thôn Lê Lợi, Xã Tiền Hải, Tỉnh Hưng Yên",
      mapQuery: "Thôn Lê Lợi, Tiền Hải, Hưng Yên"
    }
  },
  dressCode: "Gợi ý trang phục (dresscode): tông màu be, kem, hồng pastel",

  // --- Chuyện tình ---
  story: [
    { time: "Mùa đông 2025", title: "Nhân duyên se lại",
      text: "Có những mối nhân duyên được se lại bằng sự tin cậy và yêu thương từ chính người nhà. Câu chuyện của chúng mình bắt đầu từ lời mai mối của anh trai – cũng là người đồng nghiệp thân thiết của anh. Từ những dòng tin nhắn làm quen ngại ngùng, những buổi gặp gỡ đầu tiên, chúng mình dần nhận ra sự đồng điệu và chính thức ngỏ lời yêu vào một ngày đông năm 2025.",
      photo: "https://lh3.googleusercontent.com/d/1ncHxJgq1IUWZs9eK8cOkYFjqyrZW5ypb=w1200", fallback: "story1.jpg" },
    { time: "Hà Nội – Bắc Giang", title: "Những bước chân bên nhau",
      text: "Tình yêu của hai đứa lớn lên qua những bước chân trên khắp nẻo đường. Đó là những buổi hẹn hò đầu tiên đầy thơ mộng giữa thủ đô Hà Nội vào những ngày trời đẹp nhất – nơi lưu giữ biết bao kỷ niệm khó quên của thanh xuân và những năm tháng vợ miệt mài học tập. Rồi cũng có những cuộc hẹn vội vã mà ngọt ngào ở Bắc Giang – nơi chồng gắn bó với công việc và những ngày công tác. Khoảng cách và bận rộn chẳng làm phai nhạt, mà chỉ khiến mỗi lần gặp lại thêm trân quý.",
      photo: "https://lh3.googleusercontent.com/d/1223B-DOmnkPdZLVwp4Ka0WWtNlkt6ajV=w1200", fallback: "story2.jpg" },
    { time: "Mùa thu 2026", title: "Lời cầu hôn",
      text: "Mùa thu năm 2026 ghé qua, mang theo gió heo may dịu nhẹ và một lời cầu hôn chứa đựng cả sự chân thành, mở ra một trang mới cho cả hai.",
      photo: "https://lh3.googleusercontent.com/d/1xnFJz1FgrGCwyRaWn0p4IYJLrMN8C_3A=w1200", fallback: "story3.jpg" },
    { time: "02 – 03.01.2027", title: "Về chung một nhà",
      text: "Và hôm nay, ngày 02 - 03 tháng 01 năm 2027, chúng mình chính thức về chung một nhà. Cảm ơn vì đã tìm thấy nhau, cùng đi qua những ngày nắng đẹp và sẵn sàng nắm tay nhau bước vào hành trình dài rộng phía trước.",
      photo: "https://lh3.googleusercontent.com/d/1Z7SlMRbDGshw4t4y-jUcNF20wrmZ0IK9=w1200", fallback: "story4.jpg" }
  ],

  // --- Album ảnh ---
  album: ["album1.jpg","album2.jpg","album3.jpg","album4.jpg","album5.jpg","album6.jpg","album7.jpg","album8.jpg","album9.jpg"],

  // --- Mừng cưới ---
  // useVietQR = true: tự sinh mã QR từ số tài khoản (dịch vụ img.vietqr.io). false: dùng ảnh qrImage.
  gift: [
    { label: "Mừng cưới chú rể", bank: "MB Bank", bankCode: "MB", account: "199820061998", owner: "LE NGOC HAI", qrImage: "qr-groom.png", useVietQR: true },
    { label: "Mừng cưới cô dâu", bank: "BIDV", bankCode: "BIDV", account: "2120772136", owner: "NGUYEN THI CAM SON", qrImage: "qr-bride.png", useVietQR: true }
  ],

  // --- Nhạc nền (để trống "" nếu không dùng) ---
  music: "",   // file mp3 riêng (để trống khi dùng YouTube bên dưới)
  // Nhạc nền từ YouTube. start/end = giây bắt đầu/kết thúc đoạn điệp khúc (lặp lại liên tục)
  youtube: { id: "JgTZvDbaTtg", start: 0, end: 0 },   // "một đời" – 14 Casper & Bon Nghiêm (feat. buitruonglinh)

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
