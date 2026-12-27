'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { CookSteps } from '@/components/CookSteps';
import { UI } from '@/shared/i18n';
import type { Lang } from '@/shared/i18n';
import type { Recipe } from '@/shared/parseRecipe';
import { readProgress, saveProgress } from '@/lib/progress';

interface CookModeProps {
  slug: string;
  lang: Lang;
  recipe: Recipe;
}

// kept in the address, so a reload stays in cooking mode and the phone's back button leaves it
const HASH = '#cook';

function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

export function CookMode({ slug, lang, recipe }: CookModeProps) {
  const text = UI[lang];
  const stepCount = recipe.sections.reduce((sum, section) => sum + (section.kind === 'steps' ? section.steps.length : 0), 0);

  const isOpen = useSyncExternalStore(subscribeToHash, () => window.location.hash === HASH, () => false);
  const [step, setStep] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const openedHere = useRef(false);

  useEffect(() => setStep(readProgress({ slug, stepCount })), [slug, stepCount]);

  useEffect(() => {
    if (isOpen) {
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [isOpen]);

  const goTo = (next: number) => {
    setStep(next);
    saveProgress({ slug, step: next });
  };

  const open = () => {
    openedHere.current = true;
    window.location.hash = HASH;
  };

  const close = () => {
    if (openedHere.current) {
      openedHere.current = false;
      window.history.back();
    } else {
      // opened by a reload or a link, so there may be no earlier page to go back to
      window.location.replace('#');
    }
  };

  return (
    <>
      <button type="button" onClick={open} className="mt-5 min-h-12 cursor-pointer rounded-full bg-accent px-8 font-semibold text-bg">
        {step > 0 ? `${text.continueCooking} ${step + 1}` : text.startCooking}
      </button>
      <dialog
        ref={dialog}
        aria-label={recipe.title}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg text-left text-ink"
      >
        {isOpen ? (
          <CookSteps
            slug={slug}
            lang={lang}
            recipe={recipe}
            step={step}
            onStep={goTo}
            onClose={close}
            onFinish={() => {
              goTo(0);
              close();
            }}
          />
        ) : null}
      </dialog>
    </>
  );
}
