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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/partners"
          className="text-purple-600 hover:text-purple-700 mb-4 inline-block"
        >
          ← Back to Partners
        </Link>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Partnership with {partner.username}
          </h1>
          <p className="text-gray-600">
            {partner.username}'s Points: {partner.points}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Tasks I Assigned ({tasksIAssigned.length})
            </h2>
            <div className="space-y-3">
              {tasksIAssigned.length > 0 ? (
                tasksIAssigned.map((task) => (
                  <div key={task.id} className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-gray-900">{task.title}</h3>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-gray-600">
                        {task.points} points
                      </span>
                      <span
                        className={`text-sm ${
                          task.status === "completed"
                            ? "text-green-600 font-semibold"
                            : "text-gray-500"
                        }`}
                      >
                        {task.status === "completed" ? "✓ Complete" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">
                  You haven't assigned any tasks yet
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Tasks They Assigned ({tasksTheyAssigned.length})
            </h2>
            <div className="space-y-3">
              {tasksTheyAssigned.length > 0 ? (
                tasksTheyAssigned.map((task) => (
                  <div key={task.id} className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-gray-900">{task.title}</h3>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-gray-600">
                        {task.points} points
                      </span>
                      <span
                        className={`text-sm ${
                          task.status === "completed"
                            ? "text-green-600 font-semibold"
                            : "text-gray-500"
                        }`}
                      >
                        {task.status === "completed" ? "✓ Complete" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">
                  They haven't assigned any tasks yet
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            href="/tasks/create"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold"
          >
            Assign New Task
          </Link>
          <Link
            href="/tasks"
            className="bg-white border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 font-semibold"
          >
            View All Tasks
          </Link>
        </div>
      </div>
    </div>
  );
}
