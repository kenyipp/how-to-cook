import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { RecipeBrowser } from '@/components/RecipeBrowser';
import { isLang, UI } from '@/lib/i18n';
import { getCards } from '@/lib/recipes';

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export const metadata: Metadata = {
  alternates: { languages: { en: '/en', 'zh-Hant-HK': '/zh' } },
};

export default async function HomePage({ params }: HomePageProps) {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  const { siteTitle, tagline } = UI[lang];

  return (
    <>
      <div className="pt-10 pb-8 text-center">
        <h1 className="font-display text-5xl font-bold sm:text-6xl">{siteTitle}</h1>
        <p className="mt-3 text-lg text-muted">{tagline}</p>
      </div>
      <RecipeBrowser cards={getCards({ lang })} lang={lang} />
    </>
  );
}
