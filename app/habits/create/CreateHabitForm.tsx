"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Partner {
  partnerId: number;
  partnershipId: number;
  user: {
    username: string;
  };
}

export default function CreateHabitForm({
  partners,
  currentUserId,
}: {
  partners: Partner[];
  currentUserId: number;
}) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pointsPenalty, setPointsPenalty] = useState(5);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartner) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          points_penalty: pointsPenalty,
          created_by: currentUserId,
          assigned_to: selectedPartner.partnerId,
          partnership_id: selectedPartner.partnershipId,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Failed to create habit");
        setLoading(false);
        return;
      }

      router.push("/habits");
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
        <label>Assign to</label>
        <select
          value={selectedPartner?.partnerId || ""}
          onChange={(e) => {
            const partner = partners.find(
              (p) => p.partnerId === Number(e.target.value)
            );
            setSelectedPartner(partner || null);
          }}
          required
        >
          <option value="">-- Select a partner --</option>
          {partners.map((partner) => (
            <option key={partner.partnerId} value={partner.partnerId}>
              {partner.user.username}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Habit to Avoid</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="e.g., Smoking, Junk food, Procrastinating"
        />
      </div>

      <div>
        <label>Description (optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="Add more details..."
        />
      </div>

      <div>
        <label>Point Penalty (deducted on violation)</label>
        <input
          type="number"
          value={pointsPenalty}
          onChange={(e) => setPointsPenalty(Number(e.target.value))}
          min={1}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading || !selectedPartner}
        className="btn btn-primary w-full"
      >
        {loading ? "Creating..." : "Create Habit"}
      </button>
    </form>
  );
}
