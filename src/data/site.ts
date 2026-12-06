export const site = {
  name: "Daniel Santiago Acosta",
  shortName: "Daniel Santiago",
  role: "DevOps & Platform Engineer",
  email: "santiagoacosta1013@gmail.com",
  github: "https://github.com/danielsacosta",
  githubHandle: "danielsacosta",
  location: "Colombia",
  title: "Daniel Santiago Acosta — DevOps & Platform Engineer",
  description:
    "DevOps and platform engineer building delivery systems that make complex software easier to ship, observe and trust.",
} as const;

export type Role = {
  role: string;
  company: string;
  type: string;
  /** "YYYY-MM" */
  start: string;
  end?: string;
  location?: string;
};

export const experience: Role[] = [
  { role: "DevOps Jr", company: "FinMaq", type: "Full-time", start: "2025-03" },
  { role: "Mobile Developer", company: "Havane", type: "Part-time", start: "2023-10", location: "Remote" },
  { role: "Full-stack Developer", company: "Payments Way Solutions", type: "Full-time", start: "2023-03", end: "2025-03", location: "Remote" },
  { role: "Full Stack Developer", company: "Rational Software COL", type: "", start: "2022-09", end: "2023-03" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const toMonthIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

export const nowMonthIndex = (d = new Date()) => d.getFullYear() * 12 + d.getMonth();

export function period(r: Role, now = new Date()) {
  const s = toMonthIndex(r.start);
  const e = r.end ? toMonthIndex(r.end) : nowMonthIndex(now);
  const total = e - s + 1;
  const y = Math.floor(total / 12);
  const m = total % 12;
  const fmt = (i: number) => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;
  return {
    range: `${fmt(s)} — ${r.end ? fmt(e) : "Present"}`,
    duration: [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" "),
  };
}
