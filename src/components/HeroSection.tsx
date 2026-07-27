import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  type Variants,
} from "framer-motion";
import TerminalPrompt from "./TerminalPrompt";
import ChillPlayer from "./ChillPlayer";
import {
  BootProgressBar,
  HudFrame,
  ScanlineOverlay,
  SystemTicker,
  WarpFlash,
} from "./CyberEffects";
import { isBootSessionComplete, markBootComplete } from "../data/bootSession";
import { useIsCoarsePointer, useReducedMotion } from "../hooks/useReducedMotion";
import { reportVisit } from "../lib/visitTelemetry";

/* ─────────────────────────────────────────────
   Конфигурация
───────────────────────────────────────────── */

const BOOT_LOGS = [
  "CONNECTING TO COGNITIVE_NETWORK_X2026...",
  "DECRYPTING ARCHIVE_DATA_CORE...",
  "DECRYPTION SUCCESSFUL. ALL SYSTEMS NOMINAL.",
] as const;

const TYPEWRITER_SPEED_MS = 28;
const LINE_PAUSE_MS = 400;
const WARP_DELAY_MS = 550;

const TOTAL_BOOT_CHARS = BOOT_LOGS.reduce((sum, line) => sum + line.length, 0);

/* ─────────────────────────────────────────────
   Хук: эффект печатающей машинки
───────────────────────────────────────────── */

function useTypewriter(lines: readonly string[]) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [completedLines, setCompletedLines] = useState<string[]>([]);

  const isDone = lineIndex >= lines.length;
  const currentLine = lines[lineIndex];

  useEffect(() => {
    if (isDone || !currentLine) return;

    if (charIndex < currentLine.length) {
      const timer = setTimeout(
        () => setCharIndex((prev) => prev + 1),
        TYPEWRITER_SPEED_MS,
      );
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCompletedLines((prev) => [...prev, currentLine]);
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, LINE_PAUSE_MS);

    return () => clearTimeout(timer);
  }, [charIndex, currentLine, isDone]);

  const typingLine = currentLine?.slice(0, charIndex) ?? "";
  const typedChars =
    completedLines.reduce((sum, line) => sum + line.length, 0) + charIndex;
  const bootProgress = Math.min(100, Math.round((typedChars / TOTAL_BOOT_CHARS) * 100));

  return { completedLines, typingLine, isDone, lineIndex, bootProgress };
}

/* ─────────────────────────────────────────────
   Фон: сетка + частицы
───────────────────────────────────────────── */

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 12 + Math.random() * 10,
    delay: Math.random() * 4,
  }));
}

