import { NextRequest, NextResponse } from 'next/server';
import db, { getHabitById, createHabitViolation, getPartnershipPoints, setPartnershipPoints, getPartnershipBetweenUsers, createNotification, createActivityLog } from '@/lib/db';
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
    const habitId = parseInt(id);
    const { notes, partnershipId } = await request.json();

    if (!partnershipId) {
      return NextResponse.json({ error: 'Partnership ID required' }, { status: 400 });
    }

    const habit = getHabitById(habitId);
    if (!habit) {
      return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
    }

    // Verify the marker is a partner of the habit owner
    const partnership = getPartnershipBetweenUsers(session.id, habit.user_id);
    if (!partnership || partnership.status !== 'accepted') {
      return NextResponse.json({ error: 'Not partners with habit owner' }, { status: 403 });
    }

    if (partnership.id !== partnershipId) {
      return NextResponse.json({ error: 'Partnership mismatch' }, { status: 400 });
    }

    db.transaction(() => {
    const currentPoints = getPartnershipPoints(partnershipId, habit.user_id);
    const deducted = Math.min(currentPoints, habit.points_penalty);
    // Create violation record
    createHabitViolation(
      habitId,
      habit.user_id,  // violated_by is the habit owner
      session.id,     // marked_by is current user (partner)
      partnershipId,
      deducted,
      notes
    );

    // Deduct points from habit owner's balance in this partnership
    const newPoints = Math.max(0, currentPoints - habit.points_penalty);
    setPartnershipPoints(partnershipId, habit.user_id, newPoints);

    // Create activity log entry
    createActivityLog({
      user_id: habit.user_id,
      partnership_id: partnershipId,
      activity_type: 'habit_violation',
      points_change: -deducted,
      related_id: habitId,
      related_type: 'habit',
      description: `Violated "${habit.title}"`
    });

    // Create notification for habit owner
    createNotification({
      user_id: habit.user_id,
      type: 'habit_violation',
      title: 'Habit Violation',
      message: `${session.username} marked a violation for "${habit.title}" (-${deducted} points)`,
      related_id: habitId,
      related_type: 'habit',
      action_url: '/habits'
    });

    })();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Habit violation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
