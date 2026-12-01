import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const trainingRecords = workforceSchema.table("training_records", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  training_purpose: text("training_purpose").notNull(),
  attended_on: date("attended_on", { mode: "string" }),
  completed_on: date("completed_on", { mode: "string" }),
  result_context: text("result_context"),
  renewal_basis: text("renewal_basis"),
  engagement_id: uuid("engagement_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_77c092e17b5db08d29_ck", columns: [t.id] }),
  uniqueIndex("p_d886b74f09fa440a63_ix").on(t.public_id),
  uniqueIndex("p_5c6bca911f2ba6bfd7_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_071167ab24e3ec650b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_879e504d3602016108_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4a61c2d7432468ac36_ix").on(t.record_reference_id),
  index("p_c6721fd891e996fa5c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_08483a6205826da139_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_cebdb117ce5b5f0028_ix").on(t.data_space_id, t.engagement_id, t.id),
  index("p_7e4d5435a9c3f6e48f_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_e5a2b27ffec63a0e67_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c4926aaa3113846880_ck", sql.raw("reference_kind_key = 'workforce.training_records'")),
  check("p_cbd7f1bfd95e408f03_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5726c2923693eee679_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f4760bb974619d08fc_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_4573df086f2d04c567_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f659800dfb7d1583f8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e3d99a802555266c88_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3554fef501c8373ce1_ck", sql.raw("\"training_purpose\" IS NULL OR btrim(\"training_purpose\") <> ''")),
  check("p_0984ba655ca82ced76_ck", sql.raw("\"attended_on\" IS NULL OR isfinite(\"attended_on\")")),
  check("p_68523097ba34b0d279_ck", sql.raw("\"completed_on\" IS NULL OR isfinite(\"completed_on\")")),
  check("p_48c5cd63d39206153b_ck", sql.raw("\"result_context\" IS NULL OR btrim(\"result_context\") <> ''")),
  check("p_710acbdcc0d33b2911_ck", sql.raw("\"renewal_basis\" IS NULL OR btrim(\"renewal_basis\") <> ''")),
  check("p_0e17bb85aa9b119c31_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f12f6a9b5629a384b0_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_7470fcc13f8829c654_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_150e26430a24540b85_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d9f0cb7ef395034da4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2ae64af05aed6bfbac_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2c76184ea00ae8270d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d6e427dea69f4f47a9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a3d243c51b442429e9_fk","columns":["data_space_id","engagement_id"],"target":"organisation.work_engagements","targetColumns":["data_space_id","id"]},{"name":"p_ff40e9b9bfe324b03a_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_df78aaec4aaf84d2ae_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c9c90e1a279d4c698a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.training_records", trainingRecords);
