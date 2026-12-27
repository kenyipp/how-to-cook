import { useEffect, useState, useSyncExternalStore } from 'react';

import { readStored, writeStored } from './storage';
import { readTimers } from '../shared/timers';
import type { Timer } from '../shared/timers';

const KEY = 'how-to-cook:timers';
const NONE: Timer[] = [];

let timers: Timer[] | null = null;
const listeners = new Set<() => void>();

function getTimers(): Timer[] {
  timers ??= readTimers({ stored: readStored(KEY), now: Date.now() });
  return timers;
}

function notify() {
  listeners.forEach((listener) => listener());
}

// another tab changed the timers
function onStorage({ key }: StorageEvent) {
  if (key === KEY || key === null) {
    timers = null;
    notify();
  }
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    window.addEventListener('storage', onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('storage', onStorage);
    }
  };
}

export function updateTimers(change: (input: { timers: Timer[]; now: number }) => Timer[]) {
  timers = change({ timers: getTimers(), now: Date.now() });
  writeStored(KEY, timers);
  notify();
}

export function useTimers(): { timers: Timer[]; now: number } {
  const current = useSyncExternalStore(subscribe, getTimers, () => NONE);
  const [now, setNow] = useState(0);
  const isTicking = current.length > 0;

  useEffect(() => {
    if (!isTicking) {
      return;
    }
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [isTicking]);

  // before the first tick there is no time to compare with
  return { timers: now === 0 ? NONE : current, now };
}
