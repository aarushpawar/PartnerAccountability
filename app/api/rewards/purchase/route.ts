import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { purchaseReward, getRewardById, getUserById, updateUserPoints } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { rewardId } = body;

  if (!rewardId) {
    return NextResponse.json(
      { error: "Reward ID is required" },
      { status: 400 }
    );
  }

  const reward = getRewardById(rewardId);
  if (!reward) {
    return NextResponse.json({ error: "Reward not found" }, { status: 404 });
  }

  // Check if reward belongs to user
  if (reward.user_id !== session.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  // Check if reward is still available
  if (!reward.is_available) {
    return NextResponse.json({ error: "Reward is no longer available" }, { status: 400 });
  }

  // Check if user has enough points
  const user = getUserById(session.id);
  if (!user || user.points < reward.points_cost) {
    return NextResponse.json(
      { error: "Insufficient points" },
      { status: 400 }
    );
  }

  // Process purchase
  const purchase = purchaseReward(rewardId, session.id, reward.points_cost);

  // Deduct points from user
  updateUserPoints(session.id, user.points - reward.points_cost);

  return NextResponse.json({ purchase }, { status: 201 });
}
