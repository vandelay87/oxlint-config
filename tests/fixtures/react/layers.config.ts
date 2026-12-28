import { defineConfig } from "oxlint";

import { base, react } from "../../../src/index.ts";

export default defineConfig({ extends: [base, react], plugins: [] });
