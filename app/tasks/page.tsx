import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getTasks, getUserById } from "@/lib/db";
import Link from "next/link";
import TaskCard from "./TaskCard";

export default async function TasksPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const tasks = getTasks(session.id);
  const myTasks = tasks.filter((t) => t.assigned_to === session.id);
  const assignedByMe = tasks.filter((t) => t.created_by === session.id);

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
            <h1 className="text-3xl font-bold text-neutral-100">Tasks</h1>
          </div>
          <Link
            href="/tasks/create"
            className="btn btn-primary shadow-lg shadow-primary-500/20 inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create Task
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              My Tasks ({myTasks.length})
            </h2>
            <div className="space-y-4">
              {myTasks.length > 0 ? (
                myTasks.map((task) => {
                  const creator = getUserById(task.created_by);
                  return (
                    <TaskCard
                      key={task.id}
                      task={task}
                      creatorName={creator?.username || "Unknown"}
                      isMyTask={true}
                    />
                  );
                })
              ) : (
                <div className="card p-6 text-neutral-400 text-center">
                  No tasks assigned to you yet
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              Tasks I Assigned ({assignedByMe.length})
            </h2>
            <div className="space-y-4">
              {assignedByMe.length > 0 ? (
                assignedByMe.map((task) => {
                  const assignee = getUserById(task.assigned_to);
                  return (
                    <TaskCard
                      key={task.id}
                      task={task}
                      creatorName={assignee?.username || "Unknown"}
                      isMyTask={false}
                    />
                  );
                })
              ) : (
                <div className="card p-6 text-neutral-400 text-center">
                  You haven't created any tasks yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
