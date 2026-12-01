import { generateDrizzleJson, generateMigration } from 'drizzle-kit/api';
import * as schema from '@rikuj/database/generation';
import { readFile, writeFile, readdir, unlink, rename } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { checkMigrationFiles } from './migration-files.mjs';

const args=process.argv.slice(2);const check=args[0]==='--check';const custom=args[0]==='--custom';const name=args[custom?1:0];
try {
  const {journal}=await checkMigrationFiles();
  const files=(await readdir('drizzle/meta')).filter(f=>f.endsWith('_snapshot.json')).sort();
  const previous=JSON.parse(await readFile('drizzle/meta/'+files.at(-1),'utf8'));
  const current=generateDrizzleJson(schema,previous.id,Object.keys(previous.schemas));
  const changes=await generateMigration(previous,current);
  if (check) {
    if (changes.length) throw new Error('Uncheckpointed maintained-schema changes');
    console.log('Maintained Drizzle schema matches its migration checkpoint.');
  } else {
    if (!name || !/^[a-z][a-z0-9_]+$/.test(name)) throw new Error('Supply a migration name');
    if (custom && changes.length) throw new Error('Generate schema changes before custom SQL');
    if (!changes.length && !custom) { console.log('No schema changes.'); process.exit(0); }
    const idx=journal.entries.length;const prefix=String(idx).padStart(4,'0');const tag=prefix+'_'+name;
    const ordered=[...changes.filter(s=>!s.includes(' FOREIGN KEY ')),...changes.filter(s=>s.includes(' FOREIGN KEY '))];
    const protections=changes.flatMap(s=>{ const m=/^CREATE TABLE ("[a-z_]+"\."[a-z_0-9]+")/.exec(s);return m?[`ALTER TABLE ${m[1]} FORCE ROW LEVEL SECURITY;`,`REVOKE ALL ON TABLE ${m[1]} FROM PUBLIC,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap;`]:[];});
    const sql=custom ? '-- Reviewed custom SQL; runner owns the transaction.\n' : 'SET LOCAL ROLE rikuj_owner;\n--> statement-breakpoint\n'+[...ordered,...protections].map(s=>s.includes(' FOREIGN KEY ')&&!s.includes('DEFERRABLE')?s.replace(/;\s*$/,' DEFERRABLE INITIALLY IMMEDIATE;'):s).join('\n--> statement-breakpoint\n')+'\n--> statement-breakpoint\nRESET ROLE;\n';
    const created=[];const temporary='drizzle/meta/_journal.'+randomUUID()+'.tmp';
    try {
      const sqlPath='drizzle/'+tag+'.sql';
      await writeFile(sqlPath,sql,{flag:'wx'});created.push(sqlPath);
      const snapshotPath='drizzle/meta/'+prefix+'_snapshot.json';
      await writeFile(snapshotPath,JSON.stringify(current,null,2)+'\n',{flag:'wx'});created.push(snapshotPath);
      journal.entries.push({idx,version:'7',when:Math.max(Date.now(),journal.entries.at(-1).when+1),tag,breakpoints:true});
      await writeFile(temporary,JSON.stringify(journal,null,2)+'\n',{flag:'wx'});created.push(temporary);
      await rename(temporary,'drizzle/meta/_journal.json');
    } catch(error) {
      for (const file of created) await unlink(file).catch(e=>{if(e.code!=='ENOENT')throw e;});
      throw error;
    }
    console.log('Generated '+tag+'; review SQL, security, grants, native guards and backfills before applying.');
  }
} catch (error) { console.error(error.message); process.exitCode=1; }
