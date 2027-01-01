import { describe, expect, it } from "vitest";

import { cn } from "./utils";

describe("cn", () => {
  it("joins class names with a space", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });

  it("skips falsy values", () => {
    const isActive = false;
    expect(cn("base", isActive && "active", null, undefined, "")).toBe("base");
  });

  it("returns an empty string with no classes", () => {
    expect(cn()).toBe("");
  });
});