function GridBackground({ animate = true }: { animate?: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 opacity-20 ${animate ? "grid-drift" : ""}`}
      style={{
        backgroundImage: `
          linear-gradient(rgba(220, 38, 38, 0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(220, 38, 38, 0.15) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    />
  );
}

function FloatingParticles({
  particles,
  enabled,
}: {
  particles: Particle[];
  enabled: boolean;
}) {
  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.8)]"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            x: [0, 30, -20, 15, 0],
            y: [0, -40, 20, -25, 0],
            opacity: [0.2, 0.9, 0.5, 0.8, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Экран загрузки (Boot Screen)
───────────────────────────────────────────── */

type BootScreenProps = {
  onInitialize: () => void;
  reducedMotion: boolean;
};

function BootScreen({ onInitialize, reducedMotion }: BootScreenProps) {
  const { completedLines, typingLine, isDone, lineIndex, bootProgress } =
    useTypewriter(BOOT_LOGS);

  return (
    <motion.div
      role="status"
      aria-label="System boot sequence"
      className="relative z-20 flex h-dvh max-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-6 sm:px-6 sm:py-10"
      style={{
        background:
          "radial-gradient(ellipse at center, #3f0a0a 0%, #000000 55%, #000000 100%)",
      }}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: "blur(12px)",
        scale: 1.05,
        transition: { duration: 0.7, ease: "easeInOut" },
      }}
    >
      <ScanlineOverlay intensity="high" />

      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-black"
        exit={{ x: "-100%", opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-black"
        exit={{ x: "100%", opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
      />

      <div className="relative z-10 w-full max-w-2xl shrink rounded-lg border-2 border-red-500 bg-black/80 p-5 font-mono text-sm text-red-400 shadow-[0_0_40px_rgba(239,68,68,0.55)] sm:p-6 sm:text-base">
        <p className="mb-4 text-base font-bold tracking-[0.2em] text-white sm:mb-6 sm:text-lg">
          {"// SYS_BOOT :: BLACK_RED_THEME_v2026"}
        </p>

        {completedLines.map((line) => (
          <p key={line} className="boot-log-enter mb-1.5 sm:mb-2">
            <span className="text-red-600">&gt; </span>
            {line}
          </p>
        ))}

        {!isDone && lineIndex < BOOT_LOGS.length && (
          <p className="mb-1.5 sm:mb-2">
            <span className="text-red-600">&gt; </span>
            {typingLine}
            <motion.span
              className="ml-0.5 inline-block h-4 w-2 bg-red-400"
              animate={reducedMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
              transition={reducedMotion ? undefined : { duration: 0.8, repeat: Infinity }}
            />
          </p>
        )}

        <BootProgressBar progress={bootProgress} />

        <AnimatePresence>
          {isDone && (
            <motion.div
              className="mt-6 flex justify-center sm:mt-8"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reducedMotion ? { duration: 0 } : { delay: 0.3, duration: 0.5 }}
            >
              <InitializeButton onClick={onInitialize} reducedMotion={reducedMotion} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function InitializeButton({
  onClick,
  reducedMotion,
}: {
  onClick: () => void;
  reducedMotion: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Initialize system access"
      className="min-h-[44px] cursor-pointer border border-red-500/70 bg-gradient-to-r from-black via-red-700 to-red-500 px-6 py-3 font-mono text-sm tracking-widest text-white uppercase shadow-[0_0_20px_rgba(239,68,68,0.55)] transition-colors hover:via-red-500 hover:to-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] sm:text-base"
      animate={
        reducedMotion
          ? undefined
          : {
              boxShadow: [
                "0 0 15px rgba(239, 68, 68, 0.45)",
                "0 0 32px rgba(239, 68, 68, 0.75)",
                "0 0 15px rgba(239, 68, 68, 0.45)",
              ],
            }
      }
      transition={reducedMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      whileHover={reducedMotion ? undefined : { scale: 1.04 }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
    >
      [ INITIALIZE SYSTEM ACCESS ]
    </motion.button>
  );
}

/* ─────────────────────────────────────────────
   Главный интерфейс
───────────────────────────────────────────── */

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function GlitchTitle() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      className="relative select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h1
        id="hero-title"
        className={`title-glow relative text-6xl font-bold tracking-[0.2em] text-white sm:text-7xl md:text-8xl ${
          isHovered ? "glitch-active" : ""
        }`}
      >
        <span className="relative z-10">
          <span className="x-glow">X</span>
          <span className="text-white">OD</span>
          <span className="x-glow">X</span>
        </span>
        {isHovered && (
          <>
            <span
              aria-hidden
              className="glitch-layer glitch-layer-red absolute inset-0 text-red-400"
            >
              XODX
            </span>
            <span
              aria-hidden
              className="glitch-layer glitch-layer-crimson absolute inset-0 text-red-600"
            >
              XODX
            </span>
          </>
        )}
      </h1>
    </motion.div>
  );
}

function ScrollHint() {
  return (
    <motion.div
      variants={itemVariants}
      className="mt-8 flex flex-col items-center gap-2 text-white/35"
      aria-hidden
    >
      <span className="text-[10px] tracking-[0.3em] uppercase">Access Terminal</span>
      <motion.span
        className="text-red-400/50"
        animate={{ y: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        ↓
      </motion.span>
    </motion.div>
  );
}

type MainInterfaceProps = {
  particles: Particle[];
  effectsEnabled: boolean;
};

function MainInterface({ particles, effectsEnabled }: MainInterfaceProps) {
  return (
    <motion.div
      className="flex flex-col"
      variants={heroVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero viewport — effects only here, not on terminal / below */}
      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-screen flex-col items-center overflow-hidden"
      >
        <GridBackground animate={effectsEnabled} />
        <FloatingParticles particles={particles} enabled={effectsEnabled} />
        <ScanlineOverlay intensity="low" />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-4 top-4 bottom-auto h-[calc(100vh-2rem)] border border-red-600/20 shadow-[inset_0_0_30px_rgba(220,38,38,0.08)] sm:inset-x-8 sm:top-8 sm:h-[calc(100vh-4rem)]"
        />
        <HudFrame className="inset-x-4 top-4 h-[calc(100vh-2rem)] sm:inset-x-8 sm:top-8 sm:h-[calc(100vh-4rem)]" />

        <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 pb-16 text-center">
          <motion.p
            variants={itemVariants}
            className="mb-4 text-xs tracking-[0.35em] text-red-500/80 uppercase sm:text-sm"
          >
            Archive Node // Online
          </motion.p>

          <GlitchTitle />

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-sm tracking-widest text-red-400 sm:text-base"
          >
            CORE INTERFACE // WEB ARCHITECT &amp; AI INTEGRATOR
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center gap-3 text-xs text-white/45"
          >
            <span className="status-pulse inline-block h-2 w-2 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.9)]" />
            <span>SYSTEM STATUS: NOMINAL</span>
          </motion.div>

          <ScrollHint />
        </div>

        <SystemTicker />
      </section>

      {/* Terminal + chill player (lg+) — clean slate, matched panel width */}
      <div className="relative z-10 border-t border-white/80 bg-black">
        <div className="mx-auto flex w-full flex-col items-center lg:max-w-[min(100%,96rem)] lg:flex-row lg:items-stretch lg:justify-center lg:gap-6 lg:px-6">
          <TerminalPrompt />
          <ChillPlayer />
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Hero Section (корневой компонент)
───────────────────────────────────────────── */

export default function HeroSection() {
  const reducedMotion = useReducedMotion();
  const coarsePointer = useIsCoarsePointer();
  const effectsEnabled = !reducedMotion;

  const particleCount = reducedMotion || coarsePointer ? 6 : 12;
  const [particles] = useState(() => createParticles(particleCount));

  const [isBootComplete, setIsBootComplete] = useState(() => isBootSessionComplete());
  const [isWarping, setIsWarping] = useState(false);

  useEffect(() => {
    if (!isBootComplete) return;
    reportVisit();
  }, [isBootComplete]);

  useEffect(() => {
    if (isBootComplete) return;

    const html = document.documentElement;
    const { body } = document;
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverscroll: body.style.overscrollBehavior,
    };

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      html.style.overscrollBehavior = previous.htmlOverscroll;
      body.style.overscrollBehavior = previous.bodyOverscroll;
    };
  }, [isBootComplete]);

  const handleInitialize = useCallback(() => {
    setIsWarping(true);
    window.setTimeout(() => {
      markBootComplete();
      setIsBootComplete(true);
      setIsWarping(false);
    }, WARP_DELAY_MS);
  }, []);

  return (
    <div id="hero" className="relative bg-black font-mono">
      <WarpFlash active={isWarping} />
      <AnimatePresence mode="wait">
        {!isBootComplete ? (
          <BootScreen key="boot" onInitialize={handleInitialize} reducedMotion={reducedMotion} />
        ) : (
          <MainInterface key="main" particles={particles} effectsEnabled={effectsEnabled} />
        )}
      </AnimatePresence>
    </div>
  );
}
