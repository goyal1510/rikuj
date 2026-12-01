import { uuid, text, timestamp, customType } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
// Lossless bigint values remain strings; application DTOs never receive float money.
export const bigintString = customType<{ data: string; driverData: string }>({ dataType: () => 'bigint' });
export const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => 'bytea' });
// Fresh column builders on each call: Drizzle builders are mutable table state.
export function commonColumns() { return {
  id: uuid("id").notNull(),
  created_at: timestamp("created_at", { withTimezone: true, precision: 6, mode: "string" }).notNull().default(sql.raw("statement_timestamp()")),
  created_by: uuid("created_by").notNull().default(sql.raw("nullif(current_setting('rikuj.actor_id', true), '')::uuid")),
  updated_at: timestamp("updated_at", { withTimezone: true, precision: 6, mode: "string" }).notNull().default(sql.raw("statement_timestamp()")),
  updated_by: uuid("updated_by").notNull().default(sql.raw("nullif(current_setting('rikuj.actor_id', true), '')::uuid")),
  public_id: text("public_id").notNull(),
  identifier_namespace_id: uuid("identifier_namespace_id").notNull(),
  public_sequence: bigintString("public_sequence").notNull(),
  row_version: bigintString("row_version").notNull().default(sql.raw("1")),
}; }
