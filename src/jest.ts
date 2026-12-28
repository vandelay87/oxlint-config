import type { OxlintConfig } from "oxlint";

export const jest: OxlintConfig = {
  plugins: ["jest"],
  rules: {
    "jest/expect-expect": "off",
    "jest/no-disabled-tests": "warn",
    "jest/no-alias-methods": "error",
    "jest/no-deprecated-functions": "error",
    "jest/no-done-callback": "error",
    "jest/no-identical-title": "error",
    "jest/no-interpolation-in-snapshots": "error",
    "jest/no-jasmine-globals": "error",
    "jest/no-mocks-import": "error",
    "jest/no-test-prefixes": "error",
  },
  overrides: [
    {
      files: ["**/*.test.{ts,tsx}"],
      env: { jest: true },
      rules: {
        "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_|^mock" }],
      },
    },
  ],
};
