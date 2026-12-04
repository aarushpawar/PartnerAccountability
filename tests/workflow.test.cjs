const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const Database = require('better-sqlite3');
const path = require('node:path');
const { startServer, signup } = require('./helpers.cjs');
let database;
function points(userId = alexId, id = partnershipId) { return database.prepare("SELECT points FROM partnership_points WHERE partnership_id = ? AND user_id = ?").get(id, userId).points; }
let server, alex, sam, outsider, alexId, samId, outsiderId, partnershipId, taskId, habitId, rewardId;

before(async () => {
  server = await startServer();
  database = new Database(path.join(server.directory, 'test.db'));
  alex = server.client(); sam = server.client(); outsider = server.client();
  alexId = await signup(alex, 'AlexDemo');
  samId = await signup(sam, 'SamDemo');
  outsiderId = await signup(outsider, 'OutsideDemo');
});
after(() => { database?.close(); server?.child.kill(); });

test('authentication rejects wrong passwords and forged user/account cookies', async () => {
  const anonymous = server.client();
  assert.equal((await anonymous.request('/api/auth/login', { identifier: 'AlexDemo', password: 'wrong-password' })).status, 401);
  assert.equal((await anonymous.request('/api/auth/me', undefined, { headers: { Cookie: `user_id=${alexId}; accounts=${encodeURIComponent(JSON.stringify([{ userId: alexId }]))}` } })).data.user, null);
  assert.equal((await anonymous.request('/api/auth/switch', { userId: alexId })).status, 401);
  assert.equal((await alex.request('/api/auth/me')).data.user.id, alexId);
  assert.equal((await anonymous.request('/api/tasks', {})).status, 401);
});

test('partnerships require an actual sender and recipient acceptance', async () => {
  assert.equal((await alex.request('/api/partners', { userId1: samId, userId2: alexId })).status, 401);
  assert.equal((await alex.request('/api/partners', { userId1: alexId, userId2: alexId })).status, 401);
  const result = await alex.request('/api/partners', { userId1: alexId, userId2: samId });
  assert.equal(result.status, 200); partnershipId = Number(result.data.id);
  assert.equal((await alex.request(`/api/partners/${partnershipId}/accept`, {})).status, 401);
  assert.equal((await sam.request(`/api/partners/${partnershipId}/accept`, {})).status, 200);
  assert.equal((await sam.request(`/api/partners/${partnershipId}/accept`, {})).status, 400);
});

test('task assignment validates membership and positive points', async () => {
  const body = { title: 'Finish a focused study session', points: 30, created_by: samId, assigned_to: alexId, partnership_id: partnershipId };
  assert.equal((await sam.request('/api/tasks', { ...body, assigned_to: outsiderId })).status, 403);
  assert.equal((await sam.request('/api/tasks', { ...body, points: -30 })).status, 400);
  const result = await sam.request('/api/tasks', body);
  assert.equal(result.status, 200); taskId = Number(result.data.id);
});

test('task completion awards points once and only to the assignee', async () => {
  assert.equal((await sam.request(`/api/tasks/${taskId}/complete`, {})).status, 401);
  assert.equal((await alex.request(`/api/tasks/${taskId}/complete`, {})).status, 200);
  assert.equal((await alex.request(`/api/tasks/${taskId}/complete`, {})).status, 400);
  const dashboard = await alex.request('/dashboard');
  assert.equal(dashboard.status, 200);
  assert.ok(dashboard.data.includes('30'));
  assert.equal(points(), 30);
  assert.equal(points(samId), 0);
});

test('photo-required tasks reject missing proof and accept an HTTP image URL', async () => {
  const result = await sam.request('/api/tasks', { title: 'Share session notes', points: 10, created_by: samId, assigned_to: alexId, partnership_id: partnershipId, requires_photo: true });
  const id = result.data.id;
  assert.equal((await alex.request(`/api/tasks/${id}/complete`, {})).status, 400);
  assert.equal((await alex.request(`/api/tasks/${id}/complete`, { photoProof: 'javascript:alert(1)' })).status, 400);
  assert.equal((await alex.request(`/api/tasks/${id}/complete`, { photoProof: 'https://example.test/notes.png' })).status, 200);
  assert.equal(points(), 40);
});

test('habit violations use the correct partnership and deduct the penalty', async () => {
  const habit = await alex.request('/api/habits', { title: 'Avoid late-night scrolling', points_penalty: 5 });
  assert.equal(habit.status, 200); habitId = Number(habit.data.id);
  assert.equal((await outsider.request(`/api/habits/${habitId}/violate`, { partnershipId })).status, 403);
  assert.equal((await sam.request(`/api/habits/${habitId}/violate`, { partnershipId: partnershipId + 1 })).status, 400);
  assert.equal((await sam.request(`/api/habits/${habitId}/violate`, { partnershipId })).status, 200);
  assert.equal(points(), 35);
});

