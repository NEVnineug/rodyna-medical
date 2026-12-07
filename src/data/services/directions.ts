import type { Service } from './types';
import terapiyaHero from '../../assets/services/therapy-xray.jpg';
import khirurhiyaHero from '../../assets/services/surgery-checkup.jpg';
import ortopediyaHero from '../../assets/services/koronky-3.jpg';

export const terapiya: Service = {
  slug: 'terapevtychna-stomatolohiya-u-lvovi',
  title: 'Терапевтична стоматологія',
  navTitle: 'Терапевтична стоматологія',
  kind: 'direction',
  direction: 'terapiya',
  icon: 'tooth',
  seoTitle: 'Терапевтична стоматологія у Львові — лікування карієсу, каналів, гігієна | «Родина»',
  seoDescription:
    'Терапевтична стоматологія у Львові: лікування карієсу, пульпіту та кореневих каналів під мікроскопом, пломбування, художня реставрація, професійна гігієна та відбілювання Beyond.',
  short: 'Карієс, пульпіт, лікування каналів під мікроскопом, реставрації та гігієна.',
  lead: [
    'Застосовуємо комплексний підхід до лікування та профілактики захворювань ротової порожнини. Лікування проводиться безболісно із сучасними технологіями.',
    'Наша мета — зберегти ваші зуби здоровими, міцними та естетичними на довгі роки.',
  ],
  hero: terapiyaHero,
  heroAlt: 'Стоматолог пояснює пацієнтці рентгенівський знімок',
  facts: [
    { label: 'Консультація терапевта', value: '600 ₴', icon: 'stethoscope' },
    { label: 'Лікування карієсу', value: 'від 1 500 ₴', icon: 'tooth' },
    { label: 'Канали під мікроскопом', value: 'від 2 000 ₴', icon: 'microscope' },
    { label: 'Гігієна', value: '1 690 ₴', icon: 'sparkle' },
  ],
  priceCategories: ['terapiya', 'endodontiya', 'hihiyena'],
  priceFrom: 600,
  doctorGroups: ['terapevt'],
  sections: [
    {
      id: 'posluhy',
      title: 'Послуги напряму',
      blocks: [
        {
          type: 'links',
          items: [
            { slug: 'plombuvannya-zubiv', text: 'Лікування карієсу та пломбування сучасними композитами' },
            { slug: 'likuvannya-zubiv-pid-mikroskopom-u-lvovi', text: 'Лікування кореневих каналів, пульпіту та кісти під мікроскопом' },
            { slug: 'hudozhnya-restavraciya-zubiv-u-lvovi', text: 'Художня реставрація передніх зубів' },
            { slug: 'profesiyna-hihiyena-zubiv', text: 'Професійна гігієна, профілактика та відбілювання Beyond' },
          ],
        },
      ],
    },
    {
      id: 'koly',
      title: 'Коли варто звернутися',
      blocks: [
        {
          type: 'list',
          style: 'warn',
          cols: 2,
          intro: 'Не чекайте сильного болю — регулярна профілактика є запорукою здоров’я. Запишіться на консультацію, якщо помітили:',
          items: [
            'біль або чутливість до холодного, гарячого чи солодкого',
            'кровоточивість ясен під час чищення',
            'неприємний запах з рота',
            'тріщини, сколи чи інші пошкодження зубів',
            'карієс або зміну кольору емалі',
          ],
          outro: 'Вчасне звернення допоможе зберегти здоров’я зубів на довгі роки.',
        },
      ],
    },
    {
      id: 'pidkhid',
      title: 'Як ми лікуємо',
      blocks: [
        {
          type: 'cards',
          cols: 3,
          items: [
            { title: 'Мікроскоп', text: 'Складні випадки лікування каналів — під 25-кратним збільшенням.', icon: 'microscope' },
            { title: 'Кофердам', text: 'Ізоляція зуба від слини для якісної пломби та пломбування каналів.', icon: 'shield' },
            { title: 'Цифровий рентген', text: 'Прицільні знімки та 3D-діагностика для точного плану.', icon: 'scan' },
            { title: 'Сучасні композити', text: 'Пошарове відновлення з підбором відтінку емалі.', icon: 'brush' },
            { title: 'EMS AirFlow', text: 'Делікатне очищення нальоту й пігментації під час гігієни.', icon: 'drop' },
            { title: 'Безболісно', text: 'Сучасна анестезія на кожному етапі.', icon: 'heart' },
          ],
        },
      ],
    },
  ],
  related: ['plombuvannya-zubiv', 'likuvannya-zubiv-pid-mikroskopom-u-lvovi', 'hudozhnya-restavraciya-zubiv-u-lvovi', 'profesiyna-hihiyena-zubiv'],
};

