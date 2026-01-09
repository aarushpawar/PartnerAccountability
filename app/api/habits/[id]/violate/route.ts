import { NextRequest, NextResponse } from 'next/server';
import { getHabitById, createHabitViolation, updateUserPoints } from '@/lib/db';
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
    const { notes } = await request.json();

    const habit = getHabitById(habitId) as any;
    if (!habit) {
      return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
    }

    // Only the creator can mark violations
    if (habit.created_by !== session.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Create violation record
    createHabitViolation(
      habitId,
      habit.assigned_to,
      session.id,
      habit.points_penalty,
      notes
    );

    // Deduct points from the person who violated
    updateUserPoints(habit.assigned_to, -habit.points_penalty);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Habit violation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
