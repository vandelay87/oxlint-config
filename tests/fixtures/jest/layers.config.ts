import { defineConfig } from "oxlint";

import { base, jest } from "../../../src/index.ts";

export default defineConfig({ extends: [base, jest], plugins: [] });
