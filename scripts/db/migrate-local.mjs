import { runLocalMigrations } from '@rikuj/database/migrations';
import { localDatabaseUrl } from './local-stack.mjs';
import { checkMigrationFiles } from './migration-files.mjs';
const arg = process.argv[2] ?? '--check';
const modes = { '--check':'check', '--apply':'apply', '--adopt-local-baseline':'adopt-local-baseline' };
try {
  if (!modes[arg]) throw new Error('Unsupported migration mode');
  await checkMigrationFiles();
  console.log(JSON.stringify(await runLocalMigrations(localDatabaseUrl(),modes[arg]),null,2));
} catch (error) {
  const safe = ['Database history is ahead of this checkout','Applied migration changed or reordered','Only the verified original local baseline can be adopted','Frozen legacy history differs','Local baseline catalogue differs from verified replay','Missing baseline migration'];
  console.error(JSON.stringify({ status:'fail', code:error.code ?? error.cause?.code, routine:error.cause?.routine, errorType:error.name, frames:error.stack?.split('\n').slice(1,4), message:safe.includes(error.message)?error.message:'Migration guard failed; credential-bearing diagnostics suppressed.' }));
  process.exitCode=1;
}
