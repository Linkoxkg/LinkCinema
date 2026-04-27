// Логика главной страницы LinkCinema

/* =====================================================
   СЛАЙДЕР
   ===================================================== */
const heroFilms = CINEMA_DATA.films.filter(f => f.hero);
let curSlide = 0, slideTimer;

function buildSlider() {
  const track = document.getElementById('slidesTrack');
  const dots  = document.getElementById('heroDots');
  if (!track) return;

  heroFilms.forEach((f, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide';

    const bg = document.createElement('div');
    bg.className = 'slide-bg';
    bg.style.background = f.poster
      ? `url('${f.poster}') center/cover`
      : 'linear-gradient(160deg,#0c1a2e,#1a3a66)';
    slide.appendChild(bg);

    const thumb = document.createElement('div');
    thumb.className = 'slide-poster-thumb';
    thumb.innerHTML = f.poster
      ? `<img src="${f.poster}" alt="${f.title}">`
      : `<div class="poster-placeholder">📌 Постер<br><small>${f.title}</small></div>`;
    slide.appendChild(thumb);

    slide.innerHTML += `
      <div class="slide-content">
        <div class="slide-info">
          <span class="slide-badge">${f.age} · ${f.duration} мин · ★ ${f.rating} · ${f.year}</span>
          <div class="slide-title">${f.title}</div>
          <div class="slide-desc">${f.description}</div>
          <div class="slide-btns">
            <a class="btn-prim" href="movie.html?id=${f.id}">О фильме</a>
            <a class="btn-ghost" href="schedule.html?filmId=${f.id}">Купить билет</a>
          </div>
        </div>
      </div>`;

    track.appendChild(slide);

    const dot = document.createElement('div');
    dot.className = 'hdot' + (i === 0 ? ' on' : '');
    dot.onclick = () => goSlide(i);
    dots.appendChild(dot);
  });

  startSlideTimer();
}

function goSlide(n) {
  curSlide = (n + heroFilms.length) % heroFilms.length;
  document.getElementById('slidesTrack').style.transform = `translateX(-${curSlide * 100}%)`;
  document.querySelectorAll('.hdot').forEach((d, i) => d.classList.toggle('on', i === curSlide));
  clearInterval(slideTimer);
  startSlideTimer();
}
function nextSlide() { goSlide(curSlide + 1); }
function prevSlide() { goSlide(curSlide - 1); }
function startSlideTimer() { slideTimer = setInterval(() => goSlide(curSlide + 1), 5500); }

/* =====================================================
   АФИША
   ===================================================== */
function buildFilms() {
  const grid = document.getElementById('filmsGrid');
  if (!grid) return;

  CINEMA_DATA.films.filter(f => f.nowPlaying).forEach(f => {
    const card = document.createElement('article');
    card.className = 'film-card';

    const posterHTML = f.poster
      ? `<img class="film-card-img" src="${f.poster}" alt="${f.title}" loading="lazy">`
      : `<div class="film-card-img-placeholder">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
             <rect x="2" y="3" width="20" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
             <path d="M21 15l-5-5L5 21"/>
           </svg>
           <span>Постер<br>${f.title}</span>
         </div>`;

    card.innerHTML = `
      ${posterHTML}
      <div class="film-card-body">
        <h4>${f.title}</h4>
        <div class="film-card-meta">${f.genre.split('/')[0].trim()} · ${f.duration} мин · ${f.year}</div>
        <span class="film-card-rating">★ ${f.rating} · ${f.age}</span>
        <div class="film-card-btns">
          <a class="fc-btn a" href="movie.html?id=${f.id}">О фильме</a>
          <a class="fc-btn g" href="schedule.html?filmId=${f.id}">Билет</a>
        </div>
      </div>`;

    grid.appendChild(card);
  });
}

/* =====================================================
   РАСПИСАНИЕ (блок на главной)
   ===================================================== */
const DATE_LIST   = ["2026-04-22", "2026-04-23", "2026-04-24"];
let activeDate    = DATE_LIST[0];

function buildSchedule() {
  const tabs = document.getElementById('dateTabs');
  if (!tabs) return;

  DATE_LIST.forEach((d, i) => {
    const btn = document.createElement('button');
    btn.className = 'dtab' + (i === 0 ? ' on' : '');
    btn.textContent = formatDateShort(d);
    btn.onclick = () => {
      activeDate = d;
      renderSessions();
      document.querySelectorAll('.dtab').forEach((t, j) => t.classList.toggle('on', j === i));
    };
    tabs.appendChild(btn);
  });
  renderSessions();
}

function renderSessions() {
  const list = document.getElementById('sessionList');
  if (!list) return;
  list.innerHTML = '';
  const filtered = CINEMA_DATA.sessions.filter(s => s.date === activeDate);
  if (!filtered.length) {
    list.innerHTML = '<p style="color:var(--muted);padding:.8rem">Сеансов нет</p>';
    return;
  }
  filtered.forEach(s => {
    const f    = findById(CINEMA_DATA.films, s.filmId);
    const hall = findById(CINEMA_DATA.halls, s.hallId);
    const item = document.createElement('div');
    item.className = 'sitem';

    const posterEl = f.poster
      ? `<img class="sitem-poster" src="${f.poster}" alt="${f.title}">`
      : `<div class="sitem-poster" style="display:flex;align-items:center;justify-content:center;font-size:.6rem;color:var(--muted)">📷</div>`;

    item.innerHTML = `
      ${posterEl}
      <span class="sitem-time">${s.time}</span>
      <div class="sitem-info">
        <div class="sitem-title">${f.title}</div>
        <div class="sitem-sub">${hall.name} · ${f.genre.split('/')[0].trim()} · ${f.age}</div>
      </div>
      <span class="sitem-price">${s.price} сом</span>
      <div class="sitem-btns">
        <a class="sbtn sec" href="movie.html?id=${f.id}">О фильме</a>
        <a class="sbtn prim" href="seats.html?sessionId=${s.id}">Места</a>
      </div>`;

    list.appendChild(item);
  });
}

/* =====================================================
   АКЦИИ
   ===================================================== */
function buildPromos() {
  const grid = document.getElementById('promosGrid');
  if (!grid) return;
  CINEMA_DATA.promos.forEach(p => {
    const card = document.createElement('div');
    card.className = 'promo-card';
    card.innerHTML = `
      <img class="promo-img" src="${p.img}" alt="${p.title}" loading="lazy"
        onerror="this.style.background='var(--bg3)'">
      <div class="promo-body"><h4>${p.title}</h4><p>${p.description}</p></div>`;
    grid.appendChild(card);
  });
}

/* =====================================================
   МОБИЛЬНОЕ МЕНЮ
   ===================================================== */
function toggleBurger() {
  const links = document.getElementById('navLinks');
  const open  = links.classList.contains('open');
  links.classList.toggle('open', !open);
}

/* =====================================================
   ЗАПУСК
   ===================================================== */
buildSlider();
buildFilms();
buildSchedule();
buildPromos();
