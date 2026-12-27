import { describe, expect, it } from 'vitest';

import { getActiveSection } from './getActiveSection';

const tops = [500, 900, 1600];
const at = (offset: number, isAtEnd = false) => getActiveSection({ tops, offset, isAtEnd });

describe('getActiveSection', () => {
  it('is the first section above and at its start', () => {
    expect(at(0)).toBe(0);
    expect(at(500)).toBe(0);
  });

  it('moves on when the next section reaches the bar, allowing for a rounded offset', () => {
    expect(at(898)).toBe(0);
    expect(at(899.5)).toBe(1);
    expect(at(1700)).toBe(2);
  });

  it('is the last section at the end, even if it never reaches the bar', () => {
    expect(at(1000, true)).toBe(2);
  });
});
