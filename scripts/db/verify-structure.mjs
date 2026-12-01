import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { getTableConfig } from 'drizzle-orm/pg-core';
import { withLocalMaintenance } from '@rikuj/database/local-maintenance';
import { localDatabaseUrl } from './local-stack.mjs';
import { physicalProbes } from './structure-probes.mjs';
import { inspectLocalGuardMechanisms } from '@rikuj/database/migrations';
import { withProofDatabase } from './proof-database.mjs';
import { checkMigrationFiles } from './migration-files.mjs';

const manifest = JSON.parse(await readFile('packages/integrations/database/src/schema/manifest.json', 'utf8'));
const build = JSON.parse(await readFile('docs/architecture/database/platform/structural-build.json', 'utf8'));
const specBytes = await readFile('docs/architecture/database/platform/specification.json');
if (createHash('sha256').update(specBytes).digest('hex') !== manifest.source_sha256) throw new Error('Specification drift');
const schemas = [...new Set(manifest.tables.map(t => t.name.split('.')[0]))].sort();
const errors = [];
const ensure = (ok, message) => { if (!ok) errors.push(message); };
const signature = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const normalType = type => (type === 'timestamptz(6)' ? 'timestamp(6) with time zone' : type).replace(/,\s+/g, ',');

async function snapshot(client) {
  return client.begin('isolation level repeatable read read only', async sql => ({
    tables: await sql`select n.nspname||'.'||c.relname as name, c.relrowsecurity as rls, c.relforcerowsecurity as force_rls, pg_get_userbyid(c.relowner) as owner from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY(${schemas}::text[]) and c.relkind='r' order by 1`,
    columns: await sql`select n.nspname||'.'||c.relname as table_name, a.attname as name, format_type(a.atttypid,a.atttypmod) as type, a.attnotnull as not_null, pg_get_expr(d.adbin,d.adrelid) as default_expression from pg_attribute a join pg_class c on c.oid=a.attrelid join pg_namespace n on n.oid=c.relnamespace left join pg_attrdef d on d.adrelid=a.attrelid and d.adnum=a.attnum where n.nspname=ANY(${schemas}::text[]) and c.relkind='r' and a.attnum>0 and not a.attisdropped order by 1,a.attnum`,
    constraints: await sql`select n.nspname||'.'||c.relname as table_name, k.conname as name, k.contype as kind, k.convalidated as validated, k.condeferrable as deferrable, k.condeferred as deferred, pg_get_constraintdef(k.oid) as definition from pg_constraint k join pg_class c on c.oid=k.conrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY(${schemas}::text[]) order by 1,2`,
    indexes: await sql`select n.nspname||'.'||c.relname as table_name, x.relname as name, i.indisunique as unique, i.indisvalid as valid, pg_get_indexdef(i.indexrelid) as definition from pg_index i join pg_class c on c.oid=i.indrelid join pg_class x on x.oid=i.indexrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY(${schemas}::text[]) and not i.indisprimary order by 1,2`,
  }));
}

