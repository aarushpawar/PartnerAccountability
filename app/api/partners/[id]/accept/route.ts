import { NextRequest, NextResponse } from 'next/server';
import { acceptPartnership, getPartnershipById, getUserById, createNotification } from '@/lib/db';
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

    // Only the recipient (user_id_2) can accept
    if (partnership.user_id_2 !== session.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (partnership.status !== 'pending') {
      return NextResponse.json(
        { error: 'Partnership already processed' },
        { status: 400 }
      );
    }

    // Accept the partnership (this also initializes points)
    acceptPartnership(partnershipId);

    const requester = getUserById(partnership.user_id_1);

    // Notify the requester that their request was accepted
    createNotification({
      user_id: partnership.user_id_1,
      type: 'partnership_accepted',
      title: 'Partnership Accepted',
      message: `${session.username} accepted your partnership request`,
      related_id: partnershipId,
      related_type: 'partnership',
      action_url: '/partners'
    });

    // Notify the accepter that they now have a new partner
    createNotification({
      user_id: session.id,
      type: 'partnership_accepted',
      title: 'New Partnership',
      message: `You are now partners with ${requester?.username || 'a user'}`,
      related_id: partnershipId,
      related_type: 'partnership',
      action_url: '/partners'
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Partnership acceptance error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
