import { cookies } from 'next/headers';
import { createHash, randomBytes } from 'node:crypto';
import db, { getUserById } from './db';

const lifetime = 60 * 60 * 24 * 30;
const options = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, maxAge: lifetime, path: '/' };
const hash = (token: string) => createHash('sha256').update(token).digest('hex');

async function savedTokens(): Promise<string[]> {
  const store = await cookies();
  try {
    const value: unknown = JSON.parse(store.get('accounts')?.value || '[]');
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
  } catch { return []; }
}

function resolveToken(token: string) {
  const session = db.prepare('SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > ?')
    .get(hash(token), Date.now()) as { user_id: number } | undefined;
  return session ? getUserById(session.user_id) : undefined;
}

export async function getSession() {
  const store = await cookies();
  const token = store.get('session')?.value;
  const user = token ? resolveToken(token) : undefined;
  return user ? { id: user.id, username: user.username, email: user.email } : null;
}

export async function getAllSessions() {
  return (await savedTokens()).flatMap(token => {
    const user = resolveToken(token);
    return user ? [{ userId: user.id, username: user.username, email: user.email }] : [];
  });
}

export async function setSession(userId: number) {
  const store = await cookies();
  if (!getUserById(userId)) return;
  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(Date.now());
  const tokens = (await savedTokens()).filter(token => resolveToken(token));
  let token = tokens.find(token => resolveToken(token)?.id === userId);
  if (!token) {
    token = randomBytes(32).toString('hex');
    db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
      .run(hash(token), userId, Date.now() + lifetime * 1000);
    tokens.push(token);
  }
  store.set('session', token, options);
  store.set('accounts', JSON.stringify(tokens), options);
  store.delete('user_id');
}

export async function switchAccount(userId: number) {
  const store = await cookies();
  const token = (await savedTokens()).find(token => resolveToken(token)?.id === userId);
  if (!token) return false;
  store.set('session', token, options);
  return true;
}

export async function removeAccount(userId: number) {
  const store = await cookies();
  const remaining = (await savedTokens()).filter(token => {
    if (resolveToken(token)?.id !== userId) return true;
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hash(token));
    return false;
  });
  store.set('accounts', JSON.stringify(remaining), options);
  if (!await getSession()) {
    if (remaining.length) store.set('session', remaining[0], options);
    else store.delete('session');
  }
}

export async function clearSession() {
  const store = await cookies();
  const tokens = new Set(await savedTokens());
  const active = store.get('session')?.value;
  if (active) tokens.add(active);
  for (const token of tokens) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hash(token));
  store.delete('session');
  store.delete('accounts');
  store.delete('user_id');
}
