import { Storage } from 'expo-sqlite/kv-store';
import { useEffect, useState, useSyncExternalStore } from 'react';

import { createTimerStore } from './createTimerStore';

const KEY = 'timers';

export const timerStore = createTimerStore({
  storage: { read: () => Storage.getItemSync(KEY), write: (value) => Storage.setItemSync(KEY, value) },
});

export function useTimers() {
  const timers = useSyncExternalStore(timerStore.subscribe, timerStore.get);
  const [now, setNow] = useState(Date.now);
  const isTicking = timers.length > 0;

  useEffect(() => {
    if (!isTicking) {
      return;
    }
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(interval);
  }, [isTicking]);

  return { timers, now };
}
