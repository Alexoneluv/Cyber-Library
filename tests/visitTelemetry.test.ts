import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  VISIT_SESSION_KEY,
  collectVisitPayload,
  detectDevice,
  detectOs,
  hasVisitBeenSent,
  markVisitSent,
  reportVisit,
} from "../src/lib/visitTelemetry";

describe("detectOs / detectDevice", () => {
  it("parses Windows / Android / iOS versions", () => {
    expect(detectOs("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toEqual({
      os: "Windows",
      osVersion: "10",
    });
    expect(detectOs("Mozilla/5.0 (Linux; Android 14; Pixel 8)")).toEqual({
      os: "Android",
      osVersion: "14",
    });
    expect(
      detectOs(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15",
      ),
    ).toEqual({ os: "iOS", osVersion: "17.4" });
  });

  it("hints phone vs desktop from UA / coarse pointer", () => {
    expect(
      detectDevice(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148",
      ),
    ).toBe("phone");
    expect(
      detectDevice(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
      ),
    ).toBe("desktop");
    expect(detectDevice("Mozilla/5.0", true)).toBe("phone");
  });
});

describe("collectVisitPayload", () => {
  it("collects screen, path, language, and timestamp", () => {
    const payload = collectVisitPayload(new Date("2026-07-27T12:00:00.000Z"));

    expect(payload.ts).toBe("2026-07-27T12:00:00.000Z");
    expect(payload.language).toBeTruthy();
    expect(payload.path).toContain("/");
    expect(payload.screen.width).toBeGreaterThanOrEqual(0);
    expect(payload.screen.height).toBeGreaterThanOrEqual(0);
    expect(payload.screen.dpr).toBeGreaterThan(0);
    expect(payload.ua).toBe(navigator.userAgent);
    expect(["phone", "tablet", "desktop", "unknown"]).toContain(payload.device);
  });
});

describe("reportVisit", () => {
  const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 204 })));

  beforeEach(() => {
    sessionStorage.clear();
    fetchMock.mockClear();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("tracks once-per-session via sessionStorage", () => {
    expect(hasVisitBeenSent()).toBe(false);
    markVisitSent();
    expect(hasVisitBeenSent()).toBe(true);
    expect(sessionStorage.getItem(VISIT_SESSION_KEY)).toBe("1");
  });

  it("no-ops when VITE_VISIT_ENDPOINT is unset", () => {
    vi.stubEnv("VITE_VISIT_ENDPOINT", "");
    reportVisit();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(hasVisitBeenSent()).toBe(false);
  });

  it("POSTs once with optional X-Visit-Secret", () => {
    vi.stubEnv("VITE_VISIT_ENDPOINT", "https://api.x8dx.ru/visit");
    vi.stubEnv("VITE_VISIT_SECRET", "test-secret");

    reportVisit();
    reportVisit();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(hasVisitBeenSent()).toBe(true);

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.x8dx.ru/visit");
    expect(init.method).toBe("POST");
    expect(init.keepalive).toBe(true);
    expect(init.credentials).toBe("omit");

    const headers = init.headers as Record<string, string>;
    expect(headers["Content-Type"]).toBe("application/json");
    expect(headers["X-Visit-Secret"]).toBe("test-secret");

    const body = JSON.parse(String(init.body)) as Record<string, unknown>;
    expect(body).toHaveProperty("os");
    expect(body).toHaveProperty("osVersion");
    expect(body).toHaveProperty("device");
    expect(body).toHaveProperty("ua");
    expect(body).toHaveProperty("language");
    expect(body).toHaveProperty("screen");
    expect(body).toHaveProperty("path");
    expect(body).toHaveProperty("referrer");
    expect(body).toHaveProperty("ts");
    expect(body).not.toHaveProperty("ip");
    expect(JSON.stringify(body)).not.toMatch(/BOT_TOKEN|bot_token/i);
  });
});
