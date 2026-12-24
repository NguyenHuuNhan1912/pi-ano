import { defineConfig } from "vitest/config";

// Kept apart from vite.config.ts: the React Router plugin is not needed (and
// does not work) inside the unit-test runner.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: { include: ["app/**/*.test.ts"] },
});
