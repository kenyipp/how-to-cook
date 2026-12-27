import { Storage } from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

export const APPEARANCES = ['system', 'light', 'dark'] as const;
export type AppearanceChoice = (typeof APPEARANCES)[number];

const KEY = 'appearance';
const saved = APPEARANCES.find((value) => value === Storage.getItemSync(KEY));

let choice: AppearanceChoice = saved ?? 'system';
const listeners = new Set<() => void>();

// set on the phone itself, so the status bar and the keyboard follow as well
const apply = () => Appearance.setColorScheme(choice === 'system' ? 'unspecified' : choice);
apply();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function setAppearance(next: AppearanceChoice): void {
  choice = next;
  Storage.setItemSync(KEY, choice);
  apply();
  listeners.forEach((listener) => listener());
}

export const useAppearance = () => useSyncExternalStore(subscribe, () => choice);
