"use client";

import { systemMetrics } from "@/data/mock";

export default function MetricsBar() {
  const metrics = [
    { label: "Tokens Used", value: `${(systemMetrics.totalTokensUsed / 1_000_000).toFixed(1)}M`, sub: "of 1B" },
    { label: "Active Agents", value: systemMetrics.activeAgents.toString(), sub: `of 6` },
    { label: "Tasks Today", value: systemMetrics.tasksCompletedToday.toLocaleString(), sub: "+12% ↑" },
    { label: "Avg Latency", value: `${systemMetrics.avgLatency}s`, sub: "per request" },
    { label: "Success Rate", value: `${systemMetrics.successRate}%`, sub: "last 24h" },
    { label: "Cost Saved", value: `$${systemMetrics.costSaved.toLocaleString()}`, sub: "this month" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {metrics.map((m, i) => (
        <div key={i} className="glass rounded-xl p-4 glass-hover">
          <p className="text-[11px] text-dark-500 uppercase tracking-wider">{m.label}</p>
          <p className="text-2xl font-bold text-white mt-1">{m.value}</p>
          <p className="text-[11px] text-mimo-400 mt-0.5">{m.sub}</p>
        </div>
      ))}
    </div>
  );
}
