import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPartnerships, getUsers } from "@/lib/db";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const partnerships = getPartnerships(session.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-purple-600">
              Partner Accountability
            </h1>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Points</p>
                <p className="text-2xl font-bold text-purple-600">
                  {session.points}
                </p>
              </div>
              <form action="/api/auth/logout" method="POST">
                <button
                  type="submit"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-2">
            Welcome back, {session.username}!
          </h2>
          <p className="text-gray-600">
            Current Points: <span className="font-bold">{session.points}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/partners"
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Partners</h3>
              <span className="text-3xl">👥</span>
            </div>
            <p className="text-gray-600">
              {partnerships.length}{" "}
              {partnerships.length === 1 ? "partner" : "partners"}
            </p>
          </Link>

          <Link
            href="/tasks"
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Tasks</h3>
              <span className="text-3xl">✓</span>
            </div>
            <p className="text-gray-600">Manage your tasks</p>
          </Link>

          <Link
            href="/habits"
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Habits</h3>
              <span className="text-3xl">🎯</span>
            </div>
            <p className="text-gray-600">Track habits to avoid</p>
          </Link>

          <Link
            href="/rewards"
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Rewards</h3>
              <span className="text-3xl">🎁</span>
            </div>
            <p className="text-gray-600">Redeem your points</p>
          </Link>
        </div>

        {partnerships.length === 0 && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Get Started!
            </h3>
            <p className="text-blue-700 mb-4">
              You haven't added any partners yet. Add a partner to start your
              accountability journey!
            </p>
            <Link
              href="/partners"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Add Your First Partner
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
