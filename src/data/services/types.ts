import type { ImageMetadata } from 'astro';
import type { DoctorGroup } from '../doctors';

export type Card = { title: string; text: string; icon?: string; tag?: string };
export type Step = { title: string; text: string };

export type Block =
  | { type: 'text'; paragraphs: string[] }
  | { type: 'list'; intro?: string; items: string[]; style?: 'check' | 'dot' | 'warn'; outro?: string; cols?: 1 | 2 }
  | { type: 'cards'; intro?: string; items: Card[]; cols?: 2 | 3 | 4; outro?: string }
  | { type: 'steps'; intro?: string; items: Step[]; outro?: string }
  | {
      type: 'compare';
      left: { title: string; items: string[] };
      right: { title: string; items: string[] };
      outro?: string;
    }
  | { type: 'callout'; title?: string; text: string; tone?: 'brand' | 'info' | 'calm' }
  | { type: 'image'; src: ImageMetadata; alt: string; caption?: string }
  | { type: 'links'; intro?: string; items: { slug: string; text?: string }[] };

export type Section = { id: string; title: string; blocks: Block[] };

export type Direction = 'terapiya' | 'khirurhiya' | 'ortopediya' | 'ortodontiya';

export type Service = {
  slug: string;
  title: string;
  /** Коротка назва для меню/карток */
  navTitle: string;
  kind: 'direction' | 'procedure';
  direction: Direction;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  /** Короткий опис для карток */
  short: string;
  lead: string[];
  hero: ImageMetadata;
  heroAlt: string;
  facts: { label: string; value: string; icon?: string }[];
  /** Категорії прайсу, що показуються на сторінці */
  priceCategories: string[];
  /** Фільтр позицій прайсу за назвою (необов’язково) */
  priceMatch?: RegExp;
  /** «від N ₴» для карток */
  priceFrom?: number;
  doctorGroups: DoctorGroup[];
  sections: Section[];
  faq?: { q: string; a: string }[];
  related: string[];
};
