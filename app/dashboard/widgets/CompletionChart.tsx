"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface CompletionChartProps {
  completed: number;
  pending: number;
}

export default function CompletionChart({
  completed,
  pending,
}: CompletionChartProps) {
  const total = completed + pending;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const data = [
    {
      name: "Tasks",
      completed,
      pending,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral-500">Completion Rate</p>
          <p className="text-3xl font-bold text-neutral-100">{completionRate}%</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-neutral-500">Tasks</p>
          <p className="text-lg font-semibold text-neutral-100">
            {completed} / {total}
          </p>
        </div>
      </div>

      <div className="w-full bg-neutral-800 rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all duration-500"
          style={{ width: `${completionRate}%` }}
        />
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
          <XAxis type="number" stroke="#737373" tick={{ fill: "#737373", fontSize: 12 }} />
          <YAxis type="category" dataKey="name" stroke="#737373" tick={{ fill: "#737373", fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#171717",
              border: "1px solid #262626",
              borderRadius: "0.5rem",
            }}
            labelStyle={{ color: "#d4d4d4" }}
            itemStyle={{ color: "#d4d4d4" }}
          />
          <Legend
            wrapperStyle={{ paddingTop: "1rem" }}
            formatter={(value) => (
              <span style={{ color: "#d4d4d4", fontSize: "12px" }}>{value}</span>
            )}
          />
          <Bar dataKey="completed" fill="#0ea5e9" name="Completed" radius={[0, 4, 4, 0]} />
          <Bar dataKey="pending" fill="#525252" name="Pending" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
