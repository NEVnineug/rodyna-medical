import type { ImageMetadata } from 'astro';
import chulinda from '../assets/doctors/chulinda.jpg';
import klofa from '../assets/doctors/klofa.jpg';
import kotsovska from '../assets/doctors/kotsovska.jpg';
import kozakevych from '../assets/doctors/kozakevych.jpg';
import kozar from '../assets/doctors/kozar.jpg';
import kudyk from '../assets/doctors/kudyk.jpg';
import shkitak from '../assets/doctors/shkitak.jpg';

export type DoctorGroup = 'terapevt' | 'khirurh' | 'ortoped' | 'ortodont';

export type Doctor = {
  slug: string;
  name: string;
  firstName: string;
  role: string;
  group: DoctorGroup[];
  photo: ImageMetadata;
  /** Позиція фокусу фото для object-position */
  focus?: string;
  experience: number;
  age: string;
  specialty: string[];
  services: string[];
  education: string[];
  internship: string;
  /** Пов’язані сторінки послуг (slug) */
  serviceLinks: string[];
};

export const doctorGroups: { id: DoctorGroup; label: string }[] = [
  { id: 'terapevt', label: 'Терапевти' },
  { id: 'khirurh', label: 'Хірурги' },
  { id: 'ortoped', label: 'Ортопеди' },
  { id: 'ortodont', label: 'Ортодонти' },
];

