'use client';

import { useEffect } from 'react';

import { ringAlarm, unlockAlarm } from '@/lib/alarm';
import { isDone } from '@/shared/timers';
import { useTimers } from '@/lib/useTimers';

const RING_EVERY = 2000;
const MAX_RINGS = 60;

export function TimerAlarm() {
  const { timers, now } = useTimers();
  const hasTimers = timers.length > 0;
  // a change here means another timer finished, which rings afresh
  const finished = timers.filter((timer) => isDone({ timer, now })).map(({ id }) => id).join(' ');

  // after a reload the page needs a new tap before it may make a sound
  useEffect(() => {
    if (!hasTimers) {
      return;
    }
    document.addEventListener('click', unlockAlarm);
    return () => document.removeEventListener('click', unlockAlarm);
  }, [hasTimers]);

  useEffect(() => {
    if (!finished) {
      return;
    }
    let rings = 1;
    ringAlarm();
    const interval = setInterval(() => {
      ringAlarm();
      rings += 1;
      if (rings >= MAX_RINGS) {
        clearInterval(interval);
      }
    }, RING_EVERY);
    return () => clearInterval(interval);
  }, [finished]);

  return null;
}
