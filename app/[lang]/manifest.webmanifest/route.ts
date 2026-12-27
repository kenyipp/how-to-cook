import { isLang, LANGS, UI } from '@/lib/i18n';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// one manifest a language, so the home screen shows the name of the page it was added from
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) {
    return new Response(null, { status: 404 });
  }
  const { siteTitle, tagline, htmlLang } = UI[lang];

  return Response.json(
    {
      id: '/',
      name: siteTitle,
      short_name: siteTitle,
      description: tagline,
      lang: htmlLang,
      start_url: `/${lang}`,
      scope: '/',
      display: 'standalone',
      background_color: '#faf7f2',
      theme_color: '#faf7f2',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } },
  );
}
