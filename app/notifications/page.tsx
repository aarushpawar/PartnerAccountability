import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getNotifications, getUnreadNotificationCount, getPartnershipById } from "@/lib/db";
import NotificationsClient from "./NotificationsClient";

export default async function NotificationsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const notifications = getNotifications(session.id);
  const unreadCount = getUnreadNotificationCount(session.id);

  // Enrich notifications with partnership status for partnership-related notifications
  const enrichedNotifications = notifications.map((notification) => {
    if (
      (notification.type === "partnership_request_incoming" ||
        notification.type === "partnership_request_outgoing") &&
      notification.related_id &&
      notification.related_type === "partnership"
    ) {
      const partnership = getPartnershipById(notification.related_id);
      return {
        ...notification,
        partnership_status: partnership?.status || null,
      };
    }
    return notification;
  });

  return (
    <NotificationsClient
      session={session}
      notifications={enrichedNotifications}
      unreadCount={unreadCount}
    />
  );
}
