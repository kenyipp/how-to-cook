'use client';

import { UI } from '@/shared/i18n';
import type { Lang } from '@/shared/i18n';
import { addMinute, formatClock, isDone, stopTimer } from '@/shared/timers';
import { updateTimers, useTimers } from '@/lib/useTimers';

const BUTTON = 'min-h-11 shrink-0 cursor-pointer rounded-full border border-current px-4 text-sm font-semibold';

export function TimerBar({ lang }: { lang: Lang }) {
  const { timers, now } = useTimers();
  const text = UI[lang];

  if (timers.length === 0) {
    return null;
  }

  return (
    <ul className="max-h-[40dvh] overflow-y-auto border-b border-line bg-card shadow-[0_8px_24px_var(--shadow)]">
      {timers.map((timer) => {
        const { id, label } = timer;
        const done = isDone({ timer, now });
        return (
          <li key={id} className={done ? 'bg-accent text-bg' : undefined}>
            <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-2 sm:px-6">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm">{label}</p>
                {done ? (
                  <p role="alert" className="font-bold">
                    {text.timeUp}
                  </p>
                ) : (
                  <p role="timer" className="text-xl font-bold tabular-nums">
                    {formatClock({ timer, now })}
                  </p>
                )}
              </div>
              <button type="button" className={BUTTON} aria-label={`${text.addMinute}: ${label}`} onClick={() => updateTimers((state) => addMinute({ ...state, id }))}>
                {text.addMinute}
              </button>
              <button type="button" className={BUTTON} aria-label={`${text.stopTimer}: ${label}`} onClick={() => updateTimers((state) => stopTimer({ ...state, id }))}>
                {text.stopTimer}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
