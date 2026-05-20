"use client";

export default function SettingsPanel() {
  return (
    <div className="space-y-6">
      {/* API Configuration */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-base font-semibold text-white mb-4">API Configuration</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-dark-400 block mb-1.5">MiMo API Key</label>
            <div className="flex gap-2">
              <input
                type="password"
                defaultValue="sk-mimo-xxxxxxxxxxxxxxxxxxxx"
                className="flex-1 bg-dark-900/50 border border-dark-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-mimo-600"
                readOnly
              />
              <button className="px-4 py-2 bg-mimo-600 hover:bg-mimo-700 rounded-lg text-sm text-white transition-colors">
                Verify
              </button>
            </div>
          </div>
          <div>
            <label className="text-xs text-dark-400 block mb-1.5">API Endpoint</label>
            <input
              type="text"
              defaultValue="https://api.xiaomimimo.com/v1"
              className="w-full bg-dark-900/50 border border-dark-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-mimo-600"
              readOnly
            />
          </div>
          <div>
            <label className="text-xs text-dark-400 block mb-1.5">Default Model</label>
            <select className="w-full bg-dark-900/50 border border-dark-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-mimo-600">
              <option>MiMo-V2.5-Pro</option>
              <option>MiMo-V2.5-Flash</option>
              <option>MiMo-V2.5-Lite</option>
            </select>
          </div>
        </div>
      </div>

      {/* Agent Settings */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-base font-semibold text-white mb-4">Agent Configuration</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Max Concurrent Agents</p>
              <p className="text-xs text-dark-400">Maximum agents running simultaneously</p>
            </div>
            <input
              type="number"
              defaultValue={6}
              className="w-20 bg-dark-900/50 border border-dark-700/50 rounded-lg px-3 py-2 text-sm text-white text-center focus:outline-none focus:border-mimo-600"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Token Budget per Agent</p>
              <p className="text-xs text-dark-400">Daily token limit per agent</p>
            </div>
            <input
              type="text"
              defaultValue="50,000,000"
              className="w-32 bg-dark-900/50 border border-dark-700/50 rounded-lg px-3 py-2 text-sm text-white text-right focus:outline-none focus:border-mimo-600"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Auto-Retry on Failure</p>
              <p className="text-xs text-dark-400">Automatically retry failed tasks</p>
            </div>
            <div className="w-10 h-5 bg-mimo-600 rounded-full relative cursor-pointer">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-all" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Pipeline Timeout</p>
              <p className="text-xs text-dark-400">Max duration before pipeline kill</p>
            </div>
            <select className="bg-dark-900/50 border border-dark-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-mimo-600">
              <option>5 minutes</option>
              <option>10 minutes</option>
              <option selected>15 minutes</option>
              <option>30 minutes</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-base font-semibold text-white mb-4">Notifications</h3>
        <div className="space-y-3">
          {[
            { label: "Pipeline completion alerts", enabled: true },
            { label: "Agent error notifications", enabled: true },
            { label: "Token budget warnings (80%)", enabled: true },
            { label: "Daily usage summary", enabled: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-sm text-dark-300">{item.label}</span>
              <div
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                  item.enabled ? "bg-mimo-600" : "bg-dark-700"
                }`}
              >
                <div
                  className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                    item.enabled ? "right-0.5" : "left-0.5"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
