import { motion, type Variants } from "framer-motion";
import {
  getCommandOutput,
  TERMINAL_COMMANDS,
  type TerminalLine,
} from "../data/terminalCommands";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { isMailtoHref, safeHref } from "../lib/safeHref";

const contactOutput = getCommandOutput(TERMINAL_COMMANDS.contact);

const linkRows = contactOutput.filter(
  (line): line is Extract<TerminalLine, { type: "link-row" }> =>
    line.type === "link-row",
);

const footerLine = contactOutput.find(
  (line) => line.type === "text" && line.tone === "success",
);

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

export default function ContactSection() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="contact"
      className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-20 pt-4 sm:px-6"
      aria-labelledby="contact-heading"
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="mb-4 flex items-center justify-between gap-4">
        <h2
          id="contact-heading"
          className="text-xs tracking-[0.3em] text-cyan-400/50 uppercase"
        >
          COMM_CHANNELS // OPEN
        </h2>
        <span className="hidden text-[10px] text-slate-600 sm:inline">
          secure link · outbound
        </span>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="comm-panel relative overflow-hidden rounded-lg border border-cyan-400/20 bg-slate-950/95 shadow-[0_0_30px_rgba(34,211,238,0.08),inset_0_0_40px_rgba(0,0,0,0.4)]"
      >
        <span
          aria-hidden
          className="terminal-corner absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-cyan-400/50"
        />
        <span
          aria-hidden
          className="terminal-corner absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-cyan-400/50"
        />
        <span
          aria-hidden
          className="terminal-corner absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-cyan-400/50"
        />
        <span
          aria-hidden
          className="terminal-corner absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-cyan-400/50"
        />

        <div className="flex items-center gap-2 border-b border-slate-800/80 bg-slate-900/80 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" aria-hidden />
          <span className="ml-2 text-[10px] tracking-widest text-slate-500 uppercase">
            comm_relay — open
          </span>
        </div>

        <div className="space-y-0.5 border-l border-cyan-400/15 px-4 py-5 pl-7 text-xs leading-relaxed sm:text-sm">
          <motion.p variants={itemVariants} className="text-cyan-400">
            [ COMM_CHANNELS ]
          </motion.p>

          <div className="h-3" aria-hidden />

          {linkRows.map((line) => {
            const href = safeHref(line.href);

            return (
              <motion.div
                key={line.label}
                variants={itemVariants}
                className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-0.5"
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
          })}

          <div className="h-3" aria-hidden />

          {footerLine?.type === "text" && (
            <motion.p variants={itemVariants} className="text-emerald-400">
              {footerLine.content}
            </motion.p>
          )}
        </div>
      </motion.div>
    </motion.section>
  );
}
