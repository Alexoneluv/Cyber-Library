import { beforeEach, describe, expect, it } from "vitest";
import {
  BOOT_SESSION_KEY,
  clearBootSession,
  isBootSessionComplete,
  markBootComplete,
} from "../src/data/bootSession";

describe("boot session", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("returns false when boot has not completed", () => {
    expect(isBootSessionComplete()).toBe(false);
  });

  it("returns true after markBootComplete", () => {
    markBootComplete();

    expect(isBootSessionComplete()).toBe(true);
    expect(sessionStorage.getItem(BOOT_SESSION_KEY)).toBe("1");
  });

  it("clears boot session on clearBootSession", () => {
    markBootComplete();
    clearBootSession();

    expect(isBootSessionComplete()).toBe(false);
    expect(sessionStorage.getItem(BOOT_SESSION_KEY)).toBeNull();
  });
});
