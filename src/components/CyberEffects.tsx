import { motion } from "framer-motion";

const TICKER_ITEMS = [
  "NEURAL_LINK :: STABLE",
  "ARCHIVE_SYNC :: 100%",
  "ENCRYPTION :: AES-256",
  "LATENCY :: 12ms",
  "UPTIME :: 99.97%",
  "MODULES :: 3 ACTIVE",
  "CROSS_PLATFORM :: OK",
] as const;

type ScanlineProps = {
  className?: string;
  intensity?: "low" | "high";
};

export function ScanlineOverlay({ className = "", intensity = "low" }: ScanlineProps) {
  return (
    <div
      aria-hidden
      className={`scanline-overlay pointer-events-none absolute inset-0 ${intensity === "high" ? "scanline-fast" : ""} ${className}`}
    />
  );
}

export function HudFrame({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <span className="hud-corner hud-corner-tl absolute top-0 left-0 h-6 w-6" />
      <span className="hud-corner hud-corner-tr absolute top-0 right-0 h-6 w-6" />
      <span className="hud-corner hud-corner-bl absolute bottom-0 left-0 h-6 w-6" />
      <span className="hud-corner hud-corner-br absolute bottom-0 right-0 h-6 w-6" />
      <span className="hud-ring absolute inset-4 rounded-full border border-dashed border-purple-500/15 sm:inset-8" />
    </div>
  );
}

export function SystemTicker() {
  const track = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden border-t border-purple-500/10 bg-slate-950/60 py-2 backdrop-blur-sm"
    >
      <div className="ticker-track flex w-max gap-10 px-4 text-[10px] tracking-[0.2em] text-slate-600 uppercase">
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-2">
            <span className="inline-block h-1 w-1 rounded-full bg-cyan-400/70 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function WarpFlash({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 bg-cyan-400 mix-blend-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.85, 0] }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    />
  );
}

export function BootProgressBar({ progress }: { progress: number }) {
  return (
    <div className="mt-6 w-full sm:mt-8">
      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          style={{ transformOrigin: "left center" }}
        />
      </div>
      <p className="mt-2 text-[10px] tracking-widest text-slate-500 uppercase">
        Boot sequence {Math.round(progress)}%
      </p>
    </div>
  );
}

export function ProcessingIndicator() {
  return (
    <div className="flex items-center gap-2 text-cyan-400/80">
      <span className="text-purple-500/70">&gt;</span>
      <span>EXECUTING</span>
      <span className="processing-dots inline-flex gap-0.5">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </div>
  );
}
