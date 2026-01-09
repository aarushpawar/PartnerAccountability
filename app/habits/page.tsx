import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getHabits, getUserById } from "@/lib/db";
import Link from "next/link";
import HabitCard from "./HabitCard";

export default async function HabitsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const habits = getHabits(session.id);
  const myHabits = habits.filter((h) => h.assigned_to === session.id);
  const assignedByMe = habits.filter((h) => h.created_by === session.id);

  return (
    <div className="min-h-screen bg-neutral-950">
      <nav className="bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">
                Accountability
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-neutral-400">{session.username}</span>
              <span className="text-primary-400 font-bold">{session.points} pts</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <Link
              href="/dashboard"
              className="text-primary-400 hover:text-primary-300 mb-4 inline-flex items-center gap-2 transition-colors group"
            >
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-neutral-100">Habits to Avoid</h1>
          </div>
          <Link
            href="/habits/create"
            className="btn btn-primary shadow-lg shadow-primary-500/20 inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create Habit
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              My Habits ({myHabits.length})
            </h2>
            <div className="space-y-4">
              {myHabits.length > 0 ? (
                myHabits.map((habit) => {
                  const creator = getUserById(habit.created_by);
                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      creatorName={creator?.username || "Unknown"}
                      isMyHabit={true}
                      currentUserId={session.id}
                    />
                  );
                })
              ) : (
                <div className="card p-6 text-neutral-400 text-center">
                  No habits assigned to you yet
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              Habits I'm Monitoring ({assignedByMe.length})
            </h2>
            <div className="space-y-4">
              {assignedByMe.length > 0 ? (
                assignedByMe.map((habit) => {
                  const assignee = getUserById(habit.assigned_to);
                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      creatorName={assignee?.username || "Unknown"}
                      isMyHabit={false}
                      currentUserId={session.id}
                    />
                  );
                })
              ) : (
                <div className="card p-6 text-neutral-400 text-center">
                  You haven't created any habits yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
