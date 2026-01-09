import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getMessages, createMessage } from "@/lib/db";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const partnershipId = searchParams.get("partnershipId");

  if (!partnershipId) {
    return NextResponse.json(
      { error: "Partnership ID is required" },
      { status: 400 }
    );
  }

  const messages = getMessages(parseInt(partnershipId));
  return NextResponse.json({ messages });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { partnershipId, content } = body;

  if (!partnershipId || !content || !content.trim()) {
    return NextResponse.json(
      { error: "Partnership ID and message content are required" },
      { status: 400 }
    );
  }

  const messageId = createMessage(partnershipId, session.id, content.trim());

  return NextResponse.json(
    {
      message: {
        id: messageId,
        partnership_id: partnershipId,
        sender_id: session.id,
        content: content.trim(),
        is_read: false,
        created_at: Date.now(),
      },
    },
    { status: 201 }
  );
}
