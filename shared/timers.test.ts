import { describe, expect, it } from 'vitest';

import { addMinute, formatClock, isDone, readTimers, startTimer, stopTimer } from './timers';

const NOW = 1_000_000_000;
const timerEndingIn = (seconds: number) => ({ id: 'a', label: 'Poach', endsAt: NOW + seconds * 1000 });

describe('timers', () => {
  it('runs several at once, and restarts one instead of doubling it', () => {
    const one = startTimer({ timers: [], id: 'a', label: 'Poach', minutes: 15, now: NOW });
    const two = startTimer({ timers: one, id: 'b', label: 'Braise', minutes: 90, now: NOW });
    const restarted = startTimer({ timers: two, id: 'a', label: 'Poach', minutes: 15, now: NOW + 5000 });

    expect(two.map(({ id }) => id)).toEqual(['a', 'b']);
    expect(restarted).toHaveLength(2);
    expect(restarted.find(({ id }) => id === 'a')?.endsAt).toBe(NOW + 5000 + 15 * 60_000);
  });

  it('adds a minute to the time left while running', () => {
    expect(addMinute({ timers: [timerEndingIn(30)], id: 'a', now: NOW })[0].endsAt).toBe(NOW + 90_000);
  });

  it('counts the extra minute from now once the time is up', () => {
    expect(addMinute({ timers: [timerEndingIn(-300)], id: 'a', now: NOW })[0].endsAt).toBe(NOW + 60_000);
  });

  it('stops only the chosen timer', () => {
    expect(stopTimer({ timers: [timerEndingIn(1), { ...timerEndingIn(1), id: 'b' }], id: 'a' }).map(({ id }) => id)).toEqual(['b']);
  });

  it.each([
    { seconds: 5400, clock: '1:30:00' },
    { seconds: 900, clock: '15:00' },
    { seconds: 59.2, clock: '1:00' },
    { seconds: 9, clock: '0:09' },
    { seconds: -20, clock: '0:00' },
  ])('shows $seconds seconds as $clock', ({ seconds, clock }) => {
    expect(formatClock({ timer: timerEndingIn(seconds), now: NOW })).toBe(clock);
  });

  it('is done exactly when the clock reaches zero', () => {
    expect(isDone({ timer: timerEndingIn(0.001), now: NOW })).toBe(false);
    expect(isDone({ timer: timerEndingIn(0), now: NOW })).toBe(true);
  });

  it('restores running and just finished timers, but not forgotten or broken ones', () => {
    const running = timerEndingIn(60);
    const finished = timerEndingIn(-60);

    expect(readTimers({ stored: [running, finished, timerEndingIn(-3601), null, { id: 1 }], now: NOW })).toEqual([running, finished]);
    expect(readTimers({ stored: 'x', now: NOW })).toEqual([]);
  });
});
