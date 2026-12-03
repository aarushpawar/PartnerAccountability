import { redirect } from "next/navigation";
import { getSession, getAllSessions } from "@/lib/auth";
import {
  getAllUserPartnershipPoints,
  getTasks,
  getUserHabits,
  getPartnerships,
  getUserById,
  getUnreadNotificationCount,
} from "@/lib/db";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  // Get all logged-in accounts for account switcher
  const allAccounts = await getAllSessions();

  // Fetch all partnerships with points data
  const partnerships = getPartnerships(session.id);
  const partnershipPoints = getAllUserPartnershipPoints(session.id);

  // Enrich partnerships with partner details and points
  const enrichedPartnerships = partnerships.map((partnership) => {
    const isUser1 = partnership.user_id_1 === session.id;
    const partnerId = isUser1 ? partnership.user_id_2 : partnership.user_id_1;
    const partner = getUserById(partnerId);
    const points = partnershipPoints.find(
      (p) => p.partnership_id === partnership.id
    );

    return {
      id: partnership.id,
      partner: {
        id: partnerId,
        username: partner?.username || "Unknown",
      },
      myPoints: points?.points || 0,
      tasksCompleted: 0, // Will be calculated from tasks
      tasksAssigned: 0, // Will be calculated from tasks
      status: partnership.status,
    };
  });

  // Get all tasks for the user
  const allTasks = getTasks(session.id);
  const pendingTasks = allTasks.filter((task) => !task.completed);

  // Get all habits (user's own habits)
  const myHabits = getUserHabits(session.id);

  // Calculate total points across all partnerships
  const totalPoints = partnershipPoints.reduce(
    (sum, p) => sum + (p.points || 0),
    0
  );

  // Prepare data for visualization
  const statsData = {
    totalPartnerships: partnerships.filter((p) => p.status === "accepted")
      .length,
    totalPoints,
    tasksCompleted: allTasks.filter((t) => t.completed).length,
    habitsTracked: myHabits.length,
  };

  // For now, mock some chart data - in production this would come from activity_log
  const pointsChartData: Array<{ date: string; [key: string]: number | string }> = [];
  const violationsData: Array<{ date: string; count: number }> = [];

  // Get unread notification count
  const unreadCount = getUnreadNotificationCount(session.id);

  return (
    <DashboardClient
      session={session}
      accounts={allAccounts}
      partnerships={enrichedPartnerships}
      tasks={pendingTasks}
      habits={myHabits}
      stats={statsData}
      pointsChartData={pointsChartData}
      violationsData={violationsData}
      completedTasksCount={allTasks.filter((t) => t.completed).length}
      pendingTasksCount={pendingTasks.length}
      unreadCount={unreadCount}
    />
  );
}
