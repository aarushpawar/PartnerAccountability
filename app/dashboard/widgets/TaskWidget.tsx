"use client";

import { useState } from "react";

interface Task {
  id: number;
  title: string;
  points: number;
  created_by: number;
  assigned_to: number;
  completed: boolean;
  partnership_id: number;
}

interface TaskWidgetProps {
  tasks: Task[];
  currentUserId: number;
  onComplete: (taskId: number) => Promise<void>;
}

export default function TaskWidget({
  tasks,
  currentUserId,
  onComplete,
}: TaskWidgetProps) {
  const [completing, setCompleting] = useState<number | null>(null);

  const handleComplete = async (taskId: number) => {
    setCompleting(taskId);
    try {
      await onComplete(taskId);
    } catch (error) {
      console.error("Failed to complete task:", error);
    } finally {
      setCompleting(null);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <svg className="w-12 h-12 text-neutral-700 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <p className="text-sm text-neutral-500">No pending tasks</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => {
        const isMyTask = task.assigned_to === currentUserId;
        const isCompleted = task.completed;

        return (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 rounded-lg bg-neutral-900/30 border border-neutral-800/30 hover:border-neutral-700/50 transition-colors"
          >
            <div className="flex-1">
              <h4 className="text-sm font-medium text-neutral-100">{task.title}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-neutral-500">
                  {task.points} {task.points === 1 ? "point" : "points"}
                </span>
                {isMyTask && !isCompleted && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                    Assigned to you
                  </span>
                )}
              </div>
            </div>

            {isMyTask && !isCompleted && (
              <button
                onClick={() => handleComplete(task.id)}
                disabled={completing === task.id}
                className="ml-3 p-2 rounded-lg bg-secondary-500/10 text-secondary-400 hover:bg-secondary-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Mark as complete"
              >
                {completing === task.id ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            )}

            {isCompleted && (
              <div className="ml-3 p-2 rounded-lg bg-neutral-800/50 text-neutral-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
