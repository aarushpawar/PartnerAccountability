"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Habit {
  id: number;
  title: string;
  description: string | null;
  points_penalty: number;
  user_id: number;
  is_active: boolean;
}

interface HabitsClientProps {
  session: {
    id: number;
    username: string;
    email: string;
  };
  myHabits: Habit[];
  partnerHabits: Array<{
    habit: Habit;
    ownerName: string;
    ownerId: number;
  }>;
}

export default function HabitsClient({
  session,
  myHabits,
  partnerHabits,
}: HabitsClientProps) {
  const router = useRouter();
  const [markingViolation, setMarkingViolation] = useState<number | null>(null);

  const handleMarkViolation = async (habitId: number, ownerId: number) => {
    // For now, we'll use the first partnership with this owner
    // In a more complete implementation, we'd ask which partnership to use
    setMarkingViolation(habitId);

    try {
      const response = await fetch(`/api/habits/${habitId}/violate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnershipId: 1, // TODO: Get actual partnership ID
          notes: "",
        }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.error || "Failed to mark violation");
      }
    } catch (error) {
      console.error("Error marking violation:", error);
      alert("An error occurred");
    } finally {
      setMarkingViolation(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation */}
      <nav className="glass border-b border-neutral-800/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </Link>
              <h1 className="text-lg font-semibold text-neutral-200">Habits</h1>
            </div>
            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="text-sm text-neutral-400 hover:text-neutral-200 font-medium transition-colors"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-neutral-100">
              Habits to Avoid
            </h2>
            <p className="text-neutral-500 text-sm mt-1">
              Create your own habits and monitor your partners' habits
            </p>
          </div>
          <Link href="/habits/create" className="btn btn-primary">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Habit
          </Link>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* My Habits */}
          <div>
            <div className="glass rounded-lg overflow-hidden mb-4">
              <div className="p-4 border-b border-neutral-800/50">
                <h3 className="font-semibold text-neutral-100">
                  My Habits ({myHabits.length})
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Habits you want to avoid - your partners can mark violations
                </p>
              </div>
              <div className="p-4">
                {myHabits.length === 0 ? (
                  <div className="text-center py-8">
                    <svg
                      className="w-12 h-12 text-neutral-700 mx-auto mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                    <p className="text-sm text-neutral-500 mb-4">
                      No habits created yet
                    </p>
                    <Link
                      href="/habits/create"
                      className="btn btn-primary btn-sm"
                    >
                      Create Your First Habit
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myHabits.map((habit) => (
                      <div
                        key={habit.id}
                        className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-800/30"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-neutral-100">
                              {habit.title}
                            </h4>
                            {habit.description && (
                              <p className="text-sm text-neutral-500 mt-1">
                                {habit.description}
                              </p>
                            )}
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-red-400">
                                -{habit.points_penalty} points penalty
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Partner Habits */}
          <div>
            <div className="glass rounded-lg overflow-hidden mb-4">
              <div className="p-4 border-b border-neutral-800/50">
                <h3 className="font-semibold text-neutral-100">
                  Partner Habits ({partnerHabits.length})
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Monitor your partners' habits and mark violations
                </p>
              </div>
              <div className="p-4">
                {partnerHabits.length === 0 ? (
                  <div className="text-center py-8">
                    <svg
                      className="w-12 h-12 text-neutral-700 mx-auto mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                    <p className="text-sm text-neutral-500">
                      Your partners haven't created any habits yet
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {partnerHabits.map(({ habit, ownerName, ownerId }) => (
                      <div
                        key={habit.id}
                        className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-800/30"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-neutral-100">
                                {habit.title}
                              </h4>
                              <span className="text-xs text-neutral-600">
                                by {ownerName}
                              </span>
                            </div>
                            {habit.description && (
                              <p className="text-sm text-neutral-500 mt-1">
                                {habit.description}
                              </p>
                            )}
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-red-400">
                                -{habit.points_penalty} points penalty
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              handleMarkViolation(habit.id, ownerId)
                            }
                            disabled={markingViolation === habit.id}
                            className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-50"
                            title="Mark violation"
                          >
                            {markingViolation === habit.id ? (
                              <svg
                                className="w-4 h-4 animate-spin"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                            ) : (
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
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
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
