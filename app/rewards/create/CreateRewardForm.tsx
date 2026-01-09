"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateRewardForm({
  currentUserId,
}: {
  currentUserId: number;
}) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pointsCost, setPointsCost] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/rewards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          points_cost: pointsCost,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Failed to create reward");
        setLoading(false);
        return;
      }

      router.push("/rewards");
      router.refresh();
    } catch (err) {
      setError("An error occurred");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="alert alert-error">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div>
        <label>Reward Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="e.g., Pizza night, Movie ticket, Day off"
        />
      </div>

      <div>
        <label>Description (optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="Add more details about this reward..."
        />
      </div>

      <div>
        <label>Point Cost</label>
        <input
          type="number"
          value={pointsCost}
          onChange={(e) => setPointsCost(Number(e.target.value))}
          min={1}
          required
        />
        <p className="text-xs text-neutral-500 mt-2">
          How many points required to redeem this reward
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full"
      >
        {loading ? "Creating..." : "Create Reward"}
      </button>
    </form>
  );
}
