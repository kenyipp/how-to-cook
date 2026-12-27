import { Storage } from 'expo-sqlite/kv-store';

import { parseProgress } from '@shared/progress';

const keyOf = (slug: string) => `step:${slug}`;

export function readProgress({ slug, stepCount }: { slug: string; stepCount: number }): number {
  try {
    return parseProgress({ stored: JSON.parse(Storage.getItemSync(keyOf(slug)) ?? 'null'), stepCount, now: Date.now() });
  } catch {
    return 0;
  }
}

export const saveProgress = ({ slug, step }: { slug: string; step: number }) =>
  Storage.setItemSync(keyOf(slug), JSON.stringify({ step, savedAt: Date.now() }));
