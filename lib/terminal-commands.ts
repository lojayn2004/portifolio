import { portfolio } from "@/data/portfolio";

/**
 * ============================================================================
 * INTERACTIVE TERMINAL COMMAND ENGINE
 * ============================================================================
 * To add a new command:
 *   1. Add its metadata (description + optional usage) to `COMMAND_CATALOG`.
 *   2. Add a `case "<name>":` branch in `executeCommand`.
 * That's it — Tab autocomplete and `help` pick it up automatically.
 */

export type TerminalSegment = {
  text: string;
  tone?: "default" | "accent" | "muted" | "warn" | "danger" | "heading";
  href?: string;
  external?: boolean;
  download?: boolean;
  action?: {
    type: "scroll";
    target: string;
  };
  bold?: boolean;
};

export interface TerminalLine {
  segments: TerminalSegment[];
}

export interface TerminalExecutionContext {
  cwd: string;
  setCwd: (next: string) => void;
  toggleTheme: () => "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  toggleCrt: () => boolean;
  scrollTo: (sectionId: string) => void;
  openResume: () => void;
  clear: () => void;
  theme: "light" | "dark";
  crtEnabled: boolean;
}

export interface CommandResult {
  lines: TerminalLine[];
  clear?: boolean;
  /** Optional side-effect hint displayed after typing completes */
  skipTypewriter?: boolean;
}

export interface CommandSpec {
  name: string;
  description: string;
  usage?: string;
  hidden?: boolean;
}

export const COMMAND_CATALOG: CommandSpec[] = [
  { name: "help", description: "List all available commands" },
  { name: "whoami", description: "Print a quick intro tagline" },
  { name: "about", description: "Read bio, GPA & background" },
  { name: "projects", description: "List featured projects with links" },
  { name: "skills", description: "Show languages, backend, frontend & AI stack" },
  { name: "experience", description: "View work experience & education timeline" },
  { name: "awards", description: "Show notable achievements & rankings", hidden: true },
  { name: "contact", description: "Email, phone, socials & competitive programming" },
  { name: "resume", description: "Open or download resume (PDF)" },
  { name: "ls", description: "List files in the current directory", usage: "ls [path]" },
  { name: "cd", description: "Change directory in the portfolio filesystem", usage: "cd <dir>" },
  { name: "cat", description: "Read a file inside the fake filesystem", usage: "cat <file>" },
  { name: "pwd", description: "Print current working directory" },
  { name: "theme", description: "Toggle dark/light theme", usage: "theme [dark|light]" },
  { name: "crt", description: "Toggle subtle CRT scanlines" },
  { name: "goto", description: "Scroll to a page section", usage: "goto <about|projects|experience|contact>" },
  { name: "clear", description: "Clear terminal output" },
  { name: "sudo", description: "Try requesting elevated privileges", hidden: true },
];

/**
 * Fake read-only filesystem backing `ls`, `cd`, `cat`, and `pwd`.
 */
type FsNode =
  | { kind: "dir"; children: Record<string, FsNode> }
  | { kind: "file"; content: () => TerminalLine[] };

const textLine = (text: string, tone: TerminalSegment["tone"] = "default"): TerminalLine => ({
  segments: [{ text, tone }],
});

const blankLine = (): TerminalLine => ({ segments: [{ text: " " }] });

const FS_ROOT: FsNode = {
  kind: "dir",
  children: {
    "README.md": {
      kind: "file",
      content: () => [
        textLine(`# Hi, I'm ${portfolio.firstName}`, "accent"),
        textLine(`${portfolio.role} | ${portfolio.roleSubtitle}`, "muted"),
        blankLine(),
        textLine("Fresh CS Graduate @ Cairo University (GPA 3.94/4.0, Ranked #1)"),
        textLine("Building with .NET, FastAPI & AI workflows (RAG, CrewAI, Gemini, Mistral)."),
        textLine("Always learning, always shipping."),
      ],
    },
    "about.txt": {
      kind: "file",
      content: () => buildAboutLines(),
    },
    "skills.json": {
      kind: "file",
      content: () => [
        textLine("{", "muted"),
        ...portfolio.skills.map((group, idx) => {
          const comma = idx < portfolio.skills.length - 1 ? "," : "";
          return {
            segments: [
              { text: `  "${group.category}"`, tone: "accent" as const },
              { text: `: [${group.items.map((i) => `"${i}"`).join(", ")}]${comma}`, tone: "default" as const },
            ],
          };
        }),
        textLine("}", "muted"),
      ],
    },
    "contact.vcf": {
      kind: "file",
      content: () => buildContactLines(),
    },
    "resume.pdf": {
      kind: "file",
      content: () => [
        {
          segments: [
            { text: "Binary PDF file. ", tone: "muted" },
            { text: "Open /resume", tone: "accent", href: portfolio.resumeRoute },
            { text: " or ", tone: "muted" },
            { text: "download resume.pdf", tone: "accent", href: portfolio.resumePath, download: true },
            { text: ".", tone: "muted" },
          ],
        },
      ],
    },
    projects: {
      kind: "dir",
      children: Object.fromEntries(
        portfolio.projects.map((p) => [
          `${p.slug}.md`,
          {
            kind: "file" as const,
            content: () => [
              {
                segments: [
                  { text: `# ${p.title}`, tone: "accent" as const, bold: true },
                  ...(p.award ? [{ text: `  [${p.award}]`, tone: "warn" as const }] : []),
                  ...(p.status ? [{ text: `  [${p.status}]`, tone: "muted" as const }] : []),
                ],
              },
              textLine(p.tagline, "muted"),
              blankLine(),
              textLine(p.description),
              blankLine(),
              {
                segments: [
                  { text: "Stack: ", tone: "muted" as const },
                  { text: p.tech.join(", "), tone: "default" as const },
                ],
              },
              {
                segments: [
                  { text: "Links: ", tone: "muted" as const },
                  { text: "Case study ↗", tone: "accent" as const, href: `/projects/${p.slug}` },
                  { text: "  ·  ", tone: "muted" as const },
                  { text: "GitHub ↗", tone: "accent" as const, href: p.githubUrl, external: true },
                ],
              },
            ],
          },
        ])
      ),
    },
    experience: {
      kind: "dir",
      children: Object.fromEntries(
        portfolio.experience.map((item) => [
          `${item.id}.log`,
          {
            kind: "file" as const,
            content: () => [
              {
                segments: [
                  { text: item.role, tone: "accent" as const, bold: true },
                  { text: ` @ ${item.organization}`, tone: "default" as const },
                ],
              },
              textLine(`${item.period} · ${item.location}`, "muted"),
              blankLine(),
              textLine(item.summary),
              ...item.highlights.map((h) => textLine(`  • ${h}`)),
            ],
          },
        ])
      ),
    },
    ".secrets": {
      kind: "dir",
      children: {
        "coffee.txt": {
          kind: "file",
          content: () => [
            textLine("Status: fueled by curiosity, clean architecture, and good coffee."),
          ],
        },
      },
    },
  },
};

function normalizePath(cwd: string, rawTarget?: string): string {
  if (!rawTarget || rawTarget === "~") return "~";
  const baseParts = rawTarget.startsWith("/") || rawTarget.startsWith("~")
    ? []
    : cwd === "~"
      ? []
      : cwd.replace(/^~\/?/, "").split("/").filter(Boolean);

  const cleaned = rawTarget.replace(/^~\/?/, "").replace(/^\/+/, "");
  const parts = cleaned.split("/").filter(Boolean);
  for (const part of parts) {
    if (part === ".") continue;
    if (part === "..") {
      baseParts.pop();
    } else {
      baseParts.push(part);
    }
  }
  return baseParts.length === 0 ? "~" : `~/${baseParts.join("/")}`;
}

function getNode(path: string): FsNode | null {
  if (path === "~") return FS_ROOT;
  const parts = path.replace(/^~\/?/, "").split("/").filter(Boolean);
  let node: FsNode = FS_ROOT;
  for (const part of parts) {
    if (node.kind !== "dir") return null;
    const next: FsNode | undefined = node.children[part];
    if (!next) return null;
    node = next;
  }
  return node;
}

function buildAboutLines(): TerminalLine[] {
  return [
    {
      segments: [
        { text: portfolio.name, tone: "accent", bold: true },
        { text: ` — ${portfolio.role}`, tone: "muted" },
      ],
    },
    blankLine(),
    textLine("🎓 B.S. Computer Science — Cairo University (FCAI), Sept 2022 – June 2026"),
    textLine("   GPA: 3.94/4.0 · Ranked 1st in CS Department & 1st across Cairo University", "warn"),
    blankLine(),
    textLine(
      "Backend-focused developer specializing in C#, ASP.NET Core, Entity Framework, and REST API design — plus full-stack React and AI-powered workflows (RAG, CrewAI, Gemini & Mistral)."
    ),
    blankLine(),
    {
      segments: [
        { text: "Status: ", tone: "muted" },
        { text: portfolio.availability, tone: "accent" },
      ],
    },
  ];
}

function buildProjectsLines(): TerminalLine[] {
  const lines: TerminalLine[] = [
    textLine("Selected Projects", "accent"),
    blankLine(),
  ];

  portfolio.projects.forEach((p, idx) => {
    lines.push({
      segments: [
        { text: `${idx + 1}. `, tone: "muted" },
        { text: p.title, tone: "default", bold: true },
        ...(p.award ? [{ text: `  ★ ${p.award}`, tone: "warn" as const }] : []),
        ...(p.status ? [{ text: `  (${p.status})`, tone: "muted" as const }] : []),
      ],
    });
    lines.push(textLine(`   ${p.tagline}`, "muted"));
    lines.push({
      segments: [
        { text: "   Stack: ", tone: "muted" },
        { text: p.tech.slice(0, 6).join(" · "), tone: "default" },
      ],
    });
    lines.push({
      segments: [
        { text: "   → ", tone: "accent" },
        { text: "details", tone: "accent", href: `/projects/${p.slug}` },
        { text: "   ", tone: "muted" },
        { text: "github ↗", tone: "accent", href: p.githubUrl, external: true },
      ],
    });
    if (idx < portfolio.projects.length - 1) lines.push(blankLine());
  });

  return lines;
}

function buildSkillsLines(): TerminalLine[] {
  return [
    textLine("Technical Stack", "accent"),
    blankLine(),
    ...portfolio.skills.map((group) => ({
      segments: [
        { text: `${group.category.padEnd(20, " ")}`, tone: "muted" as const },
        { text: group.items.join(" · "), tone: "default" as const },
      ],
    })),
    blankLine(),
    {
      segments: [
        { text: "Competitive Prog.   ", tone: "muted" },
        { text: "Codeforces ↗", tone: "accent", href: "https://codeforces.com/profile/lojayn_khaled", external: true },
        { text: " · ", tone: "muted" },
        { text: "LeetCode ↗", tone: "accent", href: "https://leetcode.com/u/lojayn/", external: true },
      ],
    },
  ];
}

function buildExperienceLines(): TerminalLine[] {
  const lines: TerminalLine[] = [
    textLine("Experience & Education", "accent"),
    blankLine(),
  ];

  portfolio.experience.forEach((item, idx) => {
    const badge = item.type === "work" ? "WORK" : "EDU ";
    lines.push({
      segments: [
        { text: `[${badge}] `, tone: item.type === "work" ? "accent" : "warn" },
        { text: item.role, bold: true },
        { text: ` — ${item.organization}`, tone: "muted" },
      ],
    });
    lines.push(textLine(`       ${item.period} · ${item.location}`, "muted"));
    lines.push(textLine(`       ${item.summary}`));
    if (idx < portfolio.experience.length - 1) lines.push(blankLine());
  });

  return lines;
}

function buildContactLines(): TerminalLine[] {
  return [
    textLine("Let's connect", "accent"),
    blankLine(),
    {
      segments: [
        { text: "Email       ", tone: "muted" },
        { text: portfolio.email, tone: "accent", href: `mailto:${portfolio.email}` },
      ],
    },
    {
      segments: [
        { text: "Phone       ", tone: "muted" },
        { text: portfolio.phone, tone: "default", href: `tel:${portfolio.phone}` },
      ],
    },
    ...portfolio.socials
      .filter((s) => s.icon !== "mail")
      .map((s) => ({
        segments: [
          { text: `${s.label.padEnd(12, " ")}`, tone: "muted" as const },
          { text: `${s.handle} ↗`, tone: "accent" as const, href: s.url, external: true },
        ],
      })),
    blankLine(),
    {
      segments: [
        { text: "Or jump straight to the ", tone: "muted" },
        { text: "contact form", tone: "accent", action: { type: "scroll", target: "contact" } },
        { text: ".", tone: "muted" },
      ],
    },
  ];
}

export function getWelcomeBanner(): TerminalLine[] {
  return [
    {
      segments: [
        { text: "lojayn@portfolio", tone: "accent", bold: true },
        { text: "  —  ", tone: "muted" },
        { text: "Backend Developer · C# & .NET · Cairo University (#1 CS)", tone: "default" },
      ],
    },
    {
      segments: [
        { text: "Type ", tone: "muted" },
        { text: "help", tone: "accent" },
        { text: " to list commands, ", tone: "muted" },
        { text: "projects", tone: "accent" },
        { text: " to inspect builds, or ", tone: "muted" },
        { text: "Tab", tone: "default" },
        { text: " to autocomplete.", tone: "muted" },
      ],
    },
  ];
}

/**
 * Returns autocomplete candidates for the current input string.
 */
