import { describe, expect, it } from "vitest";

import { lint } from "./lint.ts";

describe("jest", () => {
  it("reports a focused test", () => {
    expect(lint("jest", "focused.test.ts")).toEqual(["jest(no-focused-tests)"]);
  });

  it("allows a test without an assertion and an unused mock", () => {
    expect(lint("jest", "no-assertion.test.ts")).toEqual([]);
  });

  it("reports a Jasmine global", () => {
    expect(lint("jest", "jasmine-global.test.ts")).toEqual(["jest(no-jasmine-globals)"]);
  });
});
