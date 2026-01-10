"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPartnerForm({
  currentUserId,
}: {
  currentUserId: number;
}) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // First, find the user by username
      const userResponse = await fetch(`/api/users/search?username=${encodeURIComponent(username)}`);

      if (!userResponse.ok) {
        const data = await userResponse.json();
        setError(data.error || "User not found");
        setLoading(false);
        return;
      }

      const userData = await userResponse.json();

      // Then create the partnership
      const response = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId1: currentUserId,
          userId2: userData.user.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to add partner");
        setLoading(false);
        return;
      }

      // Show success message
      setSuccess(data.message || "Partnership request sent successfully!");
      setUsername("");
      setLoading(false);

      // Refresh the page after a short delay to show the success message
      setTimeout(() => {
        router.refresh();
        setSuccess("");
      }, 2000);
    } catch (err) {
      setError("An error occurred");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="alert alert-error">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-lg bg-secondary-500/10 border border-secondary-500/20 text-secondary-400 flex items-center gap-2">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{success}</span>
        </div>
      )}

      <div>
        <label>Partner's username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="e.g., johndoe"
        />
        <p className="text-xs text-neutral-500 mt-2">
          Ask your partner for their username
        </p>
      </div>

      <button
        type="submit"
        disabled={loading || !username.trim()}
        className="btn btn-primary"
      >
        {loading ? "Sending..." : "Send Partnership Request"}
      </button>
    </form>
  );
}
