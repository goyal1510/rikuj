import 'server-only';
import { drizzle } from 'drizzle-orm/postgres-js';
import type { Sql } from 'postgres';
import { losslessTypes } from './lossless-types.ts';

/** Drizzle installs transparent parsers; retain the stricter exact-value transport. */
export function createDrizzle(client: Sql) {
  const db = drizzle(client);
  for (const type of Object.values(losslessTypes)) {
    client.options.serializers[type.to] = type.serialize;
    for (const oid of type.from) client.options.parsers[oid] = type.parse;
  }
  return db;
}
