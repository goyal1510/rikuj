import { uuid, text, timestamp, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const identifierNamespaces = platformSchema.table("identifier_namespaces", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id"),
  namespace_code: text("namespace_code").notNull(),
  retired_at: timestamp("retired_at", { withTimezone: true, precision: 6, mode: "string" }),
  first_issued_at: timestamp("first_issued_at", { withTimezone: true, precision: 6, mode: "string" }),
  namespace_code_version_id: uuid("namespace_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_ea898febbc1717a8f0_ck", columns: [t.id] }),
  uniqueIndex("p_284f56718f43a7e9bc_ix").on(t.public_id),
  uniqueIndex("p_670d1141cb17394dfe_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7b8b9c55753278b808_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_51c104e9bea5f5af54_ix").on(t.namespace_code),
  uniqueIndex("p_1939fe3ad5204b7698_ix").on(t.data_space_id).where(sql.raw("data_space_id IS NOT NULL")),
  check("p_6d606dc58c8ea40e2a_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_5fefc6d416fa50cdf7_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_d4781063da4019a1a9_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_26df288c293582754d_ck", sql.raw("btrim(\"namespace_code\") <> ''")),
  check("p_81cd110367c9320afc_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e1632cbc27a28aa8e9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e610be769640eab056_ck", sql.raw("\"retired_at\" IS NULL OR isfinite(\"retired_at\")")),
  check("p_af49aed97c6a3967c6_ck", sql.raw("\"first_issued_at\" IS NULL OR isfinite(\"first_issued_at\")")),
  check("p_b27f842d9bf724774d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0323fa2e65a7a56935_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e70c7f67daf6b0802b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_df661a153136e69fef_ck", sql.raw("\"namespace_code\" IS NULL OR btrim(\"namespace_code\") <> ''")),
  check("p_8f7e5204a79404536c_ck", sql.raw("\"retired_at\" IS NULL OR isfinite(\"retired_at\")")),
  check("p_c187706abba1ad4760_ck", sql.raw("\"first_issued_at\" IS NULL OR isfinite(\"first_issued_at\")")),
  ...foreignKeys(t, [{"name":"p_3186a0477c73996684_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2c67abcc838f5239b0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_960edde38165f82574_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5a771fd6c86152b77f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_aecf56610490a82e76_fk","columns":["namespace_code_version_id","namespace_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("platform.identifier_namespaces", identifierNamespaces);
