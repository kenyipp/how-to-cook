import { getLocales } from 'expo-localization';
import { Storage } from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

import { isLang, UI } from '@shared/i18n';
import type { Lang } from '@shared/i18n';

const KEY = 'language';
const saved = Storage.getItemSync(KEY);

// follows the phone until the person chooses
let lang: Lang = saved && isLang(saved) ? saved : getLocales()[0]?.languageCode === 'zh' ? 'zh' : 'en';
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function setLanguage(next: Lang): void {
  lang = next;
  Storage.setItemSync(KEY, lang);
  listeners.forEach((listener) => listener());
}

export function useLanguage() {
  const current = useSyncExternalStore(subscribe, () => lang);
  return { lang: current, text: UI[current] };
}
