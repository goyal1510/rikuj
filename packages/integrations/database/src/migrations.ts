import 'server-only';
import { readFile } from 'node:fs/promises';
import { createDrizzle } from './drizzle-client.ts';
import type { Sql, TransactionSql } from 'postgres';
import { sql } from 'drizzle-orm';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import { readMigrationFiles } from 'drizzle-orm/migrator';
import { withLocalMaintenance } from './local-maintenance.ts';
import { readStructure, readGuardMechanisms, structuralFingerprint } from './schema-inspection.ts';
import { assertMigrationPrefix } from './migration-history.ts';
import { withHostedMaintenance } from './hosted-maintenance.ts';

const config = { migrationsFolder: 'drizzle', migrationsSchema: 'drizzle', migrationsTable: '__drizzle_migrations' };
type Mode = 'check' | 'apply' | 'adopt-local-baseline';
type LedgerRow = { hash: string; created_at: string };

/** Local entry to the shared locked, hash-verified history. No schema push. */
export async function runLocalMigrations(connection: string, mode: Mode, database: 'postgres' | 'rikuj_replay_verification' = 'postgres', replayFolder?: string) {
  if (!['check','apply','adopt-local-baseline'].includes(mode)) throw new Error('Unsupported migration mode');
  if (replayFolder && (database !== 'rikuj_replay_verification' || mode !== 'apply')) throw new Error('Alternate replay folder requires the disposable proof database');
  return withLocalMaintenance(connection, client => runOnClient(client, mode, replayFolder ? {...config,migrationsFolder:replayFolder} : config, database), database);
}

/** Explicit operator-only hosted entry; never adopts or stamps hosted structure. */
export async function runHostedMigrations(connection: string, ca: string, projectRef: string, mode: 'check' | 'apply', migrationsFolder: string, expectedFingerprint: string, expectedMechanismFingerprint: string) {
  if (!['check','apply'].includes(mode) || (!/^[a-f0-9]{64}$/.test(expectedFingerprint) || !/^[a-f0-9]{64}$/.test(expectedMechanismFingerprint))) throw new Error('Unsupported hosted migration configuration');
  return withHostedMaintenance(connection, ca, projectRef, client => runOnClient(client, mode, { ...config, migrationsFolder }, 'postgres', expectedFingerprint, expectedMechanismFingerprint));
}

/** Read only, aggregate catalogue proof; never returns healthcare row values. */
export async function inspectHostedDatabase(connection: string, ca: string, projectRef: string) {
  const manifest = JSON.parse(await readFile('packages/integrations/database/src/schema/manifest.json','utf8')) as { tables: {name:string}[] };
  const schemas = [...new Set(manifest.tables.map(t => t.name.split('.')[0]!))].sort();
  return withHostedMaintenance(connection, ca, projectRef, client => client.begin('isolation level repeatable read read only', async query => {
    const session = new Proxy(query, { get(target,key,receiver) {
      if (key === 'options') return client.options;
      return Reflect.get(target,key,receiver);
    } }) as unknown as Sql;
    const db = createDrizzle(session);
    const structure = await readStructure(db, schemas);
    const mechanisms = await readGuardMechanisms(db,schemas);
    const engine = await query`select current_database() as database,current_user as operator,current_setting('server_version') as version,current_setting('max_locks_per_transaction') as max_locks_per_transaction,pg_database_size(current_database())::text as bytes`;
    const tls = await query`select ssl from pg_stat_ssl where pid=pg_backend_pid()`;
    const roles = await query`select rolname,rolcanlogin,rolsuper,rolbypassrls,rolcreaterole,rolcreatedb,rolreplication,rolinherit from pg_roles where rolname=any(${['rikuj_owner','rikuj_runtime','rikuj_job','rikuj_bootstrap']}::text[]) order by rolname`;
    const access = await query`select count(*)::text as unexpected_access from pg_class c join pg_namespace n on n.oid=c.relnamespace cross join (values ('anon'),('authenticated'),('service_role'),('rikuj_runtime'),('rikuj_job'),('rikuj_bootstrap')) r(role) where n.nspname=any(${schemas}::text[]) and c.relkind='r' and (has_schema_privilege(r.role,n.oid,'USAGE') or has_table_privilege(r.role,c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER'))`;
    const providerObjects = await query`select n.nspname,c.relname,c.relkind,pg_get_userbyid(c.relowner) as owner from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=any(${['auth','storage','public','realtime','vault','extensions','graphql','graphql_public']}::text[]) order by 1,2,3`;
    const providerRows = await query`select (select count(*)::text from auth.users) as auth_users,(select count(*)::text from storage.objects) as storage_objects`;
    return { mechanismFingerprint:structuralFingerprint(mechanisms),guardTriggers:mechanisms.triggers.length,invokerGuardFunctions:mechanisms.functions.every(row=>!row.security_definer),engine, tls, roles, access, providerFingerprint: structuralFingerprint(providerObjects), providerRows,
      structuralFingerprint: structuralFingerprint(structure), tables: structure.tables.length, columns: structure.columns.length,
      indexes: structure.indexes.length, constraints: structure.constraints.length,
      foreignKeys: structure.constraints.filter(row => row.kind === 'f').length,
      nativeChecks: structure.constraints.filter(row => row.kind === 'c').length,
      primaryKeys: structure.constraints.filter(row => row.kind === 'p').length,
      allTablesForcedRls: structure.tables.every(row => row.rls && row.force_rls && row.owner === 'rikuj_owner') };
  }));
}

