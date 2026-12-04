"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Reward {
  id: number;
  title: string;
  description?: string | null;
  points_cost: number;
  user_id: number;
}

interface RewardsClientProps {
  session: {
    id: number;
    username: string;
    email: string;
  };
  myRewards: Reward[];
  partnerRewards: Array<{
    reward: Reward;
    ownerName: string;
    ownerId: number;
    partnershipId: number;
    myPoints: number;
  }>;
}

export default function RewardsClient({
  session,
  myRewards,
  partnerRewards,
}: RewardsClientProps) {
  const router = useRouter();
  const [redeeming, setRedeeming] = useState<number | null>(null);

  const handleRedeem = async (
    rewardId: number,
    partnershipId: number,
    pointsCost: number,
    myPoints: number
  ) => {
    if (myPoints < pointsCost) {
      alert(
        `Not enough points! You have ${myPoints} points but need ${pointsCost}.`
      );
      return;
    }

    const confirmed = confirm(
      `Redeem this reward for ${pointsCost} points from this partnership?`
    );
    if (!confirmed) return;

    setRedeeming(rewardId);

    try {
      const response = await fetch(`/api/rewards/purchase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rewardId,
          partnershipId,
        }),
      });

      if (response.ok) {
        router.refresh();
        alert("Reward redeemed successfully!");
      } else {
        const data = await response.json();
        alert(data.error || "Failed to redeem reward");
      }
    } catch (error) {
      console.error("Error redeeming reward:", error);
      alert("An error occurred");
    } finally {
      setRedeeming(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation */}
      <nav className="glass border-b border-neutral-800/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </Link>
              <h1 className="text-lg font-semibold text-neutral-200">
                Rewards
              </h1>
            </div>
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
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-neutral-100">Rewards</h2>
            <p className="text-neutral-500 text-sm mt-1">
              Create your own rewards and redeem your partners' rewards
            </p>
          </div>
          <Link href="/rewards/create" className="btn btn-primary">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Reward
          </Link>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* My Rewards */}
          <div>
            <div className="glass rounded-lg overflow-hidden mb-4">
              <div className="p-4 border-b border-neutral-800/50">
                <h3 className="font-semibold text-neutral-100">
                  My Rewards ({myRewards.length})
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Rewards you've created - your partners can redeem these
                </p>
              </div>
              <div className="p-4">
                {myRewards.length === 0 ? (
                  <div className="text-center py-8">
                    <svg
                      className="w-12 h-12 text-neutral-700 mx-auto mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                      />
                    </svg>
                    <p className="text-sm text-neutral-500 mb-4">
                      No rewards created yet
                    </p>
                    <Link
                      href="/rewards/create"
                      className="btn btn-primary btn-sm"
                    >
                      Create Your First Reward
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myRewards.map((reward) => (
                      <div
                        key={reward.id}
                        className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-800/30"
                      >
                        <h4 className="font-medium text-neutral-100">
                          {reward.title}
                        </h4>
                        {reward.description && (
                          <p className="text-sm text-neutral-500 mt-1">
                            {reward.description}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            {reward.points_cost} points
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Partner Rewards (Available to Redeem) */}
          <div>
            <div className="glass rounded-lg overflow-hidden mb-4">
              <div className="p-4 border-b border-neutral-800/50">
                <h3 className="font-semibold text-neutral-100">
                  Available to Redeem ({partnerRewards.length})
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Redeem your partners' rewards using partnership points
                </p>
              </div>
              <div className="p-4">
                {partnerRewards.length === 0 ? (
                  <div className="text-center py-8">
                    <svg
                      className="w-12 h-12 text-neutral-700 mx-auto mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                    <p className="text-sm text-neutral-500">
                      Your partners haven't created any rewards yet
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {partnerRewards.map(
                      ({
                        reward,
                        ownerName,
                        ownerId,
                        partnershipId,
                        myPoints,
                      }) => {
                        const canAfford = myPoints >= reward.points_cost;

                        return (
                          <div
                            key={reward.id}
                            className="p-4 rounded-lg bg-neutral-900/30 border border-neutral-800/30"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-medium text-neutral-100">
                                    {reward.title}
                                  </h4>
                                  <span className="text-xs text-neutral-600">
                                    by {ownerName}
                                  </span>
                                </div>
                                {reward.description && (
                                  <p className="text-sm text-neutral-500 mt-1">
                                    {reward.description}
                                  </p>
                                )}
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-xs px-2 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                    {reward.points_cost} points
                                  </span>
                                  <span
                                    className={`text-xs ${
                                      canAfford
                                        ? "text-secondary-400"
                                        : "text-red-400"
                                    }`}
                                  >
                                    You have {myPoints} points
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={() =>
                                  handleRedeem(
                                    reward.id,
                                    partnershipId,
                                    reward.points_cost,
                                    myPoints
                                  )
                                }
                                disabled={
                                  !canAfford || redeeming === reward.id
                                }
                                className="p-2 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title={
                                  canAfford
                                    ? "Redeem reward"
                                    : "Not enough points"
                                }
                              >
                                {redeeming === reward.id ? (
                                  <svg
                                    className="w-4 h-4 animate-spin"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <circle
                                      className="opacity-25"
                                      cx="12"
                                      cy="12"
                                      r="10"
                                      stroke="currentColor"
                                      strokeWidth="4"
                                    ></circle>
                                    <path
                                      className="opacity-75"
                                      fill="currentColor"
                                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                  </svg>
                                ) : (
                                  <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                                    />
                                  </svg>
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
