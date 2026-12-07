export const site = {
  name: 'Родина',
  fullName: 'Стоматологія медичного центру «Родина»',
  network: 'Мережа медичних центрів «Родина»',
  url: 'https://rodyna-medical.com.ua',
  phone: '+380672301177',
  phoneDisplay: '+38 067 230 11 77',
  email: 'reception@rodyna-medical.com.ua',
  socials: {
    facebook: 'https://facebook.com/rodyna.medical',
    instagram: 'https://instagram.com/rodyna.medical',
  },
  hoursNote:
    'У зв’язку з воєнним станом в Україні та на період його дії графік роботи може змінюватися.',
  /**
   * Куди надсилати заявки з форми запису.
   * Задайте PUBLIC_BOOKING_ENDPOINT у .env (наприклад, URL вебхука CRM, Formspree, Make, n8n).
   */
  bookingEndpoint: import.meta.env.PUBLIC_BOOKING_ENDPOINT ?? '',
};

export type Location = {
  id: string;
  short: string;
  street: string;
  address: string;
  postal: string;
  hours: { days: string; time: string }[];
  mapLink: string;
  mapQuery: string;
  routes: { title: string; steps: string[] }[];
};

export const locations: Location[] = [
  {
    id: 'velykoho',
    short: 'В. Великого, 34',
    street: 'вул. Володимира Великого, 34',
    address: 'вул. Володимира Великого, 34, Львів',
    postal: '79053',
    hours: [
      { days: 'Пн–Пт', time: '08:00–20:00' },
      { days: 'Сб', time: '09:00–16:00' },
      { days: 'Нд', time: 'вихідний' },
    ],
    mapLink: 'https://goo.gl/maps/9tgFr3nGuxNsaSE39',
    mapQuery: 'вулиця Володимира Великого, 34, Львів',
    routes: [
      {
        title: 'Від залізничного вокзалу',
        steps: ['Автобус № 16: зупинка «Залізничний вокзал» → «вул. Боткіна»'],
      },
      {
        title: 'З Б. Хмельницького, 11-15',
        steps: [
          'Автобус № 51: «пр. В’ячеслава Чорновола» → «вул. Боткіна»',
          'Автобус № 25: «пр. В’ячеслава Чорновола» → «вул. В. Симоненка»',
        ],
      },
      {
        title: 'З Героїв Крут, 1в',
        steps: ['Автобус № 16: «вул. Херсонська» → «вул. Боткіна»'],
      },
    ],
  },
  {
    id: 'khmelnytskoho',
    short: 'Б. Хмельницького, 11-15',
    street: 'вул. Богдана Хмельницького, 11-15',
    address: 'вул. Богдана Хмельницького, 11-15, Львів',
    postal: '79019',
    hours: [
      { days: 'Пн–Пт', time: '08:00–20:00' },
      { days: 'Сб', time: '09:00–17:00' },
      { days: 'Нд', time: 'вихідний' },
    ],
    mapLink: 'https://maps.app.goo.gl/ngJbyuyarxUrrbwdA',
    mapQuery: 'вулиця Богдана Хмельницького, 11, Львів',
    routes: [
      {
        title: 'Від залізничного вокзалу',
        steps: ['Автобус № 31: зупинка «Залізничний вокзал» → «пр. В’ячеслава Чорновола»'],
      },
      {
        title: 'З В. Великого, 34',
        steps: [
          'Автобус № 51: «вул. Боткіна» → «пр. В’ячеслава Чорновола»',
          'Автобус № 25: «вул. В. Симоненка» → «пр. В’ячеслава Чорновола»',
        ],
      },
      {
        title: 'З Героїв Крут, 1в',
        steps: ['Автобус № 53: «вул. Херсонська» → «пр. В’ячеслава Чорновола»'],
      },
    ],
  },
  {
    id: 'kruty',
    short: 'Героїв Крут, 1в',
    street: 'вул. Героїв Крут, 1в',
    address: 'вул. Героїв Крут, 1в, Львів',
    postal: '79034',
    hours: [
      { days: 'Пн–Пт', time: '08:00–20:00' },
      { days: 'Сб', time: '09:00–16:00' },
      { days: 'Нд', time: 'вихідний' },
    ],
    mapLink: 'https://www.google.com/maps/search/?api=1&query=вулиця+Героїв+Крут+1в+Львів',
    mapQuery: 'вулиця Героїв Крут, 1в, Львів',
    routes: [
      {
        title: 'Від залізничного вокзалу',
        steps: ['Автобус № 16: зупинка «Залізничний вокзал» → «вул. Херсонська»'],
      },
      {
        title: 'З Б. Хмельницького, 11-15',
        steps: ['Автобус № 53: «пр. В’ячеслава Чорновола» → «вул. Херсонська»'],
      },
      {
        title: 'З В. Великого, 34',
        steps: ['Автобус № 16: «вул. Боткіна» → «вул. Херсонська»'],
      },
    ],
  },
];

export const insurers = [
  'Українська страхова група',
  'Уніка',
  'ІНГО',
  'АРКС',
  'Марс-Асистанс',
  'Експрес страхування',
  'Смарт',
  'Крона',
  'СОС Сервіс',
  'Альфа',
  'ВУСО',
  'Універсальна',
  'Провідна',
  'Савітар',
  'Аска',
  'Прем’єр-Асістанс',
];
