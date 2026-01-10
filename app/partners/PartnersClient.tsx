"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import AddPartnerForm from "./AddPartnerForm";

interface PartnersClientProps {
  session: {
    id: number;
    username: string;
    email: string;
  };
  partnerships: Array<{
    id: number;
    partner: {
      id: number;
      username: string;
      email: string;
    };
    myPoints: number;
    status: string;
  }>;
}

export default function PartnersClient({
  session,
  partnerships,
}: PartnersClientProps) {
  const router = useRouter();

  const pendingPartnerships = partnerships.filter((p) => p.status === "pending");
  const acceptedPartnerships = partnerships.filter(
    (p) => p.status === "accepted"
  );

  const handleAcceptPartnership = async (partnershipId: number) => {
    const response = await fetch(`/api/partners/${partnershipId}/accept`, {
      method: "POST",
    });

    if (response.ok) {
      router.refresh();
    } else {
      const data = await response.json();
      alert(data.error || "Failed to accept partnership");
    }
  };

  const actionButtons = (partnership: typeof partnerships[0]) => [
    {
      label: "Message",
      icon: (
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
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      ),
      onClick: () => router.push(`/messages/${partnership.id}`),
      color: "hover:text-primary-400 hover:bg-primary-500/10",
    },
    {
      label: "Assign Task",
      icon: (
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
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      ),
      onClick: () => router.push(`/tasks/create?partner=${partnership.partner.id}`),
      color: "hover:text-secondary-400 hover:bg-secondary-500/10",
    },
    {
      label: "View Rewards",
      icon: (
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
      ),
      onClick: () => router.push(`/rewards?partner=${partnership.partner.id}`),
      color: "hover:text-accent-400 hover:bg-accent-500/10",
    },
    {
      label: "View Habits",
      icon: (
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
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      onClick: () => router.push("/habits"),
      color: "hover:text-zen-400 hover:bg-zen-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation */}
      <nav className="glass border-b border-neutral-800/50 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
                Partners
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pending Partnership Requests */}
        {pendingPartnerships.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-neutral-100 mb-4">
              Pending Requests ({pendingPartnerships.length})
            </h2>
            <div className="space-y-3">
              {pendingPartnerships.map((partnership) => (
                <div
                  key={partnership.id}
                  className="glass rounded-lg p-4 border-l-4 border-amber-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-neutral-100">
                        {partnership.partner.username}
                      </h3>
                      <p className="text-sm text-neutral-500 mt-1">
                        Wants to partner with you
                      </p>
                    </div>
                    <button
                      onClick={() => handleAcceptPartnership(partnership.id)}
                      className="btn btn-primary btn-sm"
                    >
                      Accept
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Partnerships */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-neutral-100 mb-4">
            Active Partnerships ({acceptedPartnerships.length})
          </h2>
          {acceptedPartnerships.length === 0 ? (
            <div className="glass rounded-lg p-8 text-center">
              <svg
                className="w-16 h-16 text-neutral-700 mx-auto mb-4"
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
              <p className="text-neutral-500">No active partnerships yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {acceptedPartnerships.map((partnership) => (
                <div
                  key={partnership.id}
                  className="glass rounded-lg p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold text-lg">
                        {partnership.partner.username.charAt(0).toUpperCase()}
                      </div>

                      {/* Info */}
                      <div>
                        <h3 className="font-semibold text-neutral-100">
                          {partnership.partner.username}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 text-xs text-neutral-500">
                          <span className="flex items-center gap-1">
                            <svg
                              className="w-3 h-3"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {partnership.myPoints} points
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1">
                      {actionButtons(partnership).map((button, index) => (
                        <button
                          key={index}
                          onClick={button.onClick}
                          className={`p-2 rounded-lg text-neutral-500 transition-all ${button.color}`}
                          title={button.label}
                        >
                          {button.icon}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Partner Section */}
        <div className="glass rounded-lg p-6">
          <h2 className="text-xl font-bold text-neutral-100 mb-4">
            Add a Partner
          </h2>
          <AddPartnerForm currentUserId={session.id} />
        </div>
      </div>
    </div>
  );
}
