import { inspectLocalDatabase } from '@rikuj/database/local-inspection';
import { localDatabaseUrl } from './local-stack.mjs';
try { console.log(JSON.stringify(await inspectLocalDatabase(localDatabaseUrl()), null, 2)); }
catch { console.error('Local database preflight failed; credential-bearing errors suppressed.'); process.exitCode = 1; }
