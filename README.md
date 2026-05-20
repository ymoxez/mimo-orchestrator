# MiMo Agent Orchestrator

Multi-Agent AI Workflow Orchestrator powered by Xiaomi MiMo V2.5.

## Features

- **Agent Dashboard** — Real-time monitoring of 6 specialized AI agents
- **Token Analytics** — Consumption metrics, model distribution, trend analysis
- **Pipeline Manager** — Multi-agent workflow orchestration with visual flow
- **Smart Routing** — Automatic model selection based on task complexity
- **Live Activity Feed** — Real-time agent actions and token tracking

## Architecture

```
┌─────────────────────────────────────────────────┐
│                  Dashboard UI                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │
│  │ Agent    │ │ Token    │ │ Pipeline          │ │
│  │ Monitor  │ │ Analytics│ │ Orchestrator      │ │
│  └────┬─────┘ └────┬─────┘ └────────┬─────────┘ │
│       │             │                │            │
│  ┌────▼─────────────▼────────────────▼─────────┐ │
│  │           MiMo API Gateway                   │ │
│  │  ┌────────┐ ┌────────┐ ┌────────┐          │ │
│  │  │V2.5-Pro│ │V2.5-Fl.│ │V2.5-Lt.│          │ │
│  │  └────────┘ └────────┘ └────────┘          │ │
│  └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

## Agents

| Agent   | Role            | Model         | Specialty                    |
|---------|-----------------|---------------|------------------------------|
| Nexus   | Code Architect  | V2.5-Pro      | Architecture & refactoring   |
| Sentinel| Security Analyst| V2.5-Pro      | Vulnerability scanning       |
| Catalyst| Data Engineer   | V2.5-Flash    | Data modeling & pipelines    |
| Prism   | QA Specialist   | V2.5-Pro      | Test generation & validation |
| Echo    | DevOps Control  | V2.5-Flash    | CI/CD & deployment           |
| Forge   | API Designer    | V2.5-Pro      | OpenAPI spec generation      |

## Pipelines

- **Full-Stack Code Review** — Nexus → Sentinel → Prism (3-agent)
- **API Development Flow** — Forge → Nexus → Prism → Echo (4-agent)
- **Data Pipeline Builder** — Catalyst → Nexus → Echo (3-agent)
- **Security Audit Suite** — Sentinel → Prism (2-agent)
- **Zero-Downtime Deploy** — Echo → Sentinel → Prism → Catalyst (4-agent)

## Token Consumption

Daily average: ~8.5M tokens across all agents
Peak usage: 12.8M tokens (May 20)
Model split: 62% Pro / 28% Flash / 10% Lite

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Recharts
- TypeScript

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

```bash
npm run build
# Deploy to Vercel, Netlify, or any static host
```

## License

MIT