export function getAutocompleteSuggestions(input: string, cwd: string): string[] {
  const trimmed = input.trimStart();
  if (!trimmed) return COMMAND_CATALOG.filter((c) => !c.hidden).map((c) => c.name);

  const parts = trimmed.split(/\s+/);
  // Autocomplete command name
  if (parts.length === 1 && !trimmed.endsWith(" ")) {
    const prefix = parts[0].toLowerCase();
    return COMMAND_CATALOG.map((c) => c.name).filter((name) => name.startsWith(prefix));
  }

  // Autocomplete arguments for filesystem / theme / goto
  const cmd = parts[0].toLowerCase();
  const argPrefix = trimmed.endsWith(" ") ? "" : parts[parts.length - 1];

  if (cmd === "theme") {
    return ["dark", "light", "toggle"]
      .filter((opt) => opt.startsWith(argPrefix.toLowerCase()))
      .map((opt) => `${cmd} ${opt}`);
  }

  if (cmd === "goto") {
    return ["home", "about", "projects", "experience", "contact"]
      .filter((opt) => opt.startsWith(argPrefix.toLowerCase()))
      .map((opt) => `${cmd} ${opt}`);
  }

  if (cmd === "cd" || cmd === "ls" || cmd === "cat") {
    const node = getNode(cwd);
    if (node && node.kind === "dir") {
      const candidates = Object.entries(node.children)
        .filter(([name, child]) => {
          if (name.startsWith(".") && !argPrefix.startsWith(".")) return false;
          if (cmd === "cd" && child.kind !== "dir") return false;
          if (cmd === "cat" && child.kind !== "file") return false;
          return name.startsWith(argPrefix);
        })
        .map(([name, child]) => `${cmd} ${name}${child.kind === "dir" ? "/" : ""}`);
      if (cmd === "cd" && "..".startsWith(argPrefix) && cwd !== "~") {
        candidates.unshift("cd ..");
      }
      return candidates;
    }
  }

  return [];
}

/**
 * Parses and executes a single terminal command line.
 */
