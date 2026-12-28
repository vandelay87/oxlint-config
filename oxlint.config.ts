import { defineConfig } from "oxlint";

import { base, typeAware, vitest } from "./src/index.ts";

export default defineConfig({
  extends: [base, typeAware, vitest],
  plugins: [],
  env: { node: true },
  ignorePatterns: ["tests/fixtures/"],
});
