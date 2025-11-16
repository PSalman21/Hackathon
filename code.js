const EVENTS_DATA = [
    {
        id: 1,
        title: "Концерт indie рок-группы",
        category: "music",
        description: "Выступление популярной indie рок-группы с новым альбомом",
        startTime: "10:00",
        endTime: "12:00",
        location: "Главная сцена",
        duration: 120
    },
    {
        id: 2,
        title: "Выставка современного искусства",
        category: "art",
        description: "Интерактивная выставка работ молодых художников",
        startTime: "10:30",
        endTime: "13:00",
        location: "Галерея А",
        duration: 150
    },
    {
        id: 3,
        title: "Научное шоу",
        category: "science",
        description: "Захватывающие научные эксперименты и демонстрации",
        startTime: "11:00",
        endTime: "13:00",
        location: "Научная площадка",
        duration: 120
    },
    {
        id: 4,
        title: "Мастер-класс по программированию",
        category: "workshop",
        description: "Создайте свое первое веб-приложение с нуля",
        startTime: "12:00",
        endTime: "14:00",
        location: "Технопарк",
        duration: 120
    },
    {
        id: 5,
        title: "Фуд-корт: уличная еда мира",
        category: "food",
        description: "Попробуйте блюда разных кухонь мира",
        startTime: "12:30",
        endTime: "15:00",
        location: "Гастрономическая зона",
        duration: 150
    },
    {
        id: 6,
        title: "Джазовый вечер",
        category: "music",
        description: "Выступление джазового квартета с классическими композициями",
        startTime: "14:00",
        endTime: "16:00",
        location: "Малая сцена",
        duration: 120
    },
    {
        id: 7,
        title: "Мастер-класс по гончарному делу",
        category: "workshop",
        description: "Создайте собственную керамическую посуду",
        startTime: "14:30",
        endTime: "16:30",
        location: "Мастерская",
        duration: 120
    },
    {
        id: 8,
        title: "Игровая зона",
        category: "entertainment",
        description: "VR-игры, настольные игры и интерактивные развлечения",
        startTime: "15:00",
        endTime: "16:30",
        location: "Развлекательная площадка",
        duration: 90
    },
    {
        id: 9,
        title: "Выставка фотографии",
        category: "art",
        description: "Лучшие работы фотографов года",
        startTime: "16:00",
        endTime: "18:30",
        location: "Галерея Б",
        duration: 150
    },
    {
        id: 10,
        title: "Электронная музыка",
        category: "music",
        description: "DJ-сет от известного электронного музыканта",
        startTime: "17:00",
        endTime: "19:00",
        location: "Главная сцена",
        duration: 120
    },
    {
        id: 11,
        title: "Дегустация вин",
        category: "food",
        description: "Познакомьтесь с винами местных производителей",
        startTime: "17:30",
        endTime: "19:30",
        location: "Винный павильон",
        duration: 120
    },
    {
        id: 12,
        title: "Stand-up комедия",
        category: "entertainment",
        description: "Выступления популярных стендап-комиков",
        startTime: "19:00",
        endTime: "21:00",
        location: "Юмористическ��я сцена",
        duration: 120
    }
];

const CATEGORY_LABELS = {
    all: "Все",
    music: "Музыка",
    art: "Искусство",
    science: "Наука",
    workshop: "Мастер-классы",
    entertainment: "Развлечения",
    food: "Еда"
};


const CATEGORY_ICONS = {
    music: "",
    art: "",
    science: "",
    workshop: "",
    entertainment: "",
    food: ""
};