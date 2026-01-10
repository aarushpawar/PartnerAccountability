"use client";

import { useRouter } from "next/navigation";

interface PartnerCardProps {
  partnership: {
    id: number;
    partner: {
      id: number;
      username: string;
    };
    myPoints: number;
    tasksCompleted: number;
    tasksAssigned: number;
  };
}

export default function PartnerCard({ partnership }: PartnerCardProps) {
  const router = useRouter();

  const actionButtons = [
    {
      label: "Message",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      label: "Profile",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      onClick: () => router.push(`/partners/${partnership.partner.id}`),
      color: "hover:text-neutral-300 hover:bg-neutral-700/30",
    },
  ];

  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-900/50 border border-neutral-800/50 hover:border-neutral-700/50 transition-colors">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold text-lg">
          {partnership.partner.username.charAt(0).toUpperCase()}
        </div>

        {/* Info */}
        <div>
          <h3 className="font-semibold text-neutral-100">{partnership.partner.username}</h3>
          <div className="flex items-center gap-3 mt-1 text-xs text-neutral-500">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {partnership.myPoints} points
            </span>
            <span>•</span>
            <span>{partnership.tasksCompleted} completed</span>
            <span>•</span>
            <span>{partnership.tasksAssigned} assigned</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-1">
        {actionButtons.map((button, index) => (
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
  );
}
