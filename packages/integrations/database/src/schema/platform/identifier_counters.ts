import { uuid, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const identifierCounters = platformSchema.table("identifier_counters", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id"),
  allocating_namespace_id: uuid("allocating_namespace_id").notNull(),
  record_kind_id: uuid("record_kind_id").notNull(),
  last_issued_value: bigintString("last_issued_value").notNull().default(sql.raw("0")),
  last_committed_issue_at: timestamp("last_committed_issue_at", { withTimezone: true, precision: 6, mode: "string" }),
}, t => [
  primaryKey({ name: "p_91893f6bff7e99c23f_ck", columns: [t.id] }),
  uniqueIndex("p_50a8f262c316b98415_ix").on(t.public_id),
  uniqueIndex("p_4536cde12232160b19_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_52fc1767b9d981a4ec_ix").on(t.data_space_id, t.id),
  index("p_327b386507f2693b62_ix").on(t.data_space_id, t.allocating_namespace_id, t.id),
  index("p_a74813e496f9134131_ix").on(t.data_space_id, t.record_kind_id, t.id),
  index("p_5439d66ae0f1ae087b_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_03105bf6a59dde96e0_ix").on(t.allocating_namespace_id, t.record_kind_id),
  check("p_48dd2edc24fd1fdb5b_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_83e1f339fe7c7e864f_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_9dc47206a52ec6be70_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_9180d1770975c68306_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b53c855a46783dd5e4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6e17ce56b66011c228_ck", sql.raw("\"last_committed_issue_at\" IS NULL OR isfinite(\"last_committed_issue_at\")")),
  check("p_46da2c1a8462193e99_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3056e9d42da8399c5d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_941aa1306a66f7ae95_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_629b6348dc70bfd503_ck", sql.raw("\"last_committed_issue_at\" IS NULL OR isfinite(\"last_committed_issue_at\")")),
  ...foreignKeys(t, [{"name":"p_1d30939d014d06e5d5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_760c639cf172b9a63f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_243e64ca330c3fbc4d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e8802127a5b6f79f94_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e986058a3714746626_fk","columns":["allocating_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2916e149b8dd8eb571_fk","columns":["record_kind_id"],"target":"platform.record_kinds","targetColumns":["id"]}])
]).enableRLS();
registerTable("platform.identifier_counters", identifierCounters);
