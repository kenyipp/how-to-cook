import type { Metadata } from 'next';

import type { CatalogEntry } from './catalog';
import { CUISINES, LANGS, UI } from './i18n';
import type { Lang } from './i18n';
import { INGREDIENTS } from './ingredients';
import type { Recipe, Step } from './parseRecipe';
import { getCounts } from './recipes';
import type { Photo } from './recipes';

export const SITE_URL = 'https://cook.kenyip.cc';

const AUTHOR = { '@type': 'Person', name: 'kenyipp', url: 'https://github.com/kenyipp' };
const OG_LOCALE: Record<Lang, string> = { en: 'en_US', zh: 'zh_HK' };

export const absoluteUrl = (pathname: string) => new URL(pathname, SITE_URL).toString();

export const getPagePath = ({ lang, slug }: { lang: Lang; slug?: string }) => (slug ? `/${lang}/recipes/${slug}` : `/${lang}`);

// every language version of a page, as hreflang expects them
export function getLanguageLinks({ slug }: { slug?: string }): Record<string, string> {
  const links = LANGS.map((lang) => [UI[lang].htmlLang, absoluteUrl(getPagePath({ lang, slug }))]);
  return Object.fromEntries([...links, ['x-default', absoluteUrl(getPagePath({ lang: 'en', slug }))]]);
}

interface PageMetadataInput {
  lang: Lang;
  slug?: string;
  title: string;
  description: string;
  image: { photo: Photo; alt: string } | null;
}

// next replaces openGraph as a whole in child segments, so each page builds all of it
export function getPageMetadata({ lang, slug, title, description, image }: PageMetadataInput): Metadata {
  const url = absoluteUrl(getPagePath({ lang, slug }));

  return {
    description,
    alternates: { canonical: url, languages: getLanguageLinks({ slug }) },
    openGraph: {
      type: slug ? 'article' : 'website',
      siteName: UI[lang].siteTitle,
      locale: OG_LOCALE[lang],
      url,
      title,
      description,
      images: image ? [{ url: image.photo.src, alt: image.alt }] : undefined,
    },
    twitter: { card: 'summary_large_image' },
  };
}

const getMainIngredients = ({ entry, lang }: { entry: CatalogEntry; lang: Lang }) =>
  INGREDIENTS.filter(({ id }) => entry.ingredients.includes(id)).map(({ name }) => name[lang]);

export function getRecipeDescription({ entry, recipe, lang }: { entry: CatalogEntry; recipe: Recipe; lang: Lang }): string {
  const { ingredientCount, stepCount } = getCounts(recipe);
  const main = getMainIngredients({ entry, lang });

  return lang === 'zh'
    ? `${recipe.title}做法：${ingredientCount}項材料、${stepCount}個步驟，主要材料：${main.join('、')}。附詳細步驟和提示。`
    : `How to make ${recipe.title}: ${ingredientCount} ingredients and ${stepCount} steps, with tips. Main ingredients: ${main.join(', ').toLowerCase()}.`;
}

function getIngredientLines({ sections }: Recipe): string[] {
  return sections.flatMap((section) => {
    if (section.kind === 'checklist') {
      return section.items;
    }
    // ingredient tables are laid out as name, name in the other language, amount
    return section.kind === 'table' ? section.rows.map(([name, , amount]) => `${name} ${amount}`) : [];
  });
}

const toHowToStep = ({ lead, text, tip }: Step) => ({
  '@type': 'HowToStep',
  // the bold lead of a step names it, without its closing punctuation
  name: lead?.replace(/[.。:：]$/, ''),
  text: [lead, text, tip].filter(Boolean).join(' '),
});

interface RecipeJsonLdInput {
  entry: CatalogEntry;
  recipe: Recipe;
  lang: Lang;
  photo: Photo | null;
}

export function getRecipeJsonLd({ entry, recipe, lang, photo }: RecipeJsonLdInput) {
  const text = UI[lang];

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: getRecipeDescription({ entry, recipe, lang }),
    url: absoluteUrl(getPagePath({ lang, slug: entry.slug })),
    inLanguage: text.htmlLang,
    author: AUTHOR,
    image: photo
      ? {
          '@type': 'ImageObject',
          url: absoluteUrl(photo.src),
          // an AI picture stays labelled wherever the data is reused
          caption: photo.isAi ? `${recipe.title} (${text.aiPhotoLabel})` : recipe.title,
        }
      : undefined,
    recipeCategory: text.categories[entry.category],
    prepTime: `PT${entry.prepMinutes}M`,
    cookTime: `PT${entry.cookMinutes}M`,
    totalTime: `PT${entry.prepMinutes + entry.cookMinutes}M`,
    recipeCuisine: CUISINES[entry.cuisine][lang],
    keywords: getMainIngredients({ entry, lang }).join(', '),
    recipeIngredient: getIngredientLines(recipe),
    recipeInstructions: recipe.sections.flatMap((section) => (section.kind === 'steps' ? section.steps.map(toHowToStep) : [])),
  };
}

export function getHomeJsonLd({ lang, recipes }: { lang: Lang; recipes: { slug: string; title: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: UI[lang].siteTitle,
    itemListElement: recipes.map(({ slug, title }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: title,
      url: absoluteUrl(getPagePath({ lang, slug })),
    })),
  };
}