function verifyCatalogue(actual) {
  ensure(actual.tables.length === manifest.tables.length, 'Table count differs');
  ensure(actual.columns.length === build.columns, 'Column count differs');
  ensure(actual.indexes.length === build.indexes, 'Index count differs');
  const colMap = new Map(actual.columns.map(c => [c.table_name+'.'+c.name, c]));
  const consMap = new Map(actual.constraints.map(c => [c.table_name+'.'+c.name, c]));
  const idxMap = new Map(actual.indexes.map(c => [c.table_name+'.'+c.name, c]));
  for (const table of actual.tables) ensure(table.rls && table.force_rls && table.owner === 'rikuj_owner', 'Owner/FORCE RLS differs: '+table.name);
  for (const table of manifest.tables) {
    for (const column of table.columns) {
      const live = colMap.get(table.name+'.'+column.name);
      ensure(live && live.type === normalType(column.type) && live.not_null === !column.nullable, 'Column type/nullability differs: '+table.name+'.'+column.name);
    }
    for (const item of [...table.checks, table.primary_key, ...table.foreign_keys]) {
      const live = consMap.get(table.name+'.'+item.name);
      ensure(live?.validated, 'Missing/unvalidated constraint: '+table.name+'.'+item.name);
      if (item.target) ensure(live?.kind === 'f' && live.deferrable && !live.deferred && live.definition.includes('REFERENCES '+item.target+'('), 'FK target/timing differs: '+table.name+'.'+item.name);
    }
    for (const item of table.indexes) {
      const live = idxMap.get(table.name+'.'+item.name);
      ensure(live?.valid && live.unique === item.unique, 'Missing/invalid index: '+table.name+'.'+item.name);
    }
  }
  ensure(actual.constraints.filter(c => c.kind === 'f').length === build.foreign_keys, 'FK count differs');
  ensure(actual.constraints.filter(c => c.kind === 'c').length === build.native_checks, 'Native check count differs');
}

async function verifyDrizzle() {
  await import('@rikuj/database/generation');
  for (const table of manifest.tables) {
    const definition = await import('@rikuj/database/'+table.export.slice(2));
    const config = getTableConfig(definition[table.symbol]);
    ensure(config.schema+'.'+config.name === table.name && config.enableRLS, 'Drizzle owner/RLS mapping differs: '+table.name);
    ensure(config.columns.length === table.columns.length, 'Drizzle field count differs: '+table.name);
    for (const expected of table.columns) {
      const column = config.columns.find(c => c.name === expected.name);
      ensure(column && column.notNull === !expected.nullable && normalType(column.getSQLType()) === normalType(expected.type), 'Drizzle column mapping differs: '+table.name+'.'+expected.name);
    }
    ensure(config.indexes.length === table.indexes.length && config.checks.length === table.checks.length && config.primaryKeys.length === 1 && config.foreignKeys.length === table.foreign_keys.length, 'Drizzle structural config differs: '+table.name);
  }
}

async function deniedPaths(client) {
  for (const role of ['rikuj_runtime', 'rikuj_job', 'rikuj_bootstrap', 'anon', 'authenticated', 'service_role']) {
    const [permission] = await client`select has_schema_privilege(${role},'patient','USAGE') as allowed`;
    ensure(!permission.allowed, 'Unexpected schema access: '+role);
  }
  const roles = await client`select rolname, rolcanlogin, rolsuper, rolbypassrls, rolcreaterole, rolcreatedb from pg_roles where rolname in ('rikuj_owner','rikuj_runtime','rikuj_job','rikuj_bootstrap')`;
  ensure(roles.length === 4 && roles.every(r => !r.rolcanlogin && !r.rolsuper && !r.rolbypassrls && !r.rolcreaterole && !r.rolcreatedb), 'Disabled role baseline differs');
  const memberships = await client`select r.rolname,m.inherit_option,m.set_option from pg_auth_members m join pg_roles r on r.oid=m.roleid where m.member=(select oid from pg_roles where rolname='postgres') and r.rolname in ('rikuj_runtime','rikuj_job','rikuj_bootstrap')`;
  ensure(new Set(memberships.map(r=>r.rolname)).size === 3 && memberships.every(r=>!r.inherit_option) && ['rikuj_runtime','rikuj_job','rikuj_bootstrap'].every(role=>memberships.some(r=>r.rolname===role && r.set_option)), 'Operator test-role membership is not isolated');
  const [ownerPower] = await client`select pg_has_role('rikuj_runtime','rikuj_owner','MEMBER') as allowed`;
  ensure(!ownerPower.allowed, 'Runtime inherits owner powers');
  for (const role of ['rikuj_runtime', 'anon', 'authenticated']) {
    let denied = false;
    let assumed = false;
    try { await client.begin(async sql => { await sql.unsafe('SET LOCAL ROLE '+role); const [identity] = await sql`select current_user as role`; assumed = identity.role === role; await sql`select count(*) from patient.patient_records`; }); }
    catch (error) { denied = error.code === '42501'; }
    ensure(denied && assumed, 'Direct role/read path not proved: '+role);
  }
}

