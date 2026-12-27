import type { MetadataRoute } from 'next';

import { CATALOG } from '@/lib/catalog';
import { LANGS } from '@/shared/i18n';
import { absoluteUrl, getLanguageLinks, getPagePath } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = [undefined, ...CATALOG.map(({ slug }) => slug)];

  return slugs.flatMap((slug) =>
    LANGS.map((lang) => ({
      url: absoluteUrl(getPagePath({ lang, slug })),
      alternates: { languages: getLanguageLinks({ slug }) },
    })),
  );
}
