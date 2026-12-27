import { describe, expect, it, vi } from 'vitest';

import { checkForRecipes } from './checkForRecipes';
import { getPhotoName } from './getPhotoName';
import { validateFeed } from './validate';

const recipe = (sections: unknown[] = [{ heading: 'Ingredients', kind: 'checklist', items: ['Egg'] }]) => ({
  slug: 'tomato-egg',
  category: 'eggs',
  searchText: 'egg',
  ingredients: ['egg'],
  content: { en: { title: 'Tomato and Egg', sections }, zh: { title: '蕃茄炒蛋', sections } },
});
const feed = (recipes: unknown[] = [recipe()]) => ({ categories: [], cuisines: [], ingredients: [], recipes });

const answering = (response: Response) => vi.fn(async (_url: unknown, _init?: RequestInit) => response);
const asFetch = (mock: object) => mock as unknown as typeof fetch;

describe('validateFeed', () => {
  it('accepts the copy built into the app', async () => {
    const bundled = await import('../../assets/recipes.json');
    expect(validateFeed(bundled.default)?.recipes.length).toBeGreaterThan(0);
  });

  it.each([null, 'x', {}, feed([]), feed([{ slug: 'half' }]), { recipes: [recipe()] }])('rejects %j', (value) => {
    expect(validateFeed(value)).toBeNull();
  });

  it('leaves out a kind of section added after this version, and keeps the rest', () => {
    const result = validateFeed(feed([recipe([{ heading: 'Video', kind: 'video', url: 'x' }, { heading: 'Method', kind: 'steps', steps: [{ text: 'Fry' }] }])]));
    expect(result?.recipes[0].content.en.sections.map(({ heading }) => heading)).toEqual(['Method']);
  });
});

describe('checkForRecipes', () => {
  it('sends the saved tag and downloads nothing when unchanged', async () => {
    const request = answering(new Response(null, { status: 304 }));
    await expect(checkForRecipes({ etag: '"a"', request: asFetch(request) })).resolves.toEqual({ status: 'unchanged' });
    expect(request.mock.calls[0][1]?.headers).toEqual({ 'If-None-Match': '"a"' });
  });

  it('returns new recipes with their tag', async () => {
    const request = answering(new Response(JSON.stringify(feed()), { headers: { etag: '"b"' } }));
    await expect(checkForRecipes({ etag: null, request: asFetch(request) })).resolves.toMatchObject({ status: 'updated', etag: '"b"' });
  });

  it.each([new Response('<html>', { status: 200 }), new Response('{}', { status: 200 }), new Response('', { status: 500 })])('keeps what is saved on a bad answer', async (response) => {
    await expect(checkForRecipes({ etag: null, request: asFetch(answering(response)) })).resolves.toEqual({ status: 'unusable' });
  });

  it('reports no connection', async () => {
    const request = vi.fn().mockRejectedValue(new TypeError('Network request failed'));
    await expect(checkForRecipes({ etag: null, request: asFetch(request) })).resolves.toEqual({ status: 'offline' });
  });
});

describe('getPhotoName', () => {
  it('differs when the picture changes', () => {
    expect(getPhotoName('https://cook.kenyip.cc/photos/aaa/egg.jpg')).toBe('aaa-egg.jpg');
  });
});