export const doctors: Doctor[] = [
  {
    slug: 'chulinda-anastasiya-olegivna',
    name: 'Чулінда Анастасія Олегівна',
    firstName: 'Анастасія',
    role: 'Лікар-стоматолог-терапевт',
    group: ['terapevt'],
    photo: chulinda,
    focus: '50% 22%',
    experience: 6,
    age: 'від 16 років',
    specialty: ['Стоматологія', 'Терапевтична стоматологія'],
    services: [
      'Консультація стоматолога-терапевта',
      'Професійна гігієна ротової порожнини',
      'Лікування карієсу',
      'Реставрація зубів',
      'Первинне і вторинне ендодонтичне лікування кореневих каналів під мікроскопом',
      'Відбілювання зубів',
    ],
    education: ['Львівський національний медичний університет імені Данила Галицького'],
    internship: 'В Україні',
    serviceLinks: [
      'likuvannya-zubiv-pid-mikroskopom-u-lvovi',
      'plombuvannya-zubiv',
      'profesiyna-hihiyena-zubiv',
      'hudozhnya-restavraciya-zubiv-u-lvovi',
    ],
  },
  {
    slug: 'kudyk-volodymyr-volodymyrovych',
    name: 'Кудик Володимир Володимирович',
    firstName: 'Володимир',
    role: 'Лікар-стоматолог-терапевт',
    group: ['terapevt'],
    photo: kudyk,
    focus: '50% 20%',
    experience: 2,
    age: 'від 16 років',
    specialty: ['Терапевтична стоматологія'],
    services: [
      'Консультації лікаря-стоматолога',
      'Лікування карієсу і його ускладнень',
      'Професійна гігієна',
      'Реставрація зуба',
    ],
    education: ['ЛНМУ імені Данила Галицького, стоматологічний факультет'],
    internship: 'В Україні',
    serviceLinks: ['plombuvannya-zubiv', 'profesiyna-hihiyena-zubiv', 'hudozhnya-restavraciya-zubiv-u-lvovi'],
  },
  {
    slug: 'kozar-andrij-andrijovych',
    name: 'Козар Андрій Андрійович',
    firstName: 'Андрій',
    role: 'Щелепно-лицевий хірург, стоматолог-хірург',
    group: ['khirurh'],
    photo: kozar,
    focus: '50% 18%',
    experience: 5,
    age: 'від 16 років',
    specialty: ['Хірургічна стоматологія', 'Імплантація'],
    services: [
      'Консультація лікаря-стоматолога-хірурга',
      'Видалення зубів різної складності',
      'Видалення зубів мудрості',
      'Атипове видалення зубів',
      'Тотальна реабілітація на імплантах',
      'Імплантація зубів',
      'Синус-ліфтинг',
    ],
    education: ['Львівський національний медичний університет імені Данила Галицького'],
    internship: 'В Україні та за кордоном (Польща)',
    serviceLinks: [
      'implantaciya-zubiv-u-lvovi',
      'vydalennya-zuba-u-lvovi',
      'vydalennya-zuba-mudrosti-pid-narkozom',
      'khirurhichna-stomatolohiya-u-lvovi',
    ],
  },
  {
    slug: 'klofa-nazar-tarasovych',
    name: 'Кльофа Назар Тарасович',
    firstName: 'Назар',
    role: 'Лікар-стоматолог-хірург',
    group: ['khirurh'],
    photo: klofa,
    focus: '50% 22%',
    experience: 6,
    age: 'від 18 років',
    specialty: ['Хірургічна стоматологія'],
    services: [
      'Видалення зубів',
      'Хірургічне лікування захворювань ротової порожнини',
      'Імплантація',
      'Резекція коренів зубів',
      'Пластика м’яких тканин',
      'Кісткова пластика',
    ],
    education: ['Львівський національний медичний університет імені Данила Галицького'],
    internship: 'В Україні',
    serviceLinks: ['implantaciya-zubiv-u-lvovi', 'vydalennya-zuba-u-lvovi', 'khirurhichna-stomatolohiya-u-lvovi'],
  },
  {
    slug: 'shkitak-hrystyna-myhajlivna',
    name: 'Шкітак Христина Михайлівна',
    firstName: 'Христина',
    role: 'Лікар-стоматолог-хірург',
    group: ['khirurh'],
    photo: shkitak,
    focus: '50% 18%',
    experience: 2,
    age: 'від 18 років',
    specialty: ['Хірургічна стоматологія', 'Пародонтологія'],
    services: [
      'Лікування гінгівіту та пародонтиту',
      'Професійна гігієна порожнини рота',
      'Закритий та відкритий кюретаж пародонтальних кишень',
      'Лікування кровоточивості ясен',
      'Хірургічне лікування рецесій ясен',
      'Пластика ясен та нарощування м’яких тканин навколо зубів і імплантів',
      'Видалення зубів (просте та складне)',
      'Видалення зубів мудрості',
    ],
    education: [
      'Львівський національний медичний університет імені Данила Галицького',
      'Полтавський державний медичний університет',
    ],
    internship: 'В Україні',
    serviceLinks: ['profesiyna-hihiyena-zubiv', 'vydalennya-zuba-u-lvovi', 'khirurhichna-stomatolohiya-u-lvovi'],
  },
  {
    slug: 'kozakevych-vitalij-valentynovych',
    name: 'Козакевич Віталій Валентинович',
    firstName: 'Віталій',
    role: 'Лікар-стоматолог-ортопед',
    group: ['ortoped'],
    photo: kozakevych,
    focus: '50% 18%',
    experience: 5,
    age: 'від 16 років',
    specialty: ['Ортопедична стоматологія'],
    services: [
      'Консультація ортопеда-стоматолога',
      'Діагностика та планування ортопедичного лікування',
      'Відновлення частково та повністю втрачених зубів',
      'Незнімне протезування (коронки, мостоподібні протези, вініри)',
      'Знімне протезування (часткові та повні зубні протези)',
      'Протезування на дентальних імплантатах',
      'Естетична реабілітація посмішки',
      'Відновлення висоти прикусу та функції жування',
      'Лікування патологічної стертості зубів',
    ],
    education: ['Львівський медичний інститут'],
    internship: 'В Україні',
    serviceLinks: ['koronky-na-zuby-u-lvovi', 'viniry-u-lvovi', 'ortopedychna-stomatolohiya-u-lvovi'],
  },
  {
    slug: 'koczovska-sofiya-igorivna',
    name: 'Коцовська Софія Ігорівна',
    firstName: 'Софія',
    role: 'Лікар-стоматолог-ортодонт',
    group: ['ortodont'],
    photo: kotsovska,
    focus: '50% 18%',
    experience: 6,
    age: 'від 10 років',
    specialty: ['Ортодонтія дитячого та дорослого віку'],
    services: [
      'Консультація з приводу порушень прикусу, дисфункції СНЩС',
      'Лікування дітей, підлітків та дорослих пацієнтів',
      'Корекція росту щелеп у дитячому та підлітковому віці',
      'Підготовка зубощелепної системи до протезування',
      'Лікування функціональними апаратами, брекет-системою',
      'Сплінт-терапія',
      'Лікування елайнерами',
    ],
    education: ['Львівський національний медичний університет імені Данила Галицького'],
    internship: 'В Україні та за кордоном (Польща)',
    serviceLinks: ['ortodontiya-u-lvovi', 'hnatolohiya-u-lvovi'],
  },
];

export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);

export function yearsLabel(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} рік`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} роки`;
  return `${n} років`;
}
