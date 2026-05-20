export interface Agent {
  id: string;
  name: string;
  role: string;
  model: string;
  status: "running" | "idle" | "error" | "cooldown";
  tokensUsed: number;
  tasksCompleted: number;
  avgResponseTime: number;
  uptime: number;
  currentTask?: string;
}

export interface Pipeline {
  id: string;
  name: string;
  agents: string[];
  status: "active" | "paused" | "completed" | "failed";
  runs: number;
  successRate: number;
  avgDuration: string;
  lastRun: string;
  description: string;
}

export interface TokenUsage {
  date: string;
  input: number;
  output: number;
  total: number;
}

export interface SystemMetrics {
  totalTokensUsed: number;
  totalTokensRemaining: number;
  activeAgents: number;
  totalPipelines: number;
  tasksCompletedToday: number;
  avgLatency: number;
  successRate: number;
  costSaved: number;
}

export const agents: Agent[] = [
  {
    id: "agent-001",
    name: "Nexus",
    role: "Code Architect",
    model: "MiMo-V2.5-Pro",
    status: "running",
    tokensUsed: 12_847_392,
    tasksCompleted: 1247,
    avgResponseTime: 1.8,
    uptime: 99.7,
    currentTask: "Refactoring auth module — analyzing 847 files",
  },
  {
    id: "agent-002",
    name: "Sentinel",
    role: "Security Analyst",
    model: "MiMo-V2.5-Pro",
    status: "running",
    tokensUsed: 8_234_156,
    tasksCompleted: 892,
    avgResponseTime: 2.1,
    uptime: 98.9,
    currentTask: "Scanning dependency vulnerabilities — 23 packages flagged",
  },
  {
    id: "agent-003",
    name: "Catalyst",
    role: "Data Engineer",
    model: "MiMo-V2.5-Flash",
    status: "idle",
    tokensUsed: 5_621_847,
    tasksCompleted: 634,
    avgResponseTime: 1.2,
    uptime: 97.3,
  },
  {
    id: "agent-004",
    name: "Prism",
    role: "QA Specialist",
    model: "MiMo-V2.5-Pro",
    status: "running",
    tokensUsed: 9_103_728,
    tasksCompleted: 1089,
    avgResponseTime: 2.4,
    uptime: 99.1,
    currentTask: "Running regression suite — 342/500 tests passed",
  },
  {
    id: "agent-005",
    name: "Echo",
    role: "DevOps Controller",
    model: "MiMo-V2.5-Flash",
    status: "cooldown",
    tokensUsed: 3_892_461,
    tasksCompleted: 478,
    avgResponseTime: 0.9,
    uptime: 96.8,
    currentTask: "Cooling down after deployment cycle",
  },
  {
    id: "agent-006",
    name: "Forge",
    role: "API Designer",
    model: "MiMo-V2.5-Pro",
    status: "running",
    tokensUsed: 7_456_213,
    tasksCompleted: 856,
    avgResponseTime: 1.6,
    uptime: 98.4,
    currentTask: "Generating OpenAPI spec for v3 endpoints",
  },
];

export const pipelines: Pipeline[] = [
  {
    id: "pipe-001",
    name: "Full-Stack Code Review",
    agents: ["Nexus", "Sentinel", "Prism"],
    status: "active",
    runs: 234,
    successRate: 96.2,
    avgDuration: "4m 32s",
    lastRun: "2 min ago",
    description: "3-agent pipeline: architecture analysis → security scan → test generation",
  },
  {
    id: "pipe-002",
    name: "API Development Flow",
    agents: ["Forge", "Nexus", "Prism", "Echo"],
    status: "active",
    runs: 156,
    successRate: 94.8,
    avgDuration: "6m 18s",
    lastRun: "12 min ago",
    description: "4-agent pipeline: spec design → implementation → testing → deployment",
  },
  {
    id: "pipe-003",
    name: "Data Pipeline Builder",
    agents: ["Catalyst", "Nexus", "Echo"],
    status: "paused",
    runs: 89,
    successRate: 91.0,
    avgDuration: "8m 45s",
    lastRun: "2 hours ago",
    description: "3-agent pipeline: data modeling → code gen → CI/CD integration",
  },
  {
    id: "pipe-004",
    name: "Security Audit Suite",
    agents: ["Sentinel", "Prism"],
    status: "active",
    runs: 312,
    successRate: 98.1,
    avgDuration: "3m 12s",
    lastRun: "5 min ago",
    description: "2-agent pipeline: vulnerability scan → compliance verification",
  },
  {
    id: "pipe-005",
    name: "Zero-Downtime Deploy",
    agents: ["Echo", "Sentinel", "Prism", "Catalyst"],
    status: "completed",
    runs: 67,
    successRate: 99.5,
    avgDuration: "11m 03s",
    lastRun: "45 min ago",
    description: "4-agent pipeline: build → security gate → canary test → rollout",
  },
];

