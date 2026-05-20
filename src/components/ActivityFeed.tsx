"use client";

import { activityLog } from "@/data/mock";

export default function ActivityFeed() {
  return (
    <div className="glass rounded-xl p-5">
      <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        Live Activity Feed
      </h3>
      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {activityLog.map((entry, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-dark-900/30 hover:bg-dark-800/50 transition-colors"
          >
            <span className="text-[11px] text-dark-600 font-mono w-16 shrink-0">
              {entry.time}
            </span>
            <span className="text-[11px] font-medium text-mimo-400 w-16 shrink-0">
              {entry.agent}
            </span>
            <span className="text-xs text-dark-300 flex-1 truncate">
              {entry.action}
            </span>
            <span className="text-[11px] text-dark-500 font-mono">
              {(entry.tokens / 1000).toFixed(1)}K
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
