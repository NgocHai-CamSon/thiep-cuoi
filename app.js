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
  document.title = `${names} — Lời mời ngày chung đôi`;

  // ---- Bìa & thông tin chung ----
  const initial = (n) => n.trim().split(/\s+/).pop().charAt(0).toUpperCase();
  $("monogram").innerHTML = `<span>${initial(W.groom.name)}</span><em>&amp;</em><span>${initial(W.bride.name)}</span>`;
  $("env-groom").textContent = W.groom.name;
  $("env-bride").textContent = W.bride.name;
  $("env-bg").style.backgroundImage = `url('${W.coverPhoto}')`;
  $("env-date").textContent = W.dateText && !currentEvent ? W.dateText : fmtDate(mainDate).replace(/\./g, " · ");
  $("env-guest").textContent = guest;
  $("hero-names").textContent = names;
  $("hero-date").textContent = W.dateText && !currentEvent ? W.dateText : fmtDate(mainDate);
  // ---- Slider ảnh đầu trang: tự chạy phải -> trái, có chấm phân trang ----
  (function slider() {
    const photos = [W.coverPhoto, ...W.album.filter((x) => x !== W.coverPhoto)];
    const track = $("slider-track"), dotsBox = $("slider-dots"), n = photos.length;
    const per = () => (innerWidth >= 1000 ? 3 : innerWidth >= 640 ? 2 : 1);
    [...photos, ...photos.slice(0, 3)].forEach((src, i) => {
      const s = el("div", "slide"); const im = el("img"); im.src = src; im.alt = ""; if (i > 1) im.loading = "lazy"; s.append(im); track.append(s);
    });
    const dots = photos.map((_, i) => {
      const d = el("button", "dot"); d.type = "button"; d.setAttribute("aria-label", "Ảnh " + (i + 1));
      d.addEventListener("click", () => { go(i); pause(); }); dotsBox.append(d); return d;
    });
    let idx = 0, timer = null, resume = null;
    const place = (anim) => {
      track.style.transition = anim ? "transform .9s cubic-bezier(.45,.05,.25,1)" : "none";
      track.style.transform = `translateX(${-idx * (100 / per())}%)`;
      dots.forEach((d, i) => d.classList.toggle("on", i === idx % n));
    };
    const go = (i) => { idx = i; place(true); };
    track.addEventListener("transitionend", () => { if (idx >= n) { idx -= n; place(false); } });
    const next = () => go(idx + 1);
    const start = () => { clearInterval(timer); timer = setInterval(next, 3500); };
    const pause = () => { clearInterval(timer); clearTimeout(resume); resume = setTimeout(start, 3000); }; // người dùng chọn ảnh -> chờ 3s rồi tự chạy tiếp
    // vuốt trên điện thoại
    let x0 = null;
    $("slider").addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    $("slider").addEventListener("touchend", (e) => {
      if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(dx < 0 ? idx + 1 : (idx - 1 + n) % n); pause(); }
    });
    addEventListener("resize", () => place(false));
    place(false); start();
  })();
  $("quote").textContent = `“${W.quote}”`;
  $("quote-author").textContent = W.quoteAuthor ? `— ${W.quoteAuthor}` : "";
  const parents = (p) => `${p.father}\n${p.mother}\n${p.address}`;
  $("groom-parents").innerText = parents(W.groom.parents);
  $("bride-parents").innerText = parents(W.bride.parents);
  $("ann-groom").textContent = W.groom.name;
  $("ann-bride").textContent = W.bride.name;
  $("guest-inline").textContent = guest;
  // Link mời theo nhóm (vd: "Các Thủ trưởng…") nên KHÔNG điền sẵn tên – khách tự nhập tên mình.
  if (currentEvent) { const sel = document.querySelector('select[name="side"]'); if (sel) sel.value = currentEvent.side; }
  $("f-event").value = eventKey || "";
  ["groom", "bride"].forEach((k) => {
    $(`${k}-photo`).src = W[k].photo;
    $(`${k}-name`).textContent = W[k].name;
    $(`${k}-bio`).textContent = W[k].bio;
  });
  $("thank-text").textContent = W.thankYou;
  $("sign").textContent = names;
  $("dress").textContent = W.dressCode || "";

  // ---- Mở thiệp ----
  const envelope = $("envelope");
  const openCard = () => { envelope.classList.add("hide"); setTimeout(() => envelope.remove(), 900); if (W.music || !IS_MOBILE) playMusic(); };
  $("open-btn").addEventListener("click", openCard);
  if (location.hash) envelope.remove(); // link có #gift, #rsvp… thì vào thẳng mục đó

  // ---- Nhạc nền: YouTube (điệp khúc, lặp lại) hoặc file mp3 ----
  // Trình duyệt điện thoại chặn phát nhạc có tiếng khi chưa chạm màn hình.
  // => Video được tải sẵn ở chế độ tắt tiếng; lần chạm đầu tiên (nút "Mở thiệp" hoặc bất kỳ chỗ nào) sẽ bật tiếng ngay.
  const audio = $("bgm"), mbtn = $("music-btn");
  const YT_CFG = W.youtube && W.youtube.id ? W.youtube : null;
  const ICON_ON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="17" cy="16" r="3" fill="#fff"/></svg>';
  const ICON_OFF = ICON_ON.replace('</svg>', '<path d="M3 3l18 18" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>');
  let ytPlayer = null, ytReady = false, soundOn = false, userOff = false;
  const render = () => {
    mbtn.innerHTML = soundOn ? ICON_ON : ICON_OFF;
    mbtn.classList.toggle("playing", soundOn);
    mbtn.setAttribute("aria-label", soundOn ? "Tắt nhạc" : "Bật nhạc");
  };
  function playMusic() {
    userOff = false; soundOn = true; render();
    if (W.music) { audio.play().catch(() => { soundOn = false; render(); }); return; }   // ưu tiên file mp3 nếu có
    if (YT_CFG) { if (!ytLoading) loadYT(); if (ytReady) { ytPlayer.unMute(); ytPlayer.setVolume(80); ytPlayer.playVideo(); } return; }
  }
  function stopMusic() {
    userOff = true; soundOn = false; render();
    if (W.music) audio.pause(); else if (ytReady) { ytPlayer.mute(); ytPlayer.pauseVideo(); }
  }
  if (YT_CFG || W.music) { mbtn.hidden = false; render(); }
  // Điện thoại / Zalo / Messenger: video YouTube có thể bật toàn màn hình -> KHÔNG tự tải video khi mở thiệp.
  const IS_MOBILE = /Android|iPhone|iPad|iPod|Zalo|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  let ytLoading = false;
  const loadYT = () => {
    if (ytLoading || !YT_CFG) return; ytLoading = true;
    const wrap = el("div", "yt-mini"); wrap.innerHTML = '<div id="yt-player"></div>'; document.body.append(wrap);
    window.onYouTubeIframeAPIReady = () => {
      ytPlayer = new YT.Player("yt-player", {
        width: 200, height: 113, videoId: YT_CFG.id,
        playerVars: { start: YT_CFG.start || 0, autoplay: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, fs: 0, iv_load_policy: 3 },
        events: {
          onReady: (ev) => {
            ytReady = true;
            const f = ev.target.getIframe(); f.setAttribute("allow", "autoplay; encrypted-media"); f.setAttribute("playsinline", "1");
            if (soundOn) { ev.target.unMute(); ev.target.setVolume(80); ev.target.playVideo(); } else ev.target.pauseVideo();
          },
          onStateChange: (ev) => {
            if (ev.data === 0) { ytPlayer.seekTo(YT_CFG.start || 0, true); ytPlayer.playVideo(); }
            if (ev.data === 2 && soundOn && !userOff) ytPlayer.playVideo();
          }
        }
      });
      if (YT_CFG.end) setInterval(() => { if (ytReady && ytPlayer.getCurrentTime() >= YT_CFG.end) ytPlayer.seekTo(YT_CFG.start || 0, true); }, 500);
    };
    const tag = document.createElement("script"); tag.src = "https://www.youtube.com/iframe_api"; document.head.append(tag);
  };
  if (YT_CFG && !IS_MOBILE) loadYT();   // máy tính: tải sẵn (tạm dừng, không hiện gì), bấm "Mở thiệp" là phát
  if (W.music) {
    audio.preload = "auto"; audio.src = W.music; audio.loop = true;
    audio.addEventListener("error", () => { mbtn.hidden = true; });
  }
  // Lần chạm đầu tiên ở bất kỳ đâu trên trang -> bật tiếng (trừ khi khách đã tự tắt)
  const firstTouch = (e) => {
    if (e.target.closest && e.target.closest("#music-btn")) return;
    if (!userOff && !soundOn && (W.music || !IS_MOBILE)) playMusic();
    ["pointerdown", "touchend", "click", "keydown"].forEach((t) => removeEventListener(t, firstTouch, true));
  };
  ["pointerdown", "touchend", "click", "keydown"].forEach((t) => addEventListener(t, firstTouch, true));
  mbtn.addEventListener("click", () => (soundOn ? stopMusic() : playMusic()));

  // ---- Đếm ngược ----
  // ---- Lịch tháng cưới (đánh dấu ngày bằng trái tim) ----
  (function weddingCalendar() {
    const box = $("wcal"); if (!box) return;
    const st = document.createElement("style");
    st.textContent = `
.wcal{max-width:460px;margin:1.2rem auto 1.8rem;padding:1.6rem 1.2rem 1.4rem;background:rgba(255,255,255,.75);border-radius:20px;box-shadow:0 6px 24px rgba(109,76,85,.08);text-align:center}
.wcal-head{position:relative;line-height:1;margin-bottom:1.3rem}
.wcal-year{font-family:"Playfair Display",serif;font-weight:400;font-size:clamp(4rem,19vw,6rem);color:var(--dark);letter-spacing:1px}
.wcal-month{position:absolute;left:52%;bottom:-.42em;transform:translateX(-50%) rotate(-4deg);font-family:"Great Vibes","Dancing Script",cursive;font-weight:400;font-size:clamp(3rem,15vw,4.4rem);color:var(--dark);white-space:nowrap;line-height:1;text-shadow:0 0 8px rgba(255,255,255,.95),0 0 3px #fff}
.wcal-grid{display:grid;grid-template-columns:repeat(7,1fr);row-gap:.55rem;margin-top:2.2rem;font-family:"Cormorant Garamond",serif;color:var(--text)}
.wcal-grid .wd{font-family:"Playfair Display",serif;font-weight:700;font-size:.82rem;color:var(--dark);margin-bottom:.3rem;white-space:nowrap}
.wcal-grid .d{position:relative;font-size:1.08rem;height:2rem;display:flex;align-items:center;justify-content:center}
.wcal-grid .d.on{color:var(--dark);font-weight:600}
.wcal-grid .d.on svg{position:absolute;left:50%;top:50%;width:2.6rem;height:2.6rem;transform:translate(-50%,-48%);animation:wcalBeat 1.6s ease-in-out infinite}
@keyframes wcalBeat{0%,100%{transform:translate(-50%,-48%) scale(1)}50%{transform:translate(-50%,-48%) scale(1.12)}}
.wcal-note{margin-top:1.1rem;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:1.15rem;color:var(--dark)}
@media(max-width:380px){.wcal-grid .wd{font-size:.7rem}}`;
    document.head.append(st);
    if (!document.getElementById("gv-font")) { const lk = document.createElement("link"); lk.id = "gv-font"; lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap"; document.head.append(lk); }
    const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const y = mainDate.getFullYear(), m = mainDate.getMonth(), day = mainDate.getDate();
    const first = (new Date(y, m, 1).getDay() + 6) % 7;      // Thứ 2 là cột đầu
    const days = new Date(y, m + 1, 0).getDate();
    const head = el("div", "wcal-head");
    head.append(el("div", "wcal-year", String(y)), el("div", "wcal-month", MONTHS[m]));
    const grid = el("div", "wcal-grid");
    ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "CN"].forEach((w) => grid.append(el("div", "wd", w)));
    for (let i = 0; i < first; i++) grid.append(el("div", "d"));
    for (let d = 1; d <= days; d++) {
      const c = el("div", "d" + (d === day ? " on" : ""), String(d));
      if (d === day) c.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34 C8 25 3 19 3 12.5 C3 7.5 7 4 11.5 4 C15 4 18 6 20 9.5 C22 6 25 4 28.5 4 C33 4 37 7.5 37 12.5 C37 19 32 25 20 34 Z" fill="none" stroke="#b5838d" stroke-width="2.2" stroke-linejoin="round"/></svg>');
      grid.append(c);
    }
    box.append(head, grid, el("p", "wcal-note", "Chúng mình sẽ về chung một nhà sau"));
  })();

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
    const ph = el("div", "tl-photo"); const img = el("img"); img.alt = s.title; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    if (s.fallback) img.onerror = () => { img.onerror = null; img.src = s.fallback; };
    img.src = s.photo; ph.append(img);
    const tx = el("div", "tl-text");
    tx.append(el("p", "tl-time", s.time), el("h4", null, s.title), el("p", null, s.text));
    item.append(ph, tx); $("timeline").append(item);
  });

  // ---- Máy bay giấy bay dọc đường chỉ chuyện tình, theo vị trí cuộn ----
  (function storyPlane() {
    const st = document.createElement("style"); st.textContent = "@media(max-width:700px){.dress{padding-left:68px;text-align:left}}"; document.head.append(st);
    const tl = $("timeline"); const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg"); svg.classList.add("tl-svg"); svg.setAttribute("aria-hidden", "true");
    const base = document.createElementNS(NS, "path"); base.classList.add("tl-line");
    const done = document.createElementNS(NS, "path"); done.classList.add("tl-done");
    const plane = document.createElementNS(NS, "g"); plane.classList.add("tl-plane");
    plane.innerHTML = '<path d="M-19 -12 L22 0 L-19 12 L-11 0 Z" fill="#fff" stroke="#c97f92" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 0 L-11 0 L-19 12" fill="#f6d3dc" stroke="#c97f92" stroke-width="1.4" stroke-linejoin="round"/>';
    svg.append(base, done, plane); tl.prepend(svg);
    let total = 0, cur = 0, target = 0, ticking = false, anchors = [[0, 0]];
    // Vị trí cuộn (y trong khung chuyện tình) -> độ dài trên đường bay; mỗi ảnh: từ đầu ảnh đến cuối ảnh = lượn + vòng lại
    const lenAtY = (y) => {
      if (y <= 0) return 0;
      for (let i = 1; i < anchors.length; i++) {
        const [y0, l0] = anchors[i - 1], [y1, l1] = anchors[i];
        if (y <= y1) return y1 === y0 ? l1 : l0 + ((y - y0) / (y1 - y0)) * (l1 - l0);
      }
      return total;
    };
    const build = () => {
      const W0 = tl.clientWidth, H = tl.scrollHeight, mobile = innerWidth <= 700;
      svg.setAttribute("viewBox", `0 0 ${W0} ${H}`); svg.style.height = H + "px";
      const x = mobile ? 14 : W0 / 2, amp = mobile ? 9 : 16, r = mobile ? 16 : 26;
      const tTop = tl.getBoundingClientRect().top;
      let d = `M ${x} 0`; anchors = [[0, 0]];
      const measure = (s) => { base.setAttribute("d", s); return base.getTotalLength(); };
      [...tl.querySelectorAll(".tl-item")].forEach((it) => {
        const rc = it.getBoundingClientRect(); const top = rc.top - tTop, bot = rc.bottom - tTop, h = bot - top;
        d += ` L ${x} ${top}`; anchors.push([top, measure(d)]);
        d += ` C ${x + amp} ${top + h / 3} ${x - amp} ${top + (2 * h) / 3} ${x} ${bot - r}`;          // lượn từ đầu đến cuối ảnh
        d += ` C ${x + r * 2.2} ${bot + r * 1.2} ${x - r * 2.2} ${bot + r * 1.2} ${x} ${bot - r}`;    // vòng lại
        d += ` L ${x} ${bot}`; anchors.push([bot, measure(d)]);
      });
      // Tiếp tục qua phần Sự kiện cưới (đi men lề trái để không đè thẻ), hạ cánh cạnh dòng gợi ý dress code rồi dừng
      const evSec = $("events"), dress = $("dress"), cards = [...document.querySelectorAll("#event-list > *")];
      let endY = H;
      if (evSec && dress && dress.textContent.trim()) {
        const tlLeft = tl.getBoundingClientRect().left;
        const cLeft = cards.length ? Math.min(...cards.map((c) => c.getBoundingClientRect().left)) : evSec.getBoundingClientRect().left + 20;
        const gx = Math.max(8, cLeft - (mobile ? 10 : 24)) - tlLeft;            // lề trái của khu sự kiện (toạ độ trong timeline)
        const evTop = evSec.getBoundingClientRect().top - tTop + 12;
        const rg = document.createRange(); rg.selectNodeContents(dress);
        const dr = rg.getBoundingClientRect(), drb = dress.getBoundingClientRect();
        const dY = (drb.top + drb.bottom) / 2 - tTop;
        const landX = Math.max(gx + 46, dr.left - tlLeft - 30);
        const lastY = anchors[anchors.length - 1][0];
        const midY = Math.max(lastY + 10, Math.min(evTop - 40, H));
        d += ` L ${x} ${midY}`;
        d += ` C ${x} ${midY + 50} ${gx} ${evTop - 50} ${gx} ${evTop}`;                      // rẽ ra lề
        d += ` L ${gx} ${dY - 60}`;                                                          // bay dọc phần sự kiện
        d += ` C ${gx} ${dY - 10} ${landX - 40} ${dY} ${landX} ${dY}`;                       // hạ cánh nằm ngang
        endY = dY;
      } else d += ` L ${x} ${H}`;
      svg.style.height = Math.max(H, endY + 30) + "px"; svg.setAttribute("viewBox", `0 0 ${W0} ${Math.max(H, endY + 30)}`);
      base.setAttribute("d", d); done.setAttribute("d", d);
      total = base.getTotalLength(); anchors.push([endY, total]); done.style.strokeDasharray = total; update(true);
    };
    const update = (jump) => {
      const rc = tl.getBoundingClientRect();
      target = total ? lenAtY(innerHeight * 0.55 - rc.top) / total : 0;
      if (jump) cur = target;
      if (!ticking) { ticking = true; requestAnimationFrame(step); }
    };
    const step = () => {
      if (!total) { ticking = false; return; }   // đường bay chưa dựng xong
      cur += (target - cur) * 0.12;
      const L = cur * total, p = base.getPointAtLength(L), q = base.getPointAtLength(Math.min(total, L + 1));
      const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${isNaN(ang) ? 90 : ang})`);
      done.style.strokeDashoffset = total - L;
      if (Math.abs(target - cur) > 0.0005) requestAnimationFrame(step); else ticking = false;
    };
    addEventListener("scroll", () => update(false), { passive: true });
    addEventListener("resize", build);
    tl.querySelectorAll("img").forEach((im) => im.addEventListener("load", build));
    ["story", "events"].forEach((id) => $(id) && $(id).addEventListener("transitionend", (e) => { if (e.target.id === id) build(); }));
    if (document.fonts) document.fonts.ready.then(build);
    setTimeout(build, 50); setTimeout(build, 1500);
  })();

  // ---- Sự kiện ----
  const toGCal = (ev) => {
    const d = new Date(ev.datetime), e = new Date(d.getTime() + 3 * 3600e3);
    const f = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title + " " + names)}&dates=${f(d)}/${f(e)}&location=${encodeURIComponent(ev.place + ", " + ev.address)}`;
  };
  const keys = Object.keys(W.events); // luôn hiện đủ nhà gái & nhà trai; sự kiện theo link được đánh dấu
  keys.forEach((k) => {
    const ev = W.events[k], d = new Date(ev.datetime);
    const mine = currentEvent && k === eventKey;
    const card = el("div", "card event" + (mine ? " highlight" : ""));
    if (mine) card.append(el("span", "badge", "Bạn được mời"));
    card.append(el("p", "side", ev.side), el("h3", null, ev.title), el("p", "time", fmtTime(d)),
      el("p", "date", `${DAYS[d.getDay()]}, ${fmtDate(d)}`), el("p", "lunar", ev.lunar || ""),
      el("p", "place", ev.place), el("p", null, ev.address));
    // Ẩn bản đồ nhúng – chỉ giữ nút Chỉ đường & Lưu vào lịch
    const act = el("div", "actions");
    const a1 = el("a", "btn-o", "Chỉ đường"); a1.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapQuery || ev.address)}`; a1.target = "_blank";
    const a2 = el("a", "btn-o", "Lưu vào lịch"); a2.href = toGCal(ev); a2.target = "_blank";
    act.append(a1, a2); card.append(act);
    $("event-list").append(card);
  });

  // ---- Album dạng lật thẻ 3D (coverflow) + xem lớn ----
  const lb = $("lightbox");
  lb.addEventListener("click", () => (lb.hidden = true));
  (function coverflow() {
    const photos = W.album, n = photos.length, box = $("cf");
    let idx = 0;
    const cards = photos.map((src, i) => {
      const c = el("div", "cf-card"); const im = el("img"); im.src = src; im.alt = "Ảnh cưới " + (i + 1); im.loading = "lazy"; im.draggable = false;
      c.append(im);
      c.addEventListener("click", () => { if (moved) return; if (i === idx) { lb.querySelector("img").src = src; lb.hidden = false; } else go(i); });
      box.append(c); return c;
    });
    const dotsBox = $("cf-dots");
    const render = () => {
      cards.forEach((c, i) => {
        let d = i - idx; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
        const a = Math.abs(d);
        c.style.transform = `translate(-50%,-50%) translateX(${d * 58}%) translateZ(${-a * 140}px) rotateY(${d === 0 ? 0 : d > 0 ? -38 : 38}deg) scale(${d === 0 ? 1 : 0.92})`;
        c.style.zIndex = 100 - a; c.style.opacity = a > 2 ? 0 : a === 2 ? 0.5 : 1;
        c.style.pointerEvents = a > 2 ? "none" : "auto";
        c.classList.toggle("active", d === 0);
      });
      $("cf-count").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      // chấm phân trang: tối đa 7 chấm quanh ảnh hiện tại
      dotsBox.innerHTML = ""; const w = Math.min(7, n); let st = Math.max(0, Math.min(idx - 3, n - w));
      for (let i = st; i < st + w; i++) { const d = el("button", "cf-dot" + (i === idx ? " on" : "")); d.type = "button"; d.setAttribute("aria-label", "Ảnh " + (i + 1)); d.onclick = () => go(i); dotsBox.append(d); }
    };
    // Tự chuyển ảnh mỗi 3 giây; khách thao tác thì đếm lại 3 giây; đang xem ảnh lớn thì tạm dừng
    let auto = null;
    const restart = () => { clearInterval(auto); auto = setInterval(() => { if (lb.hidden && !document.hidden) { idx = (idx + 1) % n; render(); } }, 3000); };
    const go = (i) => { idx = (i + n) % n; render(); restart(); };
    $("cf-prev").onclick = () => go(idx - 1);
    $("cf-next").onclick = () => go(idx + 1);
    // kéo / vuốt
    let x0 = null, moved = false;
    const down = (x) => { x0 = x; moved = false; };
    const up = (x) => { if (x0 == null) return; const dx = x - x0; x0 = null; if (Math.abs(dx) > 35) { moved = true; go(idx + (dx < 0 ? 1 : -1)); setTimeout(() => (moved = false), 50); } };
    box.addEventListener("touchstart", (e) => down(e.touches[0].clientX), { passive: true });
    box.addEventListener("touchend", (e) => up(e.changedTouches[0].clientX));
    box.addEventListener("mousedown", (e) => down(e.clientX));
    addEventListener("mouseup", (e) => up(e.clientX));
    addEventListener("keydown", (e) => { if (lb.hidden === false) return; if (e.key === "ArrowLeft") go(idx - 1); if (e.key === "ArrowRight") go(idx + 1); });
    render(); restart();
  })();

  // ---- Mừng cưới: 2 bao lì xì, bấm để xem tài khoản ----
  const lixiSvg = `<svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="lx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5394d"/><stop offset="1" stop-color="#b8142b"/></linearGradient>
    <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7a3"/><stop offset="1" stop-color="#d9a441"/></linearGradient></defs>
    <rect x="6" y="6" width="108" height="148" rx="12" fill="url(#lx)"/>
    <path class="flap" d="M6 18a12 12 0 0 1 12-12h84a12 12 0 0 1 12 12v22L60 70 6 40z" fill="#d42a40"/>
    <path d="M6 40l54 30 54-30" fill="none" stroke="url(#lg)" stroke-width="2"/>
    <circle cx="60" cy="72" r="18" fill="url(#lg)"/>
    <text x="60" y="80" text-anchor="middle" font-size="20" font-weight="700" fill="#b8142b" font-family="serif">囍</text>
    <g fill="none" stroke="url(#lg)" stroke-width="1.4" opacity=".9"><path d="M40 118c6-10 14-14 20-14s14 4 20 14"/><path d="M48 128c4-6 8-8 12-8s8 2 12 8"/><circle cx="60" cy="138" r="2.5" fill="#ffe7a3"/></g>
    <rect x="12" y="12" width="96" height="136" rx="9" fill="none" stroke="#ffd98a" stroke-opacity=".5" stroke-dasharray="3 4"/>
  </svg>`;
  const modal = el("div", "gift-modal"); modal.hidden = true;
  modal.innerHTML = '<div class="gift-box card"><button class="gm-close" aria-label="Đóng">×</button><div class="gm-body"></div></div>';
  document.body.append(modal);
  const closeModal = () => (modal.hidden = true);
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.classList.contains("gm-close")) closeModal(); });
  W.gift.forEach((g) => {
    const btn = el("button", "lixi"); btn.type = "button"; btn.setAttribute("aria-label", g.label);
    btn.innerHTML = lixiSvg; btn.append(el("span", "lixi-label", g.label), el("span", "lixi-hint", "Chạm để mở"));
    btn.addEventListener("click", () => {
      btn.classList.add("opening");
      setTimeout(() => {
        btn.classList.remove("opening");
        const body = modal.querySelector(".gm-body"); body.innerHTML = "";
        const qr = el("img", "qr"); qr.alt = "Mã QR " + g.bank;
        qr.src = g.useVietQR
          ? `https://img.vietqr.io/image/${g.bankCode}-${g.account}-compact2.png?accountName=${encodeURIComponent(g.owner)}&addInfo=${encodeURIComponent("Mung cuoi " + names)}`
          : g.qrImage;
        const copy = el("button", "btn", "Sao chép số tài khoản");
        copy.onclick = () => navigator.clipboard.writeText(g.account).then(() => toast("Đã sao chép số tài khoản"), () => toast(g.account));
        body.append(el("h3", null, g.label), qr, el("p", "bank", g.bank), el("p", "acc", g.account), el("p", "owner", g.owner), copy);
        modal.hidden = false;
      }, 450);
    });
    $("gifts").append(btn);
  });

  // ---- Sổ lưu bút: 3 lời chúc ý nghĩa gần nhất ----
  const meaningful = (w) => w && w.message && w.message.trim().length >= 12;
  const renderWishes = (list) => {
    const box = $("wishes"); box.innerHTML = "";
    const top = list.filter(meaningful).slice(0, 3);
    if (!top.length) { box.append(el("p", "sub", "Hãy là người đầu tiên gửi lời chúc!")); return; }
    top.forEach((w) => {
      const d = el("div", "wish"); d.append(el("b", null, w.name), el("p", null, w.message)); box.append(d);
    });
  };
  const loadWishes = () => {
    if (!W.rsvpEndpoint) return renderWishes(W.sampleWishes || []);
    fetch(W.rsvpEndpoint + "?action=wishes").then((r) => r.json())
      .then((data) => renderWishes(data || []))
      .catch(() => renderWishes(W.sampleWishes || []));
  };
  loadWishes();

  // ---- Lịch sử xác nhận trên máy này ----
  const STORE = "rsvp-history-" + location.pathname;
  const getHist = () => { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { return []; } };
  const setHist = (h) => { try { localStorage.setItem(STORE, JSON.stringify(h)); } catch (e) {} };
  const renderHist = () => {
    const box = $("rsvp-history"), h = getHist(); box.innerHTML = "";
    if (!h.length) { box.hidden = true; return; }
    box.hidden = false;
    box.append(el("h4", null, "Bạn đã xác nhận trước đó"));
    h.slice().reverse().forEach((r, i) => {
      const it = el("div", "hist-item" + (i === 0 ? " latest" : ""));
      it.append(el("p", "hist-time", (i === 0 ? "Mới nhất · " : "") + r.time));
      it.append(el("p", null, `${r.name} – ${r.attend === "Có" ? "Sẽ tham dự" : "Không tham dự được"}${r.attend === "Có" ? ` · ${r.guests} người` : ""} · Khách ${r.side.toLowerCase()}`));
      if (r.message) it.append(el("p", "hist-msg", "“" + r.message + "”"));
      box.append(it);
    });
    const edit = el("button", "btn-o", "Sửa thông tin xác nhận");
    edit.onclick = () => { fillForm(h[h.length - 1]); $("f-name").focus(); };
    box.append(edit);
  };
  const form = $("rsvp-form");
  const fillForm = (r) => {
    if (!r) return;
    form.elements.name.value = r.name; form.elements.attend.value = r.attend;
    form.elements.guests.value = r.guests; form.elements.side.value = r.side; form.elements.message.value = r.message || "";
  };
  renderHist();
  if (getHist().length) fillForm(getHist()[getHist().length - 1]);

  // ---- Xác nhận tham dự ----
  // ---- 2 trái tim nhỏ va nhau ở cuối lời chúc khi khách ngừng gõ ----
  (function kissHearts() {
    const ta = $("f-msg"), kiss = $("kiss"); if (!ta) return;
    const mirror = el("div", "ta-mirror"); ta.parentNode.append(mirror);
    let t = null;
    const place = () => {
      const cs = getComputedStyle(ta);
      ["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopWidth","borderLeftWidth","borderRightWidth","boxSizing","whiteSpace","wordWrap"].forEach((p) => (mirror.style[p] = cs[p]));
      mirror.style.width = ta.offsetWidth + "px";
      mirror.textContent = ta.value; const m = document.createElement("span"); m.textContent = "​"; mirror.append(m);
      const x = m.offsetLeft + 4, y = m.offsetTop - ta.scrollTop + (parseFloat(cs.lineHeight) || 22) / 2;
      kiss.style.left = Math.min(x, ta.offsetWidth - 38) + "px"; kiss.style.top = Math.min(y, ta.offsetHeight - 12) + "px";
    };
    const idle = () => { if (ta.value.trim()) { place(); kiss.classList.add("on"); } };
    ta.addEventListener("input", () => { kiss.classList.remove("on"); clearTimeout(t); t = setTimeout(idle, 700); });
    ta.addEventListener("scroll", () => kiss.classList.contains("on") && place());
    addEventListener("resize", () => kiss.classList.contains("on") && place());
    form.addEventListener("submit", () => setTimeout(() => { if (!ta.value.trim()) kiss.classList.remove("on"); }, 0));
  })();

  // Kiểm tra trường bắt buộc: tô hồng ô thiếu + báo lỗi
  const reqFields = [...form.querySelectorAll("[required]")];
  const markField = (f) => {
    const bad = !String(f.value || "").trim();
    f.closest(".field").classList.toggle("invalid", bad);
    return !bad;
  };
  reqFields.forEach((f) => ["input", "change"].forEach((t) => f.addEventListener(t, () => { if (f.closest(".field").classList.contains("invalid")) markField(f); })));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $("form-msg"), btn = $("rsvp-btn");
    const bad = reqFields.filter((f) => !markField(f));
    if (bad.length) {
      msg.className = "form-msg err"; msg.textContent = "Vui lòng nhập đầy đủ các trường bắt buộc (*)";
      bad[0].focus(); bad[0].closest(".field").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const data = new URLSearchParams(new FormData(form));
    data.append("invitedAs", guest);
    const rec = { name: data.get("name"), attend: data.get("attend"), guests: data.get("guests"), side: data.get("side"), message: data.get("message"),
      time: new Date().toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }) };
    const saveLocal = () => { const h = getHist(); h.push(rec); setHist(h.slice(-10)); renderHist(); };
    if (!W.rsvpEndpoint) {
      msg.className = "form-msg ok";
      msg.textContent = "(Chế độ demo) Cảm ơn bạn! Khi kết nối Google Sheets, dữ liệu sẽ được lưu lại.";
      saveLocal();
      if (rec.message) { W.sampleWishes = [{ name: rec.name, message: rec.message }, ...(W.sampleWishes || [])]; renderWishes(W.sampleWishes); }
      return;
    }
    btn.disabled = true; msg.className = "form-msg"; msg.textContent = "Đang gửi…";
    fetch(W.rsvpEndpoint, { method: "POST", mode: "no-cors", body: data })
      .then(() => { msg.className = "form-msg ok"; msg.textContent = "Cảm ơn bạn đã xác nhận! ❤"; saveLocal(); setTimeout(loadWishes, 1500); })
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
