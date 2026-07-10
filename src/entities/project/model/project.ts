export type ProjectCategory = "all" | "systems" | "platform";

export type Project = {
  name: string;
  category: Exclude<ProjectCategory, "all">;
  type: string;
  short: string;
  description: string;
  stack: string[];
  signal: string;
  architecture: string;
  detail: string;
  url: string;
  accent: string;
};

export const projects: Project[] = [
  {
    name: "BrewRelay",
    category: "systems",
    type: "Event-driven ordering",
    short: "Reliable events, from coffee to Kafka.",
    description:
      "An end-to-end outbox system where React, Go, Debezium and Kafka move one order through a traceable delivery path.",
    stack: ["React / Vite", "Go", "Kafka", "Debezium", "AWS"],
    signal: "01",
    architecture: "Postgres → Debezium → Kafka → Barista worker",
    detail:
      "The strongest proof that you think in boundaries: the API owns the transaction, the worker owns consumption, and infrastructure owns delivery plus observability.",
    url: "https://github.com/Daniel-Santiago-Acosta-1013/BrewRelay",
    accent: "acid",
  },
  {
    name: "Morphix",
    category: "platform",
    type: "Async conversion platform",
    short: "A calm path through heavy workloads.",
    description:
      "A file conversion platform designed around asynchronous orchestration, clean architecture, and failure-aware workers.",
    stack: ["React / Vite", "FastAPI", "Step Functions", "SQS", "ECS"],
    signal: "02",
    architecture: "S3 → Lambda → Step Functions → SQS → ECS",
    detail:
      "This is platform thinking in product form: presigned URLs, explicit domain boundaries, queue buffering, DLQ safety and deployable infrastructure as one system.",
    url: "https://github.com/Daniel-Santiago-Acosta-1013/Morphix",
    accent: "violet",
  },
  {
    name: "KabanQ",
    category: "systems",
    type: "Product engineering",
    short: "Operations, organized for humans.",
    description:
      "A full-stack Kanban workspace with feature-sliced frontend architecture, CQRS backend flows and an AWS delivery path.",
    stack: ["React / Vite", "Bun", "FastAPI", "Postgres", "AWS CDK"],
    signal: "03",
    architecture: "Feature slices → CQRS → PostgreSQL → AWS",
    detail:
      "A practical system where developer experience matters: Bun on the frontend, uv on Python, and clear command/query boundaries behind the UI.",
    url: "https://github.com/Daniel-Santiago-Acosta-1013/KabanQ",
    accent: "blue",
  },
  {
    name: "MediCore",
    category: "platform",
    type: "Kubernetes operations",
    short: "Shipping a local cluster with signals.",
    description:
      "A hospital management system running as a local Kubernetes platform with ingress, autoscaling and observability built in.",
    stack: ["FastAPI", "Postgres", "Kubernetes", "Traefik", "Grafana"],
    signal: "04",
    architecture: "Kustomize → Traefik → Services → Prometheus",
    detail:
      "The repository reads like an operations playbook: cluster lifecycle, task-driven workflows, metrics, dashboards and explicit destruction paths.",
    url: "https://github.com/Daniel-Santiago-Acosta-1013/MediCore",
    accent: "orange",
  },
  {
    name: "RifaApp",
    category: "systems",
    type: "Read / write architecture",
    short: "A raffle platform with two tempos.",
    description:
      "A monorepo raffle product with separate read and write services, realtime updates, database migrations and AWS infrastructure.",
    stack: ["React / Vite", "FastAPI", "Lambda", "Terraform", "Sqitch"],
    signal: "05",
    architecture: "Write API ↔ projections ↔ Read API + realtime",
    detail:
      "A clear signal of architectural range: you separate workloads by responsibility and treat migrations, deploys and realtime behavior as first-class concerns.",
    url: "https://github.com/Daniel-Santiago-Acosta-1013/RifaApp",
    accent: "pink",
  },
];

export const projectFilters: { label: string; value: ProjectCategory }[] = [
  { label: "All systems", value: "all" },
  { label: "Platform", value: "platform" },
  { label: "Product systems", value: "systems" },
];
