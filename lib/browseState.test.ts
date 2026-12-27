import { describe, expect, it } from 'vitest';

import { parseBrowseState, toSearch } from './browseState';
import { CATEGORIES } from './i18n';
import { INGREDIENTS } from './ingredients';

const empty = { query: '', category: null, picked: [], page: 1 };

describe('browse state in the address', () => {
  it('leaves the address clean when nothing is chosen', () => {
    expect(toSearch(empty)).toBe('');
    expect(parseBrowseState('')).toEqual(empty);
  });

  it('reads back what it wrote', () => {
    const state = {
      query: '蕃茄 soup ',
      category: CATEGORIES[0],
      picked: [INGREDIENTS[0].id, INGREDIENTS[1].id],
      page: 2,
    };

    expect(parseBrowseState(toSearch(state))).toEqual(state);
  });

  it('drops values it does not know', () => {
    expect(parseBrowseState('?category=cake&with=gold&page=-1')).toEqual(empty);
    expect(parseBrowseState('?page=abc')).toEqual(empty);
  });
});
