import 'server-only';
import postgres, { type Sql } from 'postgres';
import { validateLocalDatabaseUrl } from './local-target.ts';
import { losslessTypes } from './lossless-types.ts';

/** Owner-level local tooling only. Never bind this port into application requests. */
export async function withLocalMaintenance<T>(connection: string, work: (client: Sql) => Promise<T>, database: 'postgres' | 'rikuj_replay_verification' = 'postgres'): Promise<T> {
  const local = validateLocalDatabaseUrl(connection, database);
  const client = postgres(local, { prepare: false, max: 1, connect_timeout: 5, idle_timeout: 5, ssl: false, types: losslessTypes, onnotice: () => {} });
  try { return await work(client); }
  finally { await client.end({ timeout: 5 }); }
}
