export interface Timer {
  id: string;
  label: string;
  // a moment rather than a countdown, so it stays right after the browser pauses the page
  endsAt: number;
}

const MINUTE = 60_000;
// a timer nobody stopped is dropped after this long, so an old one does not ring on the next visit
const FORGOTTEN_AFTER = 60 * MINUTE;

export const isDone = ({ timer, now }: { timer: Timer; now: number }) => timer.endsAt <= now;

export function startTimer({ timers, id, label, minutes, now }: { timers: Timer[]; id: string; label: string; minutes: number; now: number }): Timer[] {
  return [...timers.filter((timer) => timer.id !== id), { id, label, endsAt: now + minutes * MINUTE }];
}

export function addMinute({ timers, id, now }: { timers: Timer[]; id: string; now: number }): Timer[] {
  return timers.map((timer) => (timer.id === id ? { ...timer, endsAt: Math.max(timer.endsAt, now) + MINUTE } : timer));
}

export const stopTimer = ({ timers, id }: { timers: Timer[]; id: string }): Timer[] => timers.filter((timer) => timer.id !== id);

export function formatClock({ timer, now }: { timer: Timer; now: number }): string {
  const total = Math.max(0, Math.ceil((timer.endsAt - now) / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const pad = (value: number) => String(value).padStart(2, '0');
  return [...(hours > 0 ? [hours, pad(minutes)] : [minutes]), pad(total % 60)].join(':');
}

function isTimer(value: unknown): value is Timer {
  const timer = value as Timer | null;
  return typeof timer?.id === 'string' && typeof timer.label === 'string' && typeof timer.endsAt === 'number';
}

export function readTimers({ stored, now }: { stored: unknown; now: number }): Timer[] {
  return Array.isArray(stored) ? stored.filter(isTimer).filter(({ endsAt }) => endsAt > now - FORGOTTEN_AFTER) : [];
}
