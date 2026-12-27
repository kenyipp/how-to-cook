import { describe, expect, it } from 'vitest';

import { startTimer } from '@shared/timers';

import { createTimerStore } from './createTimerStore';

const MINUTE = 60_000;

const phone = () => {
  let saved: string | null = null;
  return { read: () => saved, write: (value: string) => void (saved = value) };
};

const start = (store: ReturnType<typeof createTimerStore>) => store.update((state) => startTimer({ ...state, id: 'egg:1:0', label: 'Egg', minutes: 10 }));

describe('createTimerStore', () => {
  it('keeps a timer and its end time after the app is closed and opened again', () => {
    const storage = phone();
    start(createTimerStore({ storage, clock: () => 0 }));
    expect(createTimerStore({ storage, clock: () => 5 * MINUTE }).get()).toEqual([{ id: 'egg:1:0', label: 'Egg', endsAt: 10 * MINUTE }]);
  });

  it('drops a timer nobody stopped for an hour, on opening and on return', () => {
    const storage = phone();
    let now = 0;
    const store = createTimerStore({ storage, clock: () => now });
    start(store);
    now = 71 * MINUTE;
    expect(createTimerStore({ storage, clock: () => now }).get()).toEqual([]);
    store.prune();
    expect(store.get()).toEqual([]);
  });

  it('starts empty when what was saved cannot be read', () => {
    expect(createTimerStore({ storage: { read: () => '{', write: () => {} } }).get()).toEqual([]);
  });
});
