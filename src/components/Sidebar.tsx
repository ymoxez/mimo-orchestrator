"use client";

import { useState } from "react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "analytics", label: "Analytics", icon: "◈" },
  { id: "pipelines", label: "Pipelines", icon: "◇" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`fixed left-0 top-0 h-screen glass border-r border-dark-700/50 flex flex-col transition-all duration-300 z-50 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-dark-700/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-mimo-500 to-mimo-700 flex items-center justify-center text-white font-bold text-sm">
            M
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-sm font-semibold text-white">MiMo Orchestrator</h1>
              <p className="text-[10px] text-dark-500">v2.5.0 • Multi-Agent</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-dark-500 hover:text-white transition-colors text-xs"
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
              activeTab === item.id
                ? "bg-mimo-600/20 text-mimo-400 border border-mimo-700/30"
                : "text-dark-400 hover:text-white hover:bg-dark-800/50"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Status */}
      <div className="p-4 border-t border-dark-700/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          {!collapsed && (
            <span className="text-xs text-dark-400">System Online</span>
          )}
        </div>
      </div>
    </aside>
  );
}
