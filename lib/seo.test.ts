import { describe, expect, it } from 'vitest';

import { CATALOG } from './catalog';
import { LANGS } from './i18n';
import { getPhoto, getRecipe } from './recipes';
import { getLanguageLinks, getRecipeDescription, getRecipeJsonLd } from './seo';

const pages = CATALOG.flatMap((entry) => LANGS.map((lang) => ({ entry, lang, name: `${entry.slug}.${lang}` })));

describe('seo', () => {
  it('links every language version, with English as the default', () => {
    expect(getLanguageLinks({ slug: 'tomato-egg' })).toEqual({
      en: 'https://cook.kenyip.cc/en/recipes/tomato-egg',
      'zh-Hant-HK': 'https://cook.kenyip.cc/zh/recipes/tomato-egg',
      'x-default': 'https://cook.kenyip.cc/en/recipes/tomato-egg',
    });
  });

  it('describes every recipe differently', () => {
    const descriptions = pages.map(({ entry, lang }) => getRecipeDescription({ entry, lang, recipe: getRecipe({ entry, lang }) }));

    expect(new Set(descriptions).size).toBe(pages.length);
  });

  it.each(pages)('gives $name the fields a recipe result needs', ({ entry, lang }) => {
    const data = getRecipeJsonLd({ entry, lang, recipe: getRecipe({ entry, lang }), photo: getPhoto(entry) });

    expect(data.name).toBeTruthy();
    expect(data.image?.url).toMatch(/^https:\/\/cook\.kenyip\.cc\/photos\//);
    expect(data.recipeIngredient.length).toBeGreaterThan(0);
    expect(data.recipeInstructions.length).toBeGreaterThan(0);
    expect(JSON.stringify(data)).not.toContain('undefined');
  });

  it('lists the herbs in the table with their amounts', () => {
    const entry = CATALOG.find(({ slug }) => slug === 'samgyetang')!;
    const data = getRecipeJsonLd({ entry, lang: 'en', recipe: getRecipe({ entry, lang: 'en' }), photo: null });

    expect(data.recipeIngredient).toContain('Astragalus root 20 g');
  });
});
