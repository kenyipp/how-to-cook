import type { Recipe } from '@shared/parseRecipe';

export const getSteps = ({ sections }: Recipe) => sections.flatMap((section) => (section.kind === 'steps' ? section.steps : []));

export const getIngredientCount = ({ sections }: Recipe) => sections.reduce((sum, section) => sum + (section.kind === 'checklist' ? section.items.length : 0), 0);
