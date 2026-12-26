import { describe, expect, it } from 'vitest';

import { parseProgress } from './progress';

const NOW = 1_000_000_000;
const parse = (stored: unknown) => parseProgress({ stored, stepCount: 8, now: NOW });

describe('parseProgress', () => {
  it('returns to the saved step', () => {
    expect(parse({ step: 3, savedAt: NOW - 60_000 })).toBe(3);
  });

  it('starts again after half a day', () => {
    expect(parse({ step: 3, savedAt: NOW - 12 * 60 * 60 * 1000 })).toBe(0);
  });

  it.each([null, 'x', {}, { step: 8, savedAt: NOW }, { step: -1, savedAt: NOW }, { step: 1.5, savedAt: NOW }])('starts at the first step for %j', (stored) => {
    expect(parse(stored)).toBe(0);
  });
});
