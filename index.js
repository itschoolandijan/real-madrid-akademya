'use strict';

/* ========== MA'LUMOTLAR (administrator shu yerni o'zgartiradi) ========== */
const SCHEDULE_DAYS = ['Dushanba', 'Chorshanba', 'Juma', 'Shanba'];
const SLOTS = { m: '08:00–10:00', d: '14:00–16:00', e: '17:00–19:00' };
// Har bir guruh uchun: qaysi kunda qaysi vaqt ("m" ertalab, "d" kunduz, "e" kechki)
const SCHEDULE = {
  '7–9 yosh':   { Dushanba: 'm', Chorshanba: 'm', Juma: 'm', Shanba: 'm' },
  '10–12 yosh': { Dushanba: 'd', Chorshanba: 'd', Juma: 'd', Shanba: 'm' },
  '13–15 yosh': { Dushanba: 'e', Chorshanba: 'd', Juma: 'e', Shanba: 'd' },
  '16–18 yosh': { Dushanba: 'e', Chorshanba: 'e', Juma: 'e', Shanba: 'e' },
  '19–25 yosh': { Dushanba: 'e', Chorshanba: 'e', Juma: 'e', Shanba: 'd' }
};
// Telegram bildirishnomasi uchun O'Z serveringiz manzili. Bot tokenini bu faylga YOZMANG.
const ORDER_ENDPOINT = '';

