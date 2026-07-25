import { describe, expect, it } from "vitest";
import { isMailtoHref, isSafeHref, safeHref } from "../src/lib/safeHref";

describe("safeHref", () => {
  it("allows https and mailto links", () => {
    expect(isSafeHref("https://github.com/Alexoneluv")).toBe(true);
    expect(isSafeHref("mailto:xuaxelios@gmail.com")).toBe(true);
    expect(safeHref("https://t.me/xodx")).toBe("https://t.me/xodx");
  });

  it("rejects javascript and relative schemes", () => {
    expect(isSafeHref("javascript:alert(1)")).toBe(false);
    expect(isSafeHref("data:text/html,hi")).toBe(false);
    expect(safeHref("//evil.example")).toBeUndefined();
    expect(safeHref("/local/path")).toBeUndefined();
  });

  it("detects mailto for target/rel handling", () => {
    expect(isMailtoHref("mailto:a@b.c")).toBe(true);
    expect(isMailtoHref("https://example.com")).toBe(false);
  });
});
