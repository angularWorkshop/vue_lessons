import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

// EDUTEC_MUTANT=<name> swaps src files for the broken copies in tests/mutants/<name>/.
// tests/check/mutants.test.js uses it to run your tests against each broken copy.
const mutant = process.env.EDUTEC_MUTANT;
const mutantDir = mutant ? fileURLToPath(new URL(`./tests/mutants/${mutant}/`, import.meta.url)) : null;
const alias = mutantDir
  ? readdirSync(mutantDir).map((name) => ({
      find: new RegExp(`^(.*/)?${name.replace(/\./g, '\\.')}$`),
      replacement: join(mutantDir, name),
    }))
  : [];

export default defineConfig({
  plugins: [vue()],
  resolve: { alias },
  test: {
    environment: 'jsdom',
    exclude: ['templates/**', 'node_modules/**', 'dist/**'],
  },
});
