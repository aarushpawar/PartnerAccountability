"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Reward {
  id: number;
  title: string;
  description: string;
  points_cost: number;
  is_available: boolean;
}

export default function RewardCard({
  reward,
  userPoints,
}: {
  reward: Reward;
  userPoints: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canAfford = userPoints >= reward.points_cost;

  const handlePurchase = async () => {
    if (!canAfford) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/rewards/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rewardId: reward.id }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Failed to purchase reward");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch (err) {
      setError("An error occurred");
      setLoading(false);
    }
  };

  return (
    <div className="card p-6">
      {error && (
        <div className="alert alert-error mb-4">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-semibold text-neutral-100">{reward.title}</h3>
        <span className="badge badge-primary">{reward.points_cost} pts</span>
      </div>

      {reward.description && (
        <p className="text-neutral-400 text-sm mb-4">{reward.description}</p>
      )}

      <button
        onClick={handlePurchase}
        disabled={!canAfford || loading}
        className={`btn w-full ${
          canAfford ? "btn-secondary" : "btn-outline opacity-50 cursor-not-allowed"
        }`}
      >
        {loading ? "Purchasing..." : canAfford ? "Redeem" : "Not enough points"}
      </button>
    </div>
  );
}
