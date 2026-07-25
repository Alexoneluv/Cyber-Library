import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion } from "framer-motion";
import { ProcessingIndicator } from "./CyberEffects";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  getCommandOutput,
  QUICK_COMMANDS,
  resolveCommand,
  WELCOME_LINES,
  type TerminalLine,
} from "../data/terminalCommands";
import { isMailtoHref, safeHref } from "../lib/safeHref";

const MAX_HISTORY = 80;
const PROCESS_DELAY_MS = 180;
const PROMPT = "xodx@archive:~$";

type HistoryEntry =
  | { id: string; kind: "input"; text: string }
  | { id: string; kind: "output"; lines: TerminalLine[] }
  | { id: string; kind: "processing" }
  | { id: string; kind: "error"; text: string };

function createEntryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function toneClass(tone: "default" | "muted" | "accent" | "success" | "warn" = "default"): string {
  switch (tone) {
    case "accent":
      return "text-cyan-400";
    case "success":
      return "text-emerald-400";
    case "warn":
      return "text-amber-400";
    case "muted":
      return "text-slate-500";
    default:
      return "text-slate-300";
  }
}

function AnimatedStatBar({ value }: { value: number }) {
  const reduced = useReducedMotion();

  return (
    <div className="col-span-2 hidden h-1.5 overflow-hidden rounded-full bg-slate-800 sm:col-span-1 sm:block">
      <motion.div
        className="bar-fill h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
        initial={{ width: reduced ? `${value}%` : "0%" }}
        animate={{ width: `${value}%` }}
        transition={{ duration: reduced ? 0 : 0.7, ease: "easeOut" }}
      />
    </div>
  );
}

function OutputLine({
  line,
  index,
  reducedMotion,
}: {
  line: TerminalLine;
  index: number;
  reducedMotion: boolean;
}) {
  if (line.type === "blank") {
    return <div className="h-3" aria-hidden />;
  }

  if (line.type === "tag-row") {
    return (
      <motion.div
        className="flex flex-wrap gap-2 py-1"
        {...(reducedMotion
          ? {}
          : {
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: index * 0.04, duration: 0.25 },
            })}
      >
        {line.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-xs text-purple-300"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    );
  }

  if (line.type === "stat-row") {
    return (
      <motion.div
        className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-0.5 sm:grid-cols-[140px_1fr_auto]"
        {...(reducedMotion
          ? {}
          : {
              initial: { opacity: 0, x: -6 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: index * 0.05, duration: 0.3 },
            })}
      >
        <span className="text-slate-400">{line.label}</span>
        {line.bar !== undefined && <AnimatedStatBar value={line.bar} />}
        <span className="font-mono text-xs text-purple-300/90 sm:text-sm">{line.value}</span>
      </motion.div>
    );
  }

  if (line.type === "link-row") {
    const href = safeHref(line.href);

    return (
      <motion.div
        className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-0.5"
        {...(reducedMotion
          ? {}
          : {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: index * 0.04, duration: 0.25 },
            })}
      >
        <span className="text-slate-500">{line.label}:</span>
        {href ? (
          <a
            href={href}
            target={isMailtoHref(href) ? undefined : "_blank"}
            rel={isMailtoHref(href) ? undefined : "noopener noreferrer"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center py-1 text-cyan-400 underline decoration-cyan-400/30 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-300"
          >
            {line.display}
          </a>
        ) : (
          <span className="text-slate-500">{line.display}</span>
        )}
      </motion.div>
    );
  }

  return (
    <motion.p
      className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}
      {...(reducedMotion
        ? {}
        : {
            initial: { opacity: 0, x: -4 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: index * 0.03, duration: 0.25 },
          })}
    >
      {line.content}
    </motion.p>
  );
}

function HistoryBlock({
  entry,
  isLatest,
  reducedMotion,
}: {
  entry: HistoryEntry;
  isLatest: boolean;
  reducedMotion: boolean;
}) {
  const entryClass = isLatest ? "terminal-entry-enter" : "";

  if (entry.kind === "processing") {
    return (
      <div className={entryClass} aria-live="polite" aria-busy="true">
        <ProcessingIndicator />
      </div>
    );
  }

  if (entry.kind === "input") {
    return (
      <div className={`flex flex-wrap gap-x-2 ${entryClass}`}>
        <span className="shrink-0 text-purple-500">{PROMPT}</span>
        <span className="text-slate-200">{entry.text}</span>
      </div>
    );
  }

  if (entry.kind === "error") {
    return (
      <p className={`text-amber-400/90 ${isLatest ? "terminal-shake" : ""}`}>
        <span className="text-purple-500/70">err::</span> {entry.text}
      </p>
    );
  }

  return (
    <div className={`space-y-0.5 border-l border-purple-500/20 pl-3 ${entryClass}`}>
      {entry.lines.map((line, index) => (
        <OutputLine key={index} line={line} index={index} reducedMotion={reducedMotion} />
      ))}
    </div>
  );
}

