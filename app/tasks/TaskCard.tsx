"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Task {
  id: number;
  title: string;
  description?: string;
  points: number;
  deadline?: string;
  status: string;
  completed_at?: string;
}

export default function TaskCard({
  task,
  creatorName,
  isMyTask,
}: {
  task: Task;
  creatorName: string;
  isMyTask: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/tasks/${task.id}/complete`, {
        method: "POST",
      });

      if (response.ok) {
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isCompleted = task.status === "completed";
  const deadlineDate = task.deadline ? new Date(task.deadline) : null;
  const isOverdue = deadlineDate && deadlineDate < new Date() && !isCompleted;

  return (
    <div
      className={`bg-white p-6 rounded-lg shadow ${
        isCompleted ? "opacity-75" : ""
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
          {task.points} pts
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 mb-3">{task.description}</p>
      )}

      <div className="text-sm text-gray-500 mb-3">
        {isMyTask ? `Assigned by: ${creatorName}` : `Assigned to: ${creatorName}`}
      </div>

      {task.deadline && (
        <div
          className={`text-sm mb-3 ${
            isOverdue ? "text-red-600 font-semibold" : "text-gray-500"
          }`}
        >
          Deadline: {new Date(task.deadline).toLocaleDateString()}
          {isOverdue && " (Overdue!)"}
        </div>
      )}

      {isCompleted ? (
        <div className="flex items-center gap-2 text-green-600">
          <span>✓</span>
          <span className="font-semibold">Completed</span>
          {task.completed_at && (
            <span className="text-sm text-gray-500">
              on {new Date(task.completed_at).toLocaleDateString()}
            </span>
          )}
        </div>
      ) : isMyTask ? (
        <button
          onClick={handleComplete}
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Completing..." : "Mark Complete"}
        </button>
      ) : (
        <div className="text-sm text-gray-500 italic">Waiting for completion</div>
      )}
    </div>
  );
}