const HERO = [
  { src: 'images/hero-stadium.jpg', alt: 'Futbol stadioni' },
  { src: 'images/hero-training.jpg', alt: 'Bolalar futbol mashg‘ulotida' },
  { src: 'images/hero-coaches.jpg', alt: 'Murabbiylar' },
  { src: 'images/hero-pitch.jpg', alt: 'Futbol maydoni' }
];
const KIDS = [['Bolalar to‘p bilan mashq qilmoqda', 'kids-1.jpg'], ['Murabbiy bolalarga futbol o‘rgatmoqda', 'kids-2.jpg'], ['Bolalar darvozaga zarba bermoqda', 'kids-3.jpg'], ['Bolalar jamoa bo‘lib mashq qilmoqda', 'kids-4.jpg'], ['Bolalar stadionda yugurmoqda', 'kids-5.jpg'], ['Darvozabon mashq qilmoqda', 'kids-6.jpg']];
const PITCH_STATS = [['105 m', 'maydon uzunligi'], ['68 m', 'maydon eni'], ['2,44 m', 'darvoza balandligi'], ['7,32 m', 'darvoza eni']];
const ACADEMY = [
  ['fa-bullseye', 'Akademiyaning maqsadi', 'Bolalarni futbolga yaxshi ko‘rish bilan o‘rgatish va kelajak futbolchilarini tarbiyalash.'],
  ['fa-futbol', 'Futbol ta’limi', 'Bosqichma-bosqich, yoshga mos o‘quv dasturi.'],
  ['fa-magnifying-glass', 'Iste’dodlarni aniqlash', 'Muntazam kuzatuv va test o‘yinlari orqali.'],
  ['fa-dumbbell', 'Jismoniy tayyorgarlik', 'Tezlik, chidamlilik va koordinatsiya mashqlari.'],
  ['fa-chess-knight', 'Texnik va taktik tayyorgarlik', 'To‘p bilan ishlash, pozitsiya va o‘yinni o‘qish.'],
  ['fa-people-group', 'Jamoaviy ishlash', 'Hamkorlik, o‘zaro hurmat va umumiy maqsad.'],
  ['fa-medal', 'Intizom va sport madaniyati', 'Vaqtga rioya, halollik va hakamga hurmat.']
];
const PLAYERS = [
  ['Demo Futbolchi 1', '7–9 yosh', 'Darvozabon', 'Refleksi tez, yosh darvozabon.'],
  ['Demo Futbolchi 2', '13–15 yosh', 'Darvozabon', 'To‘pni oyoq bilan yaxshi uzatadi.'],
  ['Demo Futbolchi 3', '10–12 yosh', 'Himoyachi', 'Kuchli duellar, aniq pozitsiya.'],
  ['Demo Futbolchi 4', '16–18 yosh', 'Himoyachi', 'Hujumni erta to‘xtatuvchi markaziy himoyachi.'],
  ['Demo Futbolchi 5', '13–15 yosh', 'Yarim himoyachi', 'Aniq pas va o‘yin ko‘rish qobiliyati.'],
  ['Demo Futbolchi 6', '16–18 yosh', 'Yarim himoyachi', 'Maydon markazidagi tashkilotchi.'],
  ['Demo Futbolchi 7', '10–12 yosh', 'Hujumchi', 'Tezkor va zarbasi aniq.'],
  ['Demo Futbolchi 8', '16–18 yosh', 'Hujumchi', 'Jarima maydonida sovuqqon.']
];
const GROUPS = [
  ['7–9 yosh', 'Futbolning boshlang‘ich asoslari', ['Futbol asoslari', 'To‘p bilan ishlash', 'Oddiy paslar', 'Harakat koordinatsiyasi']],
  ['10–12 yosh', 'Texnika va to‘p nazorati', ['Futbol texnikasi', 'To‘p nazorati', 'Tezlik', 'Pas va zarbalar']],
  ['13–15 yosh', 'Taktika va jamoaviy o‘yin', ['Taktik tayyorgarlik', 'Jamoaviy o‘yin', 'Himoya va hujum', 'O‘yin strategiyasi']],
  ['16–18 yosh', 'Yuqori darajadagi futbol tayyorgarligi', ['Yuqori darajadagi tayyorgarlik', 'Professional o‘yin taktikasi', 'Musobaqalarga tayyorgarlik', 'Individual rivojlanish']],
  ['19–25 yosh', 'Katta yoshdagi havaskor va rivojlanish guruhi', ['Havaskor o‘yinlar', 'Texnikani takomillashtirish', 'Jismoniy shakl', 'Jamoaviy ligalar']]
];
const COACHES = [
  ['Demo Murabbiy A', 'Bosh murabbiy', 'Barcha guruhlar', 'Tajriba: [to‘ldiring]'],
  ['Demo Murabbiy B', 'Yoshlar murabbiyi', '7–12 yosh', 'Tajriba: [to‘ldiring]'],
  ['Demo Murabbiy C', 'Texnik tayyorgarlik murabbiyi', '10–15 yosh', 'Tajriba: [to‘ldiring]'],
  ['Demo Murabbiy D', 'Darvozabonlar murabbiyi', 'Barcha guruhlar', 'Tajriba: [to‘ldiring]'],
  ['Demo Murabbiy E', 'Jismoniy tayyorgarlik murabbiyi', '13–18 yosh', 'Tajriba: [to‘ldiring]']
];
const ODIL_FACTS = [['108', 'terma jamoadagi o‘yinlar'], ['21', 'terma jamoadagi gollar'], ['4 marta', 'O‘zbekiston yil futbolchisi'], ['2018', 'Xitoy Superligasi chempionligi']];
const ODIL_PROFILE = [['To‘liq ismi', 'Odil Alimjonovich Ahmedov'], ['Tug‘ilgan sanasi', '25-noyabr 1987-yil'], ['Tug‘ilgan joyi', 'Namangan, O‘zbekiston'], ['Hozirgi yoshi', '__AGE__'], ['Pozitsiyasi', 'Yarim himoyachi'], ['Bo‘yi', 'Taxminan 1,80 m'], ['Otasi', 'Alimjon (ayrim manbalarda Olimjon) Ahmedov — yozilishi tasdiqlanmagan'], ['Onasi', 'Ochiq manbalarda ma’lumot topilmadi']];
const ODIL_EARLY = ['Bolaligidan futbolga qiziqqan.', 'Yoshligida Navbahor bilan bog‘liq futbol muhitida bo‘lgan (tekshirilsin).', 'Taxminan 13 yoshida Toshkentga kelgan (tekshirilsin).', 'Navbahor va Lokomotiv yoshlar tizimida shug‘ullangan (tekshirilsin).', 'Keyin Paxtakor tizimiga o‘tgan.', '2006-yilda Paxtakor asosiy jamoasida professional faoliyatini boshlagan.', '2007-yilda O‘zbekiston terma jamoasida debyut qilgan.'];
const ODIL_HONORS = ['O‘zbekiston chempionligi (Paxtakor).', 'O‘zbekiston kubogi.', '2018-yil Xitoy Superligasi chempionligi (Shanghai SIPG).', 'O‘zbekistonning yil futbolchisi (4 marta).', '“Xizmat ko‘rsatgan sportchi” unvoni — rasmiy manbada tekshirilsin.'];
const ODIL_TIMELINE = [
  ['1987', '25-noyabr: Namanganda tug‘ilgan.'],
  ['2006–2011', 'Paxtakor: professional faoliyat boshlanishi. 2007-yilda terma jamoada debyut.'],
  ['2011–2014', 'Anji (Maxachqala, Rossiya).'],
  ['2014–2017', 'Krasnodar (Rossiya). 2015-yildan terma jamoa sardori.'],
  ['2017–2021', 'Shanghai SIPG (Xitoy). 2018-yilda Xitoy Superligasi chempioni.'],
  ['2020', 'Tianjin TEDA — ijara asosida.'],
  ['2021', 'Cangzhou Mighty Lions. Iyunda terma jamoadan, 18-dekabrda professional futboldan nafaqaga chiqqan.']
];
const ODIL_PHOTOS = ['odil-1.jpg', 'odil-2.jpg', 'odil-3.jpg', 'odil-4.jpg'];
const TOURNAMENTS = [
  ['Yoshlar kuboki (DEMO)', 'Demo turnir', '7–12 yosh bo‘yicha namunaviy musobaqa.', 'fa-trophy'],
  ['Bahorgi liga (DEMO)', 'Demo turnir', 'Namunaviy jamoaviy g‘alaba: 3-o‘rin.', 'fa-medal'],
  ['Yoz festivali (DEMO)', 'Demo turnir', 'Namunaviy natija: 1-o‘rin, kubok.', 'fa-award'],
  ['Kuz chempionati (DEMO)', 'Demo turnir', '16–18 yosh uchun namunaviy chempionat.', 'fa-futbol']
];
const GALLERY = [
  ['Stadionlar', 'gal-stadium-1.jpg'], ['Stadionlar', 'gal-stadium-2.jpg'],
  ['Yosh futbolchilar', 'gal-kids-1.jpg'], ['Yosh futbolchilar', 'gal-kids-2.jpg'],
  ['Mashg‘ulotlar', 'gal-training-1.jpg'], ['Mashg‘ulotlar', 'gal-training-2.jpg'],
  ['Murabbiylar', 'gal-coach-1.jpg'], ['Jamoalar', 'gal-team-1.jpg'],
  ['Turnirlar', 'gal-tournament-1.jpg'], ['Kuboklar', 'gal-cup-1.jpg'],
  ['Odil Ahmedov', 'odil/odil-1.jpg'], ['Odil Ahmedov', 'odil/odil-2.jpg']
];
const FAQ = [
  ['Qaysi yoshdagi bolalar qabul qilinadi?', '7 yoshdan 18 yoshgacha. Guruh yoshga qarab aniqlanadi.'],
  ['Mashg‘ulotlar qachon bo‘ladi?', 'Dushanba, chorshanba, juma va shanba kunlari. Jadval namunaviy.'],
  ['Akademiya Real Madrid CF bilan bog‘liqmi?', 'Yo‘q. Bu mustaqil demo konsepsiya, rasmiy hamkorlik yoki litsenziya yo‘q.'],
  ['Qanday yozilaman?', '"Ro‘yxatdan o‘tish" bo‘limidagi formani to‘ldiring.']
];
const STATS = [[5, 'Yosh guruhi'], [5, 'Murabbiy (demo)'], [12, 'Haftalik mashg‘ulot (demo)'], [4, 'Turnir (demo)']];