export default function TerminalPrompt() {
  const reducedMotion = useReducedMotion();
  const processDelay = reducedMotion ? 0 : PROCESS_DELAY_MS;

  const [history, setHistory] = useState<HistoryEntry[]>(() => [
    { id: "welcome", kind: "output", lines: WELCOME_LINES },
  ]);
  const [input, setInput] = useState("");
  const [commandIndex, setCommandIndex] = useState(-1);
  const [inputHistory, setInputHistory] = useState<string[]>([]);
  const [shakePanel, setShakePanel] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<number[]>([]);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, scrollToBottom]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const schedule = useCallback((fn: () => void, delay: number) => {
    const timer = window.setTimeout(fn, delay);
    timersRef.current.push(timer);
  }, []);

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      const inputEntry: HistoryEntry = {
        id: createEntryId(),
        kind: "input",
        text: trimmed,
      };

      if (trimmed.toLowerCase() === "clear") {
        setHistory([{ id: createEntryId(), kind: "output", lines: WELCOME_LINES }]);
        setInputHistory((prev) => [...prev.filter((item) => item !== trimmed), trimmed]);
        setCommandIndex(-1);
        setInput("");
        return;
      }

      const cmd = resolveCommand(trimmed);
      const processingId = createEntryId();

      setHistory((prev) => [...prev, inputEntry, { id: processingId, kind: "processing" }]);

      schedule(() => {
        setHistory((prev) => {
          const withoutProcessing = prev.filter((entry) => entry.id !== processingId);

          if (cmd) {
            const outputEntry: HistoryEntry = {
              id: createEntryId(),
              kind: "output",
              lines: getCommandOutput(cmd),
            };
            return [...withoutProcessing, outputEntry].slice(-MAX_HISTORY);
          }

          setShakePanel(true);
          schedule(() => setShakePanel(false), 350);

          const errorEntry: HistoryEntry = {
            id: createEntryId(),
            kind: "error",
            text: `command not found: '${trimmed}'. Try 'help'.`,
          };
          return [...withoutProcessing, errorEntry].slice(-MAX_HISTORY);
        });
      }, processDelay);

      setInputHistory((prev) => [...prev.filter((item) => item !== trimmed), trimmed]);
      setCommandIndex(-1);
      setInput("");
    },
    [processDelay, schedule],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (inputHistory.length === 0) return;
      const nextIndex =
        commandIndex < 0 ? inputHistory.length - 1 : Math.max(0, commandIndex - 1);
      setCommandIndex(nextIndex);
      setInput(inputHistory[nextIndex] ?? "");
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (commandIndex < 0) return;
      const nextIndex = commandIndex + 1;
      if (nextIndex >= inputHistory.length) {
        setCommandIndex(-1);
        setInput("");
      } else {
        setCommandIndex(nextIndex);
        setInput(inputHistory[nextIndex] ?? "");
      }
    }
  };

  const focusInput = () => inputRef.current?.focus();
  const latestId = history.at(-1)?.id;

  return (
    <motion.section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="relative z-10 flex w-full max-w-3xl flex-col px-4 pb-16 pt-8 sm:px-6 lg:min-h-0 lg:flex-1 lg:self-stretch"
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={reducedMotion ? undefined : { delay: 0.5, duration: 0.7, ease: "easeOut" }}
    >
      <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
        <h2
          id="terminal-heading"
          className="text-xs tracking-[0.3em] text-purple-400/80 uppercase"
        >
          Terminal Access
        </h2>
        <span className="hidden text-[10px] text-slate-500 sm:inline">
          ↑↓ history · Enter execute
        </span>
      </div>

      <div
        role="region"
        aria-labelledby="terminal-heading"
        className={`terminal-panel relative overflow-hidden rounded-lg border border-purple-500/25 bg-slate-950/90 shadow-[0_0_40px_rgba(168,85,247,0.12),inset_0_0_60px_rgba(0,0,0,0.5)] backdrop-blur-sm ${shakePanel ? "terminal-shake" : ""}`}
        onClick={focusInput}
      >
        <span aria-hidden className="terminal-corner absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-cyan-400/50" />
        <span aria-hidden className="terminal-corner absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-cyan-400/50" />
        <span aria-hidden className="terminal-corner absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-cyan-400/50" />
        <span aria-hidden className="terminal-corner absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-cyan-400/50" />

        <div className="flex shrink-0 items-center gap-2 border-b border-purple-500/15 bg-slate-900/80 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" aria-hidden />
          <span className="ml-2 text-[10px] tracking-widest text-slate-500 uppercase">
            cognitive_shell — bash
          </span>
        </div>

        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          className="terminal-scroll max-h-[min(420px,50vh)] overflow-y-auto px-4 py-4 text-xs leading-relaxed sm:text-sm"
        >
          <div className="space-y-3">
            {history.map((entry) => (
              <HistoryBlock
                key={entry.id}
                entry={entry}
                isLatest={entry.id === latestId}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>

        <div
          role="toolbar"
          aria-label="Quick terminal commands"
          className="flex shrink-0 flex-wrap gap-2 border-t border-purple-500/10 bg-slate-900/40 px-4 py-3"
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              aria-label={`Run ${cmd} command`}
              className="cmd-btn inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-purple-500/25 bg-purple-500/5 px-3 py-2 text-[10px] tracking-wide text-purple-300 uppercase transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300 sm:text-xs"
            >
              {cmd}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex shrink-0 items-center gap-2 border-t border-purple-500/15 px-4 py-3"
        >
          <span className="shrink-0 text-xs text-purple-500 sm:text-sm">{PROMPT}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal command input"
            className="min-w-0 flex-1 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 sm:text-sm"
            placeholder="help"
          />
          <span
            aria-hidden
            className="inline-block h-4 w-2 animate-pulse bg-cyan-400/80"
          />
        </form>
      </div>

      <motion.p
        className="mt-6 shrink-0 text-center text-[10px] tracking-[0.25em] text-slate-500 uppercase"
        animate={reducedMotion ? undefined : { opacity: [0.4, 0.8, 0.4] }}
        transition={reducedMotion ? undefined : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        End of archive stream · v2026
      </motion.p>
    </motion.section>
  );
}
