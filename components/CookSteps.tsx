'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, TouchEvent } from 'react';

import { RecipeSection } from '@/components/RecipeSection';
import { TimerBar } from '@/components/TimerBar';
import { unlockAlarm } from '@/lib/alarm';
import { getSwipe } from '@/shared/getSwipe';
import { formatMinutes, UI } from '@/shared/i18n';
import type { Lang } from '@/shared/i18n';
import { getStepName } from '@/shared/parseRecipe';
import type { Recipe } from '@/shared/parseRecipe';
import { formatClock, startTimer } from '@/shared/timers';
import { updateTimers, useTimers } from '@/lib/useTimers';
import { useWakeLock } from '@/lib/useWakeLock';

interface CookStepsProps {
  slug: string;
  lang: Lang;
  recipe: Recipe;
  step: number;
  onStep: (step: number) => void;
  onClose: () => void;
  onFinish: () => void;
}

const NAV_BUTTON = 'min-h-14 flex-1 cursor-pointer rounded-full border px-3 font-semibold disabled:invisible';
const PLAIN = 'border-line bg-card';

export function CookSteps({ slug, lang, recipe, step, onStep, onClose, onFinish }: CookStepsProps) {
  const text = UI[lang];
  const { timers: running, now } = useTimers();
  const { isRefused } = useWakeLock();
  const [showIngredients, setShowIngredients] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const content = useRef<HTMLDivElement>(null);

  const steps = recipe.sections.flatMap((section) => (section.kind === 'steps' ? section.steps : []));
  const ingredients = recipe.sections.filter((section) => section.kind !== 'steps');
  const current = steps[step];
  const isLast = step === steps.length - 1;

  useEffect(() => {
    content.current?.scrollTo(0, 0);
  }, [step, showIngredients]);

  const move = (direction: 'next' | 'previous' | null) => {
    if (showIngredients) {
      return;
    }
    if (direction === 'next' && !isLast) {
      onStep(step + 1);
    }
    if (direction === 'previous' && step > 0) {
      onStep(step - 1);
    }
  };

  const onKeyDown = ({ key }: KeyboardEvent) => {
    if (key === 'ArrowRight') {
      move('next');
    }
    if (key === 'ArrowLeft') {
      move('previous');
    }
  };

  const onTouchStart = ({ touches }: TouchEvent) => {
    // a second finger means zooming
    touchStart.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };

  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    if (touchStart.current) {
      const { clientX, clientY } = changedTouches[0];
      move(getSwipe({ from: touchStart.current, to: { x: clientX, y: clientY }, width: window.innerWidth }));
      touchStart.current = null;
    }
  };

  return (
    <div className="flex h-full flex-col" onKeyDown={onKeyDown}>
      <TimerBar lang={lang} />

      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 py-3 sm:px-6">
        <p className="min-w-0 flex-1 truncate font-semibold">{recipe.title}</p>
        <p aria-live="polite" className="text-muted tabular-nums">
          {step + 1} / {steps.length}
        </p>
        <button type="button" onClick={onClose} aria-label={text.close} className="size-12 cursor-pointer rounded-full border border-line bg-card text-lg">
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      <div ref={content} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="flex-1 touch-pan-y overflow-y-auto">
        <div className="mx-auto max-w-3xl px-4 pb-8 sm:px-6">
          {/* hidden rather than removed, so the ticks stay */}
          <div hidden={!showIngredients}>
            {ingredients.map((section) => (
              <RecipeSection key={section.heading} section={section} />
            ))}
          </div>

          <div hidden={showIngredients} className="pt-4 sm:pt-10">
            {current.lead ? <h2 className="font-display text-3xl font-bold text-balance sm:text-5xl">{current.lead}</h2> : null}
            <p className="mt-4 text-2xl leading-relaxed sm:text-3xl sm:leading-relaxed">{current.text}</p>
            {current.tip ? <p className="mt-5 rounded-2xl border border-line bg-card p-4 text-lg text-muted">{current.tip}</p> : null}

            {current.timers ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {current.timers.map(({ label, minutes }, index) => {
                  const id = `${slug}:${step}:${index}`;
                  const timer = running.find((candidate) => candidate.id === id);
                  const name = label ?? getStepName(current) ?? `${step + 1}`;
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={timer !== undefined}
                      onClick={() => {
                        unlockAlarm();
                        updateTimers((state) => startTimer({ ...state, id, label: `${recipe.title} · ${name}`, minutes }));
                      }}
                      className="min-h-16 cursor-pointer rounded-full bg-accent px-8 text-xl font-bold text-bg tabular-nums disabled:cursor-default disabled:bg-card disabled:text-accent"
                    >
                      <span aria-hidden="true">⏱ </span>
                      {label ? `${label}: ` : null}
                      {timer ? formatClock({ timer, now }) : `${text.startTimer} ${formatMinutes({ minutes, lang })}`}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {isRefused ? <p className="mt-6 text-sm text-muted">{text.screenMaySleep}</p> : null}
          </div>
        </div>
      </div>

      <nav className="border-t border-line pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-3xl gap-3 px-4 py-3 sm:px-6">
          <button type="button" className={`${NAV_BUTTON} ${PLAIN}`} disabled={showIngredients || step === 0} onClick={() => move('previous')}>
            {text.previous}
          </button>
          <button
            type="button"
            className={`${NAV_BUTTON} ${PLAIN}`}
            onClick={() => setShowIngredients((value) => !value)}
          >
            {showIngredients ? text.backToStep : text.ingredients}
          </button>
          <button
            type="button"
            className={`${NAV_BUTTON} border-accent bg-accent text-bg`}
            disabled={showIngredients}
            onClick={() => (isLast ? onFinish() : move('next'))}
          >
            {isLast ? text.finish : text.next}
          </button>
        </div>
      </nav>
    </div>
  );
}
