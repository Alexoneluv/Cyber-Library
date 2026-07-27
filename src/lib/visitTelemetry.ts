export const VISIT_SESSION_KEY = "xodx_visit_sent";

export type VisitDevice = "phone" | "tablet" | "desktop" | "unknown";

export type VisitPayload = {
  os: string;
  osVersion: string;
  device: VisitDevice;
  ua: string;
  language: string;
  screen: {
    width: number;
    height: number;
    dpr: number;
  };
  path: string;
  referrer: string;
  ts: string;
};

type NavigatorUaData = {
  platform?: string;
  mobile?: boolean;
  getHighEntropyValues?: (
    hints: string[],
  ) => Promise<{ platform?: string; platformVersion?: string; model?: string }>;
};

function readUaData(): NavigatorUaData | undefined {
  const nav = navigator as Navigator & { userAgentData?: NavigatorUaData };
  return nav.userAgentData;
}

export function detectDevice(ua: string, coarsePointer = false): VisitDevice {
  const lower = ua.toLowerCase();
  if (/ipad|tablet|kindle|silk|(android(?!.*mobile))/.test(lower)) {
    return "tablet";
  }
  if (
    /mobi|iphone|ipod|android.*mobile|windows phone|opera mini|mobile/.test(
      lower,
    ) ||
    coarsePointer
  ) {
    return "phone";
  }
  if (ua.trim()) return "desktop";
  return "unknown";
}

export function detectOs(ua: string, platformHint = ""): {
  os: string;
  osVersion: string;
} {
  const hay = `${platformHint} ${ua}`;

  if (/windows nt 10\.0/i.test(hay) || /windows nt 11\.0/i.test(hay)) {
    return { os: "Windows", osVersion: /windows nt 11/i.test(hay) ? "11" : "10" };
  }
  if (/windows nt 6\.3/i.test(hay)) return { os: "Windows", osVersion: "8.1" };
  if (/windows nt 6\.2/i.test(hay)) return { os: "Windows", osVersion: "8" };
  if (/windows nt 6\.1/i.test(hay)) return { os: "Windows", osVersion: "7" };
  if (/windows/i.test(hay)) return { os: "Windows", osVersion: "unknown" };

  // iOS UAs contain "like Mac OS X" — detect before macOS.
  const ios = hay.match(/os (\d+[._]\d+(?:[._]\d+)?) like mac os x/i);
  if (ios?.[1]) {
    return { os: "iOS", osVersion: ios[1].replace(/_/g, ".") };
  }
  if (/iphone|ipad|ipod/i.test(hay)) return { os: "iOS", osVersion: "unknown" };

  const mac = hay.match(/mac os x (\d+[._]\d+(?:[._]\d+)?)/i);
  if (mac?.[1]) {
    return { os: "macOS", osVersion: mac[1].replace(/_/g, ".") };
  }
  if (/macintosh|mac os x/i.test(hay)) return { os: "macOS", osVersion: "unknown" };

  const android = hay.match(/android (\d+(?:\.\d+)?)/i);
  if (android?.[1]) return { os: "Android", osVersion: android[1] };
  if (/android/i.test(hay)) return { os: "Android", osVersion: "unknown" };

  if (/cros/i.test(hay)) return { os: "ChromeOS", osVersion: "unknown" };
  if (/linux/i.test(hay)) return { os: "Linux", osVersion: "unknown" };

  return { os: "unknown", osVersion: "unknown" };
}

export function collectVisitPayload(
  now: Date = new Date(),
): VisitPayload {
  const ua = navigator.userAgent || "";
  const uaData = readUaData();
  const platformHint = uaData?.platform ?? navigator.platform ?? "";
  const { os, osVersion } = detectOs(ua, platformHint);
  const coarse =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;

  return {
    os,
    osVersion,
    device: detectDevice(ua, coarse || Boolean(uaData?.mobile)),
    ua,
    language: navigator.language || "",
    screen: {
      width: window.screen?.width ?? 0,
      height: window.screen?.height ?? 0,
      dpr: window.devicePixelRatio || 1,
    },
    path: `${window.location.pathname}${window.location.search}`,
    referrer: document.referrer || "",
    ts: now.toISOString(),
  };
}

export function hasVisitBeenSent(): boolean {
  try {
    return sessionStorage.getItem(VISIT_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function markVisitSent(): void {
  try {
    sessionStorage.setItem(VISIT_SESSION_KEY, "1");
  } catch {
    // ignore
  }
}

function resolveEndpoint(): string | null {
  const raw = import.meta.env.VITE_VISIT_ENDPOINT;
  if (typeof raw !== "string") return null;
  const endpoint = raw.trim();
  return endpoint ? endpoint : null;
}

function resolveSecret(): string | null {
  const raw = import.meta.env.VITE_VISIT_SECRET;
  if (typeof raw !== "string") return null;
  const secret = raw.trim();
  return secret ? secret : null;
}

/**
 * Fire-and-forget visit beacon. No-op if endpoint unset or already sent this session.
 * Never throws to UI callers.
 */
export function reportVisit(): void {
  try {
    const endpoint = resolveEndpoint();
    if (!endpoint) return;
    if (hasVisitBeenSent()) return;

    markVisitSent();

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const secret = resolveSecret();
    if (secret) {
      headers["X-Visit-Secret"] = secret;
    }

    void fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(collectVisitPayload()),
      keepalive: true,
      mode: "cors",
      credentials: "omit",
    }).catch(() => {
      // silent — visit notify must never surface in UI
    });
  } catch {
    // silent
  }
}