/* ========== YORDAMCHI FUNKSIYALAR ========== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function fallback(label) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b3a24"/><stop offset="1" stop-color="#0c0c0e"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><circle cx="400" cy="260" r="70" fill="none" stroke="#c9a227" stroke-width="5"/><path d="M400 190v140M330 260h140" stroke="#c9a227" stroke-width="5"/><text x="400" y="440" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#e8cf7a">' + esc(label).replace(/&#39;/g, '’') + '</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
window.imgFail = function (el) { el.onerror = null; el.src = fallback(el.alt || 'Rasm'); };
const img = (file, alt) => '<img src="images/' + esc(file) + '" alt="' + esc(alt) + '" loading="lazy" onerror="imgFail(this)">';

/* ========== RENDER ========== */
function renderHero() {
  $('#heroSlides').innerHTML = HERO.map((h, i) => '<div class="hero-slide' + (i === 0 ? ' active' : '') + '"><img src="' + h.src + '" alt="' + esc(h.alt) + '" onerror="imgFail(this)"></div>').join('');
  $('#heroDots').innerHTML = HERO.map((_, i) => '<button aria-label="Slayd ' + (i + 1) + '"' + (i === 0 ? ' class="active"' : '') + '></button>').join('');
}
function renderStats() {
  $('#statsRow').innerHTML = STATS.map(s => '<div class="col-6 col-md-3"><div class="stat"><b data-count="' + s[0] + '">0</b>' + esc(s[1]) + '</div></div>').join('');
}
function cardHtml(file, alt, tag, title, text, extra) {
  return '<div class="col-sm-6 col-lg-3 reveal"><div class="card-x tilt"><div class="thumb">' + img(file, alt) + '</div><div class="body"><span class="tag">' + esc(tag) + '</span><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' + (extra || '') + '</div></div></div>';
}
function renderCoaches() {
  $('#coachGrid').innerHTML = COACHES.map((c, i) => '<div class="col-sm-6 col-lg-4 reveal"><div class="card-x tilt"><div class="thumb">' + img('coach-' + (i + 1) + '.jpg', c[0]) + '</div><div class="body"><span class="tag">' + esc(c[1]) + '</span><h3>' + esc(c[0]) + '</h3><p>' + esc(c[2]) + ' · ' + esc(c[3]) + '</p><span class="badge-demo">DEMO</span></div></div></div>').join('');
}
function renderSchedule(group) {
  const row = SCHEDULE[group];
  $('#scheduleBody').innerHTML = SCHEDULE_DAYS.map(d => {
    const s = row[d];
    const cell = k => '<td>' + (s === k ? '<span class="badge-demo">' + SLOTS[k] + '</span>' : '—') + '</td>';
    return '<tr><td><b>' + d + '</b></td>' + cell('m') + cell('d') + cell('e') + '</tr>';
  }).join('');
  $$('#scheduleTabs button').forEach(b => b.classList.toggle('active', b.textContent === group));
}
function renderScheduleTabs() {
  const keys = Object.keys(SCHEDULE);
  $('#scheduleTabs').innerHTML = keys.map(k => '<button>' + k + '</button>').join('');
  $('#scheduleTabs').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') renderSchedule(e.target.textContent); });
  renderSchedule(keys[0]);
}
function renderTournaments() {
  $('#tournamentGrid').innerHTML = TOURNAMENTS.map(t => '<div class="col-sm-6 col-lg-3 reveal"><div class="card-x tilt"><div class="body text-center py-4"><i class="fa-solid ' + t[3] + ' fa-3x mb-2" style="color:var(--gold)"></i><h3>' + esc(t[0]) + '</h3><p>' + esc(t[2]) + '</p><span class="badge-demo align-self-center">' + esc(t[1]) + '</span></div></div></div>').join('');
}
let lbList = [], lbIndex = 0;
function renderFaq() {
  $('#faqAcc').innerHTML = FAQ.map((f, i) => '<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button' + (i ? ' collapsed' : '') + '" data-bs-toggle="collapse" data-bs-target="#faq' + i + '">' + esc(f[0]) + '</button></h3><div id="faq' + i + '" class="accordion-collapse collapse' + (i ? '' : ' show') + '" data-bs-parent="#faqAcc"><div class="accordion-body">' + esc(f[1]) + '</div></div></div>').join('');
}

