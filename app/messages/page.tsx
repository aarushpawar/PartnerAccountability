import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Link from "next/link";

export default async function MessagesPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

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
              <form action="/api/auth/logout" method="POST">
                <button
                  type="submit"
                  className="text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
                >
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/dashboard"
          className="text-purple-600 hover:text-purple-700 mb-4 inline-block"
        >
          ← Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Messages</h1>

        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
          <span className="text-6xl mb-4 inline-block">💬</span>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Coming Soon!
          </h2>
          <p className="text-gray-600 mb-4">
            The messaging feature is under development. Soon you'll be able to:
          </p>
          <ul className="text-left max-w-md mx-auto space-y-2 text-gray-700">
            <li>• Chat with your partners</li>
            <li>• Discuss tasks and progress</li>
            <li>• Send encouragement</li>
            <li>• Get real-time notifications</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
