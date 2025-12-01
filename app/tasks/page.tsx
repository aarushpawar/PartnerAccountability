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
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold text-purple-600">
              Partner Accountability
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">{session.username}</span>
              <span className="text-purple-600 font-bold">{session.points} pts</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <Link
              href="/dashboard"
              className="text-purple-600 hover:text-purple-700 mb-4 inline-block"
            >
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          </div>
          <Link
            href="/tasks/create"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold"
          >
            + Create Task
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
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
                <div className="bg-white p-6 rounded-lg shadow text-gray-600 text-center">
                  No tasks assigned to you yet
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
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
                <div className="bg-white p-6 rounded-lg shadow text-gray-600 text-center">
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
