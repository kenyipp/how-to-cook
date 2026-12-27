import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@shared': path.resolve(import.meta.dirname, '../shared'), '@': path.resolve(import.meta.dirname, 'src') } },
  // only the plain logic: screens are checked on simulators
  test: { include: ['src/**/*.test.ts'] },
});
