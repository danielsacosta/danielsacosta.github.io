export type Experience = {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  timelineLabel: string;
  location?: string;
  mark: string;
  markTone: "lime" | "violet" | "orange" | "blue";
  current: boolean;
};

export const experiences: Experience[] = [
  {
    role: "DevOps Jr",
    company: "FinMaq | Financiamos su máquina",
    employmentType: "Full-time",
    period: "Mar 2025 — Present · 1 yr 5 mos",
    timelineLabel: "2025—NOW",
    mark: "FinMaq",
    markTone: "violet",
    current: true,
  },
  {
    role: "Mobile Developer",
    company: "Havane",
    employmentType: "Part-time",
    period: "Oct 2023 — Present · 2 yrs 10 mos",
    timelineLabel: "2023—NOW",
    location: "Colombia · Remote",
    mark: "he",
    markTone: "lime",
    current: true,
  },
  {
    role: "Full-stack Developer",
    company: "Payments Way Solutions SAS",
    employmentType: "Full-time",
    period: "Mar 2023 — Mar 2025 · 2 yrs 1 mo",
    timelineLabel: "2023—25",
    location: "Colombia · Remote",
    mark: "PW",
    markTone: "orange",
    current: false,
  },
  {
    role: "Programador full stack",
    company: "Rational Software COL",
    employmentType: "",
    period: "Sep 2022 — Mar 2023 · 7 mos",
    timelineLabel: "2022—23",
    mark: "R",
    markTone: "orange",
    current: false,
  },
];
