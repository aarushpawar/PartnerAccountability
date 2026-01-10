"use client";

import { format, subDays, startOfWeek, addDays } from "date-fns";

interface HabitHeatmapProps {
  violations: Array<{
    date: string;
    count: number;
  }>;
}

export default function HabitHeatmap({ violations }: HabitHeatmapProps) {
  // Generate last 12 weeks of dates
  const today = new Date();
  const startDate = startOfWeek(subDays(today, 84)); // ~12 weeks

  // Create a map of violations by date
  const violationMap = new Map<string, number>();
  violations.forEach((v) => {
    violationMap.set(v.date, v.count);
  });

  // Generate grid data (12 weeks × 7 days)
  const weeks: Array<Array<{ date: Date; count: number }>> = [];
  let currentWeek: Array<{ date: Date; count: number }> = [];

  for (let i = 0; i < 84; i++) {
    const date = addDays(startDate, i);
    const dateStr = format(date, "yyyy-MM-dd");
    const count = violationMap.get(dateStr) || 0;

    currentWeek.push({ date, count });

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const getColor = (count: number) => {
    if (count === 0) return "bg-neutral-800";
    if (count === 1) return "bg-red-900/40";
    if (count === 2) return "bg-red-800/60";
    if (count === 3) return "bg-red-700/80";
    return "bg-red-600";
  };

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">Habit Violations (Last 12 weeks)</p>
        <div className="flex items-center gap-1 text-xs text-neutral-600">
          <span>Less</span>
          <div className="w-3 h-3 rounded-sm bg-neutral-800" />
          <div className="w-3 h-3 rounded-sm bg-red-900/40" />
          <div className="w-3 h-3 rounded-sm bg-red-800/60" />
          <div className="w-3 h-3 rounded-sm bg-red-700/80" />
          <div className="w-3 h-3 rounded-sm bg-red-600" />
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`w-3 h-3 rounded-sm ${getColor(day.count)} hover:ring-1 hover:ring-neutral-400 transition-all cursor-pointer`}
                  title={`${format(day.date, "MMM d, yyyy")}: ${day.count} violations`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between text-xs text-neutral-600">
        {dayLabels.map((label, index) => (
          <span key={index} className="w-3 text-center">
            {label[0]}
          </span>
        ))}
      </div>
    </div>
  );
}
