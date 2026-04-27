// Логика выбора мест и бронирования LinkCinema

let curSession = null;
let chosen     = [];

function init() {
  const sessionId = getParam('sessionId');
  curSession = findById(CINEMA_DATA.sessions, sessionId);

  if (!curSession) {
    document.getElementById('seatsContent').innerHTML =
      '<p style="color:var(--muted);padding:2rem">Сеанс не найден. <a href="schedule.html" style="color:var(--accent)">К расписанию</a></p>';
    return;
  }

  const f    = findById(CINEMA_DATA.films,  curSession.filmId);
  const hall = findById(CINEMA_DATA.halls,  curSession.hallId);

  document.title = `Выбор мест — ${f.title} — LinkCinema`;

  // Информация о сеансе
  document.getElementById('seatsTitle').textContent =
    `${f.title} — ${curSession.time} · ${hall.name}`;
  document.getElementById('seatsInfo').innerHTML = `
    <span>📅 ${curSession.date.split('-').reverse().join('.')}</span>
    <span>🕐 ${curSession.time}</span>
    <span>🏛 ${hall.name} (${hall.description})</span>
    <span style="color:var(--gold)">💰 ${curSession.price} сом / место</span>`;

  buildSeatsGrid(hall);
  updateBookingPanel();
}

function buildSeatsGrid(hall) {
  const grid  = document.getElementById('seatsGrid');
  grid.innerHTML = '';
  const taken = getTakenSeats(curSession.id);

  for (let r = 1; r <= hall.rows; r++) {
    const row = document.createElement('div');
    row.className = 'seat-row';

    const lbl = document.createElement('div');
    lbl.className = 'row-num';
    lbl.textContent = r;
    row.appendChild(lbl);

    for (let c = 1; c <= hall.seatsPerRow; c++) {
      const key  = `${r}-${c}`;
      const seat = document.createElement('div');
      seat.className = 'seat ' + (taken.includes(key) ? 'taken' : 'free');
      seat.title     = `Ряд ${r}, место ${c}`;
      if (!taken.includes(key)) {
        seat.onclick = () => toggleSeat(key, seat);
      }
      row.appendChild(seat);
    }
    grid.appendChild(row);
  }
}

function toggleSeat(key, el) {
  if (chosen.includes(key)) {
    chosen = chosen.filter(k => k !== key);
    el.className = 'seat free';
  } else {
    chosen.push(key);
    el.className = 'seat chosen';
  }
  updateBookingPanel();
}

function updateBookingPanel() {
  const total   = chosen.length * (curSession ? curSession.price : 0);
  const bookBtn = document.getElementById('bookBtn');

  document.getElementById('chosenInfo').textContent = chosen.length
    ? 'Выбрано: ' + chosen.map(k => 'р.' + k.split('-')[0] + ' м.' + k.split('-')[1]).join(', ')
    : 'Выберите места';
  document.getElementById('totalPrice').textContent = total + ' сом';
  if (bookBtn) bookBtn.disabled = chosen.length === 0;
}

function confirmBooking() {
  if (!chosen.length || !curSession) return;

  const f    = findById(CINEMA_DATA.films, curSession.filmId);
  const hall = findById(CINEMA_DATA.halls, curSession.hallId);
  const taken = getTakenSeats(curSession.id);
  saveTakenSeats(curSession.id, [...taken, ...chosen]);

  const seatStr = chosen.map(k => `Ряд ${k.split('-')[0]}, место ${k.split('-')[1]}`).join('<br>');
  const total   = chosen.length * curSession.price;

  document.getElementById('ticketContent').innerHTML = `
    <div class="trow"><span>Фильм</span><span>${f.title}</span></div>
    <div class="trow"><span>Дата</span><span>${curSession.date.split('-').reverse().join('.')}</span></div>
    <div class="trow"><span>Время</span><span>${curSession.time}</span></div>
    <div class="trow"><span>Зал</span><span>${hall.name}</span></div>
    <div class="trow"><span>Места</span><span>${seatStr}</span></div>
    <div class="trow"><span>Итого</span><span style="background:var(--grad-gold);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-size:1.05rem">${total} сом</span></div>`;

  openOverlay('confOverlay');
  chosen = [];

  const hallObj = findById(CINEMA_DATA.halls, curSession.hallId);
  buildSeatsGrid(hallObj);
  updateBookingPanel();
}

function openOverlay(id)  { document.getElementById(id).classList.add('on'); }
function closeOverlay(id) { document.getElementById(id).classList.remove('on'); }

function toggleBurger() {
  document.getElementById('navLinks').classList.toggle('open');
}

init();
