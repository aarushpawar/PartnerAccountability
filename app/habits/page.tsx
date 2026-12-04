import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUserHabits, getPartnerships, getUserById } from "@/lib/db";
import Link from "next/link";
import HabitsClient from "./HabitsClient";

export default async function HabitsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  // Get user's own habits
  const myHabits = getUserHabits(session.id);

  // Get all partnerships to find partner habits
  const partnerships = getPartnerships(session.id);

  // Get habits from all partners
  const partnerHabits: Array<{
    habit: any;
    ownerName: string;
    ownerId: number;
    partnershipId: number;
  }> = [];

  partnerships.forEach((partnership) => {
    if (partnership.status === "accepted") {
      const isUser1 = partnership.user_id_1 === session.id;
      const partnerId = isUser1 ? partnership.user_id_2 : partnership.user_id_1;
      const partner = getUserById(partnerId);
      const habits = getUserHabits(partnerId);

      habits.forEach((habit) => {
        partnerHabits.push({
          habit,
          ownerName: partner?.username || "Unknown",
          ownerId: partnerId,
          partnershipId: partnership.id,
        });
      });
    }
  });

  return (
    <HabitsClient
      session={session}
      myHabits={myHabits}
      partnerHabits={partnerHabits}
    />
  );
}
