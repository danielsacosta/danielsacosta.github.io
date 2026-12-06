/**
 * Diagram coordinates live on an 8 × 5 grid (columns × rows).
 * Every node is 2 columns wide and 1 row tall, so nodes sit on
 * columns 0, 3 or 6 and rows 0–4. Edges are routed orthogonally.
 */
export type DiagramNode = {
  id: string;
  label: string;
  col: 0 | 3 | 6;
  row: 0 | 1 | 2 | 3 | 4;
  core?: boolean;
  ghost?: boolean;
};

export type Diagram = {
  nodes: DiagramNode[];
  edges: [string, string, ("dashed" | undefined)?][];
  /** Node ids the live packet travels through, in order. */
  flow: string[];
};

export type ProjectStatus = "open-source" | "in-progress" | "private";

export type Project = {
  name: string;
  kind: "platform" | "app";
  status: ProjectStatus;
  type: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  url?: string;
  diagram: Diagram;
};

const GITHUB = "https://github.com/danielsacosta";

export const statusLabel: Record<ProjectStatus, string> = {
  "open-source": "Open source",
  "in-progress": "In progress",
  private: "Private repo",
};

export const projects: Project[] = [
  {
    name: "BrewRelay",
    kind: "platform",
    status: "private",
    type: "Event-driven systems",
    year: "2025",
    summary: "Reliable events, from an order to Kafka.",
    description:
      "A transactional outbox system: the API owns the write, Debezium captures the change, Kafka delivers it and a worker consumes it — traceable end to end and provisioned with Terraform on AWS.",
    stack: ["Go", "Kafka", "Debezium", "PostgreSQL", "Terraform", "AWS"],
    diagram: {
      nodes: [
        { id: "api", label: "Go API", col: 0, row: 0 },
        { id: "pg", label: "Postgres", col: 3, row: 0 },
        { id: "dbz", label: "Debezium", col: 3, row: 2 },
        { id: "kafka", label: "Kafka", col: 6, row: 2, core: true },
        { id: "worker", label: "Worker", col: 6, row: 4 },
      ],
      edges: [["api", "pg"], ["pg", "dbz"], ["dbz", "kafka"], ["kafka", "worker"]],
      flow: ["api", "pg", "dbz", "kafka", "worker"],
    },
  },
  {
    name: "Morphix",
    kind: "platform",
    status: "private",
    type: "Async orchestration",
    year: "2025",
    summary: "A calm path through heavy workloads.",
    description:
      "File conversion built on asynchronous orchestration: presigned uploads, Step Functions coordinating the work, SQS buffering it, ECS workers processing it and a dead-letter queue catching what fails.",
    stack: ["FastAPI", "Step Functions", "SQS", "ECS", "Lambda", "AWS"],
    diagram: {
      nodes: [
        { id: "s3", label: "S3", col: 0, row: 0 },
        { id: "lambda", label: "Lambda", col: 0, row: 2 },
        { id: "sfn", label: "Step Fn", col: 3, row: 2, core: true },
        { id: "sqs", label: "SQS", col: 6, row: 2 },
        { id: "ecs", label: "ECS", col: 6, row: 0 },
        { id: "dlq", label: "DLQ", col: 6, row: 4, ghost: true },
      ],
      edges: [["s3", "lambda"], ["lambda", "sfn"], ["sfn", "sqs"], ["sqs", "ecs"], ["sqs", "dlq", "dashed"]],
      flow: ["s3", "lambda", "sfn", "sqs", "ecs"],
    },
  },
  {
    name: "MediCore",
    kind: "platform",
    status: "private",
    type: "Kubernetes operations",
    year: "2025",
    summary: "A cluster that ships with its own signals.",
    description:
      "A hospital management system run as a Kubernetes platform: Kustomize overlays, Traefik ingress, autoscaling services and Prometheus + Grafana observability, with explicit lifecycle and teardown paths.",
    stack: ["Kubernetes", "Kustomize", "Traefik", "Prometheus", "Grafana", "FastAPI"],
    diagram: {
      nodes: [
        { id: "kus", label: "Kustomize", col: 0, row: 0 },
        { id: "traefik", label: "Traefik", col: 0, row: 2 },
        { id: "svc", label: "Services", col: 3, row: 2, core: true },
        { id: "pg", label: "Postgres", col: 3, row: 4 },
        { id: "prom", label: "Prometheus", col: 6, row: 2 },
        { id: "graf", label: "Grafana", col: 6, row: 0 },
      ],
      edges: [["kus", "traefik"], ["traefik", "svc"], ["svc", "pg"], ["svc", "prom"], ["prom", "graf"]],
      flow: ["traefik", "svc", "prom", "graf"],
    },
  },
  {
    name: "RifaApp",
    kind: "platform",
    status: "private",
    type: "CQRS architecture",
    year: "2024",
    summary: "A raffle platform with two tempos.",
    description:
      "Separate write and read services joined by projections, realtime updates for clients, versioned database migrations with Sqitch and infrastructure managed with Terraform and Terragrunt.",
    stack: ["FastAPI", "Lambda", "Terraform", "Terragrunt", "Sqitch"],
    diagram: {
      nodes: [
        { id: "client", label: "Client", col: 0, row: 2 },
        { id: "write", label: "Write API", col: 3, row: 0 },
        { id: "proj", label: "Projection", col: 6, row: 2, core: true },
        { id: "read", label: "Read API", col: 3, row: 4 },
      ],
      edges: [["client", "write"], ["write", "proj"], ["proj", "read"], ["read", "client"]],
      flow: ["client", "write", "proj", "read", "client"],
    },
  },
  {
    name: "KabanQ",
    kind: "platform",
    status: "private",
    type: "Product engineering",
    year: "2024",
    summary: "Operations, organized for humans.",
    description:
      "A full-stack Kanban workspace: feature-sliced frontend, command and query flows on the backend, PostgreSQL storage and a delivery path defined in AWS CDK.",
    stack: ["Bun", "React", "FastAPI", "PostgreSQL", "AWS CDK"],
    diagram: {
      nodes: [
        { id: "ui", label: "UI", col: 0, row: 2 },
        { id: "cmd", label: "Commands", col: 3, row: 1 },
        { id: "qry", label: "Queries", col: 3, row: 3 },
        { id: "pg", label: "Postgres", col: 6, row: 2, core: true },
      ],
      edges: [["ui", "cmd"], ["ui", "qry"], ["cmd", "pg"], ["qry", "pg"]],
      flow: ["ui", "cmd", "pg"],
    },
  },
  {
    name: "FileLens",
    kind: "app",
    status: "open-source",
    type: "Desktop · Privacy",
    year: "2025",
    summary: "See what your files say about you.",
    description:
      "Inspects EXIF, PDF and Office metadata, flags sensitive fields like GPS or author, and strips them in bulk across directories.",
    stack: ["Rust", "Tauri", "React"],
    url: `${GITHUB}/FileLens`,
    diagram: {
      nodes: [
        { id: "ui", label: "React UI", col: 0, row: 2 },
        { id: "ipc", label: "Tauri IPC", col: 3, row: 2 },
        { id: "core", label: "Rust core", col: 6, row: 2, core: true },
        { id: "report", label: "Report", col: 6, row: 0 },
        { id: "clean", label: "Clean copy", col: 6, row: 4 },
      ],
      edges: [["ui", "ipc"], ["ipc", "core"], ["core", "report"], ["core", "clean"]],
      flow: ["ui", "ipc", "core", "clean"],
    },
  },
  {
    name: "Hop",
    kind: "app",
    status: "in-progress",
    type: "macOS · Gaming",
    year: "2026",
    summary: "Windows Steam games on Apple Silicon.",
    description:
      "A launcher that orchestrates Wine with Direct3D-to-Metal translation layers. Specification complete, implementation underway.",
    stack: ["Rust", "Tauri 2", "Wine", "DXMT"],
    url: `${GITHUB}/Hop`,
    diagram: {
      nodes: [
        { id: "steam", label: "Steam", col: 0, row: 0 },
        { id: "app", label: "Hop", col: 0, row: 2 },
        { id: "wine", label: "Wine", col: 3, row: 2 },
        { id: "dx", label: "D3D→Metal", col: 6, row: 2, core: true },
        { id: "gpu", label: "GPU", col: 6, row: 4 },
      ],
      edges: [["steam", "app"], ["app", "wine"], ["wine", "dx"], ["dx", "gpu"]],
      flow: ["steam", "app", "wine", "dx", "gpu"],
    },
  },
  {
    name: "TV Launcher",
    kind: "app",
    status: "open-source",
    type: "Android TV",
    year: "2026",
    summary: "A calm, ad-free home screen.",
    description:
      "A dark launcher for Android TV and Google TV that surfaces what is playing now and your favorite apps. No ads, no clutter.",
    stack: ["Kotlin", "Compose", "Android TV"],
    url: `${GITHUB}/tv-launcher`,
    diagram: {
      nodes: [
        { id: "remote", label: "D-pad", col: 0, row: 2 },
        { id: "ui", label: "Compose", col: 3, row: 2, core: true },
        { id: "media", label: "Media", col: 6, row: 0 },
        { id: "apps", label: "Apps", col: 6, row: 4 },
      ],
      edges: [["remote", "ui"], ["ui", "media"], ["ui", "apps"]],
      flow: ["remote", "ui", "apps"],
    },
  },
  {
    name: "Spectra",
    kind: "app",
    status: "open-source",
    type: "Web · Security",
    year: "2025",
    summary: "Hide messages in plain sight.",
    description:
      "An interactive steganography tool to embed and extract hidden data inside images, with a guided walkthrough of the technique.",
    stack: ["React", "TypeScript", "Vite"],
    url: `${GITHUB}/Spectra`,
    diagram: {
      nodes: [
        { id: "img", label: "Image", col: 0, row: 2 },
        { id: "msg", label: "Message", col: 3, row: 0 },
        { id: "px", label: "Pixels", col: 3, row: 2 },
        { id: "lsb", label: "LSB", col: 6, row: 2, core: true },
        { id: "out", label: "Output", col: 6, row: 4 },
      ],
      edges: [["img", "px"], ["msg", "lsb"], ["px", "lsb"], ["lsb", "out"]],
      flow: ["img", "px", "lsb", "out"],
    },
  },
];
