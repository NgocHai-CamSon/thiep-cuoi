# Hướng dẫn cài đặt thiệp cưới online

Thiệp gồm các file sau:

| File / thư mục | Dùng để |
|---|---|
| `config.js` | **Chỗ duy nhất bạn cần sửa:** tên, ngày giờ, địa điểm, chuyện tình, số tài khoản… |
| `images/` | Ảnh bìa, cô dâu, chú rể, chuyện tình, album, mã QR (hiện là ảnh mẫu) |
| `music/` | Nhạc nền (tuỳ chọn) |
| `index.html`, `style.css`, `app.js` | Giao diện và xử lý của thiệp (không cần sửa) |
| `tao-link.html` | Công cụ tạo link mời theo tên từng khách |
| `google-apps-script.gs` | Code lưu form xác nhận tham dự vào Google Sheets |

---

## 1. Thay thông tin trong `config.js`

Mở `config.js` bằng Notepad, VS Code hoặc ngay trên GitHub, rồi sửa các phần sau:

- `groom` / `bride`: tên, tên đầy đủ, mô tả ngắn, bố mẹ, địa chỉ.
- `mainDate`: ngày giờ cưới chính, theo định dạng `"2027-01-17T11:00:00+07:00"`.
- `events`: các lễ (Vu quy, Thành hôn, Tiệc cưới) gồm giờ, ngày âm lịch, địa điểm và `mapQuery` (cụm từ dùng để tìm trên Google Maps). Nếu không dùng lễ nào, xoá cả khối đó.
- `story`: các mốc chuyện tình.
- `gift`: ngân hàng, số tài khoản, chủ tài khoản.
  - Cách 1: chụp mã QR từ app ngân hàng, lưu thành `images/qr-groom.png` và `images/qr-bride.png`.
  - Cách 2: đặt `useVietQR: true` và điền `bankCode` (VCB, TCB, MB, ACB, BIDV, VPB, TPB…) để mã QR tự sinh từ số tài khoản.
- `music`: ví dụ `"music/nhac-nen.mp3"`. Để `""` nếu không dùng nhạc.

> Chuỗi văn bản phải nằm trong dấu `"…"`. Nếu nội dung có dấu `"`, hãy đổi thành `“ ”`.

Trong `index.html`, sửa thêm 2 dòng `og:title` / `og:description` ở đầu file. Đây là tiêu đề hiện ra khi gửi link qua Zalo hoặc Messenger.

## 2. Thay ảnh

Chép ảnh thật vào thư mục `images/` và **đặt đúng tên file cũ** (`cover.jpg`, `groom.jpg`, `album1.jpg`…). Nếu đặt tên khác thì sửa đường dẫn trong `config.js`.

- Nên nén ảnh trước khi đưa lên (tinypng.com hoặc squoosh.app), mỗi ảnh khoảng 200–500 KB và rộng 1200–1600 px, để thiệp mở nhanh trên điện thoại.
- Album dùng bao nhiêu ảnh cũng được, chỉ cần thêm hoặc bớt dòng trong mảng `album`.

## 3. Đưa thiệp lên mạng bằng GitHub Pages (miễn phí)

1. Đăng ký tài khoản tại https://github.com. Tên tài khoản sẽ nằm trong link, ví dụ `minhha`.
2. Bấm **+ → New repository**, đặt tên ví dụ `thiep-cuoi`, chọn **Public**, rồi bấm **Create repository**.
3. Bấm **uploading an existing file**, kéo **toàn bộ nội dung** đã giải nén vào (cả các thư mục `images`, `music`), rồi bấm **Commit changes**.
4. Vào **Settings → Pages**. Ở mục *Source* chọn **Deploy from a branch**, Branch chọn **main** và **/ (root)**, rồi bấm **Save**.
5. Đợi 1–3 phút, tải lại trang Settings → Pages. Bạn sẽ thấy link dạng
   `https://minhha.github.io/thiep-cuoi/`

Để sửa nội dung sau này: mở file trên GitHub, bấm biểu tượng ✏️, sửa xong bấm **Commit changes**. Khoảng 1 phút sau link sẽ tự cập nhật.

> Repo Public thì ai có link cũng xem được nội dung, kể cả số tài khoản. Đừng để thông tin nhạy cảm khác trong repo.

## 4. Lưu xác nhận tham dự & lời chúc vào Google Sheets

Khi chưa làm bước này, form vẫn chạy ở **chế độ demo** và không lưu dữ liệu.

1. Tạo một Google Sheet mới, đặt tên ví dụ "Khách mời đám cưới".
2. Vào menu **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xoá code mặc định, dán toàn bộ nội dung file `google-apps-script.gs`, rồi bấm 💾 Lưu.
4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Bấm ⚙️ và chọn **Ứng dụng web (Web app)**.
   - *Thực thi dưới dạng (Execute as)*: **Tôi (Me)**.
   - *Người có quyền truy cập (Who has access)*: **Bất kỳ ai (Anyone)**.
   - Bấm **Triển khai**, sau đó **Cấp quyền**. Nếu Google cảnh báo, chọn *Nâng cao → Đi tới… (không an toàn)*. Đây là script của chính bạn nên không sao.
5. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`) và dán vào `config.js`:
   ```js
   rsvpEndpoint: "https://script.google.com/macros/s/XXXX/exec",
   ```
6. Commit lên GitHub, mở thiệp và gửi thử một xác nhận. Sheet sẽ tự tạo tab **RSVP** chứa dữ liệu. Sổ lưu bút trên thiệp đọc lời chúc từ chính sheet này.

> Nếu sửa code Apps Script, vào **Deploy → Manage deployments → ✏️ → Version: New version** để cập nhật. URL vẫn giữ nguyên.

## 5. Tạo link mời theo tên khách

Link có dạng:

```
https://minhha.github.io/thiep-cuoi/?le=tiec-cuoi&to=Anh%20Nam%20và%20gia%20đình
```

- `to=`: tên khách, hiện ở bìa thiệp ("Trân trọng kính mời …") và điền sẵn vào form xác nhận.
- `le=`: chỉ hiện một sự kiện: `vu-quy`, `thanh-hon` hoặc `tiec-cuoi` (đúng tên khoá trong `config.js`). Bỏ tham số này thì thiệp hiện tất cả sự kiện.
- `#gift` (hoặc `#rsvp`, `#events`…) ở cuối link: mở thiệp là nhảy thẳng tới mục đó.

**Cách nhanh nhất:** mở `https://minhha.github.io/thiep-cuoi/tao-link.html`, dán danh sách tên (mỗi dòng một khách), chọn sự kiện, bấm **Tạo link**, rồi **Sao chép tất cả** để dán vào Excel và gửi từng người.

## 6. Kiểm tra trước khi gửi

- [ ] Mở link trên điện thoại (cả iPhone và Android): ảnh, chữ và bản đồ hiện đúng.
- [ ] Bấm **Chỉ đường** để chắc chắn ra đúng địa điểm.
- [ ] Quét thử mã QR mừng cưới bằng app ngân hàng: đúng tên chủ tài khoản.
- [ ] Gửi thử một xác nhận và kiểm tra Google Sheet có dòng mới.
- [ ] Gửi link cho chính mình qua Zalo để xem ảnh và tiêu đề xem trước.

## (Tuỳ chọn) Dùng tên miền riêng

Mua tên miền (ví dụ `minhha.vn`), vào **Settings → Pages → Custom domain** để điền tên miền, rồi trỏ DNS theo hướng dẫn của GitHub.
