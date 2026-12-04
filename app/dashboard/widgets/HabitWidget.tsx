"use client";

import { useState } from "react";

interface Habit {
  id: number;
  title: string;
  points_penalty: number;
  user_id: number;
}

interface HabitWidgetProps {
  habits: Habit[];
  onMarkViolation: (habitId: number) => Promise<void>;
}

export default function HabitWidget({
  habits,
  onMarkViolation,
}: HabitWidgetProps) {
  const [marking, setMarking] = useState<number | null>(null);

  const handleMarkViolation = async (habitId: number) => {
    setMarking(habitId);
    try {
      await onMarkViolation(habitId);
    } catch (error) {
      console.error("Failed to mark violation:", error);
    } finally {
      setMarking(null);
    }
  };

  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <svg className="w-12 h-12 text-neutral-700 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
        <p className="text-sm text-neutral-500">No habits to track</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {habits.map((habit) => (
        <div
          key={habit.id}
          className="flex items-center justify-between p-3 rounded-lg bg-neutral-900/30 border border-neutral-800/30 hover:border-neutral-700/50 transition-colors"
        >
          <div className="flex-1">
            <h4 className="text-sm font-medium text-neutral-100">{habit.title}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-neutral-500">
                -{habit.points_penalty} {habit.points_penalty === 1 ? "point" : "points"} penalty
              </span>
            </div>
          </div>

          <button
            onClick={() => handleMarkViolation(habit.id)}
            disabled={marking === habit.id}
            className="ml-3 p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="View habits and partner violations"
          >
            {marking === habit.id ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            )}
          </button>
        </div>
      ))}
    </div>
  );
}
