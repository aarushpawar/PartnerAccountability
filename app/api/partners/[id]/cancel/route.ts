import { NextRequest, NextResponse } from 'next/server';
import { getPartnershipById, deletePartnership } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const partnershipId = parseInt(id);

    const partnership = getPartnershipById(partnershipId);
    if (!partnership) {
      return NextResponse.json({ error: 'Partnership not found' }, { status: 404 });
    }

    // Only the requester (user_id_1) can cancel
    if (partnership.user_id_1 !== session.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (partnership.status !== 'pending') {
      return NextResponse.json(
        { error: 'Partnership already processed' },
        { status: 400 }
      );
    }

    // Delete the partnership
    deletePartnership(partnershipId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Partnership cancellation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
