import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { createRequire } from 'node:module';
import path from 'node:path';

export function localDatabaseUrl() {
// Read local CLI output privately; never print connection URLs, keys or error objects.
const expectedDocker = `unix://${homedir()}/.colima/rikuj/docker.sock`;
if (process.env.DOCKER_HOST && process.env.DOCKER_HOST !== expectedDocker) {
  console.error('Select the isolated Rikuj Docker profile; refusing a different target.');
  process.exit(1);
}
const require = createRequire(import.meta.url);
const cliManifest = require.resolve('supabase/package.json');
const cliBin = path.resolve(path.dirname(cliManifest), require(cliManifest).bin.supabase);
const result = spawnSync(process.execPath, [cliBin, 'status', '--output', 'json'], {
  env: { ...process.env, DOCKER_HOST: expectedDocker }, encoding: 'utf8', timeout: 20_000,
});
if (result.status !== 0) {
  console.error('Local stack status unavailable; no database connection attempted.');
  process.exit(1);
}
  const details = JSON.parse(result.stdout);
  if (typeof details.DB_URL !== 'string') throw new Error('Missing local connection');
  return details.DB_URL;
}
