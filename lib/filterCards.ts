import type { Category } from './i18n';
import type { IngredientId } from './ingredients';
import type { RecipeCard } from './recipes';

interface FilterCardsInput {
  cards: RecipeCard[];
  query: string;
  category: Category | null;
  picked: IngredientId[];
}

// 番茄 and 蕃茄 are two common spellings of tomato
const normalize = (text: string) => text.toLowerCase().replaceAll('番茄', '蕃茄');

export function filterCards({ cards, query, category, picked }: FilterCardsInput): RecipeCard[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matchCount = (card: RecipeCard) => card.ingredients.filter((id) => picked.includes(id)).length;

  const matches = cards.filter((card) => {
    if (category && card.category !== category) {
      return false;
    }
    if (picked.length > 0 && matchCount(card) === 0) {
      return false;
    }
    const text = normalize(card.searchText);
    return words.every((word) => text.includes(word));
  });

  // the sort is stable, so dishes with the same count keep their catalog order
  return matches.sort((a, b) => matchCount(b) - matchCount(a));
}
