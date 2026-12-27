'use client';

import { useSyncExternalStore } from 'react';

import { PAGE_SIZE, PHONE_PAGE_SIZE } from './paginate';

// below this width the cards stack in one column (Tailwind's sm)
const PHONE = '(max-width: 639px)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(PHONE);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

export function usePageSize() {
  return useSyncExternalStore(
    subscribe,
    () => (window.matchMedia(PHONE).matches ? PHONE_PAGE_SIZE : PAGE_SIZE),
    () => PAGE_SIZE,
  );
}
