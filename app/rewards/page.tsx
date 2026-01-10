import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  getUserRewards,
  getPartnerships,
  getUserById,
  getAllUserPartnershipPoints,
} from "@/lib/db";
import Link from "next/link";
import RewardsClient from "./RewardsClient";

export default async function RewardsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  // Get user's own rewards (that partners can redeem)
  const myRewards = getUserRewards(session.id);

  // Get all partnerships
  const partnerships = getPartnerships(session.id);

  // Get partnership points
  const partnershipPoints = getAllUserPartnershipPoints(session.id);

  // Get partner rewards (rewards user can redeem)
  const partnerRewards: Array<{
    reward: any;
    ownerName: string;
    ownerId: number;
    partnershipId: number;
    myPoints: number;
  }> = [];

  partnerships.forEach((partnership) => {
    if (partnership.status === "accepted") {
      const isUser1 = partnership.user_id_1 === session.id;
      const partnerId = isUser1 ? partnership.user_id_2 : partnership.user_id_1;
      const partner = getUserById(partnerId);
      const rewards = getUserRewards(partnerId);
      const points =
        partnershipPoints.find((p) => p.partnership_id === partnership.id)
          ?.points || 0;

      rewards.forEach((reward) => {
        partnerRewards.push({
          reward,
          ownerName: partner?.username || "Unknown",
          ownerId: partnerId,
          partnershipId: partnership.id,
          myPoints: points,
        });
      });
    }
  });

  return (
    <RewardsClient
      session={session}
      myRewards={myRewards}
      partnerRewards={partnerRewards}
    />
  );
}
