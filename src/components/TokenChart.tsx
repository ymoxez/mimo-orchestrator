"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { tokenUsage, modelDistribution } from "@/data/mock";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="glass rounded-lg p-3 shadow-xl">
      <p className="text-xs text-dark-400 mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-xs text-white">
          {p.name}: <span className="text-mimo-400">{(p.value / 1_000_000).toFixed(1)}M</span>
        </p>
      ))}
    </div>
  );
};

export default function TokenChart() {
  const dailyByModel = [
    { model: "V2.5-Pro", tokens: 28_400_000 },
    { model: "V2.5-Flash", tokens: 12_600_000 },
    { model: "V2.5-Lite", tokens: 4_200_000 },
    { model: "V2.5-Edge", tokens: 1_900_000 },
  ];

  return (
    <div className="space-y-6">
      {/* Area Chart - Token Usage Over Time */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Token Usage — Last 20 Days</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={tokenUsage}>
            <defs>
              <linearGradient id="colorInput" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4c6ef5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4c6ef5" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#748ffc" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#748ffc" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#212529" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#868e96" }} />
            <YAxis
              tick={{ fontSize: 11, fill: "#868e96" }}
              tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="input"
              name="Input"
              stroke="#4c6ef5"
              fill="url(#colorInput)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="output"
              name="Output"
              stroke="#748ffc"
              fill="url(#colorOutput)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart - Model Distribution */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Model Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={modelDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {modelDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) =>
                  active && payload?.[0] ? (
                    <div className="glass rounded-lg p-2">
                      <p className="text-xs text-white">
                        {payload[0].name}: {payload[0].value}%
                      </p>
                    </div>
                  ) : null
                }
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {modelDistribution.map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: m.color }} />
                <span className="text-[11px] text-dark-400">{m.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart - Daily by Model */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Daily Usage by Model</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyByModel}>
              <CartesianGrid strokeDasharray="3 3" stroke="#212529" />
              <XAxis dataKey="model" tick={{ fontSize: 11, fill: "#868e96" }} />
              <YAxis
                tick={{ fontSize: 11, fill: "#868e96" }}
                tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tokens" name="Tokens" fill="#4c6ef5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
