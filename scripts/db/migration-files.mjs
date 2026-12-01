import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { readMigrationFiles } from 'drizzle-orm/migrator';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
/** Reconcile files/journal and frozen provenance before any generation or apply. */
export async function checkMigrationFiles() {
  const legacy = JSON.parse(await readFile('drizzle/legacy/history.json','utf8'));
  const archived = (await readdir('drizzle/legacy')).filter(f => f.endsWith('.sql')).sort();
  if (JSON.stringify(archived) !== JSON.stringify(legacy.entries.map(x=>x.file).sort())) throw new Error('Legacy provenance file set changed');
  for (const item of legacy.entries) if (sha(await readFile('drizzle/legacy/'+item.file)) !== item.sha256) throw new Error('Frozen legacy SQL modified');
  if ((await readdir('supabase/migrations').catch(e=>{if(e.code==='ENOENT')return [];throw e;})).some(f=>f.endsWith('.sql'))) throw new Error('Competing Supabase application migration queue');
  const journal = JSON.parse(await readFile('drizzle/meta/_journal.json','utf8'));
  const files = (await readdir('drizzle')).filter(f=>f.endsWith('.sql')).sort();
  if (JSON.stringify(files) !== JSON.stringify(journal.entries.map(e=>e.tag+'.sql').sort())) throw new Error('Drizzle journal/files differ');
  const migrations = readMigrationFiles({ migrationsFolder:'drizzle' });
  for (let i=0;i<migrations.length;i++) {
    const entry=journal.entries[i];
    if (entry.idx!==i || (i && entry.when<=journal.entries[i-1].when)) throw new Error('Invalid migration ordering');
    if (migrations[i].sql.some(s=>/^\s*(BEGIN|COMMIT|ROLLBACK)\s*;/im.test(s))) throw new Error('Migration escapes runner transaction');
  }
  return { journal, migrations };
}
