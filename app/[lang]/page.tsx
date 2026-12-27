import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { InstallApp } from '@/components/InstallApp';
import { JsonLd } from '@/components/JsonLd';
import { RecipeBrowser } from '@/components/RecipeBrowser';
import { isLang, UI } from '@/lib/i18n';
import { getCards } from '@/lib/recipes';
import { getHomeJsonLd, getPageMetadata } from '@/lib/seo';

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  const { homeTitle, homeDescription, siteTitle } = UI[lang];
  const photo = getCards({ lang }).find((card) => card.photo)?.photo;

  return {
    title: { absolute: homeTitle },
    ...getPageMetadata({
      lang,
      title: homeTitle,
      description: homeDescription,
      image: photo ? { photo, alt: siteTitle } : null,
    }),
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  const { siteTitle, tagline } = UI[lang];
  const cards = getCards({ lang });

  return (
    <>
      <JsonLd data={getHomeJsonLd({ lang, recipes: cards })} />
      <div className="pt-10 pb-8 text-center">
        <h1 className="font-display text-5xl font-bold sm:text-6xl">{siteTitle}</h1>
        <p className="mt-3 text-lg text-muted">{tagline}</p>
      </div>
      <InstallApp lang={lang} />
      <RecipeBrowser cards={cards} lang={lang} />
    </>
  );
}