test('reward redemption charges the partnership balance and prevents overspending', async () => {
  assert.equal((await sam.request('/api/rewards', { title: 'Invalid', points_cost: -5 })).status, 400);
  const reward = await sam.request('/api/rewards', { title: 'Pick the next movie', points_cost: 25 });
  assert.equal(reward.status, 201); rewardId = Number(reward.data.reward);
  assert.equal((await alex.request('/api/rewards/purchase', { rewardId, partnershipId })).status, 201);
  assert.equal((await alex.request('/api/rewards/purchase', { rewardId, partnershipId })).status, 400);
  assert.equal(points(), 10);
});

test('messages are private to accepted partnership members', async () => {
  const route = `/api/messages?partnershipId=${partnershipId}`;
  assert.equal((await outsider.request(route)).status, 403);
  assert.equal((await outsider.request('/api/messages', { partnershipId, content: 'Intrusion' })).status, 403);
  assert.equal((await alex.request('/api/messages', { partnershipId, content: 'Study session done!' })).status, 201);
  const result = await sam.request(route);
  assert.equal(result.status, 200);
  assert.equal(result.data.messages[0].content, 'Study session done!');
  assert.equal((await outsider.request(`/messages/${partnershipId}`)).status, 307);
});

test('all main pages render with populated data', async () => {
  for (const route of ['/dashboard','/tasks','/habits','/rewards','/partners','/notifications','/messages',`/messages/${partnershipId}`,`/partners/${samId}`,'/tasks/create','/habits/create','/rewards/create']) {
    assert.equal((await alex.request(route)).status, 200, route);
  }
});

test('account switching requires a saved session and logout revokes tokens', async () => {
  const multi = server.client();
  assert.equal((await multi.request('/api/auth/login', { identifier: 'AlexDemo', password: 'demo-password' })).status, 200);
  assert.equal((await multi.request('/api/auth/login', { identifier: 'SamDemo', password: 'demo-password' })).status, 200);
  assert.equal((await multi.request('/api/auth/switch', { userId: alexId })).status, 200);
  assert.equal((await multi.request('/api/auth/me')).data.user.id, alexId);
  assert.equal((await multi.request('/api/auth/switch', { userId: outsiderId })).status, 404);
  const token = multi.jar.get('session');
  const logout = await multi.request('/api/auth/logout', {});
  assert.equal(logout.status, 303);
  assert.equal(logout.headers.get('location'), '/auth/login');
  assert.equal((await multi.request('/auth/login')).status, 200);
  assert.equal((await multi.request('/api/auth/me', undefined, { headers: { Cookie: `session=${token}` } })).data.user, null);
});

test('concurrent completion requests award a task only once', async () => {
  const task = await sam.request('/api/tasks', { title: 'Concurrent completion check', points: 5, created_by: samId, assigned_to: alexId, partnership_id: partnershipId });
  assert.equal(task.status, 200);
  const before = points();
  const results = await Promise.all(Array.from({ length: 4 }, () => alex.request(`/api/tasks/${task.data.id}/complete`, {})));
  assert.equal(results.filter(result => result.status === 200).length, 1);
  assert.equal(results.filter(result => result.status === 400).length, 3);
  assert.equal(points(), before + 5);
});


test('partner balances stay isolated and violation history records only the actual deduction', async () => {
  const result = await alex.request('/api/partners', { userId1: alexId, userId2: outsiderId });
  const otherPartnership = Number(result.data.id);
  assert.equal((await outsider.request(`/api/partners/${otherPartnership}/accept`, {})).status, 200);
  assert.equal(points(alexId, otherPartnership), 0);
  for (let i = 0; i < 4; i++) {
    assert.equal((await sam.request(`/api/habits/${habitId}/violate`, { partnershipId })).status, 200);
  }
  assert.equal(points(), 0);
  assert.equal(points(alexId, otherPartnership), 0);
  const last = database.prepare('SELECT points_change FROM activity_log WHERE activity_type = ? ORDER BY id DESC').get('habit_violation');
  assert.equal(last.points_change, 0);
  const total = database.prepare('SELECT SUM(points_change) AS balance FROM activity_log WHERE user_id = ? AND partnership_id = ?').get(alexId, partnershipId);
  assert.equal(total.balance, points());
});

test('removing an account revokes it and falls back to another saved account', async () => {
  const multi = server.client();
  await multi.request('/api/auth/login', { identifier: 'AlexDemo', password: 'demo-password' });
  await multi.request('/api/auth/login', { identifier: 'SamDemo', password: 'demo-password' });
  const removed = multi.jar.get('session');
  assert.equal((await multi.request('/api/auth/remove-account', { userId: samId })).status, 200);
  assert.equal((await multi.request('/api/auth/me')).data.user.id, alexId);
  assert.equal((await multi.request('/api/auth/switch', { userId: samId })).status, 404);
  assert.equal((await multi.request('/api/auth/me', undefined, { headers: { Cookie: `session=${removed}` } })).data.user, null);
});
