(() => {
  const D = window.NOI_DUNG;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
  const ngoai = (ten, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(ten)}</a>`;

  /* ---------- Nội dung ---------- */
  $('#price').textContent = D.hocPhi;
  $('#hoi-phi').href = 'https://zalo.me/' + D.lienHe.zalo;
  const cn = D.congNghe.map(([t, i]) => `<li><img${['TypeScript', 'Next.js', 'PostgreSQL'].includes(t) ? ' class="nen-dac"' : ''} src="${esc(i)}" alt="" width="26" height="26">${esc(t)}</li>`).join('');
  $('#band').innerHTML = `<ul>${cn}</ul><ul aria-hidden="true">${cn}</ul>`;
  $('#tel').textContent = D.lienHe.zaloHienThi;
  $('#tel').href = 'tel:' + D.lienHe.zalo;
  $('#mail').textContent = D.lienHe.email;
  $('#mail').href = 'mailto:' + D.lienHe.email;

  $('#road').innerHTML = D.loTrinh.map((w, i) => `
    <details class="wk"${i === 0 ? ' open' : ''}>
      <summary>
        <span class="wk-n">Tuần ${i + 1}</span>
        <span class="wk-t">${esc(w.ten)}${w.moc ? ` <em>${esc(w.moc)}</em>` : ''}</span>
        <span class="wk-o"><b>Bạn có:</b> ${esc(w.sanPham)}</span>
        <span class="wk-x" aria-hidden="true"></span>
      </summary>
      <div class="wk-b">
        <div><h3>Nội dung</h3><ul>${li(w.hoc)}</ul></div>
        <div><h3>Thực hành</h3><p>${esc(w.lam)}</p></div>
      </div>
    </details>`).join('');

  const NHOM = { mentor: 'Mentor', 'hoc-vien': 'Học viên', 'lam-chung': 'Học viên và mentor' };
  function veDuAn(nhom) {
    const ds = D.duAn.filter((p) => !nhom || p.nhom === nhom);
    $('#works').innerHTML = ds.map((p, i) => `
      <article class="work${i === 0 ? ' big' : ''}">
        <figure><img src="${esc(p.anh)}" alt="Giao diện ${esc(p.ten)}"></figure>
        <div><h3>${esc(p.ten)}</h3><p>${esc(p.moTa)}</p><p class="by">${esc(p.nguoiLam)}</p>
        ${p.link ? ngoai('Mở ' + p.ten, p.link) : ''}</div>
      </article>`).join('');
  }
  veDuAn();
  const coNhom = Object.keys(NHOM).filter((k) => D.duAn.some((p) => p.nhom === k));
  if (coNhom.length > 1) {
    const loc = $('#loc');
    loc.hidden = false;
    loc.innerHTML = [['', 'Tất cả'], ...coNhom.map((k) => [k, NHOM[k]])]
      .map(([k, t], i) => `<button type="button" data-n="${k}" aria-pressed="${!i}">${t}</button>`).join('');
    loc.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      loc.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      veDuAn(b.dataset.n);
      document.dispatchEvent(new Event('ve-du-an'));
    };
    if (coNhom.includes('hoc-vien')) $('.works-next span').remove();
  }

  const [chinh, ...khac] = D.giangVien;
  const links = (g) => (g.lienKet || []).map(([t, u]) => ngoai(t, u)).join('');
  $('#teachers').innerHTML = `
    <article class="tc">
      <img class="tc-pic" src="${esc(chinh.anh)}" alt="${esc(chinh.ten)}" width="900" height="900" loading="lazy">
      <div class="tc-body">
        <h3>${esc(chinh.ten)}</h3><p class="role">${esc(chinh.vaiTro)}</p>
        <p>${esc(chinh.gioiThieu)}</p>
        <ul class="ticks">${li(chinh.thanhTich)}</ul>
        ${chinh.anhPhu ? `<div class="tc-sub">${chinh.anhPhu.map(([a, t]) => `<img src="${esc(a)}" alt="${esc(t)}" loading="lazy">`).join('')}</div>` : ''}
        <p class="links">${links(chinh)}</p>
      </div>
    </article>` + (khac.length ? `<div class="tcs">${khac.map((g) => `
      <article><img src="${esc(g.anh)}" alt="${esc(g.ten)}" loading="lazy"><h3>${esc(g.ten)}</h3>
      <p><b>${esc(g.vaiTro)}</b></p><p>${esc(g.gioiThieu)}</p><ul class="ticks">${li(g.thanhTich || [])}</ul>
      <p class="links">${links(g)}</p></article>`).join('')}</div>` : '');

  /* ---------- Demo: câu lệnh thành trang web ---------- */
  const screen = $('#screen');
  const tien = (n) => n.toLocaleString('vi-VN') + 'đ';
  const DEMO = {
    cafe: {
      db: [['mon', 'gia'], ['Cà phê sữa đá', '25000'], ['Bạc xỉu', '29000'], ['Trà đào cam sả', '35000']],
      api: "app.post('/don-hang', async (req) => {\n  const mon = await db.mon.tim(req.ids);\n  const tong = mon.reduce(\n    (t, m) => t + m.gia, 0);\n  return db.don.tao({ mon, tong });\n});",
      lenh: 'Làm web gọi món cho quán cà phê. Có menu, nút thêm món và tự cộng tiền.',
      ve() {
        const mon = [['Cà phê sữa đá', 25000], ['Bạc xỉu', 29000], ['Trà đào cam sả', 35000]];
        return `<div class="s-head"><strong>Cà phê đầu ngõ</strong></div>` +
          mon.map(([t, g]) => `<div class="s-row"><span>${t}</span><span>${tien(g)}</span><button type="button" data-g="${g}" aria-label="Thêm ${t}">+</button></div>`).join('') +
          `<div class="s-foot"><span id="tong" aria-live="polite">Chưa chọn món</span><button type="button" id="xoa">Xóa món</button></div>`;
      },
      noi() {
        let n = 0, t = 0; const o = $('#tong');
        const in_ = () => { o.textContent = n ? `${n} món, ${tien(t)}` : 'Chưa chọn món'; };
        screen.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { n++; t += +b.dataset.g; in_(); }; });
        $('#xoa').onclick = () => { n = t = 0; in_(); };
      },
    },
    lop: {
      db: [['ten', 'diem'], ['Bình', '7.5'], ['Chi', '9'], ['Dũng', '6'], ['Hà', '8.5']],
      api: "app.get('/diem', async (req) => {\n  const ds = await db.diem.cuaLop('10A');\n  if (req.xep === 'diem') {\n    ds.sort((a, b) => b.diem - a.diem);\n  }\n  return ds;\n});",
      lenh: 'Làm bảng điểm cho lớp học. Vẽ điểm thành thanh ngang, có nút xếp từ cao xuống thấp.',
      ve() {
        return `<div class="s-head"><strong>Điểm lớp 10A</strong><button type="button" id="xep">Xếp theo điểm</button></div><div id="bars"></div>`;
      },
      noi() {
        const goc = [['Bình', 7.5], ['Chi', 9], ['Dũng', 6], ['Hà', 8.5], ['Khoa', 7], ['Linh', 9.5]];
        let xep = false;
        const ve = () => {
          const d = xep ? [...goc].sort((a, b) => b[1] - a[1]) : goc;
          $('#bars').innerHTML = d.map(([t, v]) => `<div class="bar"><span>${t}</span><i style="width:${v * 10}%"></i><b>${String(v).replace('.', ',')}</b></div>`).join('');
          $('#xep').textContent = xep ? 'Xếp theo tên' : 'Xếp theo điểm';
        };
        ve();
        $('#xep').onclick = () => { xep = !xep; ve(); };
      },
    },
    bot: {
      db: [['cau_hoi', 'tra_loi'], ['Học online à?', 'Đúng rồi'], ['Cần biết code?', 'Nên biết'], ['Học xong có gì?', 'Web app']],
      api: "app.post('/chat', async (req) => {\n  const nguCanh = await timTaiLieu(req.hoi);\n  return ai.traLoi({\n    hoi: req.hoi,\n    nguCanh,\n  });\n});",
      lenh: 'Làm chatbot tư vấn khóa học. Khách bấm câu hỏi có sẵn là được trả lời ngay.',
      hoi: {
        'Học online à?': 'Đúng rồi, học trực tiếp qua mạng, 2 buổi mỗi tuần.',
        'Cần biết code không?': 'Bạn nên biết biến, hàm, vòng lặp và quen HTML/CSS.',
        'Học xong có gì?': 'Một web app có AI đang chạy, kèm portfolio từ 5 sản phẩm.',
      },
      ve() {
        return `<div class="s-head"><strong>Trợ lý khóa học</strong></div><div id="chat" aria-live="polite"><p class="msg">Chào bạn, bạn muốn hỏi gì?</p></div><div class="qs">${Object.keys(this.hoi).map((q) => `<button type="button">${q}</button>`).join('')}</div>`;
      },
      noi() {
        screen.querySelectorAll('.qs button').forEach((b) => {
          b.onclick = () => { $('#chat').innerHTML = `<p class="msg me">${b.textContent}</p><p class="msg">${this.hoi[b.textContent]}</p>`; };
        });
      },
    },
  };
  /* motion.js gọi dungDemo để dựng từng lớp; không có motion.js thì hiện bản hoàn chỉnh */
  window.DEMO = DEMO;
  window.dungDemo = (k) => {
    const d = DEMO[k];
    document.querySelectorAll('#demo .chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('#db').innerHTML = d.db.map((r) => `<div>${r.map((c) => `<span>${esc(c)}</span>`).join('')}</div>`).join('');
    $('#api').textContent = d.api;
    $('#prompt').textContent = d.lenh;
    $('#buoc').textContent = 'Xong. Trang này bấm được, bạn thử nhé.';
    screen.innerHTML = d.ve(); d.noi();
  };
  $('#demo .chips').onclick = (e) => { const b = e.target.closest('button'); if (b) (window.chayDemo || window.dungDemo)(b.dataset.k, true); };
  window.dungDemo('cafe');

  /* ---------- Đăng ký: soạn tin, sao chép, mở Zalo ---------- */
  $('#form').onsubmit = async (e) => {
    e.preventDefault();
    const ten = $('#f-ten').value.trim(), muon = $('#f-muon').value.trim();
    if (!ten) { $('#err').textContent = 'Nhập tên để mentor biết cách gọi bạn.'; $('#f-ten').focus(); return; }
    $('#err').textContent = '';
    const tin = `Chào mentor, mình là ${ten}. Mình muốn hỏi về khóa Vibe Coding.\nTrình độ: ${$('#f-trinh').value}.` + (muon ? `\nMình muốn xây: ${muon}` : '');
    const url = 'https://zalo.me/' + D.lienHe.zalo;
    let ok = false;
    try { await navigator.clipboard.writeText(tin); ok = true; } catch (_) { /* trình duyệt chặn: hiện tin để chép tay */ }
    if (ok) window.open(url, '_blank', 'noopener');
    const box = $('#done');
    box.hidden = false;
    box.innerHTML = `<b>${ok ? 'Đã sao chép. Dán vào khung chat Zalo rồi gửi:' : 'Chép tin này rồi gửi qua Zalo:'}</b>\n${esc(tin)}\n\n${ngoai('Mở Zalo ' + D.lienHe.zaloHienThi, url)}`;
  };
})();