/* ========== HERO CAROUSEL ========== */
let heroIdx = 0, heroTimer;
function showHero(n) {
  const slides = $$('.hero-slide'), dots = $$('#heroDots button');
  heroIdx = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === heroIdx));
  dots.forEach((d, i) => d.classList.toggle('active', i === heroIdx));
}
function startHero() { clearInterval(heroTimer); heroTimer = setInterval(() => showHero(heroIdx + 1), 5500); }
function initHero() {
  $('#heroNext').addEventListener('click', () => { showHero(heroIdx + 1); startHero(); });
  $('#heroPrev').addEventListener('click', () => { showHero(heroIdx - 1); startHero(); });
  $('#heroDots').addEventListener('click', e => { const i = $$('#heroDots button').indexOf(e.target); if (i > -1) { showHero(i); startHero(); } });
  startHero();
}

/* ========== NAVBAR, SCROLL, REVEAL ========== */
function initScroll() {
  const nav = $('#mainNav'), bar = $('#progress'), top = $('#toTop');
  const links = $$('.navbar-nav .nav-link');
  const sections = links.map(l => $(l.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 40);
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    top.classList.toggle('show', y > 600);
    let current = '';
    sections.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = '#' + s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === current));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.addEventListener('click', e => {
    const menu = $('#menu');
    if (menu.classList.contains('show') && !e.target.closest('#menu') && !e.target.closest('.navbar-toggler')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    if (e.target.closest('#menu .nav-link') && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
}
let revealObs;
function observeReveal() {
  if (!revealObs) revealObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); } }), { threshold: .12 });
  $$('.reveal:not(.in)').forEach(el => revealObs.observe(el));
  $$('.tilt:not([data-tilt])').forEach(el => {
    el.dataset.tilt = '1';
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = 'rotateY(' + x * 8 + 'deg) rotateX(' + -y * 8 + 'deg) translateY(-4px)';
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}
function initCounters() {
  const obs = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    obs.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => obs.observe(el));
}

