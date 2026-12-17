// One list drives the home page cards. Add a project here only once its repo is public and working.
export type Project = {
  slug: string;
  name: string;
  line: string;
  repo: string;
  status: "live" | "soon";
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "dobby-log",
    name: "dobby-log",
    line: "A work diary your coding agent writes for you, plus a dashboard and weekly growth suggestions. Local-first, zero dependencies.",
    repo: "https://github.com/Jiayue1030/dobby-log",
    status: "live",
    tags: ["ai-agents", "claude-code", "productivity"],
  },
  {
    slug: "agent-guardrails",
    name: "agent-guardrails",
    line: "Skills and a diff gate that stop coding agents writing spaghetti.",
    repo: "https://github.com/Jiayue1030/agent-guardrails",
    status: "live",
    tags: ["ai-agents", "code-quality"],
  },
  {
    slug: "compass",
    name: "compass",
    line: "An information-gathering agent for Klang Valley rentals: gathers listings live, matches Manglish expectations, computes rail commute, flags scams — drivable by any coding agent.",
    repo: "https://github.com/Jiayue1030/compass",
    status: "live",
    tags: ["ai-agents", "typescript", "search"],
  },
  {
    slug: "vertebra",
    name: "vertebra",
    line: "The backbone for modular backends: events, actions, audit and channels, built for AI agents to drive safely.",
    repo: "https://github.com/Jiayue1030/vertebra",
    status: "live",
    tags: ["backend", "system-design", "typescript"],
  },
];
