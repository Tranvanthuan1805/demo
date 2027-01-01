/* Chuyển động của trang. Mọi nội dung vẫn hiện đủ khi không có file này. */
(() => {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s) => document.querySelector(s);
  const $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const chuot = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let dung = false;      // người xem bấm "Dừng chuyển động"
  let trongHero = true;  // hero còn trên màn hình

  /* ---------- Hero: chữ vào ---------- */
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero h1 .ln > span', { yPercent: 115, duration: 1, stagger: 0.14 })
    .from('.lead', { y: 24, opacity: 0, duration: 0.7 }, 0.45)
    .from('.hero-cta .btn', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, clearProps: 'all' }, 0.6)
    .from('.tabs button, .show-f', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.1);

  /* ---------- Hero: nền sóng điểm, sáng lên quanh con trỏ ---------- */
  const cv = $('#nen'), cx = cv.getContext('2d');
  let W = 0, H = 0; const tro = { x: -999, y: -999 };
  const co = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  };
  co(); new ResizeObserver(co).observe(cv);
  let gio = 0;
  function veNen(t, dt) {
    if (dung || !trongHero) return;
    gio += dt / 1000;
    cx.clearRect(0, 0, W, H);
    const b = W < 700 ? 30 : 36;
    for (let y = b / 2; y < H; y += b) for (let x = b / 2; x < W; x += b) {
      const s = Math.sin(x * 0.008 + gio * 0.9) + Math.cos(y * 0.012 - gio * 0.7 + x * 0.003);
      const k = Math.max(0, 1 - Math.hypot(x - tro.x, y - tro.y) / 170);
      const r = 1 + (s + 2) * 0.45 + k * 2.4;
      cx.fillStyle = k > 0.02 ? `rgba(255,198,41,${0.25 + k * 0.7})` : `rgba(125,144,230,${0.12 + (s + 2) * 0.09})`;
      cx.beginPath(); cx.arc(x, y + s * 5, r, 0, 6.3); cx.fill();
    }
  }
  gsap.ticker.add(veNen);

  /* ---------- Hero: web thật xếp lớp 3D, tự cuộn và đổi lượt ---------- */
  const canh = $('#scene'), win = $$('.win'), dt = $$('.dt'), vach = $$('#tabs i b'), n = win.length;
  const GOC = { x: 0, y: 0, rotationY: -9, rotationX: 3, transformOrigin: '50% 60%' };
  const VI_TRI = [
    { autoAlpha: 1, xPercent: 0, yPercent: 0, z: 0, filter: 'brightness(1)', ...GOC },
    { autoAlpha: 1, xPercent: 5, yPercent: -15, z: -190, filter: 'brightness(0.62)', ...GOC },
    { autoAlpha: 1, xPercent: 10, yPercent: -31, z: -380, filter: 'brightness(0.36)', ...GOC },
    { autoAlpha: 0, xPercent: 15, yPercent: -46, z: -570, filter: 'brightness(0.2)', ...GOC },
  ];
  const cho = (i, k) => Math.min((i - k + n) % n, 3);
  let nay = 0, luot, tuChay = true;

  // Trang đang ở trước: cuộn xuống rồi về, thanh thời gian chạy, hết giờ thì sang web kế tiếp
  function chayLuot(k, tre = 0) {
    const anh = win[k].querySelector('.view img'), khung = win[k].querySelector('.view');
    const xa = Math.max(0, anh.offsetHeight - khung.offsetHeight);
    luot = gsap.timeline({ delay: tre, onComplete: () => { if (tuChay && !dung && trongHero) window.chuyenWeb((k + 1) % n); } });
    luot.fromTo(vach[k], { scaleX: 0 }, { scaleX: 1, duration: 7.5, ease: 'none' }, 0);
    if (xa > 8) luot.to(anh, { y: -xa, duration: 2.6, ease: 'power2.inOut' }, 1.4).to(anh, { y: 0, duration: 1.6, ease: 'power2.inOut' }, 5.6);
    else luot.fromTo(anh, { scale: 1 }, { scale: 1.07, duration: 7.5, ease: 'none' }, 0);
  }
  const loe = (k) => gsap.fromTo(win[k].querySelector('.glare'), { xPercent: -110, x: 0 }, { xPercent: 110, duration: 1.1, ease: 'power2.inOut' });
  const hienDT = (k, tre) => {
    if (dt[k].classList.contains('trong')) return;
    gsap.fromTo(dt[k], { x: 0, y: 0, yPercent: 60, rotationY: -38, rotationX: 3, z: 90, autoAlpha: 0 }, { yPercent: 0, rotationY: -9, autoAlpha: 1, duration: 0.95, delay: tre, ease: 'back.out(1.25)' });
  };

  window.chuyenWeb = (k, nguoiBam) => {
    if (nguoiBam) tuChay = false;
    if (k === nay) return;
    const cu = nay; nay = k;
    if (luot) luot.kill();
    gsap.killTweensOf([...win, ...dt, ...vach]);
    gsap.set(vach, { scaleX: 0 });
    window.chonWeb(k);
    gsap.set(dt, { visibility: 'inherit' });
    dt.forEach((d, i) => { if (i !== cu) gsap.set(d, { autoAlpha: 0 }); });
    if (dung) { win.forEach((w, i) => gsap.set(w, { ...VI_TRI[cho(i, k)], zIndex: 3 - cho(i, k) })); gsap.set(dt[cu], { autoAlpha: 0 }); gsap.set(dt[k], { ...GOC, z: 90, yPercent: 0, autoAlpha: 1 }); gsap.set(vach[k], { scaleX: 1 }); return; }
    gsap.to(dt[cu], { yPercent: 45, autoAlpha: 0, duration: 0.4, ease: 'power2.in' });
    // Web cũ bay ra trước, sang trái, rồi quay lại ở cuối hàng
    gsap.set(win[cu], { zIndex: 4 });
    gsap.timeline()
      .to(win[cu], { xPercent: -46, z: 170, rotationY: 34, autoAlpha: 0, duration: 0.75, ease: 'power2.in' })
      .set(win[cu], { ...VI_TRI[cho(cu, k)], autoAlpha: 0, z: -620, zIndex: 3 - cho(cu, k) })
      .to(win[cu].querySelector('.view img'), { y: 0, scale: 1, duration: 0.01 })
      .to(win[cu], { ...VI_TRI[cho(cu, k)], duration: 0.8, ease: 'power3.out' });
    win.forEach((w, i) => { if (i !== cu) { gsap.set(w, { zIndex: 3 - cho(i, k) }); gsap.to(w, { ...VI_TRI[cho(i, k)], duration: 1.15, delay: 0.25, ease: 'power3.inOut' }); } });
    gsap.delayedCall(1.05, () => { if (nay === k) loe(k); });
    hienDT(k, 1);
    chayLuot(k, 1.1);
  };

  // Vào trang: ba cửa sổ bay từ xa tới, xòe thành hàng
  win.forEach((w, i) => gsap.fromTo(w, { x: 0, y: 0, xPercent: 40, yPercent: 30, z: -1500, rotationY: -65, rotationX: 22, autoAlpha: 0, filter: VI_TRI[cho(i, 0)].filter, transformOrigin: '50% 60%', zIndex: 3 - cho(i, 0) },
    { ...VI_TRI[cho(i, 0)], duration: 1.5, delay: 0.25 + cho(i, 0) * 0.16, ease: 'power3.out' }));
  hienDT(0, 1.35);
  gsap.delayedCall(1.5, () => loe(0));
  chayLuot(0, 1.7);

  // Cả khối lơ lửng nhẹ và nghiêng theo con trỏ
  const troi = gsap.to('.stage', { y: -10, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true });
  if (chuot) {
    const nx = gsap.quickTo(canh, 'rotationY', { duration: 0.9, ease: 'power2' }), ny = gsap.quickTo(canh, 'rotationX', { duration: 0.9, ease: 'power2' });
    $('#hero').addEventListener('pointermove', (e) => {
      const r = cv.getBoundingClientRect(); tro.x = e.clientX - r.left; tro.y = e.clientY - r.top;
      if (dung) return;
      nx((tro.x / r.width - 0.5) * 12); ny((0.5 - tro.y / r.height) * 9);
    });
    $('#hero').addEventListener('pointerleave', () => { tro.x = tro.y = -999; nx(0); ny(0); });
  }

  /* ---------- Dải công nghệ: chạy ngang, nhanh theo tốc độ cuộn ---------- */
  const bang = gsap.to('#band', { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
  let ve1;
  ScrollTrigger.create({
    onUpdate: (s) => {
      if (dung) return;
      bang.timeScale(1 + Math.min(5, Math.abs(s.getVelocity()) / 350));
      clearTimeout(ve1); ve1 = setTimeout(() => gsap.to(bang, { timeScale: 1, duration: 0.8 }), 90);
    },
  });

  $('#dung').onclick = (e) => {
    dung = !dung;
    e.target.setAttribute('aria-pressed', dung);
    e.target.textContent = dung ? 'Chạy lại chuyển động' : 'Dừng chuyển động';
    if (dung) { bang.pause(); troi.pause(); if (luot) luot.pause(); }
    else { bang.play(); troi.play(); tuChay = true; if (luot) luot.kill(); chayLuot(nay); }
  };
  ScrollTrigger.create({ trigger: '#hero', start: 'top bottom', end: 'bottom top', onToggle: (s) => {
    trongHero = s.isActive;
    if (dung || !luot) return;
    if (s.isActive) { if (luot.progress() === 1 && tuChay) chayLuot(nay); else luot.play(); } else luot.pause();
  } });

  /* ---------- Thanh đọc và mục đang xem ---------- */
  gsap.to('#read', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  $$('.nav a').forEach((a) => ScrollTrigger.create({
    trigger: a.getAttribute('href'), start: 'top 45%', end: 'bottom 45%', toggleClass: { targets: a, className: 'now' },
  }));

  /* ---------- Từng phần của trang ---------- */
  const khi = (trigger, start = 'top 82%') => ({ trigger, start, once: true });

  // Tiêu đề mở từ trái sang
  $$('.sec h2, .da-head h2, .join h2').forEach((h) => gsap.from(h, { clipPath: 'inset(-20% 100% -20% 0)', x: -24, duration: 0.9, ease: 'power3.inOut', clearProps: 'all', scrollTrigger: khi(h) }));

  // Số đếm
  $$('[data-dem]').forEach((s) => {
    const o = { n: 0 }, d = +s.dataset.dem;
    gsap.to(o, { n: d, duration: 1.3, ease: 'power2.out', onUpdate: () => { s.textContent = Math.round(o.n); }, scrollTrigger: khi('.facts', 'top 90%') });
  });
  gsap.from('.facts dl > div', { y: 30, opacity: 0, stagger: 0.1, duration: 0.6, scrollTrigger: khi('.facts', 'top 90%') });

  // Cam kết: hai nửa ghép lại thành một bản thỏa thuận, dấu tích chạy lần lượt
  gsap.timeline({ scrollTrigger: khi('.deal', 'top 75%') })
    .from('.deal-a', { xPercent: -12, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.deal-b', { xPercent: 24, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0)
    .from('.deal-b li', { x: 20, opacity: 0, stagger: 0.12, duration: 0.4 }, 0.6);
  $$('.ticks').forEach((u) => {
    const ds = $$('li', u); ds.forEach((l) => l.classList.add('cho'));
    ScrollTrigger.create({ ...khi(u, 'top 80%'), onEnter: () => ds.forEach((l, i) => setTimeout(() => l.classList.remove('cho'), 250 + i * 150)) });
  });

  // Lộ trình: vạch vàng chạy theo cuộn, tuần nào tới thì sáng
  gsap.fromTo('#rail', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.road-w', start: 'top 62%', end: 'bottom 62%', scrub: 0.4 } });
  $$('.wk').forEach((w) => {
    ScrollTrigger.create({ trigger: w, start: 'top+=34 62%', onEnter: () => w.classList.add('toi'), onLeaveBack: () => w.classList.remove('toi') });
    gsap.from($$('.wk-n, .wk-t, .wk-o', w), { x: 40, opacity: 0, stagger: 0.07, duration: 0.55, ease: 'power3.out', scrollTrigger: khi(w, 'top 88%') });
    // Mở, đóng mượt
    const than = $('.wk-b') && w.querySelector('.wk-b');
    w.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      const mo = !w.open || w.dataset.dong;
      gsap.killTweensOf(than);
      if (mo) {
        delete w.dataset.dong; w.open = true;
        gsap.fromTo(than, { height: than.offsetHeight < than.scrollHeight ? than.offsetHeight : 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'height,opacity', onComplete: () => ScrollTrigger.refresh() });
        gsap.from($$('li, p', than), { x: 16, opacity: 0, stagger: 0.05, duration: 0.35, clearProps: 'all' });
      } else {
        w.dataset.dong = 1;
        gsap.to(than, { height: 0, paddingBottom: 0, opacity: 0, duration: 0.3, ease: 'power2.inOut', onComplete: () => { w.open = false; delete w.dataset.dong; gsap.set(than, { clearProps: 'all' }); ScrollTrigger.refresh(); } });
      }
    });
  });

  // Dự án: các thẻ màu xếp chồng theo cuộn. Trang mẫu tự cuộn, thẻ cũ lùi ra sau và tối dần
  let ctx;
  function duAn() {
    if (ctx) ctx.revert();
    if (innerHeight <= 560) return;
    ctx = gsap.context(() => {
      const the = $$('.work');
      the.forEach((w, i) => {
        const $w = (s) => w.querySelector(s);
        const anh = $w('.view img'), khung = $w('.khung'), dtw = $w('.dt-w'), chu = $w('h3');
        // Vào: cửa sổ dựng lên từ mặt phẳng nghiêng, điện thoại bay chéo, chữ trượt
        const vao = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: w, start: 'top 95%', end: 'top 5%', scrub: 0.6 } });
        vao.fromTo(khung, { rotationX: 48, rotationY: i % 2 ? 16 : -16, z: -320, yPercent: 34, transformPerspective: 1500 }, { rotationX: 0, rotationY: 0, z: 0, yPercent: 0 }, 0)
          .fromTo(chu, { xPercent: (i % 2 ? 1 : -1) * (innerWidth < 960 ? 0 : 20), y: 60 }, { xPercent: 0, y: 0 }, 0)
          .fromTo($w('.work-t').querySelectorAll('p'), { y: 90 }, { y: 0, stagger: 0.06 }, 0.1);
        if (dtw) vao.fromTo(dtw, { yPercent: 120, rotation: 24 }, { yPercent: 0, rotation: 0 }, 0.2);
        // Ở lại: trang mẫu cuộn bên trong khung theo tay người xem
        const cuon = { trigger: '.works', start: () => `top+=${(i - 0.25) * w.offsetHeight} top`, end: () => `top+=${(i + 0.9) * w.offsetHeight} top`, scrub: 0.5, invalidateOnRefresh: true };
        gsap.fromTo(anh, { y: 0 }, { y: () => -Math.max(0, anh.offsetHeight - $w('.view').offsetHeight), ease: 'none', scrollTrigger: cuon });
        // Ra: thẻ kế phủ lên, thẻ này thu nhỏ, ngả ra sau
        if (i === the.length - 1) return;
        const tat = document.createElement('i'); tat.className = 'tat'; w.append(tat);
        const dau = () => `top+=${i * w.offsetHeight} top`, cuoi = () => `top+=${(i + 1) * w.offsetHeight} top`;
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.works', start: dau, end: cuoi, scrub: 0.4, invalidateOnRefresh: true } })
          .to($w('.work-in'), { scale: 0.86, rotationX: 10, yPercent: -7, transformPerspective: 1400, transformOrigin: '50% 30%' }, 0)
          .to(tat, { opacity: 0.6 }, 0);
      });
    });
  }
  duAn();
  document.addEventListener('doi-lop', () => {
    gsap.fromTo('#lop-b > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out', clearProps: 'all', onComplete: () => ScrollTrigger.refresh() });
  });
  document.addEventListener('ve-du-an', () => { duAn(); ScrollTrigger.refresh(); });

  // Giảng viên
  gsap.from('.tc-pic', { yPercent: 12, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: khi('.tc', 'top 75%') });
  gsap.from('.tc-body > *', { y: 26, opacity: 0, stagger: 0.09, duration: 0.6, ease: 'power3.out', scrollTrigger: khi('.tc-body', 'top 78%') });
  $$('.tc-sub img').forEach((i, n) => gsap.from(i, { rotation: n ? 7 : -7, scale: 0.8, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: khi('.tc-sub', 'top 88%') }));

  // Học phí: từng từ bật lên, nút nhịp nhẹ
  const gia = $('#price');
  gia.innerHTML = gia.textContent.split(' ').map((t) => `<span style="display:inline-block">${t}</span>`).join(' ');
  gsap.from('#price span', { y: 40, rotation: 6, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'back.out(1.8)', scrollTrigger: khi(gia, 'top 88%') });
  gsap.to('#hoi-phi', { scale: 1.04, duration: 0.45, repeat: 5, yoyo: true, ease: 'sine.inOut', scrollTrigger: khi('#hoi-phi', 'top 75%') });

  // Form đăng ký
  gsap.from('#form', { y: 70, rotation: 2.5, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: khi('.join', 'top 65%') });

  addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
