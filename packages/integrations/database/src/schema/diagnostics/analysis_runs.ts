import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const analysisRuns = diagnosticsSchema.table("analysis_runs", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  run_reference: text("run_reference").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  method_version_context: text("method_version_context").notNull(),
  processing_result: text("processing_result"),
  device_unit_id: uuid("device_unit_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_68b2a478d24294f474_ck", columns: [t.id] }),
  uniqueIndex("p_592ba7515fc8ac2c6e_ix").on(t.public_id),
  uniqueIndex("p_bfabd2c98c6a87f6cf_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1b1ef55e29ea4e2a6d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_253d51f71a70948b85_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_01e91b7401947e0865_ix").on(t.record_reference_id),
  index("p_6ba411e37885b73a72_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_13fc6f7db024707a33_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_53fdc056afe72050a4_ix").on(t.data_space_id, t.device_unit_id, t.id).where(sql.raw("device_unit_id IS NOT NULL")),
  index("p_260a173e4426dc6c25_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7a4f1eec7df092bd76_ck", sql.raw("reference_kind_key = 'diagnostics.analysis_runs'")),
  check("p_44a931701adf466c17_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d4d4ba2495ed71c83e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d2eed240dce6576320_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5b6c07b47939dfb8ff_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_46c15adf2811596ec7_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c0670c90fa20f6cde5_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_de91e881918b8cc9ff_ck", sql.raw("\"run_reference\" IS NULL OR btrim(\"run_reference\") <> ''")),
  check("p_03ff398e0b2d35b5e0_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_e80220bac53ec8e055_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_734013356df77ffd27_ck", sql.raw("\"method_version_context\" IS NULL OR btrim(\"method_version_context\") <> ''")),
  check("p_c5ee6194428ab09d7b_ck", sql.raw("\"processing_result\" IS NULL OR btrim(\"processing_result\") <> ''")),
  check("p_11fd5a62059f718810_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_22b4ba83b2f08a7f6a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8e1f7abceafe6cc710_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_cf3f04d8c3c329808b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2a0f440e92f67f77c2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e2793d0d148be48fb4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2b0e5266298dc14a1f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_489d6bfb0afc638d0b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_73f230250132df1789_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_939988a591fbf34d56_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3777f2196ea4e409e1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.analysis_runs", analysisRuns);
