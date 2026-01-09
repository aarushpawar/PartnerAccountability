import { NextRequest, NextResponse } from 'next/server';
import { createHabit } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    if (!data.title || !data.created_by || !data.assigned_to || !data.partnership_id) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (data.created_by !== session.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const habitId = createHabit({
      title: data.title,
      description: data.description,
      points_penalty: data.points_penalty || 5,
      created_by: data.created_by,
      assigned_to: data.assigned_to,
      partnership_id: data.partnership_id,
    });

    return NextResponse.json({ id: habitId });
  } catch (error) {
    console.error('Habit creation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
