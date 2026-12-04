// A fresh, synthetic demo through the same HTTP endpoints used by the UI.
const { startServer, signup } = require('../tests/helpers.cjs');
const Database = require('better-sqlite3');
const path = require('node:path');
const fs = require('node:fs');
(async () => {
  const server = await startServer();
  const stop = () => { server.child.kill(); process.exit(); };
  process.on('SIGINT', stop); process.on('SIGTERM', stop);
  try {
    const alex = server.client(), sam = server.client();
    const alexId = await signup(alex, 'AlexDemo'), samId = await signup(sam, 'SamDemo');
    async function request(client, route, body) {
      const result = await client.request(route, body);
      if (result.status >= 400) throw new Error(`${route}: ${JSON.stringify(result)}`);
      return result.data;
    }
    const partnershipId = Number((await request(alex, '/api/partners', { userId1: alexId, userId2: samId })).id);
    await request(sam, `/api/partners/${partnershipId}/accept`, {});
    for (const [title, points] of [['Finish a focused study session',30], ['Share session notes',10]]) {
      const task = await request(sam, '/api/tasks', { title, points, created_by: samId, assigned_to: alexId, partnership_id: partnershipId });
      await request(alex, `/api/tasks/${task.id}/complete`, {});
    }
    await request(sam, '/api/tasks', { title: 'Review graph traversal notes', points: 15, created_by: samId, assigned_to: alexId, partnership_id: partnershipId });
    const habit = await request(alex, '/api/habits', { title: 'Avoid late-night scrolling', points_penalty: 5 });
    await request(sam, `/api/habits/${habit.id}/violate`, { partnershipId });
    const reward = await request(sam, '/api/rewards', { title: 'Pick the next movie', points_cost: 25 });
    await request(alex, '/api/rewards/purchase', { rewardId: reward.reward, partnershipId });
    await request(alex, '/api/messages', { partnershipId, content: 'Study session done. Ready for the next one!' });
    const db = new Database(path.join(server.directory, 'test.db'), { readonly: true });
    const scalar = sql => Object.values(db.prepare(sql).get())[0];
    const results = {
      source: 'Synthetic demo created through the running production HTTP API',
      users: scalar('SELECT COUNT(*) FROM users'),
      acceptedPartnerships: scalar("SELECT COUNT(*) FROM partnerships WHERE status = 'accepted'"),
      completedTasks: scalar("SELECT COUNT(*) FROM tasks WHERE status = 'completed'"),
      pendingTasks: scalar("SELECT COUNT(*) FROM tasks WHERE status = 'active'"),
      pointsEarned: scalar("SELECT SUM(points_change) FROM activity_log WHERE activity_type = 'task_completed'"),
      violationPoints: -scalar("SELECT SUM(points_change) FROM activity_log WHERE activity_type = 'habit_violation'"),
      rewardPoints: scalar('SELECT SUM(points_spent) FROM reward_purchases'),
      remainingPoints: scalar(`SELECT points FROM partnership_points WHERE user_id = ${alexId}`),
    };
    db.close();
    fs.mkdirSync('docs', { recursive: true });
    fs.writeFileSync('docs/demo-results.json', JSON.stringify(results, null, 2) + '\n');
    console.log(JSON.stringify({ origin: server.origin, login: 'AlexDemo', password: 'demo-password', results }, null, 2));
    console.log('Demo is running. Press Ctrl+C to stop. Database is isolated under .local/.');
  } catch (error) { console.error(error); server.child.kill(); process.exitCode = 1; }
})();
