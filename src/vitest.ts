import type { OxlintConfig } from "oxlint";

export const vitest: OxlintConfig = {
  plugins: ["vitest"],
  rules: {
    "vitest/no-disabled-tests": "warn",
    "vitest/no-identical-title": "error",
    "vitest/no-import-node-test": "error",
    "vitest/no-interpolation-in-snapshots": "error",
    "vitest/no-mocks-import": "error",
    "vitest/no-unneeded-async-expect-function": "error",
    "vitest/prefer-called-exactly-once-with": "error",
    "vitest/require-mock-type-parameters": "off",
  },
  overrides: [
    {
      files: ["**/*.test.{ts,tsx}"],
      env: { vitest: true },
      rules: {
        "vitest/expect-expect": ["error", { assertFunctionNames: ["expect*"] }],
        "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_|^mock" }],
      },
    },
  ],
};
