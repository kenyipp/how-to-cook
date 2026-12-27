import { configDefaults, defineConfig } from 'vitest/config';

// the app has its own dependencies and runs its own tests
export default defineConfig({ test: { exclude: [...configDefaults.exclude, 'mobile/**'] } });
