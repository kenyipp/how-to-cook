'use client';

import { useEffect } from 'react';

import { readStored } from '@/lib/storage';
import { applyTheme, THEME_KEY, toTheme } from '@/lib/theme';

export function ThemeSync() {
  useEffect(() => {
    const apply = () => applyTheme(toTheme(readStored(THEME_KEY)));
    apply();
    // next swaps the meta tags some time after a page change, so the choice is put back when they arrive
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
