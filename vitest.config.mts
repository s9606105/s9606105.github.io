import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      // Matches tsconfig.json's "@/*" path so tests can import with the same
      // aliases as the app code, instead of long relative paths.
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    // jsdom, not the default node environment: several of the tested
    // functions (readingProgress.ts, paperProgress.ts) read/write
    // localStorage, which only exists in a DOM-like environment.
    environment: "jsdom",
    include: ["src/**/*.test.ts"],
  },
});