/* ========== LIGHTBOX ========== */
function initLightbox() {
  const lb = $('#lightbox');
  const show = i => { lbIndex = (i + lbList.length) % lbList.length; const it = lbList[lbIndex]; const im = $('#lbImg'); im.onerror = () => imgFail(im); im.src = it.dataset.src; im.alt = it.dataset.cap; $('#lbCap').textContent = it.dataset.cap; };
  document.addEventListener('click', e => {
    const item = e.target.closest('.g-item');
    if (item) {
      lbList = $$('.g-item', item.closest('section'));
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
      show(lbList.indexOf(item));
    }
  });
  const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
  $('#lbClose').addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  $('#lbPrev').addEventListener('click', () => show(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => show(lbIndex + 1));
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(lbIndex - 1);
    if (e.key === 'ArrowRight') show(lbIndex + 1);
  });
}

/* ========== MAVZU VA QIDIRUV ========== */

/* ========== RO'YXATDAN O'TISH ========== */
function groupForAge(a) { return a <= 9 ? '7–9 yosh' : a <= 12 ? '10–12 yosh' : a <= 15 ? '13–15 yosh' : a <= 18 ? '16–18 yosh' : '19–25 yosh'; }
function calcAge(d) { const b = new Date(d), n = new Date(); let a = n.getFullYear() - b.getFullYear(); const m = n.getMonth() - b.getMonth(); if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--; return a; }
function initForm() {
  const f = $('#regForm'), msg = $('#formMsg');
  const setErr = (id, t) => { $('[data-for="' + id + '"]').textContent = t || ''; };
  $('#birthDate').max = new Date().toISOString().split('T')[0];
  $('#birthDate').addEventListener('change', e => {
    if (!e.target.value) return;
    const a = calcAge(e.target.value);
    $('#age').value = a;
    if (a >= 7 && a <= 25) $('#ageGroup').value = groupForAge(a);
  });
  $('#age').addEventListener('input', e => { const a = +e.target.value; if (a >= 7 && a <= 25) $('#ageGroup').value = groupForAge(a); });
  $$('.group-join').forEach(b => b.addEventListener('click', () => { $('#ageGroup').value = b.dataset.group; }));
  f.addEventListener('submit', async e => {
    e.preventDefault();
    msg.textContent = ''; msg.className = 'form-msg';
    const v = id => $('#' + id).value.trim();
    let ok = true;
    const need = (id, t) => { if (!v(id)) { setErr(id, t); ok = false; } else setErr(id, ''); };
    need('childName', 'Bolaning ism-familiyasini kiriting.');
    need('parentName', 'Ota-onasining ismini kiriting.');
    need('birthDate', 'Tug‘ilgan sanani tanlang.');
    need('timeSlot', 'Mashg‘ulot vaqtini tanlang.');
    const phone = v('phone').replace(/[\s\-()]/g, '');
    if (!/^\+?998\d{9}$/.test(phone) && !/^\d{9}$/.test(phone)) { setErr('phone', 'Telefon raqamini to‘g‘ri kiriting: +998 90 123 45 67'); ok = false; } else setErr('phone', '');
    const age = +v('age');
    if (!age || age < 7 || age > 25) { setErr('age', 'Yosh 7 dan 25 gacha bo‘lishi kerak.'); ok = false; } else setErr('age', '');
    if (ok) {
      const auto = groupForAge(age);
      if (v('ageGroup') && v('ageGroup') !== auto) { setErr('ageGroup', 'Yoshga mos guruh: ' + auto); ok = false; } else setErr('ageGroup', '');
    }
    if (!ok) return;
    const data = { child: v('childName'), parent: v('parentName'), birth: v('birthDate'), age, phone, group: groupForAge(age), time: v('timeSlot'), comment: v('comment'), at: new Date().toISOString() };
    try {
      const list = JSON.parse(localStorage.getItem('rma-applications') || '[]');
      list.push(data);
      localStorage.setItem('rma-applications', JSON.stringify(list));
    } catch (err) { console.warn('LocalStorage ishlamadi', err); }
    if (ORDER_ENDPOINT) {
      try { await fetch(ORDER_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); } catch (err) { console.warn('Serverga yuborilmadi', err); }
    }
    msg.className = 'form-msg ok';
    msg.textContent = 'Rahmat, ' + data.child + '! Ariza qabul qilindi (' + data.group + '). Demo versiyada ariza shu brauzerda saqlandi.';
    f.reset();
  });
}