export const khirurhiya: Service = {
  slug: 'khirurhichna-stomatolohiya-u-lvovi',
  title: 'Хірургічна стоматологія',
  navTitle: 'Хірургічна стоматологія',
  kind: 'direction',
  direction: 'khirurhiya',
  icon: 'scalpel',
  seoTitle: 'Хірургічна стоматологія у Львові — видалення, імплантація, кісткова пластика | «Родина»',
  seoDescription:
    'Хірургічна стоматологія у Львові: видалення зубів і зубів мудрості, імплантація, кісткова пластика, синус-ліфтинг, All-on-4 та All-on-6, пластика м’яких тканин. Безпечно і сучасно.',
  short: 'Видалення будь-якої складності, імплантація, кісткова пластика, синус-ліфтинг, All-on-4/6.',
  lead: [
    'Наші хірурги виконують видалення зубів будь-якої складності, імплантацію та підготовку до неї з максимальним комфортом.',
    'Окремо доступне видалення зубів мудрості під загальним знеболенням (седацією), а також лікування складних травм і патологій щелепно-лицевої ділянки.',
  ],
  hero: khirurhiyaHero,
  heroAlt: 'Стоматолог-хірург з інструментами перед оглядом',
  facts: [
    { label: 'Консультація хірурга', value: '600 ₴', icon: 'stethoscope' },
    { label: 'Видалення зуба', value: 'від 900 ₴', icon: 'forceps' },
    { label: 'Імплантація', value: 'від 24 500 ₴', icon: 'implant' },
    { label: 'Седація', value: 'доступна', icon: 'moon' },
  ],
  priceCategories: ['vydalennya', 'implantatsiya', 'parodontolohiya'],
  priceFrom: 600,
  doctorGroups: ['khirurh'],
  sections: [
    {
      id: 'posluhy',
      title: 'Послуги напряму',
      blocks: [
        {
          type: 'links',
          items: [
            { slug: 'vydalennya-zuba-u-lvovi', text: 'Видалення зубів, зокрема атипове та зубів мудрості' },
            { slug: 'vydalennya-zuba-mudrosti-pid-narkozom', text: 'Видалення зубів мудрості уві сні (під седацією)' },
            { slug: 'implantaciya-zubiv-u-lvovi', text: 'Імплантація зубів, All-on-4 та All-on-6' },
          ],
        },
        {
          type: 'cards',
          cols: 2,
          intro: 'Також виконуємо:',
          items: [
            { title: 'Кісткова пластика', text: 'Відновлення об’єму кістки перед імплантацією з кістковими замінниками Bio-Oss, The Graft.', icon: 'layers' },
            { title: 'Синус-ліфтинг', text: 'Закритий і відкритий — підняття дна гайморової пазухи для встановлення імплантів.', icon: 'arrowUp' },
            { title: 'Пластика м’яких тканин', text: 'Нарощування ясен навколо зубів і імплантів, лікування рецесій.', icon: 'gum' },
            { title: 'Лікування запальних процесів', text: 'Перикоронарит, абсцеси, кюретаж пародонтальних кишень, резекція верхівки кореня.', icon: 'shield' },
          ],
        },
      ],
    },
    {
      id: 'bezpeka',
      title: 'Безпека та комфорт',
      blocks: [
        {
          type: 'cards',
          cols: 3,
          items: [
            { title: '3D-планування', text: 'Комп’ютерна томографія та цифрове планування втручань.', icon: 'scan' },
            { title: 'Ультразвукова хірургія', text: 'Делікатна робота з мінімальною травматизацією тканин.', icon: 'wave' },
            { title: 'Седація', text: 'Медикаментозний сон під контролем анестезіолога.', icon: 'moon' },
            { title: 'Стерильність', text: 'Сертифікат «Чиста лікарня» мережі «Родина».', icon: 'shield' },
            { title: 'Щелепно-лицевий хірург', text: 'Досвід складних травм і патологій щелепно-лицевої ділянки.', icon: 'award' },
            { title: 'Супровід', text: 'Чіткі рекомендації та контроль загоєння після операції.', icon: 'heart' },
          ],
        },
      ],
    },
  ],
  related: ['implantaciya-zubiv-u-lvovi', 'vydalennya-zuba-u-lvovi', 'vydalennya-zuba-mudrosti-pid-narkozom', 'ortopedychna-stomatolohiya-u-lvovi'],
};

