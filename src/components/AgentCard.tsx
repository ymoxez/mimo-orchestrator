"use client";

import { Agent } from "@/data/mock";

const statusColors: Record<string, string> = {
  running: "bg-green-500",
  idle: "bg-yellow-500",
  error: "bg-red-500",
  cooldown: "bg-blue-500",
};

const statusLabels: Record<string, string> = {
  running: "Running",
  idle: "Idle",
  error: "Error",
  cooldown: "Cooldown",
};

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="glass rounded-xl p-5 glass-hover group glow-mimo">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mimo-500/30 to-mimo-700/30 border border-mimo-600/20 flex items-center justify-center">
            <span className="text-mimo-400 font-bold text-sm">
              {agent.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
            <p className="text-[11px] text-dark-500">{agent.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${statusColors[agent.status]} ${agent.status === "running" ? "animate-pulse" : ""}`} />
          <span className="text-[11px] text-dark-400">{statusLabels[agent.status]}</span>
        </div>
      </div>

      {/* Model */}
      <div className="mb-4 px-2.5 py-1.5 bg-dark-900/50 rounded-lg inline-block">
        <span className="text-[11px] text-mimo-300 font-mono">{agent.model}</span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div>
          <p className="text-[10px] text-dark-500 uppercase">Tokens</p>
          <p className="text-sm font-semibold text-white">
            {(agent.tokensUsed / 1_000_000).toFixed(1)}M
          </p>
        </div>
        <div>
          <p className="text-[10px] text-dark-500 uppercase">Tasks</p>
          <p className="text-sm font-semibold text-white">{agent.tasksCompleted}</p>
        </div>
        <div>
          <p className="text-[10px] text-dark-500 uppercase">Latency</p>
          <p className="text-sm font-semibold text-white">{agent.avgResponseTime}s</p>
        </div>
      </div>

      {/* Current Task */}
      {agent.currentTask && (
        <div className="border-t border-dark-700/50 pt-3">
          <p className="text-[10px] text-dark-500 uppercase mb-1">Current Task</p>
          <p className="text-xs text-dark-300 leading-relaxed">{agent.currentTask}</p>
        </div>
      )}

      {/* Uptime Bar */}
      <div className="mt-4">
        <div className="flex justify-between mb-1">
          <span className="text-[10px] text-dark-500">Uptime</span>
          <span className="text-[10px] text-mimo-400">{agent.uptime}%</span>
        </div>
        <div className="h-1 bg-dark-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-mimo-600 to-mimo-400 rounded-full transition-all duration-1000"
            style={{ width: `${agent.uptime}%` }}
          />
        </div>
      </div>
    </div>
  );
}
