import type { AppFeed } from '@shared/feed';

import { validateFeed } from './validate';

export const FEED_URL = 'https://cook.kenyip.cc/app/v1/recipes.json';
const GIVE_UP_AFTER = 10_000;

export type Check =
  | { status: 'unchanged' }
  | { status: 'offline' }
  // the site answered with something this app cannot use
  | { status: 'unusable' }
  | { status: 'updated'; feed: AppFeed; etag: string | null };

export async function checkForRecipes({ etag, request = fetch }: { etag: string | null; request?: typeof fetch }): Promise<Check> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GIVE_UP_AFTER);
  try {
    const response = await request(FEED_URL, { headers: etag ? { 'If-None-Match': etag } : {}, signal: controller.signal });
    if (response.status === 304) {
      return { status: 'unchanged' };
    }
    if (!response.ok) {
      return { status: 'unusable' };
    }
    const body = await response.text();
    let feed: AppFeed | null = null;
    try {
      feed = validateFeed(JSON.parse(body));
    } catch {
      return { status: 'unusable' };
    }
    return feed ? { status: 'updated', feed, etag: response.headers.get('etag') } : { status: 'unusable' };
  } catch {
    return { status: 'offline' };
  } finally {
    clearTimeout(timeout);
  }
}
