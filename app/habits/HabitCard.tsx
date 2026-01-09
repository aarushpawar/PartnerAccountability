"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Habit {
  id: number;
  title: string;
  description?: string;
  points_penalty: number;
  is_active: boolean;
}

export default function HabitCard({
  habit,
  creatorName,
  isMyHabit,
  currentUserId,
}: {
  habit: Habit;
  creatorName: string;
  isMyHabit: boolean;
  currentUserId: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showViolationForm, setShowViolationForm] = useState(false);
  const [notes, setNotes] = useState("");

  const handleMarkViolation = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/habits/${habit.id}/violate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });

      if (response.ok) {
        setShowViolationForm(false);
        setNotes("");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`card p-5 ${!habit.is_active ? "opacity-50" : ""}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-base font-semibold text-neutral-200">{habit.title}</h3>
        <span className="badge badge-accent text-xs">
          -{habit.points_penalty}
        </span>
      </div>

      {habit.description && (
        <p className="text-neutral-500 mb-3 text-sm">{habit.description}</p>
      )}

      <div className="text-xs text-neutral-600 mb-3">
        {isMyHabit ? `Monitored by ${creatorName}` : `For ${creatorName}`}
      </div>

      {!habit.is_active ? (
        <div className="text-xs text-neutral-600">Inactive</div>
      ) : !isMyHabit ? (
        showViolationForm ? (
          <div className="space-y-3">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes (optional)"
              rows={2}
              className="text-sm"
            />
            <div className="flex gap-2">
              <button
                onClick={handleMarkViolation}
                disabled={loading}
                className="btn btn-accent flex-1 text-sm"
              >
                {loading ? "Marking..." : "Confirm"}
              </button>
              <button
                onClick={() => setShowViolationForm(false)}
                className="btn btn-outline text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowViolationForm(true)}
            className="btn btn-accent w-full text-sm"
          >
            Mark Violation
          </button>
        )
      ) : (
        <div className="text-xs text-neutral-600">Avoid this habit</div>
      )}
    </div>
  );
}
