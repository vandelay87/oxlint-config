import { describe, expect, it } from "vitest";

import { lint } from "./lint.ts";

describe("typeAware", () => {
  it("reports an unawaited promise", () => {
    expect(lint("type-aware", "floating-promise.ts")).toEqual(["typescript(no-floating-promises)"]);
  });

  it("allows an awaited promise", () => {
    expect(lint("type-aware", "awaited-promise.ts")).toEqual([]);
  });

  it("reports member access on an any value", () => {
    expect(lint("type-aware", "unsafe-member-access.ts")).toEqual([
      "typescript(no-explicit-any)",
      "typescript(no-unsafe-member-access)",
    ]);
  });
});
