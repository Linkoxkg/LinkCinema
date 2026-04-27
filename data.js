// Источник данных LinkCinema

const CINEMA_DATA = {

  films: [
    {
      id: 1,
      title: "Головоломка 2",
      poster: "images/orig-2-8.jpg",
      genre: "Анимация / Комедия / Семейный",
      year: 2024, duration: 100, rating: 7.9, age: "6+",
      director: "Келси Манн",
      cast: "Эми Поэлер, Майя Хоук, Кенсингтон Толман, Лиза Лапира",
      country: "США",
      description: "Райли исполнилось 13 лет, и в её голове появляются новые эмоции: Тревога, Зависть, Скука и Смущение. Под угрозой оказывается всё, что строили Радость и команда. Пятый полнометражный мультфильм Pixar, побивший кассовые рекорды — сборы превысили 1,6 млрд долларов.",
      trailer: "https://www.youtube.com/embed/LEjhY15eCx0",
      nowPlaying: true, hero: true
    },
    {
      id: 2,
      title: "Дюна: Часть вторая",
      poster: "images/576x.webp",
      genre: "Фантастика / Эпос / Приключения",
      year: 2024, duration: 166, rating: 8.5, age: "12+",
      director: "Дени Вильнёв",
      cast: "Тимоти Шаламе, Зендея, Ребекка Фергюсон, Хавьер Бардем, Остин Батлер",
      country: "США",
      description: "Продолжение экранизации культового романа Фрэнка Герберта. Пол Атрейдес объединяется с Чани и фременами и начинает войну против дома Харконнен. Принимая пророческое предназначение, он рискует потерять всё, что ему дорого.",
      trailer: "https://www.youtube.com/embed/Way9Dexny3w",
      nowPlaying: true, hero: true
    },
    {
      id: 3,
      title: "Моана 2",
      poster: "images/1920x.webp",
      genre: "Анимация / Приключения / Мюзикл",
      year: 2024, duration: 100, rating: 7.9, age: "0+",
      director: "Дэвид Дерик мл., Джейсон Хэнд, Дана Лейтман",
      cast: "Аули'и Кравалхо, Дуэйн Джонсон, Алан Тудик",
      country: "США",
      description: "Получив послание от своих давно потерянных предков, Моана отправляется в опасное путешествие по далёким водам Тихого океана. Вместе с новыми союзниками она исследует неизвестные острова и раскрывает тайны своего народа.",
      trailer: "https://www.youtube.com/embed/e7bD4YRoB9s",
      nowPlaying: true, hero: true
    },
    {
      id: 4,
      title: "Интерстеллар",
      poster: "images/600x900 (2).webp",
      genre: "Фантастика / Драма / Приключения",
      year: 2014, duration: 169, rating: 8.7, age: "12+",
      director: "Кристофер Нолан",
      cast: "Мэттью Макконахи, Энн Хэтэуэй, Джессика Честейн, Мэтт Дэймон, Майкл Кейн",
      country: "США / Великобритания",
      description: "Земля умирает от пыльных бурь и неурожая. Группа астронавтов проходит сквозь червоточину близ Сатурна в поисках новой планеты для человечества. Путешествие сквозь пространство и время.",
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
      nowPlaying: true, hero: false
    },
    {
      id: 5,
      title: "Дэдпул и Росомаха",
      poster: "images/images (2).jpg",
      genre: "Супергерои / Боевик / Комедия",
      year: 2024, duration: 128, rating: 7.7, age: "18+",
      director: "Шон Леви",
      cast: "Райан Рейнольдс, Хью Джекман, Эмма Коррин, Мэттью Макфейден",
      country: "США",
      description: "Уэйд Уилсон убеждает TVA отправить его в миссию — найти альтернативную версию Логана (Росомаху) и вместе спасти свою вселенную от исчезновения. Первый фильм Marvel с рейтингом R.",
      trailer: "https://www.youtube.com/embed/73_1biulkYk",
      nowPlaying: true, hero: true
    },
    {
      id: 6,
      title: "Гладиатор II",
      poster: "images/gladiator-ii_qvlbepke.webp",
      genre: "Боевик / Эпос / Исторический ",
      year: 2024, duration: 148, rating: 7.1, age: "16+",
      director: "Ридли Скотт",
      cast: "Пол Мескал, Педро Паскаль, Дензел Вашингтон, Конни Нильсен, Джозеф Куинн",
      country: "США / Великобритания / Мальта",
      description: "Нумидийский воин Люций Вераний становится гладиатором. Сражаясь на аренах, он раскрывает тайну своего происхождения и поднимает восстание, чтобы вернуть Риму его прошлое величие.",
      trailer: "https://www.youtube.com/embed/b7yFuH_-_4I",
      nowPlaying: true, hero: false
    },
    {
      id: 7,
      title: "Нелегал",
      poster: "images/images (1).jpg",
      genre: "Драма / Триллер / Криминал",
      year: 2026, duration: 115, rating: 7.0, age: "16+",
      director: "Руслан Акунов",
      cast: "Руслан Акун, Эмиль Эсеналиев",
      country: "Кыргызстан",
      description: "Чынгыз должен нелегально пересечь границы нескольких стран, чтобы найти и спасти своего похищенного брата. Ему предстоит скрываться от иммиграционной полиции и взаимодействовать с местными бандами.",
      trailer: "https://youtu.be/oPM577ZjLNw?si=UjKFMaFCtR-LR0a-",
      nowPlaying: true, hero: false
    },
    {
      id: 8,
      title: "Операция «Панда»",
      poster: "images/600x900.webp",
      genre: "Боевик / Комедия / Приключения",
      year: 2025, duration: 108, rating: 6.8, age: "12+",
      director: "Питер Берг",
      cast: "Дуэйн Джонсон, Кевин Харт, Люси Лью",
      country: "США / Китай",
      description: "Два агента Интерпола получают задание вернуть похищенную панду Сяо Бао. Погоня ведёт их через ночные рынки Гонконга, горные монастыри и штаб-квартиру преступного синдиката.",
      trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      nowPlaying: true, hero: false
    },
    {
      id: 9,
      title: "Трансформеры VII",
      poster: "images/edit-transformers-rise-of-unicron-v0-9uq9fpr4kl4a1.webp",
      genre: "Фантастика / Боевик / Приключения",
      year: 2023, duration: 127, rating: 6.0, age: "12+",
      director: "Стивен Кэйпл мл.",
      cast: "Энтони Рамос, Доминик Фишбэк, Питер Каллен (голос), Пит Дэвидсон (голос)",
      country: "США",
      description: "1994 год, Нью-Йорк. Бывший военный Ной Диаз и исследователь артефактов Елена Уоллес втягиваются в войну между автоботами, десептиконами и Максималами. На кону — Транс-Варп-Ключ.",
      trailer: "https://www.youtube.com/embed/iR1HsNlABY4",
      nowPlaying: true, hero: false
    },
    {
      id: 10,
      title: "Зверополис 2",
      poster: "images/600x900 (1).webp",
      genre: "Анимация / Комедия / Детектив",
      year: 2025, duration: 109, rating: 7.4, age: "0+",
      director: "Байрон Ховард, Рич Мур",
      cast: "Джиннифер Гудвин, Джейсон Бейтман, Идрис Эльба, Дж.К. Симмонс",
      country: "США",
      description: "Детектив Джуди Хопс и лис Ник Уайлд возвращаются! В Зверополисе появляется таинственная организация, использующая биологические инстинкты животных для управления толпой.",
      trailer: "https://www.youtube.com/embed/jWM0ct-OLsM",
      nowPlaying: true, hero: false
    },
    {
      id: 11,
      title: "Кунг-фу Панда 4",
      poster: "images/images.jpg",
      genre: "Анимация / Приключения / Боевые искусства",
      year: 2024, duration: 94, rating: 6.8, age: "0+",
      director: "Майк Митчелл",
      cast: "Джек Блэк, Awkwafina, Вайолет Паже, Брайан Крэнстон, Джеймс Хонг",
      country: "США",
      description: "По назначают Духовным лидером Долины Мира. Злодейка Хамелеон похищает посох нефрита и вызывает духов злодеев из прошлого. По объединяется с хитрой лисой Чэнь для спасения мира.",
      trailer: "https://www.youtube.com/embed/oP7AKPM5oks",
      nowPlaying: true, hero: false
    }
  ],

  halls: [
    { id: 1, name: "Зал 1", description: "Dolby Atmos", rows: 8, seatsPerRow: 12 },
    { id: 2, name: "Зал 2", description: "VIP",         rows: 5, seatsPerRow: 8  },
    { id: 3, name: "Зал 3", description: "Стандарт",   rows: 8, seatsPerRow: 10 }
  ],

  sessions: [
    // 22 апреля
    { id: 201, filmId: 1,  hallId: 1, date: "2026-04-22", time: "10:00", price: 350 },
    { id: 202, filmId: 2,  hallId: 2, date: "2026-04-22", time: "11:30", price: 550 },
    { id: 203, filmId: 9,  hallId: 3, date: "2026-04-22", time: "12:00", price: 400 },
    { id: 204, filmId: 3,  hallId: 1, date: "2026-04-22", time: "13:00", price: 300 },
    { id: 205, filmId: 10, hallId: 2, date: "2026-04-22", time: "13:30", price: 320 },
    { id: 206, filmId: 7,  hallId: 3, date: "2026-04-22", time: "14:00", price: 420 },
    { id: 207, filmId: 4,  hallId: 1, date: "2026-04-22", time: "15:30", price: 400 },
    { id: 208, filmId: 11, hallId: 2, date: "2026-04-22", time: "16:00", price: 300 },
    { id: 209, filmId: 8,  hallId: 3, date: "2026-04-22", time: "16:30", price: 380 },
    { id: 210, filmId: 5,  hallId: 2, date: "2026-04-22", time: "18:00", price: 500 },
    { id: 211, filmId: 6,  hallId: 3, date: "2026-04-22", time: "18:30", price: 420 },
    { id: 212, filmId: 2,  hallId: 1, date: "2026-04-22", time: "20:00", price: 550 },
    { id: 213, filmId: 1,  hallId: 2, date: "2026-04-22", time: "21:00", price: 350 },
    // 23 апреля
    { id: 214, filmId: 3,  hallId: 1, date: "2026-04-23", time: "10:30", price: 300 },
    { id: 215, filmId: 10, hallId: 2, date: "2026-04-23", time: "11:00", price: 320 },
    { id: 216, filmId: 9,  hallId: 3, date: "2026-04-23", time: "12:00", price: 400 },
    { id: 217, filmId: 7,  hallId: 2, date: "2026-04-23", time: "13:30", price: 420 },
    { id: 218, filmId: 11, hallId: 1, date: "2026-04-23", time: "14:00", price: 300 },
    { id: 219, filmId: 4,  hallId: 3, date: "2026-04-23", time: "15:00", price: 420 },
    { id: 220, filmId: 8,  hallId: 2, date: "2026-04-23", time: "16:00", price: 380 },
    { id: 221, filmId: 5,  hallId: 1, date: "2026-04-23", time: "17:30", price: 500 },
    { id: 222, filmId: 6,  hallId: 3, date: "2026-04-23", time: "20:00", price: 420 },
    // 24 апреля
    { id: 223, filmId: 1,  hallId: 1, date: "2026-04-24", time: "10:00", price: 350 },
    { id: 224, filmId: 11, hallId: 2, date: "2026-04-24", time: "10:30", price: 300 },
    { id: 225, filmId: 2,  hallId: 1, date: "2026-04-24", time: "13:00", price: 550 },
    { id: 226, filmId: 3,  hallId: 3, date: "2026-04-24", time: "13:30", price: 300 },
    { id: 227, filmId: 10, hallId: 1, date: "2026-04-24", time: "15:00", price: 320 },
    { id: 228, filmId: 7,  hallId: 2, date: "2026-04-24", time: "16:00", price: 420 },
    { id: 229, filmId: 9,  hallId: 3, date: "2026-04-24", time: "17:00", price: 400 },
    { id: 230, filmId: 5,  hallId: 2, date: "2026-04-24", time: "19:30", price: 500 }
  ],

  promos: [
    {
      title: "Вторник — день скидок",
      description: "Каждый вторник все билеты на 30% дешевле. Покажите студенческий или любой документ.",
      img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&q=80"
    },
    {
      title: "VIP для двоих",
      description: "Два VIP-кресла + большой попкорн + два напитка. Специальная цена 1 200 сом вместо 1 800.",
      img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&q=80"
    },
    {
      title: "Детский утренник",
      description: "По выходным в 10:00 показы для детей. Мультфильмы, аниматоры, подарки. Билет от 200 сом.",
      img: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&q=80"
    }
  ]
};
