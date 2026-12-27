'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useSyncExternalStore } from 'react';

import { parseBrowseState, toSearch } from './browseState';
import type { BrowseState } from './browseState';

const CHANGE = 'browsechange';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

// a link to the page already open changes the address without telling the browser, so ask the router
export function AddressWatcher() {
  const params = useSearchParams();
  useEffect(() => {
    window.dispatchEvent(new Event(CHANGE));
  }, [params]);
  return null;
}

// the search and page live in the address, so coming back from a recipe shows the same list
export function useBrowseState() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => '',
  );
  const state = useMemo(() => parseBrowseState(search), [search]);

  const write = (next: BrowseState, mode: 'push' | 'replace') => {
    const url = `${window.location.pathname}${toSearch(next)}`;
    window.history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', url);
    window.dispatchEvent(new Event(CHANGE));
  };

  return {
    state,
    // a changed filter is the same visit, a changed page is a step Back can undo
    setFilters: (filters: Partial<Omit<BrowseState, 'page'>>) => write({ ...state, ...filters, page: 1 }, 'replace'),
    setPage: (page: number) => write({ ...state, page }, 'push'),
  };
}
