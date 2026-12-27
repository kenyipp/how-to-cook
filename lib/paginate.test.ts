import { describe, expect, it } from 'vitest';

import { PAGE_SIZE, paginate } from './paginate';

const items = Array.from({ length: 16 }, (_, index) => index);

describe('paginate', () => {
  it('splits the list into pages', () => {
    expect(paginate({ items, page: 1 })).toEqual({ items: items.slice(0, PAGE_SIZE), page: 1, pageCount: 2 });
    expect(paginate({ items, page: 2 })).toEqual({ items: items.slice(PAGE_SIZE), page: 2, pageCount: 2 });
  });

  it('shows the last page when the address points past it', () => {
    expect(paginate({ items, page: 8 }).page).toBe(2);
  });

  it('keeps one empty page when nothing matches', () => {
    expect(paginate({ items: [], page: 3 })).toEqual({ items: [], page: 1, pageCount: 1 });
  });
});
