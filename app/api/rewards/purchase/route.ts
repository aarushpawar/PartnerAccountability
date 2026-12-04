import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import db, { purchaseReward, getRewardById, getPartnershipBetweenUsers, getPartnershipPoints, setPartnershipPoints, createNotification, createActivityLog } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { rewardId, partnershipId } = body;

  if (!rewardId || !partnershipId) {
    return NextResponse.json(
      { error: "Reward ID and Partnership ID are required" },
      { status: 400 }
    );
  }

  const reward = getRewardById(rewardId);
  if (!reward) {
    return NextResponse.json({ error: "Reward not found" }, { status: 404 });
  }

  // Check if reward is still available
  if (!reward.is_available) {
    return NextResponse.json({ error: "Reward is no longer available" }, { status: 400 });
  }

  // Verify partnership exists and users are partners
  const partnership = getPartnershipBetweenUsers(session.id, reward.user_id);
  if (!partnership || partnership.status !== "accepted" || partnership.id !== partnershipId) {
    return NextResponse.json({ error: "Invalid partnership" }, { status: 403 });
  }

  // Can't redeem your own rewards
  if (reward.user_id === session.id) {
    return NextResponse.json({ error: "Cannot redeem your own rewards" }, { status: 403 });
  }

  // Check if user has enough points in this partnership
  const userPoints = getPartnershipPoints(partnershipId, session.id);
  if (userPoints < reward.points_cost) {
    return NextResponse.json(
      { error: "Insufficient points in this partnership" },
      { status: 400 }
    );
  }

  const purchaseId = db.transaction(() => {
  // Process purchase
  const purchase = purchaseReward(
    rewardId,
    session.id,      // redeemed_by
    reward.user_id,  // reward_owner
    partnershipId,
    reward.points_cost
  );

  // Deduct points from redeemer's partnership balance
  const newPoints = userPoints - reward.points_cost;
  setPartnershipPoints(partnershipId, session.id, newPoints);

  // Create activity log entry
  createActivityLog({
    user_id: session.id,
    partnership_id: partnershipId,
    activity_type: 'reward_redeemed',
    points_change: -reward.points_cost,
    related_id: purchase as number,
    related_type: 'reward',
    description: `Redeemed "${reward.title}"`
  });

  // Create notification for reward owner
  createNotification({
    user_id: reward.user_id,
    type: 'reward_redeemed',
    title: 'Reward Redeemed',
    message: `${session.username} redeemed "${reward.title}" for ${reward.points_cost} points`,
    related_id: purchase as number,
    related_type: 'reward',
    action_url: '/rewards'
  });

  return purchase;
  })();

  return NextResponse.json({ purchase: purchaseId }, { status: 201 });
}
