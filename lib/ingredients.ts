import type { Lang } from '../shared/i18n';

export type IngredientId =
  | 'chicken'
  | 'beef'
  | 'lamb'
  | 'pork'
  | 'prawn'
  | 'egg'
  | 'potato'
  | 'tomato'
  | 'onion'
  | 'daikon'
  | 'lettuce';

export interface Ingredient {
  id: IngredientId;
  emoji: string;
  name: Record<Lang, string>;
  // how the ingredient is written in the recipe files, used to check the tags in the catalog
  terms: Record<Lang, string[]>;
}

export const INGREDIENTS: Ingredient[] = [
  { id: 'chicken', emoji: '🍗', name: { en: 'Chicken', zh: '雞' }, terms: { en: ['chicken'], zh: ['雞'] } },
  { id: 'beef', emoji: '🥩', name: { en: 'Beef', zh: '牛肉' }, terms: { en: ['beef', 'wagyu'], zh: ['牛'] } },
  { id: 'lamb', emoji: '🐑', name: { en: 'Lamb', zh: '羊肉' }, terms: { en: ['lamb'], zh: ['羊'] } },
  { id: 'pork', emoji: '🐖', name: { en: 'Pork', zh: '豬肉' }, terms: { en: ['pork'], zh: ['豬'] } },
  { id: 'prawn', emoji: '🦐', name: { en: 'Prawns', zh: '蝦' }, terms: { en: ['prawn'], zh: ['蝦'] } },
  { id: 'egg', emoji: '🥚', name: { en: 'Eggs', zh: '雞蛋' }, terms: { en: ['eggs'], zh: ['雞蛋'] } },
  { id: 'potato', emoji: '🥔', name: { en: 'Potato', zh: '薯仔' }, terms: { en: ['potato'], zh: ['薯'] } },
  { id: 'tomato', emoji: '🍅', name: { en: 'Tomato', zh: '蕃茄' }, terms: { en: ['tomato'], zh: ['蕃茄'] } },
  { id: 'onion', emoji: '🧅', name: { en: 'Onion', zh: '洋蔥' }, terms: { en: ['onion'], zh: ['洋蔥'] } },
  { id: 'daikon', emoji: '🥕', name: { en: 'Daikon', zh: '蘿蔔' }, terms: { en: ['daikon'], zh: ['蘿蔔'] } },
  { id: 'lettuce', emoji: '🥬', name: { en: 'Lettuce', zh: '生菜' }, terms: { en: ['lettuce'], zh: ['生菜'] } },
];
