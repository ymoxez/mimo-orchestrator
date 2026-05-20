"use client";

import { pipelines } from "@/data/mock";

const statusColors: Record<string, string> = {
  active: "bg-green-500/20 text-green-400 border-green-500/30",
  paused: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  completed: "bg-mimo-500/20 text-mimo-400 border-mimo-500/30",
  failed: "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function PipelineList() {
  return (
    <div className="space-y-4">
      {pipelines.map((p) => (
        <div key={p.id} className="glass rounded-xl p-5 glass-hover">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-white">{p.name}</h3>
              <p className="text-xs text-dark-400 mt-1">{p.description}</p>
            </div>
            <span
              className={`text-[11px] px-2.5 py-1 rounded-full border ${statusColors[p.status]}`}
            >
              {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
            </span>
          </div>

          {/* Agent Flow */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {p.agents.map((agent, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-dark-900/50 rounded-lg text-[11px] text-mimo-300 border border-dark-700/50">
                  {agent}
                </span>
                {i < p.agents.length - 1 && (
                  <span className="text-dark-600 text-xs">→</span>
                )}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 pt-3 border-t border-dark-700/50">
            <div>
              <p className="text-[10px] text-dark-500 uppercase">Runs</p>
              <p className="text-sm font-semibold text-white">{p.runs}</p>
            </div>
            <div>
              <p className="text-[10px] text-dark-500 uppercase">Success</p>
              <p className="text-sm font-semibold text-green-400">{p.successRate}%</p>
            </div>
            <div>
              <p className="text-[10px] text-dark-500 uppercase">Avg Time</p>
              <p className="text-sm font-semibold text-white">{p.avgDuration}</p>
            </div>
            <div>
              <p className="text-[10px] text-dark-500 uppercase">Last Run</p>
              <p className="text-sm font-semibold text-dark-300">{p.lastRun}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
