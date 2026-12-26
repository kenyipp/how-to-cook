import fs from 'node:fs';
import path from 'node:path';

import { CATALOG } from './catalog';
import type { CatalogEntry } from './catalog';
import { LANGS } from './i18n';
import type { Lang } from './i18n';
import { parseRecipe } from './parseRecipe';
import type { Recipe } from './parseRecipe';

export interface Photo {
  src: string;
  isAi: boolean;
}

export interface RecipeCard extends CatalogEntry {
  title: string;
  photo: Photo | null;
  ingredientCount: number;
  stepCount: number;
  searchText: string;
}

export function getRecipePath({ entry, lang }: { entry: CatalogEntry; lang: Lang }): string {
  return `${entry.category}/${entry.slug}.${lang}.md`;
}

export function getRecipe({ entry, lang }: { entry: CatalogEntry; lang: Lang }): Recipe {
  const file = getRecipePath({ entry, lang });
  try {
    return parseRecipe(fs.readFileSync(path.join(process.cwd(), file), 'utf8'));
  } catch (error) {
    throw new Error(`Could not load ${file}`, { cause: error });
  }
}

const isPublicFile = (file: string) => fs.existsSync(path.join(process.cwd(), 'public', file));

// a real photo wins, so adding <slug>.jpg is enough to retire the AI picture and its label
export function getPhoto({ slug, exists = isPublicFile }: { slug: string; exists?: (file: string) => boolean }): Photo | null {
  const candidates = [
    { file: `photos/${slug}.jpg`, isAi: false },
    { file: `photos/${slug}.ai.jpg`, isAi: true },
  ];
  const found = candidates.find(({ file }) => exists(file));
  return found ? { src: `/${found.file}`, isAi: found.isAi } : null;
}

function getSearchText(entry: CatalogEntry): string {
  return LANGS.flatMap((lang) => {
    const { title, sections } = getRecipe({ entry, lang });
    const ingredients = sections.flatMap((section) => {
      if (section.kind === 'checklist') {
        return section.items;
      }
      return section.kind === 'table' ? section.rows.map(([name]) => name) : [];
    });
    return [title, ...ingredients];
  })
    .join('\n')
    .toLowerCase();
}

export function getCounts({ sections }: Recipe): { ingredientCount: number; stepCount: number } {
  return {
    ingredientCount: sections.reduce((sum, section) => sum + (section.kind === 'checklist' ? section.items.length : 0), 0),
    stepCount: sections.reduce((sum, section) => sum + (section.kind === 'steps' ? section.steps.length : 0), 0),
  };
}

export function getCards({ lang }: { lang: Lang }): RecipeCard[] {
  return CATALOG.map((entry) => {
    const recipe = getRecipe({ entry, lang });
    return {
      ...entry,
      ...getCounts(recipe),
      title: recipe.title,
      photo: getPhoto(entry),
      searchText: getSearchText(entry),
    };
  });
}
