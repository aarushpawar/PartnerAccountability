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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError("");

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

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Failed to add partner");
        setLoading(false);
        return;
      }

      router.refresh();
      setUsername("");
    } catch (err) {
      setError("An error occurred");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Enter partner's username
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="e.g., johndoe"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 placeholder:text-gray-500"
        />
        <p className="text-xs text-gray-600 mt-1">
          Ask your partner for their username
        </p>
      </div>

      <button
        type="submit"
        disabled={loading || !username.trim()}
        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
      >
        {loading ? "Adding..." : "Add Partner"}
      </button>
    </form>
  );
}