const started = Date.now();
let verificationStage = 'live-catalogue';
try {
  const connection = localDatabaseUrl();
  const actual = await withLocalMaintenance(connection, async client => { await deniedPaths(client); return snapshot(client); });
  verifyCatalogue(actual);
  verificationStage = 'drizzle';
  await verifyDrizzle();
  if (errors.length) throw new Error('Parity failed');
  verificationStage = 'empty-replay';
  const liveMechanisms=await inspectLocalGuardMechanisms(connection);
  const {replayFingerprint,probes,mechanismFingerprint}=await withProofDatabase(
    client=>physicalProbes(client,manifest.tables),
    async(replay,probes)=>{
      const rebuilt=await withLocalMaintenance(replay,snapshot,'rikuj_replay_verification');
      const mechanisms=await inspectLocalGuardMechanisms(replay,'rikuj_replay_verification');
      ensure(mechanisms.functions.length===6 && mechanisms.functions.every(row=>!row.security_definer),'Native guards are not invoker security');
      ensure(mechanisms.triggers.length===438*4 && mechanisms.triggers.every(row=>row.enabled==='O'),'Incomplete or disabled common guards');
      ensure(mechanisms.sequences.length===1 && !mechanisms.sequences[0].cycle,'Missing finite SYS sequence');
      ensure(signature(mechanisms)===signature(liveMechanisms),'Native mechanisms differ from fresh replay');
      ensure(signature(rebuilt)===signature(actual),'Clean replay differs from live local catalogue');
      return {replayFingerprint:signature(rebuilt),probes,mechanismFingerprint:signature(mechanisms)};
    });
  if (errors.length) throw new Error('Verification failed');
  const report = { date: '2026-12-01', status: 'pass', phase: 'structural and native-mechanism replay; common behaviour proved separately', tables: build.tables, schemas: schemas.length, columns: build.columns, indexes: build.indexes, foreignKeys: build.foreign_keys, nativeChecks: build.native_checks, primaryKeys: build.tables, migrations: (await checkMigrationFiles()).migrations.length, migrationOwner: 'Drizzle', migrationHashes:(await checkMigrationFiles()).migrations.map(row=>row.hash), drizzleMappings: manifest.tables.length, readDenials: 3, schemaRoleDenials: 6, physicalProbes: probes, emptyReplayFingerprint: replayFingerprint, mechanismFingerprint,guardTriggers:liveMechanisms.triggers.length,invokerGuardFunctions:liveMechanisms.functions.length, elapsedMs: Date.now()-started, pendingSemanticGuardDeclarations: build.pending_semantic_guards, runtimeWritesEnabled: false, hostedChanges: false, limits: 'Common guards/allocator have separate bounded local proof. No positive business policies, verified real actor bootstrap, full domain guards or workload certification. Native constraint/RLS probes run before common guards in a fresh staged replay; complete structural and native mechanism fingerprints then match all migrations. Original local data retained.' };
  await writeFile('docs/architecture/database/platform/local-structure-verification.json', JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
} catch (error) {
  await writeFile('docs/architecture/database/platform/local-structure-verification.json',JSON.stringify({date:'2026-12-01',status:'fail',stage:error.verificationStage ?? verificationStage,errors:errors.slice(0,20),runtimeWritesEnabled:false,hostedChanges:false},null,2)+'\n');
  console.error(JSON.stringify({stage:error.verificationStage ?? verificationStage,errorType:error.name,errorCode:error.code,frames:error.stack?.split('\n').slice(1,4),detail:error.verificationDetail,status:'fail',errors:errors.slice(0,20),message:'Structural verification failed; credential-bearing diagnostics suppressed.'},null,2));
  process.exitCode = 1;
}
