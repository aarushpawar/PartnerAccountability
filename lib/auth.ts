import { cookies } from 'next/headers';
import { getUserById } from './db';

interface AccountSession {
  userId: number;
  username: string;
  email: string;
}

export async function getSession() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('user_id')?.value;

  if (!userId) {
    return null;
  }

  const user = getUserById(parseInt(userId));
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
  };
}

export async function getAllSessions(): Promise<AccountSession[]> {
  const cookieStore = await cookies();
  const accountsData = cookieStore.get('accounts')?.value;

  if (!accountsData) {
    return [];
  }

  try {
    const accounts: AccountSession[] = JSON.parse(accountsData);
    // Verify all accounts still exist in DB
    return accounts.filter(acc => getUserById(acc.userId) !== undefined);
  } catch {
    return [];
  }
}

export async function setSession(userId: number) {
  const cookieStore = await cookies();
  const user = getUserById(userId);

  if (!user) {
    return;
  }

  // Set active user
  cookieStore.set('user_id', userId.toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/',
  });

  // Update accounts list
  const existingAccounts = await getAllSessions();
  const accountExists = existingAccounts.some(acc => acc.userId === userId);

  if (!accountExists) {
    const newAccount: AccountSession = {
      userId: user.id,
      username: user.username,
      email: user.email,
    };

    const updatedAccounts = [...existingAccounts, newAccount];

    cookieStore.set('accounts', JSON.stringify(updatedAccounts), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });
  }
}

export async function switchAccount(userId: number) {
  const cookieStore = await cookies();
  const accounts = await getAllSessions();

  // Verify user is in accounts list
  const accountExists = accounts.some(acc => acc.userId === userId);
  if (!accountExists) {
    return false;
  }

  // Switch active user
  cookieStore.set('user_id', userId.toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  });

  return true;
}

export async function removeAccount(userId: number) {
  const cookieStore = await cookies();
  const accounts = await getAllSessions();

  const updatedAccounts = accounts.filter(acc => acc.userId !== userId);

  cookieStore.set('accounts', JSON.stringify(updatedAccounts), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  });

  // If removing current user, switch to another account or logout
  const currentUserId = cookieStore.get('user_id')?.value;
  if (currentUserId === userId.toString()) {
    if (updatedAccounts.length > 0) {
      await switchAccount(updatedAccounts[0].userId);
    } else {
      await clearSession();
    }
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete('user_id');
  cookieStore.delete('accounts');
}
