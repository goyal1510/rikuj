import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const functionalRecordings = diagnosticsSchema.table("functional_recordings", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  recording_kind: text("recording_kind").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  sample_unit: text("sample_unit"),
  source_method: text("source_method"),
  channel_context: text("channel_context"),
  study_id: uuid("study_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  recording_kind_version_id: uuid("recording_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a2e3a8c74f375e48a3_ck", columns: [t.id] }),
  uniqueIndex("p_c071c31b44d0d5c636_ix").on(t.public_id),
  uniqueIndex("p_9658cc7e7b62acfe0d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0b13bc9a623a2f3039_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4f5ee9beb7fd39efe3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_365d7fc62e886ef9f7_ix").on(t.record_reference_id),
  index("p_9950a168dac313bc15_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b1dffba1e8e870ea3c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_18ea1a6e53ff1677ce_ix").on(t.data_space_id, t.study_id, t.id),
  index("p_769c12f284ee779bcb_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_7f70b004683c76fd5b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ac7b0e1c31afb1e31b_ck", sql.raw("reference_kind_key = 'diagnostics.functional_recordings'")),
  check("p_55ce4ac09cb9c4f316_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_bf85779288f5f31b68_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_52c104fcdebd608163_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9bcc0a91fbc2be9e55_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_9007ee25418486b2e1_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_43099df6d3f736f733_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_becbbabc436f3532fe_ck", sql.raw("\"recording_kind\" IS NULL OR btrim(\"recording_kind\") <> ''")),
  check("p_543790af7539fa0a6d_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_df13727fd1b4bd6622_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_b3edc6b147b4924d9d_ck", sql.raw("\"sample_unit\" IS NULL OR btrim(\"sample_unit\") <> ''")),
  check("p_f6784795d77c614604_ck", sql.raw("\"source_method\" IS NULL OR btrim(\"source_method\") <> ''")),
  check("p_8623ff7f984a534acf_ck", sql.raw("\"channel_context\" IS NULL OR btrim(\"channel_context\") <> ''")),
  check("p_87b4fe0d898db6c41b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1374a58fb68b6752f3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5be3678325619d0016_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f43886a20d83208d9b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a7f0dc88e21b6c5442_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8854f46dbaf0556e98_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9178d1ef6ea551e0d6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ed5f418e8221c82ba7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5938ef1cf4b9ad3c46_fk","columns":["data_space_id","study_id"],"target":"diagnostics.imaging_studies","targetColumns":["data_space_id","id"]},{"name":"p_f0051c4475569f0c54_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_469eb0a9657e9ce136_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7ca475adadc4eaf985_fk","columns":["recording_kind_version_id","recording_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_02bfaca5dc16aa762e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.functional_recordings", functionalRecordings);
