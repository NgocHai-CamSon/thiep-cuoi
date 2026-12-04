(function () {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const guest = (params.get("to") || "").trim() || W.defaultGuest;
  const eventKey = params.get("le");
  const currentEvent = W.events[eventKey] || null;

  const pad = (n) => String(n).padStart(2, "0");
  const DAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const fmtDate = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
  const fmtTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2200); };

  const names = `${W.groom.name} & ${W.bride.name}`;
  const mainDate = new Date(currentEvent ? currentEvent.datetime : W.mainDate);
  document.title = `Thiệp cưới ${names}`;

  // ---- Bìa & thông tin chung ----
  $("env-names").textContent = names;
  $("env-date").textContent = fmtDate(mainDate);
  $("env-guest").textContent = guest;
  $("hero-names").textContent = names;
  $("hero-date").textContent = fmtDate(mainDate);
  document.querySelector(".hero").style.backgroundImage = `url('${W.coverPhoto}')`;
  $("quote").textContent = `“${W.quote}”`;
  $("quote-author").textContent = W.quoteAuthor ? `— ${W.quoteAuthor}` : "";
  const parents = (p) => `${p.father}\n${p.mother}\n${p.address}`;
  $("groom-parents").innerText = parents(W.groom.parents);
  $("bride-parents").innerText = parents(W.bride.parents);
  $("ann-groom").textContent = W.groom.fullName;
  $("ann-bride").textContent = W.bride.fullName;
  $("guest-inline").textContent = guest;
  // Link mời theo nhóm (vd: "Các Thủ trưởng…") nên KHÔNG điền sẵn tên – khách tự nhập tên mình.
  if (currentEvent) { const sel = document.querySelector('select[name="side"]'); if (sel) sel.value = currentEvent.side; }
  $("f-event").value = eventKey || "";
  ["groom", "bride"].forEach((k) => {
    $(`${k}-photo`).src = W[k].photo;
    $(`${k}-name`).textContent = W[k].fullName;
    $(`${k}-bio`).textContent = W[k].bio;
  });
  $("thank-text").textContent = W.thankYou;
  $("sign").textContent = names;
  $("dress").textContent = W.dressCode || "";

  // ---- Mở thiệp ----
  const envelope = $("envelope");
  const openCard = () => { envelope.classList.add("hide"); setTimeout(() => envelope.remove(), 900); playMusic(); };
  $("open-btn").addEventListener("click", openCard);
  if (location.hash) envelope.remove(); // link có #gift, #rsvp… thì vào thẳng mục đó

  // ---- Nhạc ----
  const audio = $("bgm"), mbtn = $("music-btn");
  function playMusic() {
    if (!W.music) return;
    audio.play().then(() => mbtn.classList.add("playing")).catch(() => {});
  }
  if (W.music) {
    audio.preload = "auto"; audio.src = W.music; mbtn.hidden = false;
    audio.addEventListener("error", () => { mbtn.hidden = true; }); // chưa có file nhạc thì ẩn nút
    mbtn.addEventListener("click", () => {
      if (audio.paused) playMusic(); else { audio.pause(); mbtn.classList.remove("playing"); }
    });
  }

  // ---- Đếm ngược ----
  $("cd-label").textContent = `${currentEvent ? currentEvent.title : "Ngày cưới"} – ${fmtTime(mainDate)} ${DAYS[mainDate.getDay()]}, ${fmtDate(mainDate)}`;
  const tick = () => {
    let s = Math.max(0, Math.floor((mainDate - Date.now()) / 1000));
    $("cd-d").textContent = pad(Math.floor(s / 86400)); s %= 86400;
    $("cd-h").textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $("cd-m").textContent = pad(Math.floor(s / 60));
    $("cd-s").textContent = pad(s % 60);
  };
  tick(); setInterval(tick, 1000);

  // ---- Chuyện tình ----
  W.story.forEach((s) => {
    const item = el("div", "tl-item");
    const ph = el("div", "tl-photo"); const img = el("img"); img.src = s.photo; img.alt = s.title; img.loading = "lazy"; ph.append(img);
    const tx = el("div", "tl-text");
    tx.append(el("p", "tl-time", s.time), el("h4", null, s.title), el("p", null, s.text));
    item.append(ph, tx); $("timeline").append(item);
  });

  // ---- Sự kiện ----
  const toGCal = (ev) => {
    const d = new Date(ev.datetime), e = new Date(d.getTime() + 3 * 3600e3);
    const f = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title + " " + names)}&dates=${f(d)}/${f(e)}&location=${encodeURIComponent(ev.place + ", " + ev.address)}`;
  };
  const keys = currentEvent ? [eventKey] : Object.keys(W.events); // có ?le= thì chỉ hiện sự kiện đó
  keys.forEach((k) => {
    const ev = W.events[k], d = new Date(ev.datetime);
    const card = el("div", "card event" + (currentEvent ? " highlight" : ""));
    if (currentEvent) card.append(el("span", "badge", "Bạn được mời"));
    card.append(el("p", "side", ev.side), el("h3", null, ev.title), el("p", "time", fmtTime(d)),
      el("p", "date", `${DAYS[d.getDay()]}, ${fmtDate(d)}`), el("p", "lunar", ev.lunar || ""),
      el("p", "place", ev.place), el("p", null, ev.address));
    const map = el("iframe"); map.loading = "lazy";
    map.src = `https://maps.google.com/maps?q=${encodeURIComponent(ev.mapQuery || ev.address)}&z=15&output=embed`;
    card.append(map);
    const act = el("div", "actions");
    const a1 = el("a", "btn-o", "Chỉ đường"); a1.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapQuery || ev.address)}`; a1.target = "_blank";
    const a2 = el("a", "btn-o", "Lưu vào lịch"); a2.href = toGCal(ev); a2.target = "_blank";
    act.append(a1, a2); card.append(act);
    $("event-list").append(card);
  });

  // ---- Album + lightbox ----
  const lb = $("lightbox");
  W.album.forEach((src) => {
    const img = el("img"); img.src = src; img.loading = "lazy"; img.alt = "Ảnh cưới";
    img.addEventListener("click", () => { lb.querySelector("img").src = src; lb.hidden = false; });
    $("gallery").append(img);
  });
  lb.addEventListener("click", () => (lb.hidden = true));

  // ---- Mừng cưới ----
  W.gift.forEach((g) => {
    const card = el("div", "card gift");
    const qr = el("img", "qr"); qr.alt = "Mã QR " + g.bank;
    qr.src = g.useVietQR
      ? `https://img.vietqr.io/image/${g.bankCode}-${g.account}-compact2.png?accountName=${encodeURIComponent(g.owner)}&addInfo=${encodeURIComponent("Mung cuoi " + names)}`
      : g.qrImage;
    const acc = el("p", "acc", g.account);
    card.append(el("h3", null, g.label), qr, el("p", null, g.bank), acc, el("p", null, g.owner));
    const act = el("div", "actions");
    const b1 = el("button", "btn-o", "Hiện mã QR");
    b1.onclick = () => { card.classList.toggle("show"); b1.textContent = card.classList.contains("show") ? "Ẩn mã QR" : "Hiện mã QR"; };
    const b2 = el("button", "btn-o", "Sao chép STK");
    b2.onclick = () => navigator.clipboard.writeText(g.account).then(() => toast("Đã sao chép số tài khoản"), () => toast(g.account));
    act.append(b1, b2); card.append(act);
    $("gifts").append(card);
  });

  // ---- Sổ lưu bút ----
  const renderWishes = (list) => {
    const box = $("wishes"); box.innerHTML = "";
    if (!list.length) { box.append(el("p", "sub", "Hãy là người đầu tiên gửi lời chúc!")); return; }
    list.forEach((w) => {
      const d = el("div", "wish"); d.append(el("b", null, w.name), el("p", null, w.message)); box.append(d);
    });
  };
  const loadWishes = () => {
    if (!W.rsvpEndpoint) return renderWishes(W.sampleWishes || []);
    fetch(W.rsvpEndpoint + "?action=wishes").then((r) => r.json())
      .then((data) => renderWishes((data || []).filter((w) => w.message)))
      .catch(() => renderWishes(W.sampleWishes || []));
  };
  loadWishes();

  // ---- Xác nhận tham dự ----
  $("rsvp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target, msg = $("form-msg"), btn = $("rsvp-btn");
    const data = new URLSearchParams(new FormData(form));
    data.append("invitedAs", guest);
    if (!W.rsvpEndpoint) {
      msg.className = "form-msg ok";
      msg.textContent = "(Chế độ demo) Cảm ơn bạn! Khi kết nối Google Sheets, dữ liệu sẽ được lưu lại.";
      const m = data.get("message"); if (m) { const list = [{ name: data.get("name"), message: m }, ...(W.sampleWishes || [])]; W.sampleWishes = list; renderWishes(list); }
      form.reset(); return;
    }
    btn.disabled = true; msg.className = "form-msg"; msg.textContent = "Đang gửi…";
    fetch(W.rsvpEndpoint, { method: "POST", mode: "no-cors", body: data })
      .then(() => { msg.className = "form-msg ok"; msg.textContent = "Cảm ơn bạn đã xác nhận! ❤"; form.reset(); setTimeout(loadWishes, 1500); })
      .catch(() => { msg.className = "form-msg err"; msg.textContent = "Gửi chưa được, bạn thử lại giúp mình nhé."; })
      .finally(() => (btn.disabled = false));
  });


  // ---- Cánh sen rơi nhẹ ----
  (function petals() {
    const svg = (c1, c2) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 60'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><path d='M20 0C35 17 38 41 20 60 2 41 5 17 20 0z' fill='url(%23g)'/><path d='M20 8v46' stroke='${c2}' stroke-width='.8' opacity='.45'/></svg>`;
    const colors = [["#fff6f8", "#f2a7b8"], ["#fde4ea", "#e88aa1"], ["#ffffff", "#f6c1cd"]];
    const box = document.createElement("div"); box.className = "petals"; box.setAttribute("aria-hidden", "true");
    const n = window.innerWidth < 600 ? 12 : 20;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div"); p.className = "petal";
      const [c1, c2] = colors[i % colors.length];
      const petal = document.createElement("i");
      petal.style.backgroundImage = `url("data:image/svg+xml,${svg(c1, c2).replace(/#/g, "%23")}")`;
      p.style.left = Math.random() * 100 + "vw";
      p.style.setProperty("--s", 10 + Math.random() * 12 + "px");
      p.style.setProperty("--d", 11 + Math.random() * 9 + "s");
      p.style.setProperty("--delay", -Math.random() * 20 + "s");
      p.style.setProperty("--x", (Math.random() * 160 - 80) + "px");
      p.style.setProperty("--r", (Math.random() * 540 - 270) + "deg");
      p.appendChild(petal);
      box.appendChild(p);
    }
    document.body.appendChild(box);
  })();

  // ---- Hiệu ứng hiện dần khi cuộn ----
  const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((s) => io.observe(s));
})();
