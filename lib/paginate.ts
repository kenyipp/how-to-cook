// 9 fills whole rows with one or three cards across
export const PAGE_SIZE = 9;
// one card across, so fewer of them to scroll past
export const PHONE_PAGE_SIZE = 6;

interface PaginateInput<T> {
  items: T[];
  page: number;
  size?: number;
}

export function paginate<T>({ items, page, size = PAGE_SIZE }: PaginateInput<T>) {
  const pageCount = Math.max(1, Math.ceil(items.length / size));
  // an old link may point past the last page
  const current = Math.min(Math.max(1, page), pageCount);

  return { items: items.slice((current - 1) * size, current * size), page: current, pageCount };
}
