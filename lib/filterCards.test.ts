import { describe, expect, it } from 'vitest';

import { filterCards } from './filterCards';
import type { IngredientId } from './ingredients';
import type { RecipeCard } from './recipes';

const CARDS: RecipeCard[] = [
  {
    slug: 'tomato-egg',
    added: '2026-12-25T19:19:36-05:00',
    category: 'eggs',
    cuisine: 'chinese',
    emoji: '🍅',
    prepMinutes: 10,
    cookMinutes: 15,
    ingredients: ['egg', 'tomato'],
    title: 'Tomato and Egg Stir-fry',
    photo: null,
    ingredientCount: 10,
    stepCount: 7,
    searchText: 'tomato and egg stir-fry\n蕃茄炒蛋\n蕃茄\n雞蛋',
  },
  {
    slug: 'chicken-hotpot',
    added: '2026-12-25T19:19:36-05:00',
    category: 'poultry',
    cuisine: 'chinese',
    emoji: '🐔',
    prepMinutes: 10,
    cookMinutes: 15,
    ingredients: ['chicken', 'onion'],
    title: 'Chicken Hot Pot',
    photo: null,
    ingredientCount: 29,
    stepCount: 9,
    searchText: 'chicken hot pot\n雞煲\nstar anise\n八角',
  },
];

const slugs = (query: string, category: RecipeCard['category'] | null = null) =>
  filterCards({ cards: CARDS, query, category, picked: [] }).map(({ slug }) => slug);

describe('filterCards', () => {
  it('returns everything for a blank query and no category', () => {
    expect(slugs('  ')).toEqual(['tomato-egg', 'chicken-hotpot']);
  });

  it('ignores case and matches ingredients', () => {
    expect(slugs('ANISE')).toEqual(['chicken-hotpot']);
  });

  it('needs every word to match, in any order', () => {
    expect(slugs('egg tomato')).toEqual(['tomato-egg']);
    expect(slugs('egg anise')).toEqual([]);
  });

  it('treats 番茄 and 蕃茄 as the same word', () => {
    expect(slugs('番茄')).toEqual(['tomato-egg']);
  });

  const withPicked = (picked: IngredientId[], category: RecipeCard['category'] | null = null) =>
    filterCards({ cards: CARDS, query: '', category, picked }).map(({ slug }) => slug);

  it('keeps dishes that use any of the picked ingredients', () => {
    expect(withPicked(['tomato'])).toEqual(['tomato-egg']);
    expect(withPicked(['lettuce'])).toEqual([]);
  });

  it('puts the dish that uses more of the picked ingredients first', () => {
    expect(withPicked(['egg', 'chicken', 'onion'])).toEqual(['chicken-hotpot', 'tomato-egg']);
  });

  it('applies the category together with the picked ingredients', () => {
    expect(withPicked(['egg', 'chicken'], 'eggs')).toEqual(['tomato-egg']);
  });

  it('applies the category together with the query', () => {
    expect(slugs('', 'poultry')).toEqual(['chicken-hotpot']);
    expect(slugs('tomato', 'poultry')).toEqual([]);
  });
});
