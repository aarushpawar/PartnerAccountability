import { NextRequest, NextResponse } from 'next/server';
import { createTask, getPartnershipById } from '@/lib/db';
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

    const partnership = getPartnershipById(data.partnership_id);
    if (!partnership || partnership.status !== 'accepted' ||
        ![partnership.user_id_1, partnership.user_id_2].includes(session.id) ||
        ![partnership.user_id_1, partnership.user_id_2].includes(data.assigned_to) ||
        data.assigned_to === session.id) {
      return NextResponse.json({ error: 'Invalid partnership or assignee' }, { status: 403 });
    }
    if (!Number.isInteger(data.points ?? 10) || (data.points ?? 10) <= 0) {
      return NextResponse.json({ error: 'Points must be a positive integer' }, { status: 400 });
    }

    const taskId = createTask({
      title: data.title,
      description: data.description,
      points: data.points ?? 10,
      deadline: data.deadline,
      requires_photo: data.requires_photo || false,
      created_by: data.created_by,
      assigned_to: data.assigned_to,
      partnership_id: data.partnership_id,
    });

    return NextResponse.json({ id: taskId });
  } catch (error) {
    console.error('Task creation error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}
