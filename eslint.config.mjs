import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  globalIgnores([
    "build/**",
    "dist/**",
    ".netlify/**",
  ]),
]);

export default eslintConfig;
