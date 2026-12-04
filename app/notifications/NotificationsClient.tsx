"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  action_url?: string | null;
  related_id?: number | null;
  related_type?: string | null;
  created_at: string;
  partnership_status?: string | null;
}

interface NotificationsClientProps {
  session: {
    id: number;
    username: string;
    email: string;
  };
  notifications: Notification[];
  unreadCount: number;
}

export default function NotificationsClient({
  session,
  notifications: initialNotifications,
  unreadCount: initialUnreadCount,
}: NotificationsClientProps) {
  const router = useRouter();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [unreadCount, setUnreadCount] = useState(initialUnreadCount);
  const [processingAction, setProcessingAction] = useState<number | null>(null);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  const handleMarkAsRead = async (notificationId: number) => {
    const response = await fetch(`/api/notifications/${notificationId}/read`, {
      method: "POST",
    });

    if (response.ok) {
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId ? { ...n, is_read: true } : n
        )
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
  };

  const handleAcceptPartnership = async (
    notificationId: number,
    partnershipId: number,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    setProcessingAction(notificationId);

    try {
      const response = await fetch(`/api/partners/${partnershipId}/accept`, {
        method: "POST",
      });

      if (response.ok) {
        // Remove notification from list immediately
        setNotifications((prev) =>
          prev.filter((n) => n.id !== notificationId)
        );
        if (!notifications.find((n) => n.id === notificationId)?.is_read) {
          setUnreadCount((prev) => Math.max(0, prev - 1));
        }
        setSelectedNotification(null);
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.error || "Failed to accept partnership");
      }
    } catch (error) {
      console.error("Error accepting partnership:", error);
      alert("An error occurred");
    } finally {
      setProcessingAction(null);
    }
  };

  const handleRejectPartnership = async (
    notificationId: number,
    partnershipId: number,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    setProcessingAction(notificationId);

    try {
      const response = await fetch(`/api/partners/${partnershipId}/reject`, {
        method: "POST",
      });

      if (response.ok) {
        // Remove notification from list immediately
        setNotifications((prev) =>
          prev.filter((n) => n.id !== notificationId)
        );
        if (!notifications.find((n) => n.id === notificationId)?.is_read) {
          setUnreadCount((prev) => Math.max(0, prev - 1));
        }
        setSelectedNotification(null);
      } else {
        const data = await response.json();
        alert(data.error || "Failed to reject partnership");
      }
    } catch (error) {
      console.error("Error rejecting partnership:", error);
      alert("An error occurred");
    } finally {
      setProcessingAction(null);
    }
  };

  const handleCancelRequest = async (
    notificationId: number,
    partnershipId: number,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    setProcessingAction(notificationId);

    try {
      const response = await fetch(`/api/partners/${partnershipId}/cancel`, {
        method: "POST",
      });

      if (response.ok) {
        // Remove notification from list immediately
        setNotifications((prev) =>
          prev.filter((n) => n.id !== notificationId)
        );
        if (!notifications.find((n) => n.id === notificationId)?.is_read) {
          setUnreadCount((prev) => Math.max(0, prev - 1));
        }
        setSelectedNotification(null);
      } else {
        const data = await response.json();
        alert(data.error || "Failed to cancel request");
      }
    } catch (error) {
      console.error("Error canceling request:", error);
      alert("An error occurred");
    } finally {
      setProcessingAction(null);
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    // Open modal for actionable notifications (only if still pending)
    if (
      (notification.type === "partnership_request_incoming" ||
       notification.type === "partnership_request_outgoing") &&
      notification.partnership_status === "pending"
    ) {
      setSelectedNotification(notification);
      if (!notification.is_read) {
        await handleMarkAsRead(notification.id);
      }
      return;
    }

    if (!notification.is_read) {
      await handleMarkAsRead(notification.id);
    }

    if (notification.action_url) {
      router.push(notification.action_url);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "partnership_request_incoming":
      case "partnership_request_outgoing":
      case "partnership_accepted":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        );
      case "task_completed":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      case "habit_violation":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        );
      case "reward_redeemed":
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
            />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "partnership_request_incoming":
      case "partnership_request_outgoing":
      case "partnership_accepted":
        return "text-primary-400 bg-primary-500/10";
      case "task_completed":
        return "text-secondary-400 bg-secondary-500/10";
      case "habit_violation":
        return "text-red-400 bg-red-500/10";
      case "reward_redeemed":
        return "text-amber-400 bg-amber-500/10";
      default:
        return "text-neutral-400 bg-neutral-500/10";
    }
  };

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
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </Link>
              <h1 className="text-lg font-semibold text-neutral-200">
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                  {unreadCount} new
                </span>
              )}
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
        {notifications.length === 0 ? (
          <div className="glass rounded-lg p-12 text-center">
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
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <h3 className="text-lg font-semibold text-neutral-200 mb-2">
              No notifications yet
            </h3>
            <p className="text-neutral-500 text-sm">
              When you get notifications, they'll appear here
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  notification.is_read
                    ? "bg-neutral-900/30 border-neutral-800/30 hover:border-neutral-700/50"
                    : "bg-primary-500/5 border-primary-500/20 hover:border-primary-500/30"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg flex-shrink-0 ${getNotificationColor(
                      notification.type
                    )}`}
                  >
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-neutral-100 text-sm">
                        {notification.title}
                      </h3>
                      {!notification.is_read && (
                        <div className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-sm text-neutral-400 mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-neutral-600 mt-2">
                      {formatDistanceToNow(new Date(notification.created_at.replace(" ", "T") + "Z"), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>

                  {/* Quick Action Icons - only show if partnership is still pending */}
                  {notification.type === "partnership_request_incoming" &&
                    notification.related_id &&
                    notification.partnership_status === "pending" && (
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={(e) =>
                            handleAcceptPartnership(
                              notification.id,
                              notification.related_id!,
                              e
                            )
                          }
                          disabled={processingAction === notification.id}
                          className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 text-green-400 transition-colors disabled:opacity-50"
                          title="Accept"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) =>
                            handleRejectPartnership(
                              notification.id,
                              notification.related_id!,
                              e
                            )
                          }
                          disabled={processingAction === notification.id}
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-colors disabled:opacity-50"
                          title="Reject"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    )}

                  {notification.type === "partnership_request_incoming" &&
                    notification.partnership_status === "accepted" && (
                      <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20 flex-shrink-0">
                        Accepted
                      </span>
                    )}

                  {notification.type === "partnership_request_outgoing" &&
                    notification.related_id &&
                    notification.partnership_status === "pending" && (
                      <button
                        onClick={(e) =>
                          handleCancelRequest(
                            notification.id,
                            notification.related_id!,
                            e
                          )
                        }
                        disabled={processingAction === notification.id}
                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-colors disabled:opacity-50 flex-shrink-0"
                        title="Cancel Request"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}

                  {notification.type === "partnership_request_outgoing" &&
                    notification.partnership_status === "accepted" && (
                      <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20 flex-shrink-0">
                        Accepted
                      </span>
                    )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Notification Detail Modal */}
      {selectedNotification && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedNotification(null)}
        >
          <div
            className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className={`p-3 rounded-lg ${getNotificationColor(
                  selectedNotification.type
                )}`}
              >
                {getNotificationIcon(selectedNotification.type)}
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-neutral-100 mb-1">
                  {selectedNotification.title}
                </h2>
                <p className="text-sm text-neutral-400">
                  {selectedNotification.message}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              {selectedNotification.type === "partnership_request_incoming" &&
                selectedNotification.related_id &&
                selectedNotification.partnership_status === "pending" && (
                  <>
                    <button
                      onClick={() =>
                        handleAcceptPartnership(
                          selectedNotification.id,
                          selectedNotification.related_id!
                        )
                      }
                      disabled={processingAction === selectedNotification.id}
                      className="btn btn-primary flex-1"
                    >
                      {processingAction === selectedNotification.id
                        ? "Accepting..."
                        : "Accept Partnership"}
                    </button>
                    <button
                      onClick={() =>
                        handleRejectPartnership(
                          selectedNotification.id,
                          selectedNotification.related_id!
                        )
                      }
                      disabled={processingAction === selectedNotification.id}
                      className="btn btn-outline flex-1"
                    >
                      Reject
                    </button>
                  </>
                )}

              {selectedNotification.type === "partnership_request_incoming" &&
                selectedNotification.partnership_status === "accepted" && (
                  <div className="w-full text-center">
                    <p className="text-sm text-green-400 bg-green-500/10 px-4 py-3 rounded border border-green-500/20">
                      ✓ Partnership already accepted
                    </p>
                    <button
                      onClick={() => setSelectedNotification(null)}
                      className="btn btn-outline w-full mt-3"
                    >
                      Close
                    </button>
                  </div>
                )}

              {selectedNotification.type === "partnership_request_outgoing" &&
                selectedNotification.related_id &&
                selectedNotification.partnership_status === "pending" && (
                  <>
                    <button
                      onClick={() =>
                        handleCancelRequest(
                          selectedNotification.id,
                          selectedNotification.related_id!
                        )
                      }
                      disabled={processingAction === selectedNotification.id}
                      className="btn btn-outline flex-1 text-red-400 border-red-500/20 hover:bg-red-500/10"
                    >
                      {processingAction === selectedNotification.id
                        ? "Canceling..."
                        : "Cancel Request"}
                    </button>
                    <button
                      onClick={() => setSelectedNotification(null)}
                      className="btn btn-outline flex-1"
                    >
                      Close
                    </button>
                  </>
                )}

              {selectedNotification.type === "partnership_request_outgoing" &&
                selectedNotification.partnership_status === "accepted" && (
                  <div className="w-full text-center">
                    <p className="text-sm text-green-400 bg-green-500/10 px-4 py-3 rounded border border-green-500/20">
                      ✓ Partnership already accepted
                    </p>
                    <button
                      onClick={() => setSelectedNotification(null)}
                      className="btn btn-outline w-full mt-3"
                    >
                      Close
                    </button>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
