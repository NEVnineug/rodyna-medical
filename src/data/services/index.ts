import type { Direction, Service } from './types';
import { terapiya, khirurhiya, ortopediya } from './directions';
import { ortodontiya } from './ortodontiya';
import { hnatolohiya } from './hnatolohiya';
import { implantaciya } from './implantaciya';
import { koronky } from './koronky';
import { viniry } from './viniry';
import { plombuvannya } from './plombuvannya';
import { mikroskop } from './mikroskop';
import { hihiyena } from './hihiyena';
import { restavraciya } from './restavraciya';
import { vydalennya } from './vydalennya';
import { mudrosti } from './mudrosti';

export type { Service, Section, Block } from './types';

export const services: Service[] = [
  terapiya,
  plombuvannya,
  mikroskop,
  restavraciya,
  hihiyena,
  khirurhiya,
  implantaciya,
  vydalennya,
  mudrosti,
  ortopediya,
  koronky,
  viniry,
  ortodontiya,
  hnatolohiya,
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const serviceUrl = (slug: string) => `/poslugy/${slug}/`;

export type DirectionGroup = {
  id: Direction;
  title: string;
  description: string;
  icon: string;
  hub: string;
  items: string[];
};

/** Структура меню та сторінки «Послуги» */
export const directionGroups: DirectionGroup[] = [
  {
    id: 'terapiya',
    title: 'Терапія',
    description: 'Карієс, канали, реставрації та гігієна',
    icon: 'tooth',
    hub: 'terapevtychna-stomatolohiya-u-lvovi',
    items: ['plombuvannya-zubiv', 'likuvannya-zubiv-pid-mikroskopom-u-lvovi', 'hudozhnya-restavraciya-zubiv-u-lvovi', 'profesiyna-hihiyena-zubiv'],
  },
  {
    id: 'khirurhiya',
    title: 'Хірургія',
    description: 'Видалення, імплантація, кісткова пластика',
    icon: 'scalpel',
    hub: 'khirurhichna-stomatolohiya-u-lvovi',
    items: ['implantaciya-zubiv-u-lvovi', 'vydalennya-zuba-u-lvovi', 'vydalennya-zuba-mudrosti-pid-narkozom'],
  },
  {
    id: 'ortopediya',
    title: 'Ортопедія',
    description: 'Коронки, вініри, протезування',
    icon: 'crown',
    hub: 'ortopedychna-stomatolohiya-u-lvovi',
    items: ['koronky-na-zuby-u-lvovi', 'viniry-u-lvovi'],
  },
  {
    id: 'ortodontiya',
    title: 'Прикус і суглоби',
    description: 'Ортодонтія та гнатологія',
    icon: 'braces',
    hub: 'ortodontiya-u-lvovi',
    items: ['hnatolohiya-u-lvovi'],
  },
];

/** Швидкий підбір послуги за симптомом (головна сторінка) */
export const symptoms: { label: string; icon: string; slug: string }[] = [
  { label: 'Болить або реагує зуб', icon: 'bolt', slug: 'plombuvannya-zubiv' },
  { label: 'Біль повернувся після лікування каналів', icon: 'refresh', slug: 'likuvannya-zubiv-pid-mikroskopom-u-lvovi' },
  { label: 'Кровоточать ясна, є камінь', icon: 'drop', slug: 'profesiyna-hihiyena-zubiv' },
  { label: 'Скол, тріщина, потемніння', icon: 'brush', slug: 'hudozhnya-restavraciya-zubiv-u-lvovi' },
  { label: 'Немає одного чи кількох зубів', icon: 'implant', slug: 'implantaciya-zubiv-u-lvovi' },
  { label: 'Зуб зруйнований більш ніж наполовину', icon: 'crown', slug: 'koronky-na-zuby-u-lvovi' },
  { label: 'Хочу ідеальну усмішку', icon: 'sparkle', slug: 'viniry-u-lvovi' },
  { label: 'Криві зуби, неправильний прикус', icon: 'braces', slug: 'ortodontiya-u-lvovi' },
  { label: 'Ріже зуб мудрості', icon: 'forceps', slug: 'vydalennya-zuba-u-lvovi' },
  { label: 'Дуже боюся стоматолога', icon: 'moon', slug: 'vydalennya-zuba-mudrosti-pid-narkozom' },
  { label: 'Клацає щелепа, скреготу зубами', icon: 'jaw', slug: 'hnatolohiya-u-lvovi' },
];

export const directionLabel: Record<Direction, string> = {
  terapiya: 'Терапія',
  khirurhiya: 'Хірургія',
  ortopediya: 'Ортопедія',
  ortodontiya: 'Ортодонтія і гнатологія',
};
