interface ServiceWorkerInput {
  // a new value makes browsers fetch everything again
  version: string;
  pages: string[];
  images: string[];
}

// the worker runs on its own in the browser, so it is written out as a script with the lists built in
export function getServiceWorkerSource({ version, pages, images }: ServiceWorkerInput): string {
  return `const CACHE = ${JSON.stringify(`cook-${version}`)};
const PAGES = ${JSON.stringify(pages)};
const IMAGES = ${JSON.stringify(images)};
const ASSET = /\\/_next\\/static\\/[^"'\\\\\\s()<>]+?\\.(?:js|css|woff2)(?:\\?[^"'\\\\\\s()<>]+)?/g;
// a kitchen with weak wifi should not wait long for a page it already has
const PAGE_TIMEOUT = 4000;

async function save(cache, path) {
  const response = await fetch(path, { cache: 'reload' });
  if (!response.ok) {
    throw new Error(path + ' ' + response.status);
  }
  await cache.put(path, response.clone());
  return response;
}

async function precache() {
  const cache = await caches.open(CACHE);
  const bodies = await Promise.all(PAGES.map(async (path) => (await save(cache, path)).text()));
  const assets = new Set(bodies.flatMap((body) => body.match(ASSET) || []));
  await Promise.all([...assets].map((path) => save(cache, path)));
  // a missing picture is no reason to go without the recipes
  await Promise.allSettled(IMAGES.map((path) => save(cache, path)));
}

async function findPage(url) {
  const cache = await caches.open(CACHE);
  const home = url.pathname.startsWith('/zh') ? '/zh' : '/en';
  return (await cache.match(url.pathname)) || cache.match(home);
}

async function openPage(request, url) {
  let timer;
  const slow = new Promise((resolve) => {
    timer = setTimeout(resolve, PAGE_TIMEOUT);
  }).then(() => findPage(url));
  const fresh = fetch(request);
  try {
    return (await Promise.race([fresh, slow])) || (await fresh);
  } catch (error) {
    const saved = await findPage(url);
    if (saved) {
      return saved;
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

// next asks for a width to suit the screen; offline, any saved width of the same picture will do
async function findSameImage(cache, url) {
  const source = url.searchParams.get('url');
  const keys = await cache.keys();
  const match = keys.find((key) => {
    const saved = new URL(key.url);
    return saved.pathname === url.pathname && saved.searchParams.get('url') === source;
  });
  return match && cache.match(match);
}

async function cacheFirst(request, url) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request);
  if (saved) {
    return saved;
  }
  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const other = url.pathname === '/_next/image' && (await findSameImage(cache, url));
    if (other) {
      return other;
    }
    throw error;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name.startsWith('cook-') && name !== CACHE).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith(openPage(request, url));
  } else if (url.pathname.startsWith('/_next/static/') || url.pathname === '/_next/image') {
    event.respondWith(cacheFirst(request, url));
  }
});
`;
}
