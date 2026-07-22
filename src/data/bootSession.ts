export const BOOT_SESSION_KEY = "xodx_boot_complete";

export function isBootSessionComplete(): boolean {
  try {
    return sessionStorage.getItem(BOOT_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function markBootComplete(): void {
  try {
    sessionStorage.setItem(BOOT_SESSION_KEY, "1");
  } catch {
    // sessionStorage may be unavailable in private mode or restricted contexts
  }
}

export function clearBootSession(): void {
  try {
    sessionStorage.removeItem(BOOT_SESSION_KEY);
  } catch {
    // ignore
  }
}

export function rebootSystem(delayMs = 1200): void {
  window.setTimeout(() => {
    clearBootSession();
    window.location.reload();
  }, delayMs);
}
