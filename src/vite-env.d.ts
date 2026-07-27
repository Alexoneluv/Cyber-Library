/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE?: string;
  /** Full URL for visit beacon (e.g. https://x8dx.ru/visit). Empty / unset = no-op. */
  readonly VITE_VISIT_ENDPOINT?: string;
  /** Optional shared secret sent as X-Visit-Secret. Never put BOT_TOKEN here. */
  readonly VITE_VISIT_SECRET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
