/**
 * Google Apps Script – lưu Xác nhận tham dự & Lời chúc vào Google Sheets
 * Cách dùng: xem mục 4 trong HUONG-DAN.md
 */
const SHEET_NAME = 'RSVP';
const SPREADSHEET_ID = '16WveLaimVA32E07hCaF9-jdeTCumVciE7BMZ0ciilDM'; // file "Khách mời đám cưới"

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Thời gian', 'Họ tên', 'Tham dự', 'Số người', 'Khách của', 'Lời chúc', 'Sự kiện', 'Link mời']);
  }
  return sh;
}

// Nhận dữ liệu form gửi lên
function doPost(e) {
  const p = e.parameter;
  const clean = (v, n) => String(v || '').replace(/^[=+\-@]/, "'").slice(0, n); // chặn công thức
  getSheet_().appendRow([
    new Date(), clean(p.name, 80), clean(p.attend, 10), Number(p.guests) || 1, clean(p.side, 20),
    clean(p.message, 500), clean(p.event, 30), clean(p.invitedAs, 120)
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

// Trả về danh sách lời chúc cho Sổ lưu bút (mới nhất lên đầu)
function doGet(e) {
  const rows = getSheet_().getDataRange().getValues().slice(1);
  const wishes = rows.filter(r => r[5]).reverse().slice(0, 100).map(r => ({ name: r[1], message: r[5] }));
  return ContentService.createTextOutput(JSON.stringify(wishes)).setMimeType(ContentService.MimeType.JSON);
}
