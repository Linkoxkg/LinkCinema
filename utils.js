// Общие вспомогательные функции LinkCinema

// Получение GET-параметра из URL текущей страницы
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// Форматирование даты в читаемый вид ('22 апреля, ср')
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', weekday: 'short'
  });
}

// Форматирование даты ('Ср, 22 апр')
function formatDateShort(dateStr) {
  const d = new Date(dateStr);
  const weekdays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const months   = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  return `${weekdays[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
}

// Получение занятых мест для сеанса из localStorage
function getTakenSeats(sessionId) {
  try {
    return JSON.parse(localStorage.getItem('taken_' + sessionId)) || [];
  } catch { return []; }
}

// Сохранение занятых мест в localStorage
function saveTakenSeats(sessionId, seats) {
  localStorage.setItem('taken_' + sessionId, JSON.stringify(seats));
}

// Поиск объекта по полю id в массиве
function findById(arr, id) {
  return arr.find(x => x.id == id) || null;
}

// Получение названия зала по hallId
function getHallName(hallId) {
  const hall = findById(CINEMA_DATA.halls, hallId);
  return hall ? hall.name : 'Зал';
}
