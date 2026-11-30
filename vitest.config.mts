import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

// SOS-015 R7.2: the smallest runner the spec's edge cases need. Deliberately not a testing
// setup for the whole site — no DOM, no React, no next-intl. The checks are plain data.
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
});