export const ortopediya: Service = {
  slug: 'ortopedychna-stomatolohiya-u-lvovi',
  title: 'Ортопедична стоматологія',
  navTitle: 'Ортопедична стоматологія',
  kind: 'direction',
  direction: 'ortopediya',
  icon: 'crown',
  seoTitle: 'Протезування зубів у Львові — коронки, вініри, протези, імпланти | «Родина»',
  seoDescription:
    'Ортопедична стоматологія у Львові: коронки (цирконій, E-MAX, металокераміка), мостоподібні та знімні протези, вініри, протезування на імплантах Straumann. Консультація 600 ₴.',
  short: 'Коронки, вініри, мостоподібні й знімні протези, протезування на імплантах.',
  lead: [
    'Пропонуємо індивідуальні рішення для відновлення втрачених або пошкоджених зубів.',
    'Сучасні матеріали забезпечують природний вигляд, комфорт і довговічність — і повертають прикусу природну функцію.',
  ],
  hero: ortopediyaHero,
  heroAlt: 'Лікар-ортопед тримає модель щелепи з коронками',
  facts: [
    { label: 'Консультація ортопеда', value: '600 ₴', icon: 'stethoscope' },
    { label: 'Коронка', value: 'від 4 500 ₴', icon: 'crown' },
    { label: 'Вінір E-MAX', value: 'від 17 500 ₴', icon: 'sparkle' },
    { label: 'Знімний протез', value: 'від 8 000 ₴', icon: 'denture' },
  ],
  priceCategories: ['ortopediya', 'protezy'],
  priceFrom: 600,
  doctorGroups: ['ortoped'],
  sections: [
    {
      id: 'posluhy',
      title: 'Послуги напряму',
      blocks: [
        {
          type: 'links',
          items: [
            { slug: 'koronky-na-zuby-u-lvovi', text: 'Коронки: цирконієві, металокерамічні, прескераміка, склокераміка E-MAX' },
            { slug: 'viniry-u-lvovi', text: 'Вініри для ідеальної усмішки та непрямі реставрації' },
            { slug: 'implantaciya-zubiv-u-lvovi', text: 'Протезування на імплантах Straumann та Straumann Neodent' },
          ],
        },
        {
          type: 'cards',
          cols: 2,
          intro: 'Також виготовляємо:',
          items: [
            { title: 'Мостоподібні протези', text: 'Металокерамічні та цирконієві — для відновлення кількох зубів поспіль.', icon: 'layers' },
            {
              title: 'Знімні протези',
              text: 'Повні та часткові: акрилові, нейлонові, ацеталові, бюгельні — комфортні та естетичні.',
              icon: 'denture',
            },
          ],
        },
      ],
    },
    {
      id: 'pidkhid',
      title: 'Як ми працюємо',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Діагностика і планування', text: 'Оцінюємо стан зубів, ясен і прикусу, за потреби — з гнатологом.' },
            { title: 'Підготовка', text: 'Терапевтичне лікування, вкладки або штифти, тимчасові конструкції.' },
            { title: 'Відбитки або сканування', text: 'Точна модель для лабораторії, підбір кольору та форми.' },
            { title: 'Фіксація і контроль', text: 'Примірка, фіксація та контрольний огляд адаптації.' },
          ],
        },
      ],
    },
  ],
  related: ['koronky-na-zuby-u-lvovi', 'viniry-u-lvovi', 'implantaciya-zubiv-u-lvovi', 'hnatolohiya-u-lvovi'],
};
