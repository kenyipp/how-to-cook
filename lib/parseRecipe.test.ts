import { describe, expect, it } from 'vitest';

import { parseRecipe } from './parseRecipe';

const SAMPLE = `# Test Dish

English | [中文](test-dish.zh.md)

## What you need

- 2 eggs
- Salt

## Method

1. **Beat the eggs** with salt.
2. Fry them.

## The herbs

| Herb | Amount |
|---|---|
| Jujube | 4 g |
`;

describe('parseRecipe', () => {
  it('reads the title and leaves out the language link line', () => {
    const recipe = parseRecipe(SAMPLE);

    expect(recipe.title).toBe('Test Dish');
    expect(JSON.stringify(recipe)).not.toContain('.md');
  });

  it.each(['Adapted from', '改編自'])('reads the source written as "%s"', (label) => {
    const recipe = parseRecipe(`# Dish\n\n${label} [A cook](https://example.com/watch?v=1)\n\n## Method\n\n1. Fry.\n`);

    expect(recipe.source).toEqual({ name: 'A cook', url: 'https://example.com/watch?v=1' });
    expect(parseRecipe(SAMPLE).source).toBeUndefined();
  });

  it('rejects a source that is not an https link', () => {
    expect(() => parseRecipe('# Dish\n\nAdapted from [A cook](javascript:void)\n\n## Method\n\n1. Fry.\n')).toThrow('Unexpected line');
  });

  it('reads each kind of section, in file order', () => {
    expect(parseRecipe(SAMPLE).sections).toEqual([
      { heading: 'What you need', kind: 'checklist', items: ['2 eggs', 'Salt'] },
      {
        heading: 'Method',
        kind: 'steps',
        steps: [{ lead: 'Beat the eggs', text: 'with salt.' }, { text: 'Fry them.' }],
      },
      { heading: 'The herbs', kind: 'table', columns: ['Herb', 'Amount'], rows: [['Jujube', '4 g']] },
    ]);
  });

  it('separates the tip written in italics at the end of a step', () => {
    const [method] = parseRecipe('# Dish\n\n## Method\n\n1. **Sear.** Brown the beef. _Tip: do not crowd the pan._\n').sections;

    expect(method).toMatchObject({
      steps: [{ lead: 'Sear.', text: 'Brown the beef.', tip: 'Tip: do not crowd the pan.' }],
    });
  });

  it('reads the timers written as a comment after the tip', () => {
    const [method] = parseRecipe('# Dish\n\n## Method\n\n1. **Cook.** Simmer. _Skim it._ <!-- timer: Legs 30, Whole chicken 60 -->\n2. Rest. <!-- timer: 5 -->\n').sections;

    expect(method).toMatchObject({
      steps: [
        { text: 'Simmer.', tip: 'Skim it.', timers: [{ label: 'Legs', minutes: 30 }, { label: 'Whole chicken', minutes: 60 }] },
        { text: 'Rest.', timers: [{ minutes: 5 }] },
      ],
    });
  });

  it.each(['<!-- timer: soon -->', '<!-- timer: 0 -->', '<!-- timers: 5 -->'])('throws on %s, instead of showing or dropping it', (comment) => {
    expect(() => parseRecipe(`# Dish\n\n## Method\n\n1. Rest. ${comment}\n`)).toThrow('Unexpected');
  });

  it('throws when there is no title', () => {
    expect(() => parseRecipe('## Method\n\n1. Cook.\n')).toThrow('title');
  });

  it('throws on an empty section', () => {
    expect(() => parseRecipe('# Dish\n\n## Method\n')).toThrow('Method');
  });

  it('throws on a line it does not understand, instead of dropping it', () => {
    expect(() => parseRecipe('# Dish\n\n## Method\n\n1. Cook.\nstray text\n')).toThrow('stray text');
  });

  it('throws on a table row with the wrong number of cells', () => {
    expect(() => parseRecipe('# Dish\n\n## Herbs\n\n| A | B |\n|---|---|\n| only one |\n')).toThrow('only one');
  });
});
