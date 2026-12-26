import { describe, expect, it } from 'vitest';

import { CATALOG } from './catalog';
import { formatMinutes, LANGS } from './i18n';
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
    const recipe = getRecipe({ entry, lang });
    const photo = getPhoto(entry);
    const data = getRecipeJsonLd({ entry, lang, recipe, photo });

    expect(data.name).toBeTruthy();
    // a photo is optional, but one that exists must be offered
    expect(data.image?.url).toBe(photo ? `https://cook.kenyip.cc${photo.src}` : undefined);
    expect(data.isBasedOn).toBe(recipe.source?.url);
    expect(data.recipeIngredient.length).toBeGreaterThan(0);
    expect(data.recipeInstructions.length).toBeGreaterThan(0);
    expect(JSON.stringify(data)).not.toContain('undefined');
  });

  it('names each step after its lead and gives the cuisine in the page language', () => {
    const entry = CATALOG.find(({ slug }) => slug === 'tomato-egg')!;
    const data = getRecipeJsonLd({ entry, lang: 'zh', recipe: getRecipe({ entry, lang: 'zh' }), photo: null });

    expect(data.recipeCuisine).toBe('中菜');
    expect(data.recipeInstructions[1].name).toBe('打蛋');
  });

  it('gives prep, cook and total times', () => {
    const entry = CATALOG.find(({ slug }) => slug === 'soy-sauce-chicken')!;
    const data = getRecipeJsonLd({ entry, lang: 'en', recipe: getRecipe({ entry, lang: 'en' }), photo: null });

    expect(data).toMatchObject({ prepTime: 'PT30M', cookTime: 'PT75M', totalTime: 'PT105M' });
  });

  it.each([
    { minutes: 15, en: '15 min', zh: '15 分鐘' },
    { minutes: 60, en: '1 hr', zh: '1 小時' },
    { minutes: 75, en: '1 hr 15 min', zh: '1 小時 15 分鐘' },
  ])('writes $minutes minutes in both languages', ({ minutes, en, zh }) => {
    expect(formatMinutes({ minutes, lang: 'en' })).toBe(en);
    expect(formatMinutes({ minutes, lang: 'zh' })).toBe(zh);
  });

  it('lists the herbs in the table with their amounts', () => {
    const entry = CATALOG.find(({ slug }) => slug === 'samgyetang')!;
    const data = getRecipeJsonLd({ entry, lang: 'en', recipe: getRecipe({ entry, lang: 'en' }), photo: null });

    expect(data.recipeIngredient).toContain('Astragalus root 20 g');
  });
});
