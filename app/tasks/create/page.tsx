import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPartnerships, getUserById } from "@/lib/db";
import Link from "next/link";
import CreateTaskForm from "./CreateTaskForm";

export default async function CreateTaskPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const partnerships = getPartnerships(session.id);

  if (partnerships.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">No Partners Yet</h2>
          <p className="text-gray-600 mb-6">
            You need to add a partner before you can create tasks.
          </p>
          <Link
            href="/partners"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 inline-block"
          >
            Add a Partner
          </Link>
        </div>
      </div>
    );
  }

  const partners = partnerships.map((p) => {
    const partnerId = p.user_id_1 === session.id ? p.user_id_2 : p.user_id_1;
    return { partnerId, partnershipId: p.id, user: getUserById(partnerId)! };
  });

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

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link
            href="/tasks"
            className="text-purple-600 hover:text-purple-700 mb-4 inline-block"
          >
            ← Back to Tasks
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Create Task</h1>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <CreateTaskForm partners={partners} currentUserId={session.id} />
        </div>
      </div>
    </div>
  );
}
