'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { CATALOG } from '@/lib/catalog';
import { LANGS, UI } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n';
import { readStored, writeStored } from '@/lib/storage';
import { applyTheme, THEME_KEY, THEMES, toTheme } from '@/lib/theme';
import type { Theme } from '@/lib/theme';

const OPTION = 'flex cursor-pointer items-center justify-between gap-3 border-b border-line py-4 last:border-b-0';

export function SettingsForm({ lang }: { lang: Lang }) {
  const text = UI[lang];
  const router = useRouter();
  const query = useSearchParams();
  const from = CATALOG.find(({ slug }) => slug === query.get('from'))?.slug;
  const [theme, setTheme] = useState<Theme | null>(null);
  const themeLabels: Record<Theme, string> = { system: text.themeSystem, light: text.themeLight, dark: text.themeDark };

  // only the browser knows the saved choice
  useEffect(() => {
    setTheme(toTheme(readStored(THEME_KEY)));
  }, []);

  function chooseTheme(next: Theme) {
    setTheme(next);
    writeStored(THEME_KEY, next);
    applyTheme(next);
  }

  function chooseLang(next: Lang) {
    // replaced, not added, so going back does not undo the choice
    router.replace(`/${next}/settings${from ? `?from=${from}` : ''}`);
  }

  return (
    <div className="mx-auto max-w-md">
      <Link href={from ? `/${lang}/recipes/${from}` : `/${lang}`} className="inline-block py-3 text-accent hover:underline">
        <span aria-hidden="true">← </span>
        {text.previous}
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold">{text.settings}</h1>

      <fieldset className="mt-8">
        <legend className="mb-3 text-sm font-semibold text-muted">{text.languageLabel}</legend>
        <div className="rounded-3xl border border-line bg-card px-5">
          {LANGS.map((option) => (
            <label key={option} lang={UI[option].htmlLang} className={OPTION}>
              <span>{UI[option].languageName}</span>
              <input type="radio" name="lang" checked={option === lang} onChange={() => chooseLang(option)} className="size-5 accent-accent" />
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="mb-3 text-sm font-semibold text-muted">{text.themeLabel}</legend>
        <div className="rounded-3xl border border-line bg-card px-5">
          {THEMES.map((option) => (
            <label key={option} className={OPTION}>
              <span>{themeLabels[option]}</span>
              <input type="radio" name="theme" checked={option === theme} onChange={() => chooseTheme(option)} className="size-5 accent-accent" />
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
