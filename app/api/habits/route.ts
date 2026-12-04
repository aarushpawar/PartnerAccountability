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

    if (!data.title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }

    if (!Number.isInteger(data.points_penalty ?? 5) || (data.points_penalty ?? 5) <= 0) {
      return NextResponse.json({ error: 'Penalty must be a positive integer' }, { status: 400 });
    }
    const habitId = createHabit({
      title: data.title,
      description: data.description,
      points_penalty: data.points_penalty || 5,
      user_id: session.id,  // User creates their own habit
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
