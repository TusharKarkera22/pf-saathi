import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

/**
 * Mirrors the `@/*` -> `./src/*` alias in tsconfig.json.
 *
 * Without it anything under src/lib is untestable, because those modules import
 * each other through the alias — which is why the escalation letters had no
 * test until now.
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
