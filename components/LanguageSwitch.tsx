'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { UI } from '@/shared/i18n';
import type { Lang } from '@/shared/i18n';

export function LanguageSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const other: Lang = lang === 'en' ? 'zh' : 'en';

  return (
    <Link
      href={pathname.replace(/^\/(en|zh)/, `/${other}`)}
      hrefLang={UI[other].htmlLang}
      lang={UI[other].htmlLang}
      className="rounded-full border border-line px-4 py-2 text-sm hover:border-accent"
    >
      {UI[lang].switchLabel}
    </Link>
  );
}
