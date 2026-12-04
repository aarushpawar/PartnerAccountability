"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format, parseISO } from "date-fns";

interface PointsChartProps {
  data: Array<{
    date: string;
    [key: string]: number | string;
  }>;
  partnerships: Array<{
    id: number;
    partnerName: string;
  }>;
}

const COLORS = [
  "#0ea5e9", // sky-500
  "#10b981", // emerald-500
  "#f59e0b", // amber-500
  "#ef4444", // red-500
  "#8b5cf6", // violet-500
  "#ec4899", // pink-500
];

export default function PointsChart({ data, partnerships }: PointsChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-neutral-500">
        <p className="text-sm">No points data available yet</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
        <XAxis
          dataKey="date"
          stroke="#737373"
          tick={{ fill: "#737373", fontSize: 12 }}
          tickFormatter={(value) => format(parseISO(value), "MMM d")}
        />
        <YAxis stroke="#737373" tick={{ fill: "#737373", fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#171717",
            border: "1px solid #262626",
            borderRadius: "0.5rem",
          }}
          labelStyle={{ color: "#d4d4d4" }}
          itemStyle={{ color: "#d4d4d4" }}
          labelFormatter={(value) => format(parseISO(String(value)), "MMM d, yyyy")}
        />
        <Legend
          wrapperStyle={{ paddingTop: "1rem" }}
          iconType="line"
          formatter={(value) => (
            <span style={{ color: "#d4d4d4", fontSize: "12px" }}>{value}</span>
          )}
        />
        {partnerships.map((partnership, index) => (
          <Line
            key={partnership.id}
            type="monotone"
            dataKey={`partnership_${partnership.id}`}
            name={partnership.partnerName}
            stroke={COLORS[index % COLORS.length]}
            strokeWidth={2}
            dot={{ fill: COLORS[index % COLORS.length], r: 3 }}
            activeDot={{ r: 5 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
