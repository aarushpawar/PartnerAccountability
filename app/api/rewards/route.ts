import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createReward, getRewards } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rewards = getRewards(session.id);
  return NextResponse.json({ rewards });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title, description, points_cost } = body;

  if (typeof title !== "string" || !title.trim() || !Number.isInteger(points_cost) || points_cost <= 0) {
    return NextResponse.json(
      { error: "Title and points cost are required" },
      { status: 400 }
    );
  }

  const reward = createReward({
    title,
    description,
    points_cost,
    user_id: session.id,
  });

  return NextResponse.json({ reward }, { status: 201 });
}
