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
    .from('.ask', { y: -30, opacity: 0, duration: 0.8 }, 0.25);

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

  /* ---------- Hero: câu lệnh, ba lớp 3D, ghép thành trang ---------- */
  const canh = $('#scene'), db = $('.pl-db'), api = $('.pl-api'), ui = $('.pl-ui'), buoc = $('#buoc');
  const THU_TU = ['cafe', 'lop', 'bot'];
  let tl, tuChay = true, phang = false, hienTai = 'cafe';
  const noi = (s) => () => { buoc.textContent = s; };
  const nho = () => innerWidth < 600;

  window.chayDemo = (k, nguoiBam) => {
    if (nguoiBam) tuChay = false;
    hienTai = k; phang = false;
    if (tl) tl.kill();
    window.dungDemo(k);
    if (dung) { gsap.set([canh, ui], { clearProps: 'all' }); gsap.set([db, api], { clearProps: 'all' }); return; }
    const o = $('#prompt'), chu = DEMO[k].lenh.split(' '), dem = { n: 0 };
    const con = [...$('#screen').children].flatMap((c) => (c.id === 'bars' ? [...c.children] : [c]));
    const vach = k === 'lop' ? $$('#screen .bar i') : [];
    const code = $('#api'), ma = code.textContent, go = { n: 0 };
    o.textContent = ''; code.textContent = '';
    const z = nho() ? 84 : 128, ti = nho() ? 0.58 : 0.64;
    gsap.set([db, api, ui], { autoAlpha: 0, x: 0, y: 0, pointerEvents: 'none' });
    gsap.set(canh, { rotationX: 54, rotationY: 0, rotationZ: -34, scale: ti, y: nho() ? 20 : 30 });
    tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      .call(noi('AI đang đọc yêu cầu'), null, 0)
      .to(dem, { n: chu.length, duration: chu.length * 0.06, ease: 'none', onUpdate: () => { o.textContent = chu.slice(0, Math.ceil(dem.n)).join(' '); } }, 0.1)
      .addLabel('lop', '>0.1')
      .call(noi('Dựng cơ sở dữ liệu'), null, 'lop')
      .fromTo(db, { z: 420, autoAlpha: 0 }, { z: -z, autoAlpha: 1, duration: 0.75 }, 'lop')
      .from('#db div', { opacity: 0, x: -30, stagger: 0.07, duration: 0.35 }, 'lop+=0.35')
      .call(noi('Viết API'), null, 'lop+=0.85')
      .fromTo(api, { z: 480, autoAlpha: 0 }, { z: 0, autoAlpha: 0.96, duration: 0.75 }, 'lop+=0.85')
      .to(go, { n: ma.length, duration: 0.9, ease: 'none', onUpdate: () => { code.textContent = ma.slice(0, go.n | 0); } }, 'lop+=1.15')
      .call(noi('Ghép giao diện'), null, 'lop+=1.95')
      .fromTo(ui, { z: 540, autoAlpha: 0 }, { z, autoAlpha: 0.97, duration: 0.8 }, 'lop+=1.95')
      .to(canh, { rotationZ: -28, duration: 2.9, ease: 'none' }, 'lop')
      .addLabel('ghep', 'lop+=2.95')
      .to(canh, { rotationX: 0, rotationZ: 0, scale: 1, y: 0, duration: 1, ease: 'power3.inOut' }, 'ghep')
      .to([db, api, ui], { z: 0, duration: 1, ease: 'power3.inOut' }, 'ghep')
      .to([db, api], { autoAlpha: 0, duration: 0.3 }, 'ghep+=0.65')
      .to(ui, { autoAlpha: 1, duration: 0.3 }, 'ghep+=0.5')
      .from(con, { y: 16, opacity: 0, stagger: 0.07, duration: 0.45, clearProps: 'transform,opacity' }, 'lop+=2.3')
      .set(ui, { pointerEvents: 'auto' })
      .call(() => { phang = true; buoc.textContent = 'Xong. Trang này bấm được, bạn thử nhé.'; })
      .call(() => { if (tuChay && !dung && trongHero) window.chayDemo(THU_TU[(THU_TU.indexOf(k) + 1) % 3]); }, null, '+=6');
    if (vach.length) tl.from(vach, { scaleX: 0, transformOrigin: '0 50%', stagger: 0.07, duration: 0.6, clearProps: 'transform' }, 'lop+=2.4');
  };
  window.chayDemo('cafe');
  $('#screen').addEventListener('pointerenter', () => { if (phang) tuChay = false; });
  $('#screen').addEventListener('focusin', () => { tuChay = false; });

  if (chuot) {
    const nx = gsap.quickTo(canh, 'rotationY', { duration: 0.6, ease: 'power2' }), ny = gsap.quickTo(canh, 'rotationX', { duration: 0.6, ease: 'power2' });
    $('#hero').addEventListener('pointermove', (e) => {
      const r = cv.getBoundingClientRect(); tro.x = e.clientX - r.left; tro.y = e.clientY - r.top;
      if (!phang || dung) return;
      nx((tro.x / r.width - 0.5) * 9); ny((0.5 - tro.y / r.height) * 7);
    });
    $('#hero').addEventListener('pointerleave', () => { tro.x = tro.y = -999; if (phang) { nx(0); ny(0); } });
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
    if (dung) { bang.pause(); if (tl) tl.progress(1, true).kill(); window.chayDemo(hienTai); }
    else { bang.play(); tuChay = true; window.chayDemo(hienTai); }
  };
  ScrollTrigger.create({ trigger: '#hero', start: 'top bottom', end: 'bottom top', onToggle: (s) => {
    trongHero = s.isActive;
    if (s.isActive && phang && tuChay && !dung) window.chayDemo(hienTai);
  } });

  /* ---------- Thanh đọc và mục đang xem ---------- */
  gsap.to('#read', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  $$('.nav a').forEach((a) => ScrollTrigger.create({
    trigger: a.getAttribute('href'), start: 'top 45%', end: 'bottom 45%', toggleClass: { targets: a, className: 'now' },
  }));

  /* ---------- Từng phần của trang ---------- */
  const khi = (trigger, start = 'top 82%') => ({ trigger, start, once: true });

  // Tiêu đề mở từ trái sang
  $$('.sec h2, .join h2').forEach((h) => gsap.from(h, { clipPath: 'inset(-20% 100% -20% 0)', x: -24, duration: 0.9, ease: 'power3.inOut', clearProps: 'all', scrollTrigger: khi(h) }));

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

  // Dự án: ảnh mở như rèm, nghiêng theo con trỏ
  function duAn() {
    $$('.work').forEach((w) => {
      const f = w.querySelector('figure');
      gsap.from(f, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut', clearProps: 'clipPath', scrollTrigger: khi(w) });
      gsap.from(f.nextElementSibling.children, { y: 22, opacity: 0, stagger: 0.07, duration: 0.5, delay: 0.45, clearProps: 'all', scrollTrigger: khi(w) });
      if (!chuot) return;
      const a = gsap.quickTo(f, 'rotationY', { duration: 0.5 }), b = gsap.quickTo(f, 'rotationX', { duration: 0.5 });
      gsap.set(f, { transformPerspective: 900 });
      f.onpointermove = (e) => { const r = f.getBoundingClientRect(); a(((e.clientX - r.left) / r.width - 0.5) * 10); b((0.5 - (e.clientY - r.top) / r.height) * 10); };
      f.onpointerleave = () => { a(0); b(0); };
    });
  }
  duAn();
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
