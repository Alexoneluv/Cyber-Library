/** Allow only safe URL schemes for rendered links (XSS / open-redirect hardening). */
const SAFE_HREF =
  /^(https:\/\/[^\s]+|mailto:[^\s]+)$/i;

export function isSafeHref(href: string): boolean {
  return SAFE_HREF.test(href.trim());
}

export function safeHref(href: string): string | undefined {
  const trimmed = href.trim();
  return isSafeHref(trimmed) ? trimmed : undefined;
}

export function isMailtoHref(href: string): boolean {
  return href.trim().toLowerCase().startsWith("mailto:");
}
