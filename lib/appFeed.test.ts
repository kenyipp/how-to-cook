import { describe, expect, it } from 'vitest';

import { getAppFeed } from './appFeed';
import { CATALOG } from './catalog';
import { getPhoto } from './recipes';

// what the app receives, after the trip through JSON
const feed = JSON.parse(JSON.stringify(getAppFeed())) as ReturnType<typeof getAppFeed>;

describe('getAppFeed', () => {
  it('has every dish in catalog order, in both languages', () => {
    expect(feed.recipes.map(({ slug }) => slug)).toEqual(CATALOG.map(({ slug }) => slug));
    for (const { content } of feed.recipes) {
      expect(content.en.sections.length).toBeGreaterThan(0);
      expect(content.zh.sections).toHaveLength(content.en.sections.length);
    }
  });

  it('names every category, cuisine and ingredient a dish uses', () => {
    const idsOf = (items: { id: string }[]) => items.map(({ id }) => id);
    for (const { category, cuisine, ingredients } of feed.recipes) {
      expect(idsOf(feed.categories)).toContain(category);
      expect(idsOf(feed.cuisines)).toContain(cuisine);
      expect(idsOf(feed.ingredients)).toEqual(expect.arrayContaining(ingredients));
    }
    for (const { name } of [...feed.categories, ...feed.cuisines, ...feed.ingredients]) {
      expect(name).toEqual({ en: expect.stringMatching(/./), zh: expect.stringMatching(/./) });
    }
  });

  it('gives pictures by their full address, since the app has no site to resolve them against', () => {
    for (const { slug, photo } of feed.recipes) {
      const expected = getPhoto({ slug });
      expect(photo).toEqual(expected && { url: `https://cook.kenyip.cc${expected.src}`, isAi: expected.isAi });
    }
  });

  // installed apps read these names, so a failure here means the change needs a new version of the feed
  it('keeps the fields that version 1 of the app reads', () => {
    expect(feed).toMatchObject({ categories: expect.any(Array), cuisines: expect.any(Array), ingredients: expect.any(Array) });
    for (const recipe of feed.recipes) {
      expect(recipe).toMatchObject({
        slug: expect.any(String),
        category: expect.any(String),
        cuisine: expect.any(String),
        emoji: expect.any(String),
        prepMinutes: expect.any(Number),
        cookMinutes: expect.any(Number),
        ingredients: expect.any(Array),
        searchText: expect.any(String),
        content: { en: { title: expect.any(String) }, zh: { title: expect.any(String) } },
      });
      for (const section of [...recipe.content.en.sections, ...recipe.content.zh.sections]) {
        expect(section.heading).toEqual(expect.any(String));
        expect(['checklist', 'steps', 'table']).toContain(section.kind);
      }
    }
  });
});
