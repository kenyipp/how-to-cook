import type { Category, Cuisine } from './i18n';
import type { IngredientId } from './ingredients';

export interface CatalogEntry {
  slug: string;
  // when the dish joined the site, in Toronto time; the list shows the newest first
  added: string;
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
  { slug: 'samgyetang', category: 'soups', added: '2026-12-25T19:19:36-05:00', cuisine: 'korean', emoji: '🍲', prepMinutes: 15, cookMinutes: 100, ingredients: ['chicken'] },
  { slug: 'pepper-pork-stomach-chicken-soup', category: 'soups', added: '2026-12-26T23:33:44-05:00', cuisine: 'cantonese', emoji: '🥣', prepMinutes: 30, cookMinutes: 130, ingredients: ['pork', 'chicken'] },
  { slug: 'lions-mane-cordyceps-pork-soup', category: 'soups', added: '2026-12-26T23:33:45-05:00', cuisine: 'cantonese', emoji: '🍄', prepMinutes: 35, cookMinutes: 95, ingredients: ['pork'] },
  { slug: 'dendrobium-ginseng-pork-bone-soup', category: 'soups', added: '2026-12-26T23:33:45-05:00', cuisine: 'cantonese', emoji: '🌱', prepMinutes: 35, cookMinutes: 95, ingredients: ['pork'] },
  { slug: 'corn-carrot-scallop-pork-soup', category: 'soups', added: '2026-12-26T23:33:45-05:00', cuisine: 'cantonese', emoji: '🌽', prepMinutes: 30, cookMinutes: 125, ingredients: ['pork'] },
  { slug: 'chicken-hotpot', category: 'poultry', added: '2026-12-25T19:19:36-05:00', cuisine: 'chinese', emoji: '🐔', prepMinutes: 45, cookMinutes: 40, ingredients: ['chicken', 'onion'] },
  { slug: 'soy-sauce-chicken', category: 'poultry', added: '2026-12-25T19:19:36-05:00', cuisine: 'cantonese', emoji: '🐥', prepMinutes: 30, cookMinutes: 75, ingredients: ['chicken'] },
  { slug: 'mok-chicken-pot', category: 'poultry', added: '2026-12-26T23:18:28-05:00', cuisine: 'cantonese', emoji: '🌿', prepMinutes: 130, cookMinutes: 85, ingredients: ['chicken'] },
  { slug: 'fish-maw-steamed-chicken', category: 'poultry', added: '2026-12-26T23:33:44-05:00', cuisine: 'cantonese', emoji: '🥟', prepMinutes: 150, cookMinutes: 20, ingredients: ['chicken'] },
  { slug: 'potato-beef-cubes', category: 'beef', added: '2026-12-25T19:19:36-05:00', cuisine: 'hongKong', emoji: '🥩', prepMinutes: 270, cookMinutes: 35, ingredients: ['beef', 'potato', 'onion'] },
  { slug: 'red-wine-beef-brisket', category: 'beef', added: '2026-12-25T19:19:36-05:00', cuisine: 'hongKong', emoji: '🍷', prepMinutes: 20, cookMinutes: 155, ingredients: ['beef', 'potato', 'tomato', 'daikon'] },
  { slug: 'lamb-brisket-pot', category: 'lamb', added: '2026-12-26T17:42:51-05:00', cuisine: 'cantonese', emoji: '🐑', prepMinutes: 50, cookMinutes: 130, ingredients: ['lamb'] },
  { slug: 'pork-lettuce-wraps', category: 'pork', added: '2026-12-25T19:19:36-05:00', cuisine: 'thai', emoji: '🥬', prepMinutes: 20, cookMinutes: 10, ingredients: ['pork', 'lettuce'] },
  { slug: 'tom-yum-prawn-glass-noodles', category: 'seafood', added: '2026-12-26T17:36:32-05:00', cuisine: 'thai', emoji: '🦐', prepMinutes: 25, cookMinutes: 30, ingredients: ['prawn', 'pork'] },
  { slug: 'tomato-egg', category: 'eggs', added: '2026-12-25T19:19:36-05:00', cuisine: 'chinese', emoji: '🍅', prepMinutes: 10, cookMinutes: 15, ingredients: ['egg', 'tomato'] },
  { slug: 'coriander-elderflower-cocktail', category: 'drinks', added: '2026-12-29T22:39:10-05:00', cuisine: 'french', emoji: '🍸', prepMinutes: 15, cookMinutes: 5, ingredients: [] },
  { slug: 'mojito', category: 'drinks', added: '2027-01-02T01:31:55-05:00', cuisine: 'cuban', emoji: '🍹', prepMinutes: 10, cookMinutes: 5, ingredients: [] },
];
