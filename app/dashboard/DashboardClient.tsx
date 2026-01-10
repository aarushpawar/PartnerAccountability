"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import WidgetContainer from "./widgets/WidgetContainer";
import StatsCards from "./widgets/StatsCards";
import PartnerCard from "./widgets/PartnerCard";
import TaskWidget from "./widgets/TaskWidget";
import HabitWidget from "./widgets/HabitWidget";
import PointsChart from "./widgets/PointsChart";
import CompletionChart from "./widgets/CompletionChart";
import HabitHeatmap from "./widgets/HabitHeatmap";

interface DashboardClientProps {
  session: {
    id: number;
    username: string;
    email: string;
  };
  partnerships: Array<{
    id: number;
    partner: {
      id: number;
      username: string;
    };
    myPoints: number;
    tasksCompleted: number;
    tasksAssigned: number;
    status: string;
  }>;
  tasks: Array<{
    id: number;
    title: string;
    points: number;
    created_by: number;
    assigned_to: number;
    completed: boolean;
    partnership_id: number;
  }>;
  habits: Array<{
    id: number;
    title: string;
    points_penalty: number;
    user_id: number;
  }>;
  stats: {
    totalPartnerships: number;
    totalPoints: number;
    tasksCompleted: number;
    habitsTracked: number;
  };
  pointsChartData: Array<{ date: string; [key: string]: number | string }>;
  violationsData: Array<{ date: string; count: number }>;
  completedTasksCount: number;
  pendingTasksCount: number;
  unreadCount: number;
}

export default function DashboardClient({
  session,
  partnerships,
  tasks: initialTasks,
  habits,
  stats,
  pointsChartData,
  violationsData,
  completedTasksCount,
  pendingTasksCount,
  unreadCount,
}: DashboardClientProps) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);

  const handleTaskComplete = async (taskId: number) => {
    const response = await fetch(`/api/tasks/${taskId}/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    if (response.ok) {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      router.refresh();
    } else {
      const data = await response.json();
      alert(data.error || "Failed to complete task");
    }
  };

  const handleMarkViolation = async (habitId: number) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return;

    // Find a partnership to associate with this violation
    const partnership = partnerships[0];
    if (!partnership) {
      alert("No partnerships found");
      return;
    }

    const response = await fetch(`/api/habits/${habitId}/violate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partnershipId: partnership.id,
        notes: "",
      }),
    });

    if (response.ok) {
      router.refresh();
    } else {
      const data = await response.json();
      alert(data.error || "Failed to mark violation");
    }
  };

  const activeParnerships = partnerships.filter((p) => p.status === "accepted");

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation */}
      <nav className="glass border-b border-neutral-800/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-primary-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-lg font-semibold text-neutral-200">
                Accountability
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/notifications"
                className="p-2 text-neutral-400 hover:text-neutral-200 transition-colors relative"
                title="Notifications"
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
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>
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
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-neutral-100 mb-1">
            Welcome back, {session.username}
          </h2>
          <p className="text-neutral-500 text-sm">
            {activeParnerships.length}{" "}
            {activeParnerships.length === 1 ? "partnership" : "partnerships"} •{" "}
            {stats.totalPoints} total points
          </p>
        </div>

        {/* Quick Nav */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <Link
            href="/partners"
            className="p-3 rounded-lg bg-neutral-900/50 border border-neutral-800/50 hover:border-neutral-700/50 transition-colors flex items-center gap-2"
          >
            <svg
              className="w-4 h-4 text-primary-400"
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
            <span className="text-sm font-medium text-neutral-200">
              Partners
            </span>
          </Link>
          <Link
            href="/tasks"
            className="p-3 rounded-lg bg-neutral-900/50 border border-neutral-800/50 hover:border-neutral-700/50 transition-colors flex items-center gap-2"
          >
            <svg
              className="w-4 h-4 text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <span className="text-sm font-medium text-neutral-200">Tasks</span>
          </Link>
          <Link
            href="/habits"
            className="p-3 rounded-lg bg-neutral-900/50 border border-neutral-800/50 hover:border-neutral-700/50 transition-colors flex items-center gap-2"
          >
            <svg
              className="w-4 h-4 text-accent-400"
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
            <span className="text-sm font-medium text-neutral-200">Habits</span>
          </Link>
          <Link
            href="/rewards"
            className="p-3 rounded-lg bg-neutral-900/50 border border-neutral-800/50 hover:border-neutral-700/50 transition-colors flex items-center gap-2"
          >
            <svg
              className="w-4 h-4 text-amber-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
              />
            </svg>
            <span className="text-sm font-medium text-neutral-200">
              Rewards
            </span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="mb-8">
          <StatsCards stats={stats} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Partners & Tasks */}
          <div className="lg:col-span-2 space-y-6">
            {/* Partners */}
            <WidgetContainer title="Your Partners">
              {activeParnerships.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <svg
                    className="w-12 h-12 text-neutral-700 mb-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                    />
                  </svg>
                  <p className="text-sm text-neutral-500 mb-4">
                    No partnerships yet
                  </p>
                  <Link href="/partners" className="btn btn-primary btn-sm">
                    Add Partner
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeParnerships.map((partnership) => (
                    <PartnerCard
                      key={partnership.id}
                      partnership={partnership}
                    />
                  ))}
                </div>
              )}
            </WidgetContainer>

            {/* Tasks */}
            <WidgetContainer title="Pending Tasks">
              <TaskWidget
                tasks={tasks}
                currentUserId={session.id}
                onComplete={handleTaskComplete}
              />
            </WidgetContainer>

            {/* Points Over Time */}
            {pointsChartData.length > 0 && (
              <WidgetContainer title="Points Over Time">
                <PointsChart
                  data={pointsChartData}
                  partnerships={activeParnerships.map((p) => ({
                    id: p.id,
                    partnerName: p.partner.username,
                  }))}
                />
              </WidgetContainer>
            )}
          </div>

          {/* Right Column - Habits & Charts */}
          <div className="space-y-6">
            {/* Habits */}
            <WidgetContainer title="Your Habits">
              <HabitWidget
                habits={habits}
                onMarkViolation={handleMarkViolation}
              />
            </WidgetContainer>

            {/* Completion Chart */}
            <WidgetContainer title="Task Completion">
              <CompletionChart
                completed={completedTasksCount}
                pending={pendingTasksCount}
              />
            </WidgetContainer>

            {/* Habit Heatmap */}
            {violationsData.length > 0 && (
              <WidgetContainer title="Habit Violations">
                <HabitHeatmap violations={violationsData} />
              </WidgetContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
