import { createHash } from 'node:crypto';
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

// changes with the picture itself, so a replaced picture is not hidden behind a cached copy of the old one
export function getPhotoVersion(content: Uint8Array): string {
  return createHash('sha256').update(content).digest('hex').slice(0, 12);
}

function readPhoto(name: string): Uint8Array | null {
  const file = path.join(process.cwd(), 'public/photos', name);
  return fs.existsSync(file) ? fs.readFileSync(file) : null;
}

// a real photo wins, so adding <slug>.jpg is enough to retire the AI picture and its label
export function getPhoto({ slug, read = readPhoto }: { slug: string; read?: (name: string) => Uint8Array | null }): Photo | null {
  const candidates = [
    { name: `${slug}.jpg`, isAi: false },
    { name: `${slug}.ai.jpg`, isAi: true },
  ];
  for (const { name, isAi } of candidates) {
    const content = read(name);
    if (content) {
      return { src: `/photos/${getPhotoVersion(content)}/${name}`, isAi };
    }
  }
  return null;
}

export function getSearchText(entry: CatalogEntry): string {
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
  // the sort is stable, so dishes added together keep their catalog order
  return CATALOG.toSorted((a, b) => Date.parse(b.added) - Date.parse(a.added)).map((entry) => {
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
