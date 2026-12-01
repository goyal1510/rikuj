import 'server-only';
import { createHash } from 'node:crypto';
import { sql, type SQL } from 'drizzle-orm';

type Executor = { execute(query: SQL): PromiseLike<Record<string, unknown>[]> };
/** Stable structural catalogue only: no healthcare row values are read. */
export async function readStructure(db: Executor, schemas: string[]) {
  const tables = await db.execute(sql`select n.nspname||'.'||c.relname as name, c.relrowsecurity as rls, c.relforcerowsecurity as force_rls, pg_get_userbyid(c.relowner) as owner from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY(${sql.param(schemas)}::text[]) and c.relkind='r' order by 1`);
  const columns = await db.execute(sql`select n.nspname||'.'||c.relname as table_name, a.attname as name, format_type(a.atttypid,a.atttypmod) as type, a.attnotnull as not_null, pg_get_expr(d.adbin,d.adrelid) as default_expression from pg_attribute a join pg_class c on c.oid=a.attrelid join pg_namespace n on n.oid=c.relnamespace left join pg_attrdef d on d.adrelid=a.attrelid and d.adnum=a.attnum where n.nspname=ANY(${sql.param(schemas)}::text[]) and c.relkind='r' and a.attnum>0 and not a.attisdropped order by 1,a.attnum`);
  const constraints = await db.execute(sql`select n.nspname||'.'||c.relname as table_name, k.conname as name, k.contype as kind, k.convalidated as validated, k.condeferrable as deferrable, k.condeferred as deferred, pg_get_constraintdef(k.oid) as definition from pg_constraint k join pg_class c on c.oid=k.conrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY(${sql.param(schemas)}::text[]) order by 1,2`);
  const indexes = await db.execute(sql`select n.nspname||'.'||c.relname as table_name, x.relname as name, i.indisunique as unique, i.indisvalid as valid, pg_get_indexdef(i.indexrelid) as definition from pg_index i join pg_class c on c.oid=i.indrelid join pg_class x on x.oid=i.indexrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY(${sql.param(schemas)}::text[]) and not i.indisprimary order by 1,2`);
  return { tables, columns, constraints, indexes };
}
export function structuralFingerprint(snapshot: unknown): string {
  return createHash('sha256').update(JSON.stringify(snapshot)).digest('hex');
}

/** Native mechanisms are not represented by Kit table snapshots. Exclude mutable sequence values. */
export async function readGuardMechanisms(db: Executor, schemas: string[]) {
  const functions=await db.execute(sql`select p.proname as name,pg_get_function_identity_arguments(p.oid) as arguments,p.prosecdef as security_definer,p.proconfig as config,coalesce(p.proacl::text,'') as acl,pg_get_functiondef(p.oid) as definition from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='platform' and p.proname in ('format_public_id','require_write_actor','guard_common_record','guard_public_identity','guard_write_operation','allocate_public_number') order by 1,2`);
  const triggers=await db.execute(sql`select n.nspname||'.'||c.relname as table_name,t.tgname as name,t.tgenabled as enabled,pg_get_triggerdef(t.oid) as definition from pg_trigger t join pg_class c on c.oid=t.tgrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname=any(${sql.param(schemas)}::text[]) and not t.tgisinternal and t.tgname like 'rikuj_%' order by 1,2`);
  const sequences=await db.execute(sql`select schemaname,sequencename,sequenceowner,data_type,start_value,min_value,max_value,increment_by,cycle,cache_size from pg_sequences where schemaname='platform' and sequencename='sys_counter_public_sequence' order by 1,2`);
  return {functions,triggers,sequences};
}
