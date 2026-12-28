import { defineConfig } from "oxlint";

import { base, typeAware } from "../../../src/index.ts";

export default defineConfig({ extends: [base, typeAware], plugins: [] });
