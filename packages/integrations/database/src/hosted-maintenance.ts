import 'server-only';
import postgres, { type Sql } from 'postgres';
import { X509Certificate } from 'node:crypto';
import { validateHostedDatabaseUrl } from './hosted-target.ts';
import { losslessTypes } from './lossless-types.ts';

/** Explicit migration operator only; never imported by application handlers. */
export async function withHostedMaintenance<T>(connection: string, ca: string, projectRef: string, work: (client: Sql) => Promise<T>): Promise<T> {
  const target = validateHostedDatabaseUrl(connection, projectRef);
  if (!new X509Certificate(ca).ca) throw new Error('Expected a certificate authority');
  const client = postgres(target, { prepare: false, max: 1, connect_timeout: 10, idle_timeout: 5,
    ssl: { ca, rejectUnauthorized: true }, types: losslessTypes, onnotice: () => {} });
  try { return await work(client); }
  finally { await client.end({ timeout: 5 }); }
}
