import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    // A leftover `.only` would silently skip every other test.
    allowOnly: false,
  },
});
