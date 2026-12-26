import { readStored, writeStored } from './storage';

// long enough for a marinade or a slow braise, short enough that the next time starts at step 1
const KEPT_FOR = 12 * 60 * 60 * 1000;

const keyOf = (slug: string) => `how-to-cook:step:${slug}`;

export function parseProgress({ stored, stepCount, now }: { stored: unknown; stepCount: number; now: number }): number {
  const { step, savedAt } = (stored ?? {}) as { step?: unknown; savedAt?: unknown };
  const isValid = Number.isInteger(step) && Number(step) >= 0 && Number(step) < stepCount;
  return isValid && typeof savedAt === 'number' && now - savedAt < KEPT_FOR ? Number(step) : 0;
}

export const readProgress = ({ slug, stepCount }: { slug: string; stepCount: number }) =>
  parseProgress({ stored: readStored(keyOf(slug)), stepCount, now: Date.now() });

export const saveProgress = ({ slug, step }: { slug: string; step: number }) => writeStored(keyOf(slug), { step, savedAt: Date.now() });
