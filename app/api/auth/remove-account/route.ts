import { NextRequest, NextResponse } from 'next/server';
import { removeAccount, getSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    await removeAccount(userId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Remove account error:', error);
    return NextResponse.json(
      { error: 'An error occurred while removing account' },
      { status: 500 }
    );
  }
}
