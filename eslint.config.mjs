import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The chemistry platform's static export. It's minified build output from
    // a separate project, not source in this repo — linting it produced ~2,700
    // meaningless warnings and drowned out real ones.
    "public/chem/**",
  ]),
]);

export default eslintConfig;
