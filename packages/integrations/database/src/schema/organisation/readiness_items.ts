import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organisationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const readinessItems = organisationSchema.table("readiness_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  item_purpose: text("item_purpose").notNull(),
  responsible_function: text("responsible_function"),
  due_on: date("due_on", { mode: "string" }),
  recorded_state: text("recorded_state"),
  resolution_note: text("resolution_note"),
  checked_at: timestamp("checked_at", { withTimezone: true, precision: 6, mode: "string" }),
  project_id: uuid("project_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  recorded_state_version_id: uuid("recorded_state_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_96f571f882f5bf8214_ck", columns: [t.id] }),
  uniqueIndex("p_d6e85c6d3b05e6e582_ix").on(t.public_id),
  uniqueIndex("p_9b1f3c6c00dfa440c1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_60a8052338a11f1352_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_06a064db49337a888b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_303816e8a448cd5030_ix").on(t.record_reference_id),
  index("p_10c4cc111ce81a0c7d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b3e58326c967a1e8ac_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1172a51b594d2925a0_ix").on(t.data_space_id, t.project_id, t.id),
  index("p_377cf8c0dad1e2440a_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_542f9bb5a3f25085a8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_59a540f796486b84e3_ck", sql.raw("reference_kind_key = 'organisation.readiness_items'")),
  check("p_96f4c03250fcedd7d2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_38232b629178b20791_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3f9ef96ec5bfc39a2c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e11558f5850ebdcf30_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d7b283d31b6e25af7b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_bb9a7fa43d91946718_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_7176d2de0dc26c9cae_ck", sql.raw("\"item_purpose\" IS NULL OR btrim(\"item_purpose\") <> ''")),
  check("p_c267f93c2b50155bb3_ck", sql.raw("\"responsible_function\" IS NULL OR btrim(\"responsible_function\") <> ''")),
  check("p_a3e437b1fb8c82b5a1_ck", sql.raw("\"due_on\" IS NULL OR isfinite(\"due_on\")")),
  check("p_fb042a530507cedea6_ck", sql.raw("\"recorded_state\" IS NULL OR btrim(\"recorded_state\") <> ''")),
  check("p_8ca11557140531d693_ck", sql.raw("\"resolution_note\" IS NULL OR btrim(\"resolution_note\") <> ''")),
  check("p_f09fb624ceecdb4887_ck", sql.raw("\"checked_at\" IS NULL OR isfinite(\"checked_at\")")),
  check("p_b559b62f1e2f3f11e7_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a596ad5659cf891714_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_c80fe557ee35263f29_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e5c31b6b108ffa8335_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_34b4a15ee0c4969c56_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_627953bd96d8915e51_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_21afb71d6afb57d934_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b61ca75b71b0f6cb30_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4b5cb696a429a5bd3b_fk","columns":["data_space_id","project_id"],"target":"organisation.opening_projects","targetColumns":["data_space_id","id"]},{"name":"p_d0bf4ff1f574279b61_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e37aa1be1cf74f5089_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3b235c617fc646536d_fk","columns":["recorded_state_version_id","recorded_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_bdd3c390f7e9b30a7a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("organisation.readiness_items", readinessItems);
