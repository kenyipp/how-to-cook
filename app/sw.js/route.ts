import { CATALOG } from '@/lib/catalog';
import { LANGS } from '@/lib/i18n';
import { getPhoto } from '@/lib/recipes';
import { getPagePath } from '@/lib/seo';
import { getServiceWorkerSource } from '@/lib/serviceWorker';

export const dynamic = 'force-static';

// one of next's default widths, sharp enough on a phone
const IMAGE_WIDTH = 828;

export function GET() {
  const slugs = [undefined, ...CATALOG.map(({ slug }) => slug)];
  const pages = [
    ...slugs.flatMap((slug) => LANGS.map((lang) => getPagePath({ lang, slug }))),
    ...LANGS.map((lang) => `/${lang}/settings`),
  ];
  const images = CATALOG.flatMap((entry) => {
    const photo = getPhoto(entry);
    return photo ? [`/_next/image?url=${encodeURIComponent(photo.src)}&w=${IMAGE_WIDTH}&q=75`] : [];
  });
  const version = process.env.VERCEL_GIT_COMMIT_SHA ?? String(Date.now());

  return new Response(getServiceWorkerSource({ version, pages, images }), {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
  });
}
