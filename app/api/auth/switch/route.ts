import { NextRequest, NextResponse } from 'next/server';
import { switchAccount, getSession } from '@/lib/auth';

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

    const success = await switchAccount(userId);

    if (!success) {
      return NextResponse.json({ error: 'Account not found in session list' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Account switch error:', error);
    return NextResponse.json(
      { error: 'An error occurred while switching accounts' },
      { status: 500 }
    );
  }
}