export function executeCommand(rawInput: string, ctx: TerminalExecutionContext): CommandResult {
  const input = rawInput.trim();
  if (!input) {
    return { lines: [], skipTypewriter: true };
  }

  const [cmdRaw, ...args] = input.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const argJoined = args.join(" ");

  switch (cmd) {
    case "help": {
      const visible = COMMAND_CATALOG.filter((c) => !c.hidden);
      return {
        lines: [
          textLine("Available commands", "accent"),
          blankLine(),
          ...visible.map((c) => ({
            segments: [
              { text: `  ${(c.usage ?? c.name).padEnd(22, " ")}`, tone: "accent" as const },
              { text: c.description, tone: "muted" as const },
            ],
          })),
          blankLine(),
          textLine("Tips: ↑/↓ for history · Tab for autocomplete · try `sudo` or `ls -a`", "muted"),
        ],
      };
    }

    case "whoami":
      return {
        lines: [
          textLine(`${portfolio.name} — ${portfolio.role} (${portfolio.roleSubtitle})`, "accent"),
          textLine("GPA 3.94/4.0 · Ranked #1 in CS & Cairo University · Always learning, always shipping."),
        ],
      };

    case "about":
      return { lines: buildAboutLines() };

    case "projects":
    case "work":
      return { lines: buildProjectsLines() };

    case "skills":
    case "stack":
      return { lines: buildSkillsLines() };

    case "experience":
    case "edu":
    case "education":
    case "timeline":
      return { lines: buildExperienceLines() };

    case "awards":
    case "achievements":
      return {
        lines: [
          textLine("Achievements & Honors", "accent"),
          blankLine(),
          textLine("🏆 Ranked 1st in CS Department & 1st across Cairo University (3.94/4.0 GPA)"),
          textLine("🥈 2nd Place — Software Testing Day Competition (4th Edition, 2026), ITIDA Egypt (Testly)"),
        ],
      };

    case "contact":
    case "socials":
      return { lines: buildContactLines() };

    case "resume":
    case "cv":
      ctx.openResume();
      return {
        lines: [
          {
            segments: [
              { text: "Opening resume... ", tone: "default" },
              { text: "view page ↗", tone: "accent", href: portfolio.resumeRoute },
              { text: "  ·  ", tone: "muted" },
              { text: "download PDF", tone: "accent", href: portfolio.resumePath, download: true },
            ],
          },
        ],
      };

    case "clear":
    case "cls":
      ctx.clear();
      return { lines: [], clear: true, skipTypewriter: true };

    case "pwd":
      return { lines: [textLine(ctx.cwd, "accent")] };

    case "ls": {
      const showAll = args.includes("-a") || args.includes("-la") || args.includes("-al");
      const targetArg = args.find((a) => !a.startsWith("-"));
      const targetPath = normalizePath(ctx.cwd, targetArg);
      const node = getNode(targetPath);

      if (!node) {
        return {
          lines: [textLine(`ls: cannot access '${targetArg}': No such file or directory`, "danger")],
        };
      }

      if (node.kind === "file") {
        return { lines: [textLine(targetArg ?? targetPath)] };
      }

      const entries = Object.entries(node.children).filter(([name]) =>
        showAll ? true : !name.startsWith(".")
      );

      if (entries.length === 0) {
        return { lines: [textLine("(empty directory)", "muted")] };
      }

      return {
        lines: [
          {
            segments: entries.flatMap(([name, child], i) => [
              {
                text: child.kind === "dir" ? `${name}/` : name,
                tone: child.kind === "dir" ? ("accent" as const) : ("default" as const),
                bold: child.kind === "dir",
              },
              ...(i < entries.length - 1 ? [{ text: "   " }] : []),
            ]),
          },
        ],
      };
    }

    case "cd": {
      if (!args[0] || args[0] === "~") {
        ctx.setCwd("~");
        return { lines: [textLine("moved to ~", "muted")], skipTypewriter: true };
      }
      const targetPath = normalizePath(ctx.cwd, args[0]);
      const node = getNode(targetPath);
      if (!node) {
        return { lines: [textLine(`cd: ${args[0]}: No such file or directory`, "danger")] };
      }
      if (node.kind !== "dir") {
        return { lines: [textLine(`cd: ${args[0]}: Not a directory`, "danger")] };
      }
      ctx.setCwd(targetPath);
      return { lines: [], skipTypewriter: true };
    }

    case "cat": {
      if (!args[0]) {
        return { lines: [textLine("usage: cat <filename>", "warn")] };
      }
      const targetPath = normalizePath(ctx.cwd, args[0]);
      const node = getNode(targetPath);
      if (!node) {
        return { lines: [textLine(`cat: ${args[0]}: No such file or directory`, "danger")] };
      }
      if (node.kind === "dir") {
        return { lines: [textLine(`cat: ${args[0]}: Is a directory`, "danger")] };
      }
      return { lines: node.content() };
    }

    case "theme": {
      const requested = args[0]?.toLowerCase();
      if (requested === "dark" || requested === "light") {
        ctx.setTheme(requested);
        return { lines: [textLine(`theme set to ${requested} mode.`, "accent")] };
      }
      const next = ctx.toggleTheme();
      return { lines: [textLine(`switched theme to ${next} mode.`, "accent")] };
    }

    case "crt": {
      const enabled = ctx.toggleCrt();
      return { lines: [textLine(`CRT scanlines ${enabled ? "enabled" : "disabled"}.`, "accent")] };
    }

    case "goto": {
      const valid = ["home", "about", "projects", "experience", "contact"];
      const target = args[0]?.toLowerCase();
      if (!target || !valid.includes(target)) {
        return { lines: [textLine(`usage: goto <${valid.join("|")}>`, "warn")] };
      }
      ctx.scrollTo(target);
      return { lines: [textLine(`scrolling to #${target}...`, "muted")] };
    }

    case "echo":
      return { lines: [textLine(argJoined || "")] };

    case "date":
      return { lines: [textLine(new Date().toUTCString(), "muted")] };

    case "sudo":
      return {
        lines: [
          textLine(
            `nice try 😏 — visitor is not in the sudoers file. This incident will be reported to Lojayn.`,
            "warn"
          ),
        ],
      };

    case "rm":
      if (argJoined.includes("-rf")) {
        return {
          lines: [
            textLine("permission denied — nice try keeping Cairo University's #1 portfolio intact 🛡️", "danger"),
          ],
        };
      }
      return { lines: [textLine("read-only filesystem: you can look, not delete.", "muted")] };

    case "exit":
    case "quit":
      return {
        lines: [textLine("there's no escaping curiosity — try scrolling down instead!", "muted")],
      };

    case "hello":
    case "hi":
      return {
        lines: [
          textLine("hey there 👋 — type `help` to see what this shell can do.", "accent"),
        ],
      };

    default:
      return {
        lines: [
          {
            segments: [
              { text: `command not found: `, tone: "danger" },
              { text: cmdRaw, tone: "default", bold: true },
              { text: `. Type `, tone: "muted" },
              { text: "help", tone: "accent" },
              { text: ` to see available commands.`, tone: "muted" },
            ],
          },
        ],
      };
  }
}
