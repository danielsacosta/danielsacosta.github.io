export const site = {
  name: "Santiago Acosta",
  fullName: "Daniel Santiago Acosta",
  shortName: "Santiago Acosta",
  role: "DevOps Engineer and software developer",
  email: "santiagoacosta1013@gmail.com",
  github: "https://github.com/danielsacosta",
  title: "Santiago Acosta — DevOps Engineer & Software Developer",
  description:
    "DevOps engineer and software developer: cloud infrastructure on AWS with Terraform, delivery with Docker and GitHub Actions, observability with Grafana, plus web, full-stack and mobile development.",
} as const;

export const statement =
  "I build cloud infrastructure on AWS with Terraform, ship with Docker and GitHub Actions, and keep systems observable with Grafana. Before DevOps, I built web, full-stack and mobile apps — and I still do.";

export const skillGroups = [
  {
    title: "Infrastructure",
    items: ["AWS", "Terraform", "Docker", "GitHub Actions", "Grafana", "Kubernetes"],
    note: { Kubernetes: "learning" } as Record<string, string>,
  },
  {
    title: "Software development",
    items: ["Frontend", "Full-stack", "Mobile", "Kotlin", "Jetpack Compose"],
    note: {} as Record<string, string>,
  },
];

export type Project = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  site: string;
  repo: string;
};

/** Shown in this order. */
export const projects: Project[] = [
  {
    id: "work",
    name: "bloqui",
    summary: "A spam call blocker for Android.",
    detail: "Free, no account, no tracking.",
    site: "https://bloqui.github.io/",
    repo: "https://github.com/bloqui/bloqui.github.io",
  },
  {
    id: "pixelvault",
    name: "PixelVault",
    summary: "Encrypted messages hidden inside a photo, audio or video.",
    detail: "Rust engine, Flutter app, fully offline.",
    site: "https://danielsacosta.github.io/PixelVault/",
    repo: "https://github.com/danielsacosta/PixelVault",
  },
];

export type Role = {
  role: string;
  company: string;
  type?: string;
  location?: string;
  /** "YYYY-MM" */
  start: string;
  end?: string;
};

export const experience: Role[] = [
  { role: "DevOps Engineer", company: "FinMaq | Financiamos su máquina", type: "Full-time", start: "2025-03" },
  { role: "Mobile Developer", company: "Havane", type: "Part-time", location: "Remote, Colombia", start: "2023-10" },
  { role: "Full Stack Developer", company: "Payments Way Solutions SAS", type: "Full-time", location: "Remote, Colombia", start: "2023-03", end: "2025-03" },
  { role: "Frontend Developer", company: "Rational Software COL", start: "2022-09", end: "2023-03" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const idx = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + m - 1;
};

export function period(r: Role, now = new Date()) {
  const s = idx(r.start);
  const e = r.end ? idx(r.end) : now.getFullYear() * 12 + now.getMonth();
  const total = e - s + 1;
  const y = Math.floor(total / 12), m = total % 12;
  const fmt = (i: number) => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;
  return {
    range: `${fmt(s)} — ${r.end ? fmt(e) : "Present"}`,
    duration: [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" "),
  };
}

export function yearsOfExperience(now = new Date()) {
  const first = Math.min(...experience.map((r) => idx(r.start)));
  return Math.floor((now.getFullYear() * 12 + now.getMonth() - first) / 12);
}
