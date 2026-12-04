import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getMessages, createMessage, getPartnershipById } from "@/lib/db";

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

  if (!isMember(Number(partnershipId), session.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const messages = getMessages(Number(partnershipId));
  return NextResponse.json({ messages });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { partnershipId, content } = body;

  if (!partnershipId || typeof content !== "string" || !content.trim()) {
    return NextResponse.json(
      { error: "Partnership ID and message content are required" },
      { status: 400 }
    );
  }

  if (!isMember(partnershipId, session.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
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
        created_at: new Date().toISOString(),
      },
    },
    { status: 201 }
  );
}

function isMember(id: number, userId: number) {
  const partnership = Number.isSafeInteger(id) ? getPartnershipById(id) : undefined;
  return partnership?.status === 'accepted' &&
    [partnership.user_id_1, partnership.user_id_2].includes(userId);
}
