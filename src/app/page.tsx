"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import MetricsBar from "@/components/MetricsBar";
import AgentCard from "@/components/AgentCard";
import ActivityFeed from "@/components/ActivityFeed";
import TokenChart from "@/components/TokenChart";
import PipelineList from "@/components/PipelineList";
import SettingsPanel from "@/components/SettingsPanel";
import { agents } from "@/data/mock";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 ml-64 p-6 transition-all duration-300">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">
            {activeTab === "dashboard" && "Agent Dashboard"}
            {activeTab === "analytics" && "Token Analytics"}
            {activeTab === "pipelines" && "Pipeline Manager"}
            {activeTab === "settings" && "Settings"}
          </h1>
          <p className="text-sm text-dark-400 mt-1">
            {activeTab === "dashboard" && "Real-time monitoring of all AI agents and workflows"}
            {activeTab === "analytics" && "Token consumption metrics and model distribution"}
            {activeTab === "pipelines" && "Multi-agent workflow orchestration"}
            {activeTab === "settings" && "API configuration and agent parameters"}
          </p>
        </div>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-fade-in">
            <MetricsBar />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <h2 className="text-lg font-semibold text-white mb-4">Active Agents</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {agents.map((agent) => (
                    <AgentCard key={agent.id} agent={agent} />
                  ))}
                </div>
              </div>
              <div>
                <ActivityFeed />
              </div>
            </div>
          </div>
        )}

        {/* Analytics */}
        {activeTab === "analytics" && (
          <div className="animate-fade-in">
            <TokenChart />
          </div>
        )}

        {/* Pipelines */}
        {activeTab === "pipelines" && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                  3 Active
                </span>
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full border border-yellow-500/30">
                  1 Paused
                </span>
                <span className="px-3 py-1 bg-mimo-500/20 text-mimo-400 text-xs rounded-full border border-mimo-500/30">
                  1 Completed
                </span>
              </div>
              <button className="px-4 py-2 bg-mimo-600 hover:bg-mimo-700 rounded-lg text-sm text-white transition-colors">
                + New Pipeline
              </button>
            </div>
            <PipelineList />
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="max-w-2xl animate-fade-in">
            <SettingsPanel />
          </div>
        )}
      </main>
    </div>
  );
}
