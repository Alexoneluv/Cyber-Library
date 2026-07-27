import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function buildCsp(dev: boolean): string {
  const scriptSrc = dev
    ? "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.youtube.com https://www.youtube-nocookie.com"
    : "script-src 'self' https://www.youtube.com https://www.youtube-nocookie.com";
  const connectSrc = dev
    ? "connect-src 'self' ws: wss: https://www.youtube.com https://www.youtube-nocookie.com https://x8dx.ru https://*.x8dx.ru"
    : "connect-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://x8dx.ru https://*.x8dx.ru";

  return [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    connectSrc,
    "frame-src https://www.youtube-nocookie.com https://www.youtube.com",
    "media-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

function securityHeaders(dev: boolean) {
  return {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Permissions-Policy": "camera=(), geolocation=(), microphone=(), payment=()",
    "Content-Security-Policy": buildCsp(dev),
  } as const;
}

/** Inject production CSP meta so static hosts (no custom headers) still get a baseline. */
function htmlCspMeta(): Plugin {
  const content = buildCsp(false);
  return {
    name: "html-csp-meta",
    apply: "build",
    transformIndexHtml(html) {
      if (html.includes('http-equiv="Content-Security-Policy"')) return html;
      return html.replace(
        /<meta name="referrer"[^>]*>/,
        (match) =>
          `${match}\n    <meta http-equiv="Content-Security-Policy" content="${content}" />`,
      );
    },
  };
}

export default defineConfig({
  // GitHub Pages project site: set VITE_BASE=/Cyber-Library/ in the deploy workflow.
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss(), htmlCspMeta()],
  server: {
    headers: securityHeaders(true),
  },
  preview: {
    headers: securityHeaders(false),
  },
});
