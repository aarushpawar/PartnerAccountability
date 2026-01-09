import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getRewards, getRewardPurchases } from "@/lib/db";
import Link from "next/link";
import RewardCard from "./RewardCard";

export default async function RewardsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const rewards = getRewards(session.id);
  const purchases = getRewardPurchases(session.id);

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
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-primary-400 hover:text-primary-300 mb-4 inline-flex items-center gap-2 transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-neutral-100">My Rewards</h1>
            <Link
              href="/rewards/create"
              className="btn btn-primary"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Reward
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              Available Rewards ({rewards.length})
            </h2>
            {rewards.length > 0 ? (
              <div className="space-y-4">
                {rewards.map((reward: any) => (
                  <RewardCard key={reward.id} reward={reward} userPoints={session.points} />
                ))}
              </div>
            ) : (
              <div className="card p-6 text-center">
                <div className="w-16 h-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                </div>
                <p className="text-neutral-400 mb-4">
                  No rewards yet. Create rewards to redeem with your points.
                </p>
                <Link
                  href="/rewards/create"
                  className="btn btn-primary inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Create First Reward
                </Link>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-neutral-100">
              Purchase History ({purchases.length})
            </h2>
            {purchases.length > 0 ? (
              <div className="space-y-3">
                {purchases.map((purchase: any) => (
                  <div key={purchase.id} className="card p-4">
                    <h3 className="font-semibold text-neutral-100">{purchase.title}</h3>
                    <p className="text-sm text-neutral-400 mt-1">{purchase.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="badge badge-accent">{purchase.points_spent} pts</span>
                      <span className="text-xs text-neutral-500">
                        {new Date(purchase.purchased_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card p-6 text-center">
                <p className="text-neutral-400">
                  No purchases yet. Redeem rewards to see them here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
