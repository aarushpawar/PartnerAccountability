import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Link from "next/link";

export default async function RewardsPage() {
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
              <span className="text-purple-600 font-bold">{session.points} pts</span>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Rewards</h1>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-8 text-center">
          <span className="text-6xl mb-4 inline-block">🎁</span>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Coming Soon!
          </h2>
          <p className="text-gray-600 mb-4">
            The rewards system is under development. Soon you'll be able to:
          </p>
          <ul className="text-left max-w-md mx-auto space-y-2 text-gray-700">
            <li>• Create custom rewards</li>
            <li>• Set point costs for each reward</li>
            <li>• Redeem points for rewards</li>
            <li>• View your redemption history</li>
          </ul>
          <p className="text-purple-600 font-semibold mt-6">
            Current Points: {session.points}
          </p>
        </div>
      </div>
    </div>
  );
}
