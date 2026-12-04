const { fork } = require('node:child_process');
const { mkdtempSync, mkdirSync } = require('node:fs');
const path = require('node:path');

async function startServer() {
  mkdirSync('.local', { recursive: true });
  const directory = mkdtempSync(path.resolve('.local/run-'));
  const child = fork(path.join(__dirname, 'server.cjs'), [], {
    env: { ...process.env, DATABASE_PATH: path.join(directory, 'test.db'), NEXT_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'inherit', 'inherit', 'ipc'],
  });
  const port = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => { child.kill(); reject(new Error('Server startup timed out')); }, 30000);
    child.once('message', ({ port }) => { clearTimeout(timer); resolve(port); });
    child.once('exit', code => { clearTimeout(timer); reject(new Error(`Server exited: ${code}`)); });
  });
  const origin = `http://127.0.0.1:${port}`;
  return { origin, directory, child, client: () => client(origin) };
}

function client(origin) {
  const jar = new Map();
  return {
    jar,
    async request(route, body, { method, headers = {} } = {}) {
      const response = await fetch(origin + route, {
        method: method || (body === undefined ? 'GET' : 'POST'),
        headers: { 'Content-Type': 'application/json', Cookie: [...jar].map(([k,v]) => `${k}=${v}`).join('; '), ...headers },
        body: body === undefined ? undefined : JSON.stringify(body),
        redirect: 'manual',
      });
      for (const cookie of response.headers.getSetCookie()) {
        const pair = cookie.split(';')[0];
        const separator = pair.indexOf('=');
        jar.set(pair.slice(0, separator), pair.slice(separator + 1));
      }
      const text = await response.text();
      let data;
      try { data = JSON.parse(text); } catch { data = text; }
      return { status: response.status, data, headers: response.headers };
    },
  };
}

async function signup(client, username) {
  const result = await client.request('/api/auth/signup', { username, email: `${username}@example.test`, password: 'demo-password' });
  if (result.status !== 200) throw new Error(`Signup failed: ${JSON.stringify(result)}`);
  return Number(result.data.user.id);
}
module.exports = { startServer, signup };
