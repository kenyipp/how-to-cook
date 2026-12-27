import type { Category, Cuisine } from './i18n';
import type { IngredientId } from './ingredients';

export interface CatalogEntry {
  slug: string;
  category: Category;
  cuisine: Cuisine;
  emoji: string;
  // minutes, estimated from the steps: marinating counts as prep, resting in the pot counts as cooking
  prepMinutes: number;
  cookMinutes: number;
  // main ingredients only, not seasonings
  ingredients: IngredientId[];
}

export const CATALOG: CatalogEntry[] = [
  { slug: 'samgyetang', category: 'soups', cuisine: 'korean', emoji: '🍲', prepMinutes: 15, cookMinutes: 100, ingredients: ['chicken'] },
  { slug: 'pepper-pork-stomach-chicken-soup', category: 'soups', cuisine: 'cantonese', emoji: '🥣', prepMinutes: 30, cookMinutes: 130, ingredients: ['pork', 'chicken'] },
  { slug: 'lions-mane-cordyceps-pork-soup', category: 'soups', cuisine: 'cantonese', emoji: '🍄', prepMinutes: 35, cookMinutes: 95, ingredients: ['pork'] },
  { slug: 'dendrobium-ginseng-pork-bone-soup', category: 'soups', cuisine: 'cantonese', emoji: '🌱', prepMinutes: 35, cookMinutes: 95, ingredients: ['pork'] },
  { slug: 'corn-carrot-scallop-pork-soup', category: 'soups', cuisine: 'cantonese', emoji: '🌽', prepMinutes: 30, cookMinutes: 125, ingredients: ['pork'] },
  { slug: 'chicken-hotpot', category: 'poultry', cuisine: 'chinese', emoji: '🐔', prepMinutes: 45, cookMinutes: 40, ingredients: ['chicken', 'onion'] },
  { slug: 'soy-sauce-chicken', category: 'poultry', cuisine: 'cantonese', emoji: '🐥', prepMinutes: 30, cookMinutes: 75, ingredients: ['chicken'] },
  { slug: 'mok-chicken-pot', category: 'poultry', cuisine: 'cantonese', emoji: '🌿', prepMinutes: 130, cookMinutes: 85, ingredients: ['chicken'] },
  { slug: 'fish-maw-steamed-chicken', category: 'poultry', cuisine: 'cantonese', emoji: '🥟', prepMinutes: 150, cookMinutes: 20, ingredients: ['chicken'] },
  { slug: 'potato-beef-cubes', category: 'beef', cuisine: 'hongKong', emoji: '🥩', prepMinutes: 270, cookMinutes: 35, ingredients: ['beef', 'potato', 'onion'] },
  { slug: 'red-wine-beef-brisket', category: 'beef', cuisine: 'hongKong', emoji: '🍷', prepMinutes: 20, cookMinutes: 155, ingredients: ['beef', 'potato', 'tomato', 'daikon'] },
  { slug: 'lamb-brisket-pot', category: 'lamb', cuisine: 'cantonese', emoji: '🐑', prepMinutes: 50, cookMinutes: 130, ingredients: ['lamb'] },
  { slug: 'pork-lettuce-wraps', category: 'pork', cuisine: 'thai', emoji: '🥬', prepMinutes: 20, cookMinutes: 10, ingredients: ['pork', 'lettuce'] },
  { slug: 'tom-yum-prawn-glass-noodles', category: 'seafood', cuisine: 'thai', emoji: '🦐', prepMinutes: 25, cookMinutes: 30, ingredients: ['prawn', 'pork'] },
  { slug: 'tomato-egg', category: 'eggs', cuisine: 'chinese', emoji: '🍅', prepMinutes: 10, cookMinutes: 15, ingredients: ['egg', 'tomato'] },
];
