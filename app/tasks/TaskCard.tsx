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
  requires_photo?: boolean;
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
    const photoProof = task.requires_photo ? window.prompt('Photo proof URL (https://...)') : undefined;
    if (task.requires_photo && !photoProof) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/tasks/${task.id}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoProof }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.error || "Failed to complete task");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const isCompleted = task.status === "completed";
  const deadlineDate = task.deadline ? new Date(task.deadline) : null;
  const isOverdue = deadlineDate && deadlineDate < new Date() && !isCompleted;

  return (
    <div
      className={`card p-5 ${
        isCompleted ? "opacity-50" : ""
      } transition-all`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-base font-semibold text-neutral-200">{task.title}</h3>
        <span className="badge badge-primary text-xs">
          +{task.points}
        </span>
      </div>

      {task.description && (
        <p className="text-neutral-500 mb-3 text-sm">{task.description}</p>
      )}

      <div className="text-xs text-neutral-600 mb-3">
        {isMyTask ? `From ${creatorName}` : `For ${creatorName}`}
      </div>

      {task.deadline && (
        <div
          className={`text-xs mb-3 ${
            isOverdue ? "text-accent-400 font-medium" : "text-neutral-600"
          }`}
        >
          {isOverdue && "⚠ "}
          {new Date(task.deadline).toLocaleDateString()}
          {isOverdue && " - overdue"}
        </div>
      )}

      {isCompleted ? (
        <div className="flex items-center gap-2 text-secondary-400 text-sm">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="font-medium">Completed</span>
          {task.completed_at && (
            <span className="text-neutral-600 text-xs">
              {new Date(task.completed_at).toLocaleDateString()}
            </span>
          )}
        </div>
      ) : isMyTask ? (
        <button
          onClick={handleComplete}
          disabled={loading}
          className="btn btn-secondary w-full text-sm"
        >
          {loading ? "Completing..." : "Mark Complete"}
        </button>
      ) : (
        <div className="text-xs text-neutral-600">Waiting for {creatorName}</div>
      )}
    </div>
  );
}
