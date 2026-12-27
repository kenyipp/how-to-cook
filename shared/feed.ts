import type { Lang } from './i18n';
import type { Recipe } from './parseRecipe';

export type Localized<T> = Record<Lang, T>;

export interface FeedRecipe {
  slug: string;
  // ids are plain text here: an installed app meets ones added after it was built
  category: string;
  cuisine: string;
  emoji: string;
  prepMinutes: number;
  cookMinutes: number;
  ingredients: string[];
  photo: { url: string; isAi: boolean } | null;
  searchText: string;
  content: Localized<Recipe>;
}

/**
 *
 * What the website publishes and the mobile app downloads. Installed apps keep reading the version
 * they were built for, so only add fields here: renaming, removing or changing one needs a new version
 * beside this one. Names of categories, cuisines and ingredients are included so a new one shows
 * without an app update.
 *
 */
export interface AppFeed {
  categories: { id: string; name: Localized<string> }[];
  cuisines: { id: string; name: Localized<string> }[];
  ingredients: { id: string; emoji: string; name: Localized<string> }[];
  recipes: FeedRecipe[];
}
