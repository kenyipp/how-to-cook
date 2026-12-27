'use client';

import { useEffect, useState } from 'react';

import { UI } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n';
import { getInstallHint } from '@/lib/installHint';
import type { InstallHint } from '@/lib/installHint';
import { readStored, writeStored } from '@/lib/storage';

// not in the dom types yet
interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>;
}

const DISMISSED_KEY = 'install-dismissed';

export function InstallApp({ lang }: { lang: Lang }) {
  const text = UI[lang];
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [hint, setHint] = useState<InstallHint>(null);

  useEffect(() => {
    const keep = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', keep);
    return () => window.removeEventListener('beforeinstallprompt', keep);
  }, []);

  // only the browser knows these, so the server renders nothing
  useEffect(() => {
    setHint(
      getInstallHint({
        userAgent: navigator.userAgent,
        maxTouchPoints: navigator.maxTouchPoints,
        isStandalone: window.matchMedia('(display-mode: standalone)').matches,
        isDismissed: readStored(DISMISSED_KEY) === true,
        hasPrompt: prompt !== null,
      }),
    );
  }, [prompt]);

  if (!hint) {
    return null;
  }

  const dismiss = () => {
    writeStored(DISMISSED_KEY, true);
    setHint(null);
  };

  const install = async () => {
    await prompt?.prompt();
    // a prompt can only be shown once
    setPrompt(null);
  };

  return (
    <div className="mb-8 flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 text-sm">
      <p className="flex-1">{hint === 'ios' ? text.installIos : text.installOffer}</p>
      {hint === 'prompt' ? (
        <button type="button" onClick={install} className="rounded-full bg-accent px-4 py-2 font-semibold text-bg">
          {text.install}
        </button>
      ) : null}
      <button type="button" onClick={dismiss} aria-label={text.close} className="size-9 shrink-0 rounded-full border border-line">
        ✕
      </button>
    </div>
  );
}
