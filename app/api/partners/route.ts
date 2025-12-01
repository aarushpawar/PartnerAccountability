import { NextRequest, NextResponse } from 'next/server';
import { createPartnership, getPartnershipBetweenUsers } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { userId1, userId2 } = await request.json();

    if (!userId1 || !userId2) {
      return NextResponse.json(
        { error: 'Both user IDs are required' },
        { status: 400 }
      );
    }

    if (userId1 !== session.id && userId2 !== session.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const existing = getPartnershipBetweenUsers(userId1, userId2);
    if (existing) {
      return NextResponse.json(
        { error: 'Partnership already exists' },
        { status: 400 }
      );
    }

    const partnershipId = createPartnership(userId1, userId2);

    return NextResponse.json({ id: partnershipId });
  } catch (error) {
    console.error('Partnership creation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
