export type TerminalLine =
  | { type: "text"; content: string; tone?: "default" | "muted" | "accent" | "success" | "warn" }
  | { type: "blank" }
  | { type: "tag-row"; tags: string[] }
  | { type: "stat-row"; label: string; value: string; bar?: number }
  | { type: "link-row"; label: string; href: string; display: string };

import { rebootSystem } from "./bootSession";
import { SECTION_IDS } from "./sections";
import { navigateToSection } from "../hooks/scrollToSection";

export type TerminalCommand = {
  aliases?: string[];
  description: string;
  output: TerminalLine[] | (() => TerminalLine[]);
};

export const TERMINAL_COMMANDS: Record<string, TerminalCommand> = {
  help: {
    description: "Список доступных команд",
    output: [
      { type: "text", content: "╔════════════════ COGNITIVE_SHELL v2.026 ════════════════╗", tone: "accent" },
      { type: "text", content: "║  Доступные команды архива XODX                         ║", tone: "accent" },
      { type: "text", content: "╚════════════════════════════════════════════════════════╝", tone: "accent" },
      { type: "blank" },
      { type: "text", content: "  about      — профиль оператора", tone: "muted" },
      { type: "text", content: "  skills     — технологический стек", tone: "muted" },
      { type: "text", content: "  projects   — активные модули", tone: "muted" },
      { type: "text", content: "  stats      — системная статистика", tone: "muted" },
      { type: "text", content: "  contact    — каналы связи", tone: "muted" },
      { type: "text", content: "  home       — вернуться к hero", tone: "muted" },
      { type: "text", content: "  goto       — goto projects | goto contact", tone: "muted" },
      { type: "text", content: "  whoami     — идентификация", tone: "muted" },
      { type: "text", content: "  neofetch   — системный снимок", tone: "muted" },
      { type: "text", content: "  clear      — очистить терминал", tone: "muted" },
      { type: "text", content: "  reboot     — перезагрузить систему (replay boot)", tone: "muted" },
      { type: "blank" },
      { type: "text", content: "  Подсказка: на мобильных — быстрые кнопки над строкой ввода.", tone: "success" },
    ],
  },

  about: {
    description: "Профиль разработчика",
    output: [
      { type: "text", content: "[ OPERATOR_PROFILE ]", tone: "accent" },
      { type: "blank" },
      {
        type: "text",
        content:
          "  XODX — Web Architect & AI Integrator. Проектирую интерфейсы будущего:",
        tone: "default",
      },
      {
        type: "text",
        content: "  от SPA и SSR до встраивания LLM в продуктовые сценарии.",
        tone: "default",
      },
      { type: "blank" },
      { type: "text", content: "  ▸ Фокус: скорость, DX, кроссплатформенность", tone: "success" },
      { type: "text", content: "  ▸ Стиль: Sci-Fi UX, чистая архитектура, TypeScript-first", tone: "success" },
      { type: "text", content: "  ▸ Статус: OPEN FOR COLLABORATION", tone: "warn" },
    ],
  },

  skills: {
    description: "Технологический стек",
    output: [
      { type: "text", content: "[ TECH_STACK :: LOADED ]", tone: "accent" },
      { type: "blank" },
      { type: "stat-row", label: "React / Next.js", value: "████████░░", bar: 85 },
      { type: "stat-row", label: "TypeScript", value: "█████████░", bar: 90 },
      { type: "stat-row", label: "Tailwind CSS", value: "████████░░", bar: 88 },
      { type: "stat-row", label: "Node.js / API", value: "███████░░░", bar: 78 },
      { type: "stat-row", label: "AI Integration", value: "███████░░░", bar: 80 },
      { type: "blank" },
      {
        type: "tag-row",
        tags: ["Vite", "Framer Motion", "REST", "GraphQL", "Git", "Docker", "Figma"],
      },
    ],
  },

  projects: {
    aliases: ["goto projects"],
    description: "Активные проекты",
    output: () => {
      const navigated = navigateToSection(SECTION_IDS.projects);
      return [
        { type: "text", content: "[ ACTIVE_MODULES ]", tone: "accent" },
        { type: "blank" },
        { type: "text", content: "  ◈ COGNITIVE_ARCHIVE  — портфолио-интерфейс (этот сайт)", tone: "default" },
        { type: "text", content: "    React · Tailwind · Framer Motion · Vite", tone: "muted" },
        { type: "blank" },
        { type: "text", content: "  ◈ NEURAL_DASHBOARD   — AI-аналитика для продуктовых команд", tone: "default" },
        { type: "text", content: "    Next.js · TypeScript · LLM API · Charts", tone: "muted" },
        { type: "blank" },
        { type: "text", content: "  ◈ EDGE_RUNTIME_UI    — лёгкие PWA с офлайн-синхронизацией", tone: "default" },
        { type: "text", content: "    React · Service Workers · IndexedDB", tone: "muted" },
        { type: "blank" },
        { type: "text", content: "  ▸ Запросите demo: contact", tone: "success" },
        { type: "blank" },
        {
          type: "text",
          content: navigated
            ? "  ▸ Scrolling to #projects..."
            : "  ▸ Section #projects not found in DOM.",
          tone: navigated ? "success" : "warn",
        },
      ];
    },
  },

  stats: {
    description: "Системная статистика",
    output: () => [
      { type: "text", content: "[ SYSTEM_METRICS ]", tone: "accent" },
      { type: "blank" },
      { type: "stat-row", label: "Uptime creativity", value: "99.7%" },
      { type: "stat-row", label: "Commits this cycle", value: "847+" },
      { type: "stat-row", label: "Coffee units", value: "∞" },
      { type: "stat-row", label: "Cross-platform builds", value: "100%" },
      { type: "stat-row", label: "Lighthouse target", value: "90+" },
      { type: "blank" },
      {
        type: "text",
        content: `  Timestamp: ${new Date().toLocaleString("ru-RU")}`,
        tone: "muted",
      },
    ],
  },

  contact: {
    aliases: ["goto contact"],
    description: "Каналы связи",
    output: () => {
      const navigated = navigateToSection(SECTION_IDS.contact);
      return [
        { type: "text", content: "[ COMM_CHANNELS ]", tone: "accent" },
        { type: "blank" },
        { type: "link-row", label: "Email", href: "mailto:xuaxelios@gmail.com", display: "xuaxelios@gmail.com" },
        { type: "link-row", label: "GitHub", href: "https://github.com/Alexoneluv", display: "github.com/Alexoneluv" },
        { type: "link-row", label: "Telegram", href: "https://t.me/xodx", display: "@xodx" },
        { type: "blank" },
        { type: "text", content: "  Ответ обычно в течение 24h. Шифрование: optional.", tone: "success" },
        { type: "blank" },
        {
          type: "text",
          content: navigated
            ? "  ▸ Scrolling to #contact..."
            : "  ▸ Section #contact not found in DOM.",
          tone: navigated ? "success" : "warn",
        },
      ];
    },
  },

  home: {
    aliases: ["goto home", "top"],
    description: "Вернуться к hero / началу страницы",
    output: () => {
      navigateToSection(SECTION_IDS.hero);
      return [
        { type: "text", content: "[ NAV_HOME ]", tone: "accent" },
        { type: "blank" },
        { type: "text", content: "  ▸ Returning to archive root...", tone: "success" },
      ];
    },
  },

  whoami: {
    aliases: ["id"],
    description: "Идентификация оператора",
    output: [
      { type: "text", content: "xodx", tone: "accent" },
      { type: "text", content: "  uid=2026(xodx) gid=dev(web, ai) groups=architect, integrator", tone: "muted" },
    ],
  },

  neofetch: {
    description: "Системный снимок",
    output: () => [
      { type: "text", content: "       ███╗   ██╗███████╗ ██████╗ ███████╗", tone: "accent" },
      { type: "text", content: "       ████╗  ██║██╔════╝██╔═══██╗██╔════╝", tone: "accent" },
      { type: "text", content: "       ██╔██╗ ██║█████╗  ██║   ██║█████╗  ", tone: "accent" },
      { type: "text", content: "       ██║╚██╗██║██╔══╝  ██║   ██║██╔══╝  ", tone: "accent" },
      { type: "text", content: "       ██║ ╚████║███████╗╚██████╔╝██║     ", tone: "accent" },
      { type: "text", content: "       ╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ", tone: "accent" },
      { type: "blank" },
      { type: "text", content: "  OS: Cognitive Archive v2026", tone: "default" },
      { type: "text", content: "  Host: xodx-portfolio", tone: "default" },
      { type: "text", content: "  Kernel: React 19 + Vite 7", tone: "default" },
      { type: "text", content: "  Shell: terminal-prompt/2.0", tone: "default" },
      { type: "text", content: `  Uptime: ${Math.floor(performance.now() / 1000)}s (session)`, tone: "default" },
      { type: "text", content: "  Theme: black / white / red-gradient", tone: "default" },
    ],
  },

  date: {
    description: "Текущая дата и время",
    output: () => [
      {
        type: "text",
        content: new Date().toLocaleString("ru-RU", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        tone: "accent",
      },
    ],
  },

  sudo: {
    description: "Easter egg",
    output: [
      { type: "text", content: "ACCESS DENIED. Nice try, operator.", tone: "warn" },
      { type: "text", content: "  Logging attempt to COGNITIVE_SECURITY...", tone: "muted" },
    ],
  },

  matrix: {
    description: "Easter egg",
    output: [
      { type: "text", content: "Wake up, Neo... The Matrix has you.", tone: "success" },
      { type: "text", content: "  Follow the white rabbit. 🐇", tone: "muted" },
    ],
  },

  hack: {
    aliases: ["hack_the_planet"],
    description: "Easter egg",
    output: [
      { type: "text", content: "[████████████████████] 100%", tone: "success" },
      { type: "text", content: "  Just kidding. Ethical dev only. ✓", tone: "accent" },
    ],
  },

  reboot: {
    description: "Перезагрузить систему и повторить boot sequence",
    output: () => {
      rebootSystem();
      return [
        { type: "text", content: "[ SYS_REBOOT ]", tone: "warn" },
        { type: "text", content: "  Clearing session cache...", tone: "muted" },
        { type: "text", content: "  Re-initializing COGNITIVE_ARCHIVE...", tone: "accent" },
      ];
    },
  },
};

export const QUICK_COMMANDS = ["help", "about", "skills", "projects", "contact"] as const;

export const WELCOME_LINES: TerminalLine[] = [
  { type: "text", content: "COGNITIVE_TERMINAL :: session initialized", tone: "accent" },
  { type: "text", content: "Type 'help' or tap a quick command below.", tone: "muted" },
  { type: "blank" },
];

export function resolveCommand(input: string): TerminalCommand | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;

  if (TERMINAL_COMMANDS[normalized]) {
    return TERMINAL_COMMANDS[normalized];
  }

  for (const [name, cmd] of Object.entries(TERMINAL_COMMANDS)) {
    if (cmd.aliases?.includes(normalized)) {
      return TERMINAL_COMMANDS[name];
    }
  }

  return null;
}

export function getCommandOutput(cmd: TerminalCommand): TerminalLine[] {
  return typeof cmd.output === "function" ? cmd.output() : cmd.output;
}
