import { uuid, text, timestamp, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const recordKinds = platformSchema.table("record_kinds", {
  ...commonColumns(),
  kind_key: text("kind_key").notNull(),
  prefix_code: text("prefix_code").notNull(),
  schema_name: text("schema_name").notNull(),
  table_name: text("table_name").notNull(),
  contract_revision: text("contract_revision").notNull(),
  enabled_at: timestamp("enabled_at", { withTimezone: true, precision: 6, mode: "string" }),
  prefix_code_version_id: uuid("prefix_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_6e79ea943b3b567506_ck", columns: [t.id] }),
  uniqueIndex("p_3b5d556d97cf7f6cc7_ix").on(t.public_id),
  uniqueIndex("p_8dafc4667b7a7b1a45_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7b4709943f89568461_ix").on(t.kind_key),
  uniqueIndex("p_b811b9cdbfd1d72dbd_ix").on(t.prefix_code),
  uniqueIndex("p_06ab4e8bae2c211957_ix").on(t.schema_name, t.table_name),
  check("p_67b856f6fffcad920c_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_224ec5361969aba566_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_7d30496ce5c1da635f_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_0815e85a29fc3a4570_ck", sql.raw("btrim(\"kind_key\") <> ''")),
  check("p_8aa9be8abf43b3cba9_ck", sql.raw("btrim(\"prefix_code\") <> ''")),
  check("p_849c980d2ee361059d_ck", sql.raw("btrim(\"schema_name\") <> ''")),
  check("p_4c587b403e5afcb2db_ck", sql.raw("btrim(\"table_name\") <> ''")),
  check("p_0c8a387c1dec559b6b_ck", sql.raw("btrim(\"contract_revision\") <> ''")),
  check("p_8ff0a2719ac39ce61b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8ca8926d7ab5499e3d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1d14843c171e15c57e_ck", sql.raw("\"enabled_at\" IS NULL OR isfinite(\"enabled_at\")")),
  check("p_80a7be12607b54cf55_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_81d1284f4435d4a4d8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_fbc4af0c5cd6d04475_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2d9007f3abd569642b_ck", sql.raw("\"kind_key\" IS NULL OR btrim(\"kind_key\") <> ''")),
  check("p_4f4e5c982006d91be3_ck", sql.raw("\"prefix_code\" IS NULL OR btrim(\"prefix_code\") <> ''")),
  check("p_1320eb3493093a4e51_ck", sql.raw("\"schema_name\" IS NULL OR btrim(\"schema_name\") <> ''")),
  check("p_bc89fb2e32c553dcef_ck", sql.raw("\"table_name\" IS NULL OR btrim(\"table_name\") <> ''")),
  check("p_6548e904684e14af6d_ck", sql.raw("\"contract_revision\" IS NULL OR btrim(\"contract_revision\") <> ''")),
  check("p_bfd3b4311bc0132f56_ck", sql.raw("\"enabled_at\" IS NULL OR isfinite(\"enabled_at\")")),
  ...foreignKeys(t, [{"name":"p_37c012319d61f98a82_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1dfc9a32fa87bf0a1c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e1d08ee0d2ea3eca7e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6220709315d11c05ed_fk","columns":["prefix_code_version_id","prefix_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("platform.record_kinds", recordKinds);
