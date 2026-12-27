import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { CATALOG } from './catalog';
import { CATEGORIES, LANGS } from './i18n';
import { INGREDIENTS } from './ingredients';
import type { Section } from './parseRecipe';
import { getCards, getPhoto, getRecipe } from './recipes';

function sizeOf(section: Section): number {
  switch (section.kind) {
    case 'checklist':
      return section.items.length;
    case 'steps':
      return section.steps.length;
    case 'table':
      return section.rows.length;
  }
}

describe('recipe files', () => {
  it('match the catalog exactly', () => {
    const onDisk = CATEGORIES.flatMap((category) =>
      fs
        .readdirSync(path.join(process.cwd(), category))
        .filter((file) => file.endsWith('.md'))
        .map((file) => `${category}/${file}`),
    );
    const expected = CATALOG.flatMap(({ category, slug }) => LANGS.map((lang) => `${category}/${slug}.${lang}.md`));

    expect(onDisk.sort()).toEqual(expected.sort());
  });

  it.each(CATALOG)('$slug has the same structure in both languages', (entry) => {
    const [en, zh] = LANGS.map((lang) =>
      getRecipe({ entry, lang }).sections.map((section) => `${section.kind}:${sizeOf(section)}`),
    );

    expect(en.length).toBeGreaterThan(0);
    expect(zh).toEqual(en);
  });
});

describe('step timers', () => {
  const stepsOf = ({ entry, lang }: { entry: (typeof CATALOG)[number]; lang: (typeof LANGS)[number] }) =>
    getRecipe({ entry, lang }).sections.flatMap((section) => (section.kind === 'steps' ? section.steps : []));

  it.each(CATALOG)('$slug has the same timers in both languages', (entry) => {
    const [en, zh] = LANGS.map((lang) => stepsOf({ entry, lang }).map(({ timers = [] }) => timers.map(({ minutes }) => minutes)));

    expect(en.flat().length).toBeGreaterThan(0);
    expect(zh).toEqual(en);
  });

  it.each(CATALOG.flatMap((entry) => LANGS.map((lang) => ({ slug: entry.slug, entry, lang }))))(
    '$slug ($lang) only times what its steps say, and labels timers that share a step',
    ({ entry, lang }) => {
      for (const { text, timers = [] } of stepsOf({ entry, lang })) {
        const written = [...text.matchAll(/([\d.]+)(?: to \d+| 至 \d+)? ?(minute|hour|分鐘|小時)/g)].map(
          ([, amount, unit]) => Number(amount) * (unit === 'hour' || unit === '小時' ? 60 : 1),
        );
        for (const { minutes, label } of timers) {
          expect(written).toContain(minutes);
          expect(timers.length === 1 || Boolean(label)).toBe(true);
        }
      }
    },
  );
});

describe('ingredient tags', () => {
  const tags = CATALOG.flatMap((entry) => entry.ingredients.map((id) => ({ slug: entry.slug, id, entry })));

  it.each(tags)('$slug really uses $id in both languages', ({ entry, id }) => {
    const { terms } = INGREDIENTS.find((ingredient) => ingredient.id === id)!;

    for (const lang of LANGS) {
      const listed = getRecipe({ entry, lang })
        .sections.flatMap((section) => (section.kind === 'checklist' ? section.items : []))
        .join('\n')
        .toLowerCase();

      expect(terms[lang].some((term) => listed.includes(term))).toBe(true);
    }
  });

  it('offers no ingredient that no dish uses', () => {
    const used = new Set(tags.map(({ id }) => id));

    expect(INGREDIENTS.filter(({ id }) => !used.has(id))).toEqual([]);
  });
});

describe('getCards', () => {
  it('lists the newest dishes first', () => {
    const times = getCards({ lang: 'zh' }).map(({ added }) => Date.parse(added));

    expect(times).toEqual([...times].sort((a, b) => b - a));
    // a mistyped date is not a number and would pass the line above
    expect(times.every(Number.isFinite)).toBe(true);
  });

  it('returns one card per dish, titled in the requested language', () => {
    const cards = getCards({ lang: 'zh' });

    expect(cards).toHaveLength(CATALOG.length);
    expect(cards.find((card) => card.slug === 'tomato-egg')?.title).toBe('蕃茄炒蛋');
  });

  it('counts the listed ingredients and the steps, not the herb table', () => {
    const card = getCards({ lang: 'en' }).find(({ slug }) => slug === 'samgyetang');

    expect(card).toMatchObject({ ingredientCount: 6, stepCount: 8 });
  });

  it('makes a dish searchable in both languages, whichever one is shown', () => {
    const card = getCards({ lang: 'en' }).find(({ slug }) => slug === 'tomato-egg');

    expect(card?.searchText).toContain('tomatoes');
    expect(card?.searchText).toContain('雞蛋');
  });
});

describe('getPhoto', () => {
  const withFiles = (files: Record<string, string>) =>
    getPhoto({ slug: 'tomato-egg', read: (name) => (name in files ? new TextEncoder().encode(files[name]) : null) });

  it('returns nothing when there is no picture', () => {
    expect(withFiles({})).toBeNull();
  });

  it('marks an AI picture so the page can label it', () => {
    expect(withFiles({ 'tomato-egg.ai.jpg': 'ai' })).toEqual({
      src: expect.stringMatching(/^\/photos\/[0-9a-f]{12}\/tomato-egg\.ai\.jpg$/),
      isAi: true,
    });
  });

  it('prefers a real photo over the AI picture', () => {
    expect(withFiles({ 'tomato-egg.ai.jpg': 'ai', 'tomato-egg.jpg': 'real' })).toEqual({
      src: expect.stringMatching(/^\/photos\/[0-9a-f]{12}\/tomato-egg\.jpg$/),
      isAi: false,
    });
  });

  // a picture replaced under the same name kept showing the old one from the image cache
  it('gives a replaced picture a new address, and an unchanged one the same address', () => {
    const before = withFiles({ 'tomato-egg.ai.jpg': 'old' })?.src;

    expect(withFiles({ 'tomato-egg.ai.jpg': 'new' })?.src).not.toBe(before);
    expect(withFiles({ 'tomato-egg.ai.jpg': 'old' })?.src).toBe(before);
  });
});
