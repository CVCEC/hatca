/* Dùng chung cho trang chủ và trang bài của góc "Hát cùng Trâu Con".
   Khoá lưu (MỚI, không đổi tên sau khi đã đưa lên):
     "hatca:<ma-bai>" → { sao: { nghe, hieu, nho, choi, cungChoi }, xong: { … }, thuThach: [true, false, …] }
   Không lưu chữ bé viết, không ghi âm, không gửi gì đi đâu. */
(function () {
  "use strict";
  var BUOC = ["nghe", "hieu", "nho", "choi", "cungChoi"];

  function khoa(ma) { return "hatca:" + ma; }
  function doc(ma) {
    try {
      var s = localStorage.getItem(khoa(ma)); var v = s ? JSON.parse(s) : null;
      if (!v || typeof v !== "object") v = {};
      v.sao = v.sao || {}; v.xong = v.xong || {}; v.thuThach = v.thuThach || [];
      return v;
    } catch (e) { return { sao: {}, xong: {}, thuThach: [] }; }
  }
  function ghi(ma, v) { try { localStorage.setItem(khoa(ma), JSON.stringify(v)); } catch (e) {} }
  function soSao(ma) { var s = doc(ma).sao; return BUOC.filter(function (b) { return s[b]; }).length; }

  function tao(the, lop, chu) { var el = document.createElement(the); if (lop) el.className = lop; if (chu != null) el.textContent = chu; return el; }
  function nfc(s) { return String(s == null ? "" : s).normalize("NFC"); }
  function bai(ma) { return (window.HAT_CA.bai || []).filter(function (b) { return b.ma === ma; })[0] || null; }
  function phan(id) { return (window.HAT_CA.phan || []).filter(function (p) { return p.id === id; })[0] || null; }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Tách một câu thành các tiếng (bỏ dấu câu ở hai đầu tiếng)
  function tieng(cau) { return nfc(cau).split(/\s+/).filter(Boolean); }
  function boDau(t) { return nfc(t).replace(/^[“"‘'(\[]+|[”"’'),.!?;:\]]+$/g, ""); }
  // Ảnh Trâu Con chính thức của bộ mẫu chung (không vẽ lại, không kéo méo)
  function trau(ten) { return (window.TTV && TTV.anh) ? TTV.anh(ten) : "https://mau.cvcec.org/assets/" + ten; }

  /* ------------------------------------------------------------------
     NHỊP MÕ – TRỐNG: âm gõ tạo ngay trong trình duyệt (Web Audio), không phải giọng đọc.
     Chỉ bắt đầu sau khi bé chạm (iPad yêu cầu).
     ------------------------------------------------------------------ */
  var ctx = null, tong = null;
  function moAmThanh() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC(); tong = ctx.createGain(); tong.gain.value = 0.8; tong.connect(ctx.destination);
    }
    if (ctx.state === "suspended") { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  // Tiếng mõ gỗ: hai sóng sin tắt nhanh
  function go(t, manh) {
    [[manh ? 1180 : 960, 0.5], [manh ? 3150 : 2600, 0.12]].forEach(function (p) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(p[0], t); o.frequency.exponentialRampToValueAtTime(p[0] * 0.78, t + 0.06);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(p[1] * (manh ? 1.2 : 1), t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      o.connect(g); g.connect(tong); o.start(t); o.stop(t + 0.12);
    });
  }
  // Tiếng trống: sóng trầm hạ dần
  function trong(t) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.28);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g); g.connect(tong); o.start(t); o.stop(t + 0.42);
  }
  // Tiếng "ting" khi được sao
  function ting() {
    if (!moAmThanh()) return;
    var t = ctx.currentTime + 0.01;
    [880, 1320].forEach(function (f, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.09); g.gain.exponentialRampToValueAtTime(0.25, t + i * 0.09 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.35);
      o.connect(g); g.connect(tong); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.4);
    });
  }

  /* Đọc theo nhịp: mỗi tiếng một phách mõ, tiếng cuối câu gõ trống.
     loi: mảng câu; tempo: phách/phút; goi.tieng(i, j) mỗi khi tới tiếng thứ j của câu i;
     goi.xong() khi hết bài. Trả về hàm dừng. */
  function chayNhip(loi, tempo, goi, tuyChon) {
    if (!moAmThanh()) { if (goi.loi) goi.loi(); return { lich: [], bayGio: function () { return 0; }, dung: function () {} }; }
    tuyChon = tuyChon || {};
    var phach = 60 / tempo, dem = tuyChon.dem == null ? 2 : tuyChon.dem;
    var t0 = ctx.currentTime + 0.15, lich = [];
    for (var d = 0; d < dem; d++) go(t0 + d * phach, d === dem - 1);
    var t = t0 + dem * phach;
    loi.forEach(function (cau, i) {
      var ts = tieng(cau);
      ts.forEach(function (_, j) {
        var cuoi = j === ts.length - 1;
        if (!tuyChon.imLang) { if (cuoi) trong(t); else go(t, j === 0); }
        lich.push({ t: t, i: i, j: j }); t += phach;
      });
    });
    var het = t, dangChay = true, k = -1;
    function vong() {
      if (!dangChay) return;
      var bay = ctx.currentTime;
      while (k + 1 < lich.length && lich[k + 1].t <= bay + 0.02) { k++; if (goi.tieng) goi.tieng(lich[k].i, lich[k].j); }
      if (bay >= het) { dangChay = false; if (goi.xong) goi.xong(); return; }
      requestAnimationFrame(vong);
    }
    requestAnimationFrame(vong);
    return {
      lich: lich,                                   // thời điểm từng tiếng (giây, theo đồng hồ âm thanh)
      bayGio: function () { return ctx.currentTime; },
      dung: function () {
        if (!dangChay) return;
        dangChay = false;
        try { tong.disconnect(); } catch (e) {}
        tong = ctx.createGain(); tong.gain.value = 0.8; tong.connect(ctx.destination);
      }
    };
  }

  /* ------------------------------------------------------------------
     NHẠC NỀN TRANG CHỦ (04-12-2026): giai điệu ngũ cung (Sol – La – Si – Rê – Mi) do trường tự soạn,
     tạo bằng Web Audio ngay trong trình duyệt – không phải giọng đọc, không dùng tệp hay nhạc có bản quyền.
     Mặc định tắt; chỉ bật khi người học chạm nút (AudioContext tạo sau cú chạm). Không lưu lựa chọn.
     ------------------------------------------------------------------ */
  // [nốt MIDI, số phách]; 0 = nghỉ. 8 ô nhịp 4/4, lặp lại.
  var GIAI_DIEU = [
    [67, .5], [69, .5], [71, 1], [74, 1], [71, 1],
    [69, .5], [67, .5], [69, 1], [71, 2],
    [74, .5], [76, .5], [74, 1], [71, 1], [69, 1],
    [67, 1], [69, 1], [67, 2],
    [71, .5], [71, .5], [74, 1], [76, 1], [74, 1],
    [71, .5], [69, .5], [71, 1], [74, 2],
    [76, .5], [74, .5], [71, 1], [69, 1], [71, 1],
    [69, 1], [71, .5], [69, .5], [67, 2]
  ];
  var BE = [43, 50, 43, 50, 45, 50, 43, 38];   // nốt trầm mỗi ô nhịp (phách 1 và 3)
  var nhac = { tong: null, hen: null, t: 0, i: 0, o: 0, bat: false, goi: null };
  function tanSo(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function notGay(t, m, dai, dich) {             // tiếng gảy kiểu đàn: tắt dần
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o2.type = "sine"; o.frequency.value = tanSo(m); o2.frequency.value = tanSo(m) * 2;
    var g2 = ctx.createGain(); g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dai, 0.9) + 0.25);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(dich);
    o.start(t); o2.start(t); o.stop(t + dai + 0.3); o2.stop(t + dai + 0.3);
  }
  function notTram(t, m, dich) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = tanSo(m);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.28, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(g); g.connect(dich); o.start(t); o.stop(t + 0.75);
  }
  function goPhach(t, dich) {                    // tiếng phách nhẹ ở phách 2 và 4
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(1100, t + 0.04);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g); g.connect(dich); o.start(t); o.stop(t + 0.08);
  }
  function lenLich() {
    if (!nhac.bat) return;
    var phach = 60 / 116, toi = ctx.currentTime + 0.5;
    while (nhac.t < toi) {
      var n = GIAI_DIEU[nhac.i];
      if (n[0]) notGay(nhac.t, n[0], n[1] * phach, nhac.tong);
      // đệm theo phách: nhac.o là phách đã qua trong vòng lặp (32 phách)
      var dau = nhac.o, cuoi = nhac.o + n[1];
      for (var p = Math.ceil(dau); p < cuoi; p++) {
        var tp = nhac.t + (p - dau) * phach, trongO = p % 4;
        if (trongO === 0 || trongO === 2) notTram(tp, BE[Math.floor(p / 4) % 8] + (trongO === 2 ? 7 : 0), nhac.tong);
        else goPhach(tp, nhac.tong);
      }
      nhac.t += n[1] * phach; nhac.o = cuoi;
      nhac.i++; if (nhac.i >= GIAI_DIEU.length) { nhac.i = 0; nhac.o = 0; }
    }
  }
  function batNhac() {
    if (nhac.bat) return true;
    if (!moAmThanh()) return false;
    nhac.tong = ctx.createGain();
    nhac.tong.gain.setValueAtTime(0.0001, ctx.currentTime);
    nhac.tong.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 0.4);
    nhac.tong.connect(ctx.destination);
    nhac.t = ctx.currentTime + 0.12; nhac.i = 0; nhac.o = 0; nhac.bat = true;
    lenLich(); nhac.hen = setInterval(lenLich, 120);
    if (nhac.goi) nhac.goi(true);
    return true;
  }
  function tatNhac() {
    if (!nhac.bat) return;
    nhac.bat = false; clearInterval(nhac.hen); nhac.hen = null;
    var g = nhac.tong; nhac.tong = null;
    try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); } catch (e) {}
    setTimeout(function () { try { g.disconnect(); } catch (e) {} }, 400);
    if (nhac.goi) nhac.goi(false);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) tatNhac(); });

  /* Giọng đọc của trường: tệp trong audio/<ma>/. Chỉ dùng khi bài có amThanh: true. */
  var dangPhat = null;
  function phatTep(url) {
    try { if (dangPhat) dangPhat.pause(); } catch (e) {}
    var a = new Audio(url); dangPhat = a;
    var p = a.play(); if (p && p.catch) p.catch(function () {});
    return a;
  }
  function tepCau(b, i) { return "audio/" + b.ma + "/cau-" + String(i + 1).padStart(2, "0") + ".mp3"; }
  function tepCaBai(b) { return "audio/" + b.ma + "/ca-bai.mp3"; }

  /* ------------------------------------------------------------------
     NGÔN NGỮ GIAO DIỆN VI/EN (29-11-2026): theo bộ mẫu (TTV.ngonNgu(), sự kiện "ttv-ngon-ngu";
     trong khung thì cổng báo ngôn ngữ cho bộ mẫu). Mã trang chạy trước bộ mẫu (defer) nên lúc đầu
     chỉ ĐỌC khoá "ttv-ngon-ngu" của bộ mẫu; không tạo khoá mới. Lời bài, từ khó, câu cần học
     luôn giữ tiếng Việt và được bọc lang="vi".
     ------------------------------------------------------------------ */
  function nn() {
    try { if (window.TTV && typeof TTV.ngonNgu === "function") return TTV.ngonNgu() === "en" ? "en" : "vi"; } catch (e) {}
    try { return localStorage.getItem("ttv-ngon-ngu") === "en" ? "en" : "vi"; } catch (e) { return "vi"; }
  }
  function t(vi, en) { return nn() === "en" ? en : vi; }
  function datLang() {
    var n = nn(), r = document.documentElement;
    r.lang = n; r.setAttribute("data-hc-nn", n);
    return n;
  }
  // ve(n) được gọi lại mỗi khi ngôn ngữ đổi (sự kiện của bộ mẫu, hoặc khi bộ mẫu vừa sẵn sàng)
  function khiDoiNgonNgu(ve) {
    var da = datLang();
    function kiem() {
      var n = datLang();
      if (window.TTV && TTV.ganBieuTuong) TTV.ganBieuTuong();
      if (n !== da) { da = n; ve(n); }
    }
    document.addEventListener("ttv-ngon-ngu", kiem);
    document.addEventListener("DOMContentLoaded", kiem);
    window.addEventListener("load", kiem);
  }
  // Bọc nội dung tiếng Việt (lời bài, từ khó…) để trình đọc màn hình đọc đúng tiếng
  function vi(el) { el.lang = "vi"; return el; }
  // Biểu tượng nét đơn của bộ mẫu (thay emoji ở phần giao diện); chỉ trang trí
  function bt(ten) {
    var s = document.createElement("span"); s.setAttribute("data-ttv-bt", ten); s.className = "hc-bt"; s.setAttribute("aria-hidden", "true");
    if (window.TTV && TTV.bieuTuong) { s.innerHTML = TTV.bieuTuong(ten); s.setAttribute("data-ttv-bt-xong", ""); }
    return s;
  }
  // Nhãn có biểu tượng: [bt] chữ
  function nhanBt(el, ten, chu, sau) {
    el.textContent = "";
    var c = document.createElement("span"); c.textContent = chu;
    if (sau) { el.appendChild(c); el.appendChild(bt(ten)); } else { el.appendChild(bt(ten)); el.appendChild(c); }
    return el;
  }

  window.HC = {
    BUOC: BUOC, doc: doc, ghi: ghi, soSao: soSao, tao: tao, nfc: nfc, bai: bai, phan: phan,
    tron: tron, tieng: tieng, boDau: boDau, trau: trau,
    moAmThanh: moAmThanh, chayNhip: chayNhip, ting: ting,
    nhacNen: { bat: batNhac, tat: tatNhac, dangBat: function () { return nhac.bat; }, khiDoi: function (f) { nhac.goi = f; },
      ngu: function () { return ctx ? ctx.state : "chua-tao"; } },
    phatTep: phatTep, tepCau: tepCau, tepCaBai: tepCaBai,
    nn: nn, t: t, datLang: datLang, khiDoiNgonNgu: khiDoiNgonNgu, vi: vi, bt: bt, nhanBt: nhanBt
  };
  datLang();   // đặt lang và data-hc-nn ngay trong <head> để không nháy chữ sai ngôn ngữ
})();
