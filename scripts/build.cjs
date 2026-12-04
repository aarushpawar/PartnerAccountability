// Build-time route collection must never open the local application database.
const { spawnSync } = require('node:child_process');
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
  stdio: 'inherit', env: { ...process.env, DATABASE_PATH: ':memory:' },
});
if (result.error) console.error(result.error);
process.exit(result.status ?? 1);