export const tokenUsage: TokenUsage[] = [
  { date: "May 1", input: 2_100_000, output: 3_400_000, total: 5_500_000 },
  { date: "May 2", input: 2_300_000, output: 3_800_000, total: 6_100_000 },
  { date: "May 3", input: 1_900_000, output: 3_100_000, total: 5_000_000 },
  { date: "May 4", input: 2_800_000, output: 4_200_000, total: 7_000_000 },
  { date: "May 5", input: 3_100_000, output: 4_800_000, total: 7_900_000 },
  { date: "May 6", input: 2_600_000, output: 4_000_000, total: 6_600_000 },
  { date: "May 7", input: 3_400_000, output: 5_200_000, total: 8_600_000 },
  { date: "May 8", input: 2_900_000, output: 4_500_000, total: 7_400_000 },
  { date: "May 9", input: 3_200_000, output: 4_900_000, total: 8_100_000 },
  { date: "May 10", input: 3_600_000, output: 5_400_000, total: 9_000_000 },
  { date: "May 11", input: 2_700_000, output: 4_100_000, total: 6_800_000 },
  { date: "May 12", input: 3_800_000, output: 5_700_000, total: 9_500_000 },
  { date: "May 13", input: 4_100_000, output: 6_200_000, total: 10_300_000 },
  { date: "May 14", input: 3_500_000, output: 5_300_000, total: 8_800_000 },
  { date: "May 15", input: 4_300_000, output: 6_500_000, total: 10_800_000 },
  { date: "May 16", input: 3_900_000, output: 5_900_000, total: 9_800_000 },
  { date: "May 17", input: 4_500_000, output: 6_800_000, total: 11_300_000 },
  { date: "May 18", input: 4_200_000, output: 6_300_000, total: 10_500_000 },
  { date: "May 19", input: 4_800_000, output: 7_200_000, total: 12_000_000 },
  { date: "May 20", input: 5_100_000, output: 7_700_000, total: 12_800_000 },
];

export const modelDistribution = [
  { name: "MiMo-V2.5-Pro", value: 62, color: "#4c6ef5" },
  { name: "MiMo-V2.5-Flash", value: 28, color: "#748ffc" },
  { name: "MiMo-V2.5-Lite", value: 10, color: "#91a7ff" },
];

export const systemMetrics: SystemMetrics = {
  totalTokensUsed: 47_155_797,
  totalTokensRemaining: 952_844_203,
  activeAgents: 4,
  totalPipelines: 5,
  tasksCompletedToday: 847,
  avgLatency: 1.67,
  successRate: 96.8,
  costSaved: 12_847,
};

export const activityLog = [
  { time: "12:47:21", agent: "Nexus", action: "Completed file analysis", tokens: 23_400 },
  { time: "12:46:58", agent: "Sentinel", action: "Flagged CVE-2026-1847 in lodash", tokens: 18_200 },
  { time: "12:46:33", agent: "Prism", action: "Test suite progress: 342/500", tokens: 31_500 },
  { time: "12:45:12", agent: "Forge", action: "Generated 12 endpoint specs", tokens: 15_800 },
  { time: "12:44:47", agent: "Nexus", action: "Refactored auth/login.ts (−142 lines)", tokens: 28_900 },
  { time: "12:44:01", agent: "Sentinel", action: "Dependency scan complete — 23 issues", tokens: 12_300 },
  { time: "12:43:22", agent: "Echo", action: "Deployment cooldown started (5m)", tokens: 8_100 },
  { time: "12:42:56", agent: "Prism", action: "Generated 47 new test cases", tokens: 22_600 },
  { time: "12:41:30", agent: "Catalyst", action: "Schema migration validated", tokens: 9_400 },
  { time: "12:40:15", agent: "Nexus", action: "Pipeline: Code Review — stage 2/3", tokens: 35_200 },
];
