import { getAppFeed } from '@/lib/appFeed';

// built once per deploy, like the pages, so the app and the site always show the same recipes
export const dynamic = 'force-static';

export function GET(): Response {
  return Response.json(getAppFeed());
}
