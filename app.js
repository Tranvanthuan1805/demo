(() => {
  const D = window.NOI_DUNG;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
  const ngoai = (ten, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(ten)}</a>`;

  /* ---------- Nội dung ---------- */
  $('#price').textContent = D.hocPhi;
  $('#hoi-phi').href = 'https://zalo.me/' + D.lienHe.zalo;
  const cn = D.congNghe.map(([t, i]) => `<li><img${['TypeScript', 'Next.js'].includes(t) ? ' class="nen-dac"' : ''} src="${esc(i)}" alt="" width="26" height="26">${esc(t)}</li>`).join('');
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
        ${w.buoi.map((b, k) => `<div><h3>Buổi ${i * 2 + k + 1}: ${esc(b.ten)}</h3><ul>${li(b.hoc)}</ul></div>`).join('')}
        <p class="wk-l"><b>Bài làm trong tuần:</b> ${esc(w.lam)}</p>
      </div>
    </details>`).join('');

  const NHOM = { mau: 'Dự án mẫu', mentor: 'Mentor', 'hoc-vien': 'Học viên', 'lam-chung': 'Học viên và mentor' };
  function veDuAn(nhom) {
    const ds = D.duAn.filter((p) => !nhom || p.nhom === nhom);
    $('#works').innerHTML = ds.map((p, i) => `
      <article class="work" style="--nen:${esc(p.mau || '#14215C')};--i:${i}">
        <div class="work-in wrap">
          <div class="work-t"><h3>${esc(p.ten)}</h3><p>${esc(p.moTa)}</p><p class="by">${esc(p.nguoiLam)}</p>
          ${p.link ? ngoai('Mở ' + p.ten, p.link) : ''}</div>
          <div class="work-v"><div class="khung"><div class="bar-w"><i></i><i></i><i></i><span>${esc(p.ten)}</span></div>
            <div class="view"><img src="${esc(p.anh)}" alt="Giao diện ${esc(p.ten)}" loading="lazy" width="1440" height="900"></div></div>
            ${p.anhDT ? `<div class="dt-w"><img src="${esc(p.anhDT)}" alt="${esc(p.ten)} trên điện thoại" loading="lazy" width="490" height="985"></div>` : ''}</div>
        </div>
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

  /* ---------- Ba lớp ---------- */
  $('#lop-t').innerHTML = D.lop.map((l, i) => `<button type="button" role="tab" id="lop-${i}" aria-controls="lop-b">${esc(l.ten)}</button>`).join('');
  const nutLop = [...document.querySelectorAll('#lop-t button')];
  window.chonLop = (k) => {
    const l = D.lop[k];
    nutLop.forEach((b, i) => { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; });
    $('#lop-b').setAttribute('aria-labelledby', 'lop-' + k);
    $('#lop-b').innerHTML = `<div><h3>${esc(l.anh)}</h3><p>${esc(l.hop)}</p></div>
      <div><h4>Bạn có thể làm</h4><ul>${li(l.lam)}</ul></div>
      <div><h4>Bạn mang về</h4><p>${esc(l.duoc)}</p></div>`;
    $('#f-trinh').selectedIndex = k;
    document.dispatchEvent(new Event('doi-lop'));
  };
  nutLop.forEach((b, i) => {
    b.onclick = () => window.chonLop(i);
    b.onkeydown = (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      const k = (i + d + nutLop.length) % nutLop.length; window.chonLop(k); nutLop[k].focus();
    };
  });
  window.chonLop(0);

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

  /* ---------- Hero: các web thật xếp lớp ---------- */
  $('#scene').innerHTML = D.hero.map((w) => `
    <div class="win"><div class="bar-w"><i></i><i></i><i></i><span>${esc(w.diaChi)}</span></div>
    <div class="view"><img src="${esc(w.anh)}" alt="Giao diện ${esc(w.ten)}"></div><b class="glare"></b></div>`).join('') +
    D.hero.map((w) => (w.anhDT ? `<div class="dt"><img src="${esc(w.anhDT)}" alt="${esc(w.ten)} trên điện thoại"></div>` : '<div class="dt trong"></div>')).join('');
  $('#tabs').innerHTML = D.hero.map((w) => `<button type="button"><span>${esc(w.ten)}</span><i><b></b></i></button>`).join('');
  const win = [...document.querySelectorAll('.win')], dt = [...document.querySelectorAll('.dt')], tab = [...document.querySelectorAll('#tabs button')];
  window.chonWeb = (k) => {
    win.forEach((w, i) => { const v = (i - k + win.length) % win.length; w.dataset.v = Math.min(v, 3); w.setAttribute('aria-hidden', v !== 0); });
    dt.forEach((d, i) => d.classList.toggle('hien', i === k));
    tab.forEach((t, i) => t.setAttribute('aria-pressed', i === k));
    $('#ghi-chu').textContent = D.hero[k].ghiChu;
  };
  tab.forEach((t, i) => { t.onclick = () => (window.chuyenWeb || window.chonWeb)(i, true); });
  window.chonWeb(0);

  /* ---------- Đăng ký: soạn tin, sao chép, mở Zalo ---------- */
  $('#form').onsubmit = async (e) => {
    e.preventDefault();
    const ten = $('#f-ten').value.trim(), muon = $('#f-muon').value.trim();
    if (!ten) { $('#err').textContent = 'Nhập tên để mentor biết cách gọi bạn.'; $('#f-ten').focus(); return; }
    $('#err').textContent = '';
    const tin = `Chào mentor, mình tên ${ten}. Mình muốn hỏi về khóa Vibe Coding.\nMình là: ${$('#f-trinh').value}. Muốn học: ${$('#f-kieu').value}.` + (muon ? `\nMình muốn xây: ${muon}` : '');
    const url = 'https://zalo.me/' + D.lienHe.zalo;
    let ok = false;
    try { await navigator.clipboard.writeText(tin); ok = true; } catch (_) { /* trình duyệt chặn: hiện tin để chép tay */ }
    if (ok) window.open(url, '_blank', 'noopener');
    const box = $('#done');
    box.hidden = false;
    box.innerHTML = `<b>${ok ? 'Đã sao chép. Dán vào khung chat Zalo rồi gửi:' : 'Chép tin này rồi gửi qua Zalo:'}</b>\n${esc(tin)}\n\n${ngoai('Mở Zalo ' + D.lienHe.zaloHienThi, url)}`;
  };
})();
