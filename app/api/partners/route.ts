import { NextRequest, NextResponse } from 'next/server';
import { createPartnership, getPartnershipBetweenUsers, getUserById, createNotification } from '@/lib/db';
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

    // Check if recipient user exists
    const recipient = getUserById(userId2);
    if (!recipient) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const existing = getPartnershipBetweenUsers(userId1, userId2);
    if (existing) {
      return NextResponse.json(
        { error: 'Partnership already exists' },
        { status: 400 }
      );
    }

    // Create as pending
    const partnershipId = createPartnership(userId1, userId2);

    // Determine recipient (user_id_2 is the one receiving the request)
    const recipientId = userId2;
    const requester = getUserById(userId1);

    // Create notification for recipient (incoming request)
    createNotification({
      user_id: recipientId,
      type: 'partnership_request_incoming',
      title: 'New Partnership Request',
      message: `${requester?.username || 'Someone'} wants to partner with you`,
      related_id: partnershipId as number,
      related_type: 'partnership',
      action_url: '/notifications'
    });

    // Create notification for requester (outgoing request)
    createNotification({
      user_id: userId1,
      type: 'partnership_request_outgoing',
      title: 'Partnership Request Sent',
      message: `Your partnership request to ${recipient.username} is pending`,
      related_id: partnershipId as number,
      related_type: 'partnership',
      action_url: '/notifications'
    });

    return NextResponse.json({
      success: true,
      id: partnershipId,
      message: `Partnership request sent to ${recipient.username}`
    });
  } catch (error) {
    console.error('Partnership creation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
