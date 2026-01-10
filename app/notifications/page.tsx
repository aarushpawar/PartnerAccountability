import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getNotifications, getUnreadNotificationCount } from "@/lib/db";
import NotificationsClient from "./NotificationsClient";

export default async function NotificationsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const notifications = getNotifications(session.id);
  const unreadCount = getUnreadNotificationCount(session.id);

  return (
    <NotificationsClient
      session={session}
      notifications={notifications}
      unreadCount={unreadCount}
    />
  );
}
