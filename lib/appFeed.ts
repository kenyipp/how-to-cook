import { CATALOG } from './catalog';
import type { CatalogEntry } from './catalog';
import { CATEGORIES, CUISINES, LANGS, UI } from './i18n';
import type { Category, Cuisine, Lang } from './i18n';
import { INGREDIENTS } from './ingredients';
import type { Ingredient } from './ingredients';
import type { Recipe } from './parseRecipe';
import { getPhoto, getRecipe, getSearchText } from './recipes';
import { absoluteUrl } from './seo';

type Localized<T> = Record<Lang, T>;

export interface AppRecipe extends CatalogEntry {
  photo: { url: string; isAi: boolean } | null;
  searchText: string;
  content: Localized<Recipe>;
}

/**
 *
 * What the mobile app downloads. Installed apps keep reading the version they were built for,
 * so only add fields here: renaming, removing or changing one needs a new version beside this one.
 * Names of categories, cuisines and ingredients are included so a new one shows without an app update.
 *
 */
export interface AppFeed {
  categories: { id: Category; name: Localized<string> }[];
  cuisines: { id: Cuisine; name: Localized<string> }[];
  ingredients: Pick<Ingredient, 'id' | 'emoji' | 'name'>[];
  recipes: AppRecipe[];
}

const localize = <T>(get: (lang: Lang) => T) => Object.fromEntries(LANGS.map((lang) => [lang, get(lang)])) as Localized<T>;

export function getAppFeed(): AppFeed {
  return {
    categories: CATEGORIES.map((id) => ({ id, name: localize((lang) => UI[lang].categories[id]) })),
    cuisines: (Object.keys(CUISINES) as Cuisine[]).map((id) => ({ id, name: CUISINES[id] })),
    ingredients: INGREDIENTS.map(({ id, emoji, name }) => ({ id, emoji, name })),
    recipes: CATALOG.map((entry) => {
      const photo = getPhoto(entry);
      return {
        ...entry,
        photo: photo ? { url: absoluteUrl(photo.src), isAi: photo.isAi } : null,
        searchText: getSearchText(entry),
        content: localize((lang) => getRecipe({ entry, lang })),
      };
    }),
  };
}
