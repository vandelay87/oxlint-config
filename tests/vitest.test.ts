import { describe, expect, it } from "vitest";

import { lint } from "./lint.ts";

describe("vitest", () => {
  it("reports two tests with the same title", () => {
    expect(lint("vitest", "identical-title.test.ts")).toEqual(["vitest(no-identical-title)"]);
  });

  it("accepts expect* helpers as assertions and allows unused mocks", () => {
    expect(lint("vitest", "assertion-helper.test.ts")).toEqual([]);
  });

  it("reports a test without an assertion", () => {
    expect(lint("vitest", "no-assertion.test.ts")).toEqual(["vitest(expect-expect)"]);
  });
});
