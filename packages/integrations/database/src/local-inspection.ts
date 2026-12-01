import 'server-only';
import { createDrizzle } from './drizzle-client.ts';
import { sql } from 'drizzle-orm';
import { withLocalMaintenance } from './local-maintenance.ts';

/** Local owner-level engine preflight only; this never proves runtime-role access. */
export async function inspectLocalDatabase(connection: string) {
  return withLocalMaintenance(connection, async client => {
    const db = createDrizzle(client);
    return await db.transaction(async tx => {
      const result = await tx.execute<{ database_name: string; server_version: string; read_only: string; auth_schema: string | null }>(sql`
        select current_database() as database_name,
               current_setting('server_version') as server_version,
               current_setting('transaction_read_only') as read_only,
               to_regnamespace('auth')::text as auth_schema
      `);
      const row = result[0];
      if (!row || row.database_name !== 'postgres' || row.read_only !== 'on' || row.auth_schema !== 'auth') throw new Error('Local database identity/read-only verification failed');
      await tx.execute(sql`select set_config('TimeZone','UTC',true)`);
      const [exact] = await tx.execute<{ civil: string; instant: string; integer_value: string; amount: string }>(sql`
        select ${'2026-12-01'}::date as civil,
               ${'2026-12-01T08:00:00.123456Z'}::timestamptz as instant,
               ${'9007199254740993'}::bigint as integer_value,
               ${'123456789012345678.123456'}::numeric(24,6) as amount
      `);
      if (!exact || exact.civil !== '2026-12-01' || typeof exact.instant !== 'string' || !exact.instant.includes('.123456') || exact.integer_value !== '9007199254740993' || exact.amount !== '123456789012345678.123456') throw new Error('Exact database value round trip failed');
      return { target: 'disposable-local', exactValueRoundTrips: true, database: row.database_name, serverVersion: row.server_version, readOnly: true } as const;
    }, { accessMode: 'read only' });
  });
}
