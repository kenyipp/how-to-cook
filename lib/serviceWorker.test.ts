import { describe, expect, it } from 'vitest';

import { getServiceWorkerSource } from './serviceWorker';

const ORIGIN = 'https://cook.test';
const PHOTO = '/_next/image?url=%2Fphotos%2Fabc%2Fsoup.jpg&w=828&q=75';
const HTML = '<link rel="stylesheet" href="/_next/static/chunks/a.css?dpl=1"><script src="/_next/static/chunks/b.js"></script>';

interface FetchEvent {
  request: { method: string; mode: string; url: string };
  respondWith: (response: Promise<Response>) => void;
}

function start() {
  const stores = new Map<string, Map<string, Response>>();
  const network = new Map<string, string>([
    ['/en', HTML],
    ['/zh', HTML],
    ['/en/recipes/soup', HTML],
    ['/_next/static/chunks/a.css?dpl=1', 'css'],
    ['/_next/static/chunks/b.js', 'js'],
    [PHOTO, 'photo'],
  ]);
  const state = { isOnline: true };
  const key = (input: string | { url: string }) => {
    const url = new URL(typeof input === 'string' ? input : input.url, ORIGIN);
    return url.pathname + url.search;
  };
  const fetcher = async (input: string | { url: string }) => {
    const body = network.get(key(input));
    if (!state.isOnline) {
      throw new Error('offline');
    }
    return new Response(body ?? '', { status: body === undefined ? 404 : 200 });
  };
  const open = async (name: string) => {
    const store = stores.get(name) ?? new Map<string, Response>();
    stores.set(name, store);
    return {
      put: async (input: string | { url: string }, response: Response) => void store.set(key(input), response),
      match: async (input: string | { url: string }) => store.get(key(input))?.clone(),
      keys: async () => [...store.keys()].map((path) => ({ url: ORIGIN + path })),
    };
  };
  const caches = { open, keys: async () => [...stores.keys()], delete: async (name: string) => stores.delete(name) };
  const listeners: Record<string, (event: never) => void> = {};
  const self = {
    location: new URL(ORIGIN),
    addEventListener: (type: string, listener: (event: never) => void) => void (listeners[type] = listener),
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
  };

  const source = getServiceWorkerSource({ version: 'v2', pages: ['/en', '/zh', '/en/recipes/soup'], images: [PHOTO] });
  new Function('self', 'caches', 'fetch', source)(self, caches, fetcher);

  const run = async (type: 'install' | 'activate') => {
    let done: Promise<unknown> = Promise.resolve();
    listeners[type]({ waitUntil: (promise: Promise<unknown>) => (done = promise) } as never);
    await done;
  };
  const request = async (path: string, mode = 'no-cors') => {
    let answer: Promise<Response> | null = null;
    const event: FetchEvent = {
      request: { method: 'GET', mode, url: ORIGIN + path },
      respondWith: (response) => (answer = response),
    };
    listeners.fetch(event as never);
    return answer === null ? null : (await (answer as Promise<Response>)).text();
  };

  return { stores, state, run, request };
}

describe('service worker', () => {
  it('keeps every page, what the pages load and the photos, then works offline', async () => {
    const worker = start();
    await worker.run('install');
    worker.state.isOnline = false;

    expect(await worker.request('/en/recipes/soup', 'navigate')).toBe(HTML);
    expect(await worker.request('/_next/static/chunks/a.css?dpl=1')).toBe('css');
    expect(await worker.request('/_next/static/chunks/b.js')).toBe('js');
    expect(await worker.request(PHOTO)).toBe('photo');
  });

  it('shows a saved photo offline even when another width is asked for', async () => {
    const worker = start();
    await worker.run('install');
    worker.state.isOnline = false;

    expect(await worker.request(PHOTO.replace('w=828', 'w=1920'))).toBe('photo');
  });

  it('falls back to the list in the same language for a page it does not have', async () => {
    const worker = start();
    await worker.run('install');
    worker.state.isOnline = false;

    expect(await worker.request('/zh/recipes/new-dish', 'navigate')).toBe(HTML);
  });

  it('removes the caches of earlier releases', async () => {
    const worker = start();
    worker.stores.set('cook-v1', new Map());
    worker.stores.set('other', new Map());
    await worker.run('install');
    await worker.run('activate');

    expect([...worker.stores.keys()].sort()).toEqual(['cook-v2', 'other']);
  });

  it('leaves router data and the app feed to the network', async () => {
    const worker = start();

    expect(await worker.request('/en?_rsc=1')).toBeNull();
    expect(await worker.request('/app/v1/recipes.json')).toBeNull();
  });
});
