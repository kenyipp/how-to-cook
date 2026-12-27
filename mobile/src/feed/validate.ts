import type { AppFeed, FeedRecipe } from '@shared/feed';
import type { Recipe, Section } from '@shared/parseRecipe';

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const isText = (value: unknown): value is string => typeof value === 'string';
const isTexts = (value: unknown) => Array.isArray(value) && value.every(isText);

function isSection(value: unknown): value is Section {
  if (!isObject(value) || !isText(value.heading)) {
    return false;
  }
  if (value.kind === 'checklist') {
    return isTexts(value.items);
  }
  if (value.kind === 'steps') {
    return Array.isArray(value.steps) && value.steps.every((step) => isObject(step) && isText(step.text));
  }
  return value.kind === 'table' && isTexts(value.columns) && Array.isArray(value.rows) && value.rows.every(isTexts);
}

// a kind of section added after this version was built is left out, and the rest still shows
function readContent(value: unknown): Recipe | null {
  if (!isObject(value) || !isText(value.title) || !Array.isArray(value.sections)) {
    return null;
  }
  return { title: value.title, sections: value.sections.filter(isSection) };
}

function readRecipe(value: unknown): FeedRecipe | null {
  if (!isObject(value) || !isText(value.slug) || !isText(value.category) || !isText(value.searchText) || !isTexts(value.ingredients)) {
    return null;
  }
  const content = isObject(value.content) ? value.content : {};
  const en = readContent(content.en);
  const zh = readContent(content.zh);
  return en && zh ? { ...(value as unknown as FeedRecipe), content: { en, zh } } : null;
}

// null means the file cannot be trusted, and the recipes already on the phone are kept
export function validateFeed(value: unknown): AppFeed | null {
  if (!isObject(value) || !Array.isArray(value.recipes) || value.recipes.length === 0) {
    return null;
  }
  const { categories, cuisines, ingredients } = value;
  if (!Array.isArray(categories) || !Array.isArray(cuisines) || !Array.isArray(ingredients)) {
    return null;
  }
  const recipes = value.recipes.map(readRecipe);
  if (recipes.some((recipe) => recipe === null)) {
    return null;
  }
  return { ...(value as unknown as AppFeed), recipes: recipes as FeedRecipe[] };
}
