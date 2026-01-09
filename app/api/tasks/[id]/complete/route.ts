import { NextRequest, NextResponse } from 'next/server';
import { completeTask, getTaskById, addUserPoints } from '@/lib/db';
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
    const taskId = parseInt(id);

    const task = getTaskById(taskId);
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    if (task.assigned_to !== session.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (task.status === 'completed') {
      return NextResponse.json(
        { error: 'Task already completed' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { photoProof } = body;

    // If task requires photo and no photo provided, return error
    if (task.requires_photo && !photoProof) {
      return NextResponse.json(
        { error: 'Photo proof is required for this task' },
        { status: 400 }
      );
    }

    completeTask(taskId, photoProof);
    addUserPoints(session.id, task.points);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Task completion error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
