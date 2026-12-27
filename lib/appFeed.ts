import { CATALOG } from './catalog';
import { CATEGORIES, CUISINES, LANGS, UI } from '../shared/i18n';
import type { Cuisine, Lang } from '../shared/i18n';
import { INGREDIENTS } from './ingredients';
import type { AppFeed, Localized } from '../shared/feed';
import { getPhoto, getRecipe, getSearchText } from './recipes';
import { absoluteUrl } from './seo';

export type { AppFeed, FeedRecipe } from '../shared/feed';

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
