export const dataMock = [
    {
        id: 1,
        name: 'Выручка, руб',
        summary: {
            today: 500521,
            yesterday: 480521,
            weekday: 4805121,
            diff: {
                yesterday: 4,
                weekday: -90,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 120000},
            {date: '2026-01-13', value: 320000},
            {date: '2026-01-14', value: 420000},
            {date: '2026-01-15', value: 220000},
            {date: '2026-01-16', value: 450000},
            {date: '2024-01-18', value: 500521},
        ],
    },
    {
        id: 2,
        name: 'Наличные',
        summary: {
            today: 300000,
            yesterday: 300000,
            weekday: 300000,
            diff: {
                yesterday: 0,
                weekday: 0,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 280000},
            {date: '2026-01-13', value: 290000},
            {date: '2026-01-14', value: 300000},
            {date: '2026-01-15', value: 300000},
            {date: '2026-01-16', value: 300000},
        ],
    },
    {
        id: 3,
        name: 'Безналичный расчет',
        summary: {
            today: 100000,
            yesterday: 100000,
            weekday: 100000,
            diff: {
                yesterday: 0,
                weekday: 0,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 95000},
            {date: '2026-01-13', value: 98000},
            {date: '2026-01-14', value: 100000},
            {date: '2026-01-15', value: 100000},
            {date: '2026-01-16', value: 100000},
        ],
    },
    {
        id: 4,
        name: 'Кредитные карты',
        summary: {
            today: 100521,
            yesterday: 100521,
            weekday: 100521,
            diff: {
                yesterday: 0,
                weekday: 0,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 98000},
            {date: '2026-01-13', value: 99000},
            {date: '2026-01-14', value: 100000},
            {date: '2026-01-15', value: 100521},
            {date: '2026-01-16', value: 100521},
        ],
    },
    {
        id: 5,
        name: 'Средний чек, руб',
        summary: {
            today: 1300,
            yesterday: 900,
            weekday: 900,
            diff: {
                yesterday: 44,
                weekday: 44,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 850},
            {date: '2026-01-13', value: 900},
            {date: '2026-01-14', value: 1000},
            {date: '2026-01-15', value: 1100},
            {date: '2026-01-16', value: 1300},
        ],
    },
    {
        id: 6,
        name: 'Средний гость, руб',
        summary: {
            today: 1200,
            yesterday: 800,
            weekday: 800,
            diff: {
                yesterday: 50,
                weekday: 50,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 750},
            {date: '2026-01-13', value: 800},
            {date: '2026-01-14', value: 900},
            {date: '2026-01-15', value: 1000},
            {date: '2026-01-16', value: 1200},
        ],
    },
    {
        id: 7,
        name: 'Удаления из чека (после оплаты), руб',
        summary: {
            today: 1000,
            yesterday: 1100,
            weekday: 900,
            diff: {
                yesterday: -9,
                weekday: 11,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 900},
            {date: '2026-01-13', value: 1000},
            {date: '2026-01-14', value: 1100},
            {date: '2026-01-15', value: 1050},
            {date: '2026-01-16', value: 1000},
        ],
    },
    {
        id: 8,
        name: 'Удаления из чека (до оплаты), руб',
        summary: {
            today: 1300,
            yesterday: 1300,
            weekday: 900,
            diff: {
                yesterday: 0,
                weekday: 44,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 900},
            {date: '2026-01-13', value: 1000},
            {date: '2026-01-14', value: 1100},
            {date: '2026-01-15', value: 1200},
            {date: '2026-01-16', value: 1300},
        ],
    },
    {
        id: 9,
        name: 'Количество чеков',
        summary: {
            today: 34,
            yesterday: 36,
            weekday: 34,
            diff: {
                yesterday: -6,
                weekday: 0,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 30},
            {date: '2026-01-13', value: 32},
            {date: '2026-01-14', value: 36},
            {date: '2026-01-15', value: 35},
            {date: '2026-01-16', value: 34},
        ],
    },
    {
        id: 10,
        name: 'Количество гостей',
        summary: {
            today: 34,
            yesterday: 36,
            weekday: 32,
            diff: {
                yesterday: -6,
                weekday: 6,
            },
        },
        timeseries: [
            {date: '2026-01-12', value: 28},
            {date: '2026-01-13', value: 30},
            {date: '2026-01-14', value: 36},
            {date: '2026-01-15', value: 34},
            {date: '2026-01-16', value: 34},
        ],
    },
];
