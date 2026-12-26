import { describe, expect, it } from 'vitest';

import { getSwipe } from './getSwipe';

const swipe = (from: [number, number], to: [number, number]) =>
  getSwipe({ from: { x: from[0], y: from[1] }, to: { x: to[0], y: to[1] }, width: 375 });

describe('getSwipe', () => {
  it('goes forward on a swipe to the left and back on one to the right', () => {
    expect(swipe([250, 300], [120, 310])).toBe('next');
    expect(swipe([120, 300], [250, 310])).toBe('previous');
  });

  it('ignores taps, scrolling and the edge of the screen', () => {
    expect(swipe([200, 300], [190, 300])).toBeNull();
    expect(swipe([200, 500], [120, 300])).toBeNull();
    expect(swipe([5, 300], [250, 300])).toBeNull();
  });
});
