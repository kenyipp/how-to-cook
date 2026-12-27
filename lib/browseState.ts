import { CATEGORIES } from './i18n';
import type { Category } from './i18n';
import { INGREDIENTS } from './ingredients';
import type { IngredientId } from './ingredients';

export interface BrowseState {
  query: string;
  category: Category | null;
  picked: IngredientId[];
  page: number;
}

// the address is typed and shared by people, so anything unknown in it is dropped
export function parseBrowseState(search: string): BrowseState {
  const params = new URLSearchParams(search);
  const names = (params.get('with') ?? '').split(',');
  const page = Number(params.get('page'));

  return {
    query: params.get('q') ?? '',
    category: CATEGORIES.find((value) => value === params.get('category')) ?? null,
    picked: INGREDIENTS.map(({ id }) => id).filter((id) => names.includes(id)),
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}

export function toSearch({ query, category, picked, page }: BrowseState): string {
  const params = new URLSearchParams();
  if (query) {
    params.set('q', query);
  }
  if (category) {
    params.set('category', category);
  }
  if (picked.length > 0) {
    params.set('with', picked.join(','));
  }
  if (page > 1) {
    params.set('page', String(page));
  }
  const search = params.toString();
  return search ? `?${search}` : '';
}
