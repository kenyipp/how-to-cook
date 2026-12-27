import { describe, expect, it } from 'vitest';

import { THEME_SCRIPT, toTheme } from './theme';

function runScript(stored: string | null): string | undefined {
  const dataset: { theme?: string } = {};
  new Function('localStorage', 'document', THEME_SCRIPT)({ getItem: () => stored }, { documentElement: { dataset } });
  return dataset.theme;
}

describe('toTheme', () => {
  it('keeps a chosen theme and treats anything else as following the system', () => {
    expect(['light', 'dark', 'system', 'blue', null].map(toTheme)).toEqual(['light', 'dark', 'system', 'system', 'system']);
  });
});

describe('THEME_SCRIPT', () => {
  it('sets a saved theme before the page is drawn', () => {
    expect(runScript('"dark"')).toBe('dark');
    expect(runScript('"light"')).toBe('light');
  });

  it('leaves the system in charge when nothing usable is saved', () => {
    expect([null, '"system"', 'broken{'].map(runScript)).toEqual([undefined, undefined, undefined]);
  });
});
