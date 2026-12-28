import type { OxlintConfig } from "oxlint";

export const typeAware: OxlintConfig = {
  plugins: ["typescript"],
  options: { typeAware: true },
  rules: {
    "no-implied-eval": "off",

    "typescript/no-misused-promises": "error",
    "typescript/no-unsafe-argument": "error",
    "typescript/no-unsafe-assignment": "error",
    "typescript/no-unsafe-call": "error",
    "typescript/no-unsafe-member-access": "error",
    "typescript/no-unsafe-return": "error",
    "typescript/only-throw-error": "error",
    "typescript/prefer-promise-reject-errors": "error",
    "typescript/require-await": "error",
    "typescript/restrict-plus-operands": "error",
  },
};
