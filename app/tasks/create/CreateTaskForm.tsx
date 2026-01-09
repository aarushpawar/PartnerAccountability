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

export default function CreateTaskForm({
  partners,
  currentUserId,
}: {
  partners: Partner[];
  currentUserId: number;
}) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [points, setPoints] = useState(10);
  const [deadline, setDeadline] = useState("");
  const [requiresPhoto, setRequiresPhoto] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartner) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          points,
          deadline: deadline || undefined,
          requires_photo: requiresPhoto,
          created_by: currentUserId,
          assigned_to: selectedPartner.partnerId,
          partnership_id: selectedPartner.partnershipId,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Failed to create task");
        setLoading(false);
        return;
      }

      router.push("/tasks");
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
        <label>Task Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="e.g., Clean your room"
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

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Points</label>
          <input
            type="number"
            value={points}
            onChange={(e) => setPoints(Number(e.target.value))}
            min={1}
            required
          />
        </div>

        <div>
          <label>Deadline (optional)</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="requiresPhoto"
          checked={requiresPhoto}
          onChange={(e) => setRequiresPhoto(e.target.checked)}
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 bg-neutral-900 border-neutral-700 rounded"
        />
        <label htmlFor="requiresPhoto" className="mb-0 text-sm text-neutral-400">
          Require photo proof (coming soon)
        </label>
      </div>

      <button
        type="submit"
        disabled={loading || !selectedPartner}
        className="btn btn-primary w-full"
      >
        {loading ? "Creating..." : "Create Task"}
      </button>
    </form>
  );
}
