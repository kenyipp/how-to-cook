import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { LanguageSwitch } from '@/components/LanguageSwitch';
import { TimerAlarm } from '@/components/TimerAlarm';
import { TimerBar } from '@/components/TimerBar';
import { isLang, LANGS, UI } from '@/shared/i18n';
import { SITE_URL } from '@/lib/seo';

import '../globals.css';

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  const { siteTitle, tagline } = UI[lang];

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: siteTitle, template: `%s | ${siteTitle}` },
    description: tagline,
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  const text = UI[lang];

  return (
    <html lang={text.htmlLang}>
      <body className="min-h-dvh font-sans antialiased">
        <TimerAlarm />
        <div className="sticky top-0 z-10">
          <TimerBar lang={lang} />
        </div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <header className="flex items-center justify-between gap-4 py-5">
            <Link href={`/${lang}`} className="text-lg font-bold">
              {text.siteTitle}
            </Link>
            <LanguageSwitch lang={lang} />
          </header>
          <main>{children}</main>
          <footer className="mt-16 border-t border-line py-8 text-sm text-muted">
            <p>{text.guideNote}</p>
            <p className="mt-2">
              {text.inspiredBy}{' '}
              <a href="https://github.com/Anduin2017/HowToCook" className="underline">
                HowToCook
              </a>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
