import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
};

const PROJECTS: Project[] = [
  {
    id: "cognitive_archive",
    name: "COGNITIVE_ARCHIVE",
    description: "портфолио-интерфейс (этот сайт)",
    stack: ["React", "Tailwind", "Framer Motion", "Vite"],
  },
  {
    id: "neural_dashboard",
    name: "NEURAL_DASHBOARD",
    description: "AI-аналитика для продуктовых команд",
    stack: ["Next.js", "TypeScript", "LLM API", "Charts"],
  },
  {
    id: "edge_runtime_ui",
    name: "EDGE_RUNTIME_UI",
    description: "лёгкие PWA с офлайн-синхронизацией",
    stack: ["React", "Service Workers", "IndexedDB"],
  },
];

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function HudCorners() {
  return (
    <>
      <span
        aria-hidden
        className="hud-corner hud-corner-tl absolute top-0 left-0 h-5 w-5"
      />
      <span
        aria-hidden
        className="hud-corner hud-corner-tr absolute top-0 right-0 h-5 w-5"
      />
      <span
        aria-hidden
        className="hud-corner hud-corner-bl absolute bottom-0 left-0 h-5 w-5"
      />
      <span
        aria-hidden
        className="hud-corner hud-corner-br absolute bottom-0 right-0 h-5 w-5"
      />
    </>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  reducedMotion: boolean;
};

function ProjectCard({ project, index, reducedMotion }: ProjectCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={reducedMotion ? undefined : { y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-lg border border-slate-700/50 bg-slate-950/90 p-5 shadow-[0_0_20px_rgba(34,211,238,0.06),inset_0_0_30px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-shadow hover:border-cyan-400/35 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] sm:p-6"
    >
      <HudCorners />

      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="text-[10px] tracking-[0.25em] text-purple-500/70 uppercase">
          MOD_{String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex items-center gap-1.5 text-[10px] tracking-widest text-emerald-400/90 uppercase">
          <span className="status-pulse inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
          Active
        </span>
      </div>

      <h3 className="mb-2 font-mono text-sm tracking-wide text-cyan-400 sm:text-base">
        <span className="text-purple-500/80">◈ </span>
        {project.name}
      </h3>

      <p className="mb-5 flex-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-purple-500/25 bg-purple-500/5 px-2 py-0.5 text-[10px] text-purple-300/90 sm:text-xs"
          >
            {tech}
          </span>
        ))}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />
    </motion.article>
  );
}

export default function ProjectsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-purple-500/10 bg-slate-950 px-4 py-16 font-mono sm:px-6 sm:py-20"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 text-center sm:mb-12">
          <p className="mb-2 text-xs tracking-[0.35em] text-purple-500/60 uppercase">
            Archive Modules
          </p>
          <h2
            id="projects-heading"
            className="text-lg tracking-[0.2em] text-cyan-400 sm:text-xl"
          >
            [ ACTIVE_MODULES ]
          </h2>
          <p className="mt-3 text-xs text-slate-500 sm:text-sm">
            Deployed systems · read-only manifest
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-[10px] tracking-[0.25em] text-slate-600 uppercase">
          ▸ Запросите demo: contact
        </p>
      </div>
    </motion.section>
  );
}
