import { expect, it, vi } from "vitest";

const expectPositive = (value: number): void => {
  expect(value).toBeGreaterThan(0);
};

const mockFetch = vi.fn<() => void>();

it("accepts a positive number", () => {
  expectPositive(1);
});
