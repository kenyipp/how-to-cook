import type { Category } from './i18n';
import type { IngredientId } from './ingredients';

export interface CatalogEntry {
  slug: string;
  category: Category;
  emoji: string;
  // main ingredients only, not seasonings
  ingredients: IngredientId[];
}

export const CATALOG: CatalogEntry[] = [
  { slug: 'samgyetang', category: 'soups', emoji: '🍲', ingredients: ['chicken'] },
  { slug: 'chicken-hotpot', category: 'poultry', emoji: '🐔', ingredients: ['chicken', 'onion'] },
  { slug: 'soy-sauce-chicken', category: 'poultry', emoji: '🐥', ingredients: ['chicken'] },
  { slug: 'potato-beef-cubes', category: 'beef', emoji: '🥩', ingredients: ['beef', 'potato', 'onion'] },
  { slug: 'red-wine-beef-brisket', category: 'beef', emoji: '🍷', ingredients: ['beef', 'potato', 'tomato', 'daikon'] },
  { slug: 'pork-lettuce-wraps', category: 'pork', emoji: '🥬', ingredients: ['pork', 'lettuce'] },
  { slug: 'tomato-egg', category: 'eggs', emoji: '🍅', ingredients: ['egg', 'tomato'] },
];
