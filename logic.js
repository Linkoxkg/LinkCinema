// Логика страницы расписания LinkCinema

const DATE_LIST = ["2026-04-22", "2026-04-23", "2026-04-24"];
let activeDate  = DATE_LIST[0];

function init() {
  // filmId 
  const filmId = getParam('filmId');
  if (filmId) {
    const s = CINEMA_DATA.sessions.find(x => x.filmId == filmId);
    if (s && DATE_LIST.includes(s.date)) activeDate = s.date;
  }

  buildTabs();
  renderSessions();
}

function buildTabs() {
  const tabs = document.getElementById('dateTabs');
  DATE_LIST.forEach((d, i) => {
    const btn = document.createElement('button');
    btn.className = 'dtab' + (d === activeDate ? ' on' : '');
    btn.textContent = formatDateShort(d);
    btn.onclick = () => {
      activeDate = d;
      renderSessions();
      document.querySelectorAll('.dtab').forEach((t, j) => t.classList.toggle('on', j === i));
    };
    tabs.appendChild(btn);
  });
}

function renderSessions() {
  const list = document.getElementById('sessionList');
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
        <div class="sitem-sub">${hall.name} · ${hall.description} · ${f.genre.split('/')[0].trim()} · ${f.age}</div>
      </div>
      <span class="sitem-price">${s.price} сом</span>
      <div class="sitem-btns">
        <a class="sbtn sec" href="movie.html?id=${f.id}">О фильме</a>
        <a class="sbtn prim" href="seats.html?sessionId=${s.id}">Места</a>
      </div>`;

    list.appendChild(item);
  });
}

function toggleBurger() {
  document.getElementById('navLinks').classList.toggle('open');
}

init();