function renderAcademy() {
  $('#academyCards').innerHTML = ACADEMY.map((a, i) => '<div class="col-md-6 col-lg-4 reveal"><div class="card-x tilt"><div class="thumb">' + img('academy-' + (i + 1) + '.jpg', a[1]) + '</div><div class="body"><i class="fa-solid ' + a[0] + ' fa-2x" style="color:var(--gold)"></i><h3>' + esc(a[1]) + '</h3><p>' + esc(a[2]) + '</p></div></div></div>').join('');
}
function renderGroups() {
  $('#groupGrid').innerHTML = GROUPS.map((g, i) => '<div class="col-md-6 col-xl reveal"><div class="card-x tilt"><div class="thumb">' + img('group-' + (i + 1) + '.jpg', g[0] + ' guruhi') + '</div><div class="body"><span class="tag">' + esc(g[0]) + '</span><h3>' + esc(g[1]) + '</h3><ul class="small ps-3 mb-2">' + g[2].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul><a href="#register" class="btn btn-gold group-join" data-group="' + esc(g[0]) + '">Guruhga yozilish</a></div></div></div>').join('');
}
function renderKids() {
  $('#kidsGrid').innerHTML = KIDS.map(k => '<div class="col-md-6 col-xl-4"><div class="g-item kid" data-src="images/' + k[1] + '" data-cap="' + esc(k[0]) + '">' + img(k[1], k[0]) + '<span>' + esc(k[0]) + '</span></div></div>').join('');
}
function renderPitch() {
  $('#pitchStats').innerHTML = PITCH_STATS.map(s => '<div class="col-6 col-md-3"><div class="fact glass"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div></div>').join('');
}
function renderOdil() {
  const age = calcAge('1987-11-25') + ' yosh';
  $('#odilPortrait').innerHTML = img('odil/odil-portrait.jpg', 'Odil Ahmedov');
  $('#odilProfile').innerHTML = ODIL_PROFILE.map(p => '<div class="prow"><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1].replace('__AGE__', age)) + '</dd></div>').join('');
  $('#odilFacts').innerHTML = ODIL_FACTS.map(f => '<div class="col-6 col-md-3"><div class="fact glass"><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></div></div>').join('');
  $('#odilEarly').innerHTML = ODIL_EARLY.map(t => '<li>' + esc(t) + '</li>').join('');
  $('#odilHonors').innerHTML = ODIL_HONORS.map(t => '<li>' + esc(t) + '</li>').join('');
  $('#odilTimeline').innerHTML = ODIL_TIMELINE.map(t => '<div class="tl-item reveal"><b>' + esc(t[0]) + '</b><p>' + esc(t[1]) + '</p></div>').join('');
  $('#odilGallery').innerHTML = ODIL_PHOTOS.map(p => '<div class="col-6 col-md-3"><div class="g-item" data-src="images/odil/' + p + '" data-cap="Odil Ahmedov">' + img('odil/' + p, 'Odil Ahmedov') + '</div></div>').join('');
}
function setThemeIcon() {
  $('#themeBtn').innerHTML = '<i class="fa-solid ' + (document.documentElement.dataset.theme === 'dark' ? 'fa-sun' : 'fa-moon') + '"></i>';
}
function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('rma-theme'); } catch (e) { /* ruxsat yo‘q */ }
  if (saved) document.documentElement.dataset.theme = saved;
  setThemeIcon();
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('rma-theme', next); } catch (e) { /* ruxsat yo‘q */ }
    setThemeIcon();
  });
}

/* ========== BOSHQA ========== */
function initMisc() {
  $('#year').textContent = new Date().getFullYear();
  $$('[data-placeholder]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); alert('Bu havola hali to‘ldirilmagan. index.html ichida o‘zingizning havolangizni qo‘ying.'); }));
  $('#privacyLink').addEventListener('click', e => { e.preventDefault(); alert('Maxfiylik siyosati: demo versiyada ma’lumotlar faqat sizning brauzeringizda saqlanadi. Haqiqiy sayt uchun o‘z siyosatingizni yozing.'); });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHero(); renderStats(); renderAcademy(); renderKids(); renderPitch();
  renderGroups(); renderCoaches(); renderOdil(); renderScheduleTabs(); renderTournaments();
  renderFaq();
  initHero(); initScroll(); initCounters(); initLightbox(); initTheme(); initForm(); initMisc();
  observeReveal();
});