# Daniel Santiago — DevOps & Platform Engineering

Personal portfolio for Daniel Santiago Acosta, built around real systems from the latest public GitHub work: delivery pipelines, cloud architecture, event-driven systems, observability and security-minded operations.

## Stack

- React 19 + TypeScript
- Vite 8 through Vinext for the Sites / Cloudflare runtime
- Bun 1.3.14 for dependency management and scripts
- Anime.js 4 timeline for the interactive delivery topology hero
- CSS-driven visual system with responsive layouts and reduced-motion support

## Frontend architecture

The frontend follows Feature-Sliced Design with a thin Vinext route adapter:

- `app/` — framework routing and layout entrypoints only.
- `src/shared/` — site configuration and cross-cutting utilities.
- `src/entities/` — portfolio domain data such as projects and runtime nodes.
- `src/features/` — stateful user interactions and animation behavior.
- `src/widgets/` — composed sections such as the hero, project explorer and contact channel.
- `src/pages-layer/` — page composition. It is intentionally named this way because Vinext reserves `src/pages/` for its Pages Router.

Dependencies flow downward from page composition to widgets, features/entities and shared code; slices do not import from higher layers.

## Local development

```bash
bun install
bun run dev
```

The local site runs at `http://localhost:3000`.

## Validation

```bash
bun run build
bun test
bun run lint
```

## Content source

The portfolio maps five public repositories from
[Daniel-Santiago-Acosta-1013](https://github.com/Daniel-Santiago-Acosta-1013):

- BrewRelay — React/Vite, Go, Kafka, Debezium, Terraform and AWS
- Morphix — React/Vite, FastAPI, Step Functions, SQS, ECS and AWS
- KabanQ — React/Vite, Bun, FastAPI, PostgreSQL and AWS CDK
- RifaApp — React/Vite, FastAPI/Lambda, Terraform, Terragrunt and Sqitch
- MediCore — FastAPI, PostgreSQL, Kubernetes, Kustomize, Traefik and Grafana
