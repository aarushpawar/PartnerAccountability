import { NextRequest, NextResponse } from 'next/server';
import db, { completeTask, getTaskById, addPartnershipPoints, createNotification, createActivityLog, getUserById } from '@/lib/db';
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
    const { photoProof } = await request.json();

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

    // If task requires photo and no photo provided, return error
    if (task.requires_photo && !photoProof) {
      return NextResponse.json(
        { error: 'Photo proof is required for this task' },
        { status: 400 }
      );
    }

    if (photoProof && (typeof photoProof !== 'string' || !/^https?:\/\//i.test(photoProof))) {
      return NextResponse.json({ error: 'Photo proof must be an HTTP(S) URL' }, { status: 400 });
    }
    db.transaction(() => {
    // Complete task
    completeTask(taskId, photoProof);

    // Add points to partnership balance
    addPartnershipPoints(task.partnership_id, session.id, task.points);

    // Create activity log entry
    createActivityLog({
      user_id: session.id,
      partnership_id: task.partnership_id,
      activity_type: 'task_completed',
      points_change: task.points,
      related_id: taskId,
      related_type: 'task',
      description: `Completed "${task.title}"`
    });

    // Create notification for task creator
    const taskCreator = getUserById(task.created_by);
    if (taskCreator) {
      createNotification({
        user_id: task.created_by,
        type: 'task_completed',
        title: 'Task Completed',
        message: `${session.username} completed "${task.title}" and earned ${task.points} points`,
        related_id: taskId,
        related_type: 'task',
        action_url: '/tasks'
      });
    }

    })();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Task completion error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
