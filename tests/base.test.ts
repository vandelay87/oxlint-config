import { describe, expect, it } from "vitest";

import { lint } from "./lint.ts";

describe("base", () => {
  it("reports a function declaration", () => {
    expect(lint("base", "function-declaration.ts")).toEqual(["eslint(func-style)"]);
  });

  it("allows unused names that start with an underscore", () => {
    expect(lint("base", "underscore-unused.ts")).toEqual([]);
  });

  it("reports other unused names", () => {
    expect(lint("base", "unused.ts")).toEqual(["eslint(no-unused-vars)"]);
  });
});
