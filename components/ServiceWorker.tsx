'use client';

import { useEffect } from 'react';

export function ServiceWorker() {
  useEffect(() => {
    // in development a saved page would hide every change
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) {
      return;
    }
    // without it the site still works online, so a refusal is left alone
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);

  return null;
}
