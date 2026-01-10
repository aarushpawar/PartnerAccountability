import { NextRequest, NextResponse } from 'next/server';
import { getUserByEmail, getUserByUsername, verifyPassword } from '@/lib/db';
import { setSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { identifier, email, password } = await request.json();

    // Support both old 'email' param and new 'identifier' param for backwards compatibility
    const loginIdentifier = identifier || email;

    if (!loginIdentifier || !password) {
      return NextResponse.json(
        { error: 'Email/username and password are required' },
        { status: 400 }
      );
    }

    // Try to find user by email first, then by username
    let user = getUserByEmail(loginIdentifier);
    if (!user) {
      user = getUserByUsername(loginIdentifier);
    }

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email/username or password' },
        { status: 401 }
      );
    }

    const isValidPassword = verifyPassword(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid email/username or password' },
        { status: 401 }
      );
    }

    await setSession(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        points: user.points,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
