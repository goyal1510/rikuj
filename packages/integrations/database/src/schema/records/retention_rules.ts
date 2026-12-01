import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const retentionRules = recordsSchema.table("retention_rules", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  rule_purpose: text("rule_purpose").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  timing_basis: text("timing_basis").notNull(),
  source_duration_text: text("source_duration_text").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b6c21fb07dddc90d28_ck", columns: [t.id] }),
  uniqueIndex("p_29aaeaae066b6949bf_ix").on(t.public_id),
  uniqueIndex("p_ed6d4f89b4d7a64044_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b243ed76ce572fd5e6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0a21b767dedcfdd3c6_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a8395e411e3652bb1b_ix").on(t.record_reference_id),
  index("p_5e0f8ab0a2648544c6_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c074899550313371c4_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_15748cf284a5cd7d78_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_663935c163b37a5e9b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b5260ba045ab347b46_ck", sql.raw("reference_kind_key = 'records.retention_rules'")),
  check("p_be98090ac6e92a07a8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1a46eaae4cf3f23dfe_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_576fd8576f18c13bea_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e32005c160e5d50ec9_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_cbb160f2ab2c81f215_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_23e1e469a79f1af505_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_04b487320a3dc80636_ck", sql.raw("\"rule_purpose\" IS NULL OR btrim(\"rule_purpose\") <> ''")),
  check("p_b3d93652423b7bbedd_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_42a2aab2e6c0fbee8e_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_7499480677d40d9ac6_ck", sql.raw("\"timing_basis\" IS NULL OR btrim(\"timing_basis\") <> ''")),
  check("p_4bc1e4babedecff324_ck", sql.raw("\"source_duration_text\" IS NULL OR btrim(\"source_duration_text\") <> ''")),
  check("p_97e0a7cbf894a5fc23_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_fad9a8a94f1f1e3baa_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_cfdbbc1b96d214f745_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_e803174fb59c8915b1_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f98468b6343f0270e7_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c3ecfbb3391b943bb1_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6e264f123a19a4069b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c330e1c446564c5c71_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c7d9d6ba291b90ee3e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_923ade9337bbc94bda_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0bb315ccee1b4e2b70_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8a44f74c09aa621148_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.retention_rules", retentionRules);
