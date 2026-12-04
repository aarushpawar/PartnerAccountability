import { redirect } from "next/navigation";
import { getSession, getAllSessions } from "@/lib/auth";
import {
  getAllUserPartnershipPoints,
  getDashboardHistory,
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

  const allTasks = getTasks(session.id);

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
      tasksCompleted: allTasks.filter(t => t.partnership_id === partnership.id && t.assigned_to === session.id && t.status === "completed").length,
      tasksAssigned: allTasks.filter(t => t.partnership_id === partnership.id && t.assigned_to === session.id).length,
      status: partnership.status,
    };
  });

  // Pending tasks include both sent and received assignments.
  const pendingTasks = allTasks.filter((task) => task.status !== "completed");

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
    tasksCompleted: allTasks.filter((t) => t.status === "completed").length,
    habitsTracked: myHabits.length,
  };

  const { points: pointsChartData, violations: violationsData } = getDashboardHistory(session.id);

  // Get unread notification count
  const unreadCount = getUnreadNotificationCount(session.id);

  return (
    <DashboardClient
      session={session}
      accounts={allAccounts}
      partnerships={enrichedPartnerships}
      tasks={pendingTasks.map(task => ({ ...task, completed: false }))}
      habits={myHabits}
      stats={statsData}
      pointsChartData={pointsChartData}
      violationsData={violationsData}
      completedTasksCount={allTasks.filter((t) => t.status === "completed").length}
      pendingTasksCount={pendingTasks.length}
      unreadCount={unreadCount}
    />
  );
}
