import { describe, expect, it } from "vitest";

import { lint } from "./lint.ts";

describe("react", () => {
  it("reports a hook called conditionally", () => {
    expect(lint("react", "conditional-hook.tsx")).toEqual(["react-hooks(rules-of-hooks)"]);
  });

  it("allows a component that follows the rules of hooks", () => {
    expect(lint("react", "counter.tsx")).toEqual([]);
  });

  it("reports an image without alt text", () => {
    expect(lint("react", "image-without-alt.tsx")).toEqual(["jsx-a11y(alt-text)"]);
  });

  it("allows a CSS side-effect import", () => {
    expect(lint("react", "styles.tsx")).toEqual([]);
  });
});
