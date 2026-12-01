import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { platformSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const recordReferences = platformSchema.table("record_references", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id"),
  target_kind_key: text("target_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_b011a981eec5248c51_ck", columns: [t.id] }),
  uniqueIndex("p_4554965ccd49b9e579_ix").on(t.public_id),
  uniqueIndex("p_54a43c4e1e0dc36c18_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4fbdf878e6c87b3b8d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1aa5a81a3b15785549_ix").on(t.id, t.target_kind_key),
  index("p_d510d395e334c1a85b_ix").on(t.target_kind_key, t.id),
  check("p_ce1944cb8b0c826d9f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_432c32d41f5c586fb0_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_cfec4c4469d1aa562a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e806124538d4190495_ck", sql.raw("\"target_kind_key\" IS NULL OR btrim(\"target_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_bb95edf10cf4ae254d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0046f52d43d8b0e3aa_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_718623ef5ab9cef5d1_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_65ec000805883144be_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a8fe769d3c02c27e90_fk","columns":["target_kind_key"],"target":"platform.record_kinds","targetColumns":["kind_key"]}])
]).enableRLS();
registerTable("platform.record_references", recordReferences);
