export const site = {
  name: "Daniel Santiago Acosta",
  shortName: "Daniel Santiago",
  role: "DevOps Engineer",
  email: "santiagoacosta1013@gmail.com",
  github: "https://github.com/danielsacosta",
  title: "Daniel Santiago Acosta — DevOps Engineer",
  description:
    "DevOps engineer building cloud infrastructure on AWS, delivery pipelines with GitHub Actions and observability with Grafana.",
} as const;

export const statement =
  "I build cloud infrastructure on AWS, automate delivery with GitHub Actions and keep systems observable with Grafana. Right now, I'm going deeper into Kubernetes.";

export const project = {
  name: "bloqui",
  summary: "A spam call blocker for Android.",
  detail: "Free, no account, no tracking.",
  site: "https://bloqui.github.io/",
  repo: "https://github.com/bloqui/bloqui.github.io",
};

export type Role = { role: string; company: string; start: number; end?: number };

export const experience: Role[] = [
  { role: "DevOps Jr", company: "FinMaq", start: 2025 },
  { role: "Mobile Developer", company: "Havane", start: 2023 },
  { role: "Full-stack Developer", company: "Payments Way Solutions", start: 2023, end: 2025 },
  { role: "Full-stack Developer", company: "Rational Software", start: 2022, end: 2023 },
];
