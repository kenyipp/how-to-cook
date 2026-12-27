import { readTimers } from '@shared/timers';
import type { Timer } from '@shared/timers';

interface TimerStorage {
  read: () => string | null;
  write: (value: string) => void;
}

export function createTimerStore({ storage, clock = Date.now }: { storage: TimerStorage; clock?: () => number }) {
  const load = (): Timer[] => {
    try {
      return readTimers({ stored: JSON.parse(storage.read() ?? '[]'), now: clock() });
    } catch {
      return [];
    }
  };

  let timers = load();
  const listeners = new Set<() => void>();

  const set = (next: Timer[]) => {
    timers = next;
    storage.write(JSON.stringify(next));
    listeners.forEach((listener) => listener());
  };

  return {
    get: () => timers,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    update(change: (input: { timers: Timer[]; now: number }) => Timer[]) {
      set(change({ timers, now: clock() }));
    },
    // drops the ones left ringing for an hour while the app was away
    prune() {
      const next = readTimers({ stored: timers, now: clock() });
      if (next.length !== timers.length) {
        set(next);
      }
    },
  };
}