/** Actually assume each disabled role; a failed SET ROLE must never count as a denial. */
export async function verifyHostedReadDenials(connection: string, ca: string, projectRef: string) {
  return withHostedMaintenance(connection, ca, projectRef, async client => {
    const results = [];
    for (const role of ['rikuj_runtime','rikuj_job','rikuj_bootstrap']) {
      let assumed = false;
      let denied = false;
      try {
        await client.begin('read only', async query => {
          await query.unsafe(`set local role "${role}"`);
          const [identity] = await query`select current_user as role`;
          assumed = identity?.role === role;
          await query`select id from patient.patient_records limit 0`;
        });
      } catch (error) {
        denied = assumed && (error as {code?: string}).code === '42501';
      }
      results.push({role,assumed,denied});
    }
    return results;
  });
}

async function runOnClient(client: Sql, mode: Mode, config: { migrationsFolder: string; migrationsSchema: string; migrationsTable: string }, database: string, expectedFingerprint?: string, expectedMechanismFingerprint?: string) {
  const migrations = readMigrationFiles(config);
  const manifest = JSON.parse(await readFile('packages/integrations/database/src/schema/manifest.json','utf8')) as { tables: {name:string}[] };
  const schemas = [...new Set(manifest.tables.map(t => t.name.split('.')[0]!))].sort();
  return client.begin(async transactionClient => {
    // Stock migrator starts a transaction through postgres.js. Inside this
    // locked outer transaction, map begin to the public savepoint API.
    const nested = new Proxy(transactionClient, { get(target, key, receiver) {
      if (key === 'options') return client.options;
      if (key === 'begin') return (callback: (sql: TransactionSql) => Promise<unknown>) => target.savepoint(callback);
      return Reflect.get(target, key, receiver);
    } }) as unknown as Sql;
    const tx = createDrizzle(nested);
    await tx.execute(sql`select set_config('lock_timeout','10000',true),set_config('statement_timeout','120000',true)`);
    await tx.execute(sql`select pg_advisory_xact_lock(713442017017::bigint)`);
    const [exists] = await tx.execute<{ present: boolean }>(sql`select to_regclass('drizzle.__drizzle_migrations') is not null as present`);
    let rows: LedgerRow[] = exists?.present ? Array.from(await tx.execute<LedgerRow>(sql`select hash,created_at from drizzle.__drizzle_migrations order by created_at,id`)) : [];
    assertMigrationPrefix(rows, migrations);
    if (!rows.length && mode === 'apply') {
      const [existing] = await tx.execute<{ present: boolean }>(sql`select to_regclass('patient.patient_records') is not null as present`);
      if (existing?.present) throw new Error('Existing structure requires verified baseline adoption');
      if (expectedFingerprint) {
        const occupied = await tx.execute(sql`select nspname from pg_namespace where nspname=any(${sql.param(schemas)}::text[])`);
        const roles = await tx.execute(sql`select rolname from pg_roles where rolname=any(${sql.param(['rikuj_owner','rikuj_runtime','rikuj_job','rikuj_bootstrap'])}::text[])`);
        if (occupied.length || roles.length) throw new Error('Hosted baseline target is not empty');
      }
    }
    let adopted = false;
    if (!rows.length && mode === 'adopt-local-baseline') {
      if (database !== 'postgres') throw new Error('Only the verified original local baseline can be adopted');
      const legacy = JSON.parse(await readFile('drizzle/legacy/history.json','utf8')) as { entries: {version:string}[] };
      const versions = Array.from(await tx.execute<{ version: string }>(sql`select version from supabase_migrations.schema_migrations order by version`)).map(r => r.version);
      if (JSON.stringify(versions) !== JSON.stringify(legacy.entries.map(r => r.version))) throw new Error('Frozen legacy history differs');
      const manifest = JSON.parse(await readFile('packages/integrations/database/src/schema/manifest.json','utf8')) as { tables: {name:string}[] };
      const proof = JSON.parse(await readFile('docs/architecture/database/platform/local-structure-verification.json','utf8')) as { emptyReplayFingerprint: string };
      const schemas = [...new Set(manifest.tables.map(t => t.name.split('.')[0]!))].sort();
      if (structuralFingerprint(await readStructure(tx, schemas)) !== proof.emptyReplayFingerprint) throw new Error('Local baseline catalogue differs from verified replay');
      const baseline = migrations[0]; if (!baseline) throw new Error('Missing baseline migration');
      await tx.execute(sql`create schema if not exists drizzle`);
      await tx.execute(sql`create table if not exists drizzle.__drizzle_migrations (id serial primary key, hash text not null, created_at bigint)`);
      await tx.execute(sql`insert into drizzle.__drizzle_migrations(hash,created_at) values (${baseline.hash},${baseline.folderMillis.toString()})`);
      rows = [{ hash: baseline.hash, created_at: baseline.folderMillis.toString() }]; adopted = true;
    }
    const pending = migrations.length - rows.length;
    if (mode !== 'check' && pending) await migrate(tx, config);
    if (mode !== 'check') {
      await tx.execute(sql`revoke all on schema drizzle from public,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap`);
      await tx.execute(sql`revoke all on all tables in schema drizzle from public,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap`);
      await tx.execute(sql`revoke all on all sequences in schema drizzle from public,anon,authenticated,service_role,rikuj_runtime,rikuj_job,rikuj_bootstrap`);
    }
    if (mode === 'apply' && expectedFingerprint && structuralFingerprint(await readStructure(tx, schemas)) !== expectedFingerprint) throw new Error('Hosted catalogue differs from verified replay');
    if (mode === 'apply' && expectedMechanismFingerprint && structuralFingerprint(await readGuardMechanisms(tx,schemas)) !== expectedMechanismFingerprint) throw new Error('Hosted native mechanisms differ from verified replay');
    return { appliedBefore: rows.length, pendingBefore: pending, changed: mode === 'check' ? 0 : pending, adoptedBaseline: adopted };
  });
}

/** Read-only operator proof; no function/trigger definitions are returned to application requests. */
export async function inspectLocalGuardMechanisms(connection: string, database: 'postgres'|'rikuj_replay_verification'='postgres') {
  const manifest=JSON.parse(await readFile('packages/integrations/database/src/schema/manifest.json','utf8')) as {tables:{name:string}[]};
  const schemas=[...new Set(manifest.tables.map(row=>row.name.split('.')[0]!))].sort();
  return withLocalMaintenance(connection,client=>readGuardMechanisms(createDrizzle(client),schemas),database);
}
