// Логика страницы фильма LinkCinema

function init() {
  const id = getParam('id');
  const f  = findById(CINEMA_DATA.films, id);

  if (!f) {
    document.getElementById('movieContent').innerHTML =
      '<p style="color:var(--muted);padding:2rem">Фильм не найден. <a href="index.html" style="color:var(--accent)">На главную</a></p>';
    return;
  }

  document.title = `${f.title} — LinkCinema`;

  // Герой-фон
  const hero = document.getElementById('movieHero');
  if (f.poster) hero.style.backgroundImage = `url('${f.poster}')`;

  // Постер
  const posterEl = document.getElementById('moviePoster');
  if (f.poster) {
    posterEl.innerHTML = `<img src="${f.poster}" alt="${f.title}">`;
  } else {
    posterEl.innerHTML = `<div class="fp-poster-ph">📌 Постер<br><small style="color:var(--muted)">images/...</small></div>`;
  }

  // Сеансы для этого фильма
  const filmSessions = CINEMA_DATA.sessions.filter(s => s.filmId == id);
  const sessHTML = filmSessions.length
    ? filmSessions.slice(0, 8).map(s => {
        const hall = findById(CINEMA_DATA.halls, s.hallId);
        return `<a class="fp-sbtn" href="seats.html?sessionId=${s.id}">
          ${s.date.slice(5).split('-').reverse().join('.')} ${s.time} · ${hall.name} · <b style="color:var(--gold)">${s.price} сом</b>
        </a>`;
      }).join('')
    : `<span style="color:var(--muted);font-size:.82rem">Ближайших сеансов нет</span>`;

  // Трейлер
  const trailerHTML = f.trailer
    ? `<div class="fp-trailer-title">Официальный трейлер:</div>
       <div class="fp-trailer">
         <iframe src="${f.trailer}?rel=0" allowfullscreen
           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
         </iframe>
       </div>`
    : '';

  document.getElementById('movieInfo').innerHTML = `
    <span class="fp-badge">${f.age} · ${f.year} · ${f.country}</span>
    <div class="fp-title">${f.title}</div>
    <div class="fp-meta">
      <span>⭐ ${f.rating}/10</span>
      <span>🕐 ${f.duration} мин</span>
      <span>🎬 ${f.director}</span>
      <span>🌍 ${f.genre.split('/')[0].trim()}</span>
    </div>
    <div class="fp-desc">${f.description}</div>
    <div class="fp-cast"><b>В ролях:</b> ${f.cast}</div>
    <div class="fp-sessions-title">Ближайшие сеансы:</div>
    <div class="fp-sessions">${sessHTML}</div>
    ${trailerHTML}`;
}

function toggleBurger() {
  document.getElementById('navLinks').classList.toggle('open');
}

init();
