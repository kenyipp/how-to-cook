// long enough for a marinade or a slow braise, short enough that the next time starts at step 1
const KEPT_FOR = 12 * 60 * 60 * 1000;

export function parseProgress({ stored, stepCount, now }: { stored: unknown; stepCount: number; now: number }): number {
  const { step, savedAt } = (stored ?? {}) as { step?: unknown; savedAt?: unknown };
  const isValid = Number.isInteger(step) && Number(step) >= 0 && Number(step) < stepCount;
  return isValid && typeof savedAt === 'number' && now - savedAt < KEPT_FOR ? Number(step) : 0;
}
