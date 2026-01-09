import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUserById, getTasks, getPartnershipBetweenUsers } from "@/lib/db";
import Link from "next/link";

export default async function PartnerDetailPage({
  params,
}: {
  params: Promise<{ partnerId: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login");
  }

  const { partnerId } = await params;
  const partnerIdNum = parseInt(partnerId);
  const partner = getUserById(partnerIdNum);

  if (!partner) {
    redirect("/partners");
  }

  const partnership = getPartnershipBetweenUsers(session.id, partnerIdNum);
  if (!partnership) {
    redirect("/partners");
  }

  const allTasks = getTasks(session.id);
  const sharedTasks = allTasks.filter(
    (t) =>
      (t.created_by === session.id && t.assigned_to === partnerIdNum) ||
      (t.created_by === partnerIdNum && t.assigned_to === session.id)
  );

  const tasksIAssigned = sharedTasks.filter((t) => t.created_by === session.id);
  const tasksTheyAssigned = sharedTasks.filter((t) => t.created_by === partnerIdNum);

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/partners"
          className="text-primary-400 hover:text-primary-300 mb-4 inline-flex items-center gap-2 transition-colors group"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Partners
        </Link>

        <div className="card p-6 mb-8">
          <h1 className="text-3xl font-bold text-neutral-100 mb-2">
            Partnership with {partner.username}
          </h1>
          <p className="text-neutral-400">
            {partner.username}'s Points: <span className="font-bold text-primary-400">{partner.points}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              Tasks I Assigned ({tasksIAssigned.length})
            </h2>
            <div className="space-y-3">
              {tasksIAssigned.length > 0 ? (
                tasksIAssigned.map((task) => (
                  <div key={task.id} className="card p-4">
                    <h3 className="font-semibold text-neutral-100">{task.title}</h3>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-neutral-400">
                        {task.points} points
                      </span>
                      <span
                        className={`text-sm ${
                          task.status === "completed"
                            ? "text-secondary-400 font-semibold"
                            : "text-neutral-500"
                        }`}
                      >
                        {task.status === "completed" ? "✓ Complete" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-neutral-500 text-sm">
                  You haven't assigned any tasks yet
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              Tasks They Assigned ({tasksTheyAssigned.length})
            </h2>
            <div className="space-y-3">
              {tasksTheyAssigned.length > 0 ? (
                tasksTheyAssigned.map((task) => (
                  <div key={task.id} className="card p-4">
                    <h3 className="font-semibold text-neutral-100">{task.title}</h3>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-neutral-400">
                        {task.points} points
                      </span>
                      <span
                        className={`text-sm ${
                          task.status === "completed"
                            ? "text-secondary-400 font-semibold"
                            : "text-neutral-500"
                        }`}
                      >
                        {task.status === "completed" ? "✓ Complete" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-neutral-500 text-sm">
                  They haven't assigned any tasks yet
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            href="/tasks/create"
            className="btn btn-primary"
          >
            Assign New Task
          </Link>
          <Link
            href={`/messages/${partnership.id}`}
            className="btn btn-secondary"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Send Message
          </Link>
          <Link
            href="/tasks"
            className="btn btn-outline"
          >
            View All Tasks
          </Link>
        </div>
      </div>
    </div>
  );
}
