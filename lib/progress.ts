import { parseProgress } from '../shared/progress';
import { readStored, writeStored } from './storage';

const keyOf = (slug: string) => `how-to-cook:step:${slug}`;

export const readProgress = ({ slug, stepCount }: { slug: string; stepCount: number }) =>
  parseProgress({ stored: readStored(keyOf(slug)), stepCount, now: Date.now() });

export const saveProgress = ({ slug, step }: { slug: string; step: number }) => writeStored(keyOf(slug), { step, savedAt: Date.now() });
