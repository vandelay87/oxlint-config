import { defineConfig } from "oxlint";

import { base, vitest } from "../../../src/index.ts";

export default defineConfig({ extends: [base, vitest], plugins: [] });
