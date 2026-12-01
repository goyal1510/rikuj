import { readFile, writeFile, stat, mkdtemp, mkdir, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runHostedMigrations, inspectHostedDatabase, verifyHostedReadDenials } from '@rikuj/database/migrations';
import { readMigrationFiles } from 'drizzle-orm/migrator';
import { checkMigrationFiles } from './migration-files.mjs';

// Credentials are read in memory, never passed to a shell, copied or logged.
const args = process.argv.slice(2);
const value = name => args[args.indexOf(name)+1];
let temporary;
try {
  const mode = args[0];
  if (!['--check','--apply'].includes(mode) || args.length !== 7
    || !['--credentials-file','--ca-file','--project-ref'].every(name => args.includes(name))) throw new Error('Invalid operator arguments');
  const projectRef = value('--project-ref');
  const credentialsFile = value('--credentials-file');
  if ((await stat(credentialsFile)).mode & 0o077) throw new Error('Credentials file permissions must be private');
  const credentials = await readFile(credentialsFile, 'utf8');
  const field = label => credentials.split('\n').find(line => line.startsWith(label+':'))?.slice(label.length+1).trim();
  if (field('Project reference / project ID') !== projectRef || field('Project name') !== 'rikuj'
    || field('Proceed with the listed scope')?.toLowerCase() !== 'yes') throw new Error('Saved target or authorisation mismatch');
  const api = new URL(field('Project API URL (https://YOUR_PROJECT_REF.supabase.co)'));
  if (api.hostname !== `${projectRef}.supabase.co` || api.protocol !== 'https:') throw new Error('Saved API/database identity mismatch');
  const urls = credentials.match(/postgres(?:ql)?:\/\/[^\s]+/g) ?? [];
  if (urls.length !== 1) throw new Error('Expected exactly one saved direct database URL');
  const ca = await readFile(value('--ca-file'),'utf8');
  const { journal, migrations } = await checkMigrationFiles();
  const proof = JSON.parse(await readFile('docs/architecture/database/platform/local-structure-verification.json','utf8'));
  if (proof.status !== 'pass' || proof.migrations !== migrations.length || proof.runtimeWritesEnabled !== false || JSON.stringify(proof.migrationHashes)!==JSON.stringify(migrations.map(row=>row.hash))) throw new Error('Missing matching local replay proof');
  const commonProof=JSON.parse(await readFile('docs/architecture/database/platform/common-guards-verification.json','utf8'));
  if(commonProof.status!=='pass' || JSON.stringify(commonProof.migrationHashes)!==JSON.stringify(proof.migrationHashes)) throw new Error('Missing matching common-guard proof');
  temporary = await mkdtemp(path.join(tmpdir(),'rikuj-drizzle-reviewed-'));
  await mkdir(path.join(temporary,'meta'));
  await copyFile('drizzle/meta/_journal.json',path.join(temporary,'meta/_journal.json'));
  for (const entry of journal.entries) await copyFile(`drizzle/${entry.tag}.sql`,path.join(temporary,`${entry.tag}.sql`));
  const isolated = readMigrationFiles({migrationsFolder:temporary});
  if (isolated.length !== migrations.length || isolated.some((entry,i) => entry.hash !== migrations[i].hash || entry.folderMillis !== migrations[i].folderMillis)) throw new Error('Isolated migration copy differs');
  const before = await inspectHostedDatabase(urls[0],ca,projectRef);
  console.log(JSON.stringify({phase:'preflight',projectRef,...before}));
  if (!before.tls[0]?.ssl || before.engine[0]?.database !== 'postgres' || before.engine[0]?.operator !== 'postgres'
    || !before.engine[0]?.version.startsWith('17.')) throw new Error('Hosted engine/operator/TLS mismatch');
  const historyBefore = await runHostedMigrations(urls[0],ca,projectRef,'check',temporary,proof.emptyReplayFingerprint,proof.mechanismFingerprint);
  console.log(JSON.stringify({phase:'history-before',...historyBefore}));
  if (mode === '--apply') {
    const result = await runHostedMigrations(urls[0],ca,projectRef,'apply',temporary,proof.emptyReplayFingerprint,proof.mechanismFingerprint);
    const after = await inspectHostedDatabase(urls[0],ca,projectRef);
    const historyAfter = await runHostedMigrations(urls[0],ca,projectRef,'check',temporary,proof.emptyReplayFingerprint,proof.mechanismFingerprint);
    const readDenials = await verifyHostedReadDenials(urls[0],ca,projectRef);
    const pass = readDenials.every(row => row.assumed && row.denied) && after.structuralFingerprint === proof.emptyReplayFingerprint && after.mechanismFingerprint === proof.mechanismFingerprint && after.allTablesForcedRls
      && after.tables === proof.tables && after.roles.length === 4 && after.roles.every(role =>
        !role.rolcanlogin && !role.rolsuper && !role.rolbypassrls && !role.rolcreaterole && !role.rolcreatedb && !role.rolreplication && !role.rolinherit)
      && after.access[0]?.unexpected_access === '0' && before.providerFingerprint === after.providerFingerprint
      && JSON.stringify(before.providerRows) === JSON.stringify(after.providerRows) && historyAfter.pendingBefore === 0;
    const report = { date:new Date().toISOString(),status:pass?'pass':'fail',projectRef,migrationOwner:'Drizzle',
      migrations:journal.entries.map((entry,i)=>({file:entry.tag+'.sql',hash:migrations[i].hash})),historyBefore,result,historyAfter,
      before,after,readDenials,runtimeWritesEnabled:false,limits:'Structure/native mechanisms match local replay. Common guards/allocator have bounded separate local proof; real actor bootstrap, positive access, complete domain guards and workload proof remain pending. No application hosting or business records created.' };
    await writeFile('docs/architecture/database/platform/hosted-structure-verification.json',JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({phase:'verified',status:report.status,result,historyAfter,tables:after.tables,columns:after.columns,indexes:after.indexes,allTablesForcedRls:after.allTablesForcedRls,providerObjectsPreserved:before.providerFingerprint===after.providerFingerprint}));
    if (!pass) throw new Error('Hosted post-apply verification failed');
  }
} catch(error) {
  // Driver errors may embed SQL/credentials. Never log raw objects/messages.
  console.error(JSON.stringify({status:'fail',code:error.code ?? error.cause?.code,errorType:error.name,
    message:'Hosted operation stopped; inspect safe receipts and target configuration. No destructive recovery attempted.'}));
  process.exitCode=1;
} finally {
  if (temporary) await rm(temporary,{recursive:true,force:true});
}
