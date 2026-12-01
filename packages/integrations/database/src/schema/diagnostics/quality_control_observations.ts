import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const qualityControlObservations = diagnosticsSchema.table("quality_control_observations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }),
  control_source_text: text("control_source_text").notNull(),
  value_text: text("value_text"),
  unit_text: text("unit_text"),
  recorded_disposition: text("recorded_disposition").notNull(),
  run_id: uuid("run_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_f503b068ccada04a0d_ck", columns: [t.id] }),
  uniqueIndex("p_e2ed0f7d8b3b5ed825_ix").on(t.public_id),
  uniqueIndex("p_c61e20c70534b70220_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4e6ebcb1082c4eb832_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6101a6b25f12b602dc_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_51f602411b6ac09edb_ix").on(t.record_reference_id),
  index("p_4c3b2d357cb3a7e69e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ba7fcb7ef92f6da045_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f0aa95d3323293475b_ix").on(t.data_space_id, t.run_id, t.id),
  index("p_ad330bbc07409c9edf_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_4ff8edda5c090523ad_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_06746b42ca1a1cabe5_ck", sql.raw("reference_kind_key = 'diagnostics.quality_control_observations'")),
  check("p_f35fea7e4f639e4fdd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1b434e4073c0322fc6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5ea94e1d360365ce0e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2df69d3446c3255e0a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_737b2f799b97ad0541_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8b90a3b8b60bcc4be6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9baac73e2d13160022_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_a96818d0458171c485_ck", sql.raw("\"control_source_text\" IS NULL OR btrim(\"control_source_text\") <> ''")),
  check("p_3c639eb76d8bc412f1_ck", sql.raw("\"value_text\" IS NULL OR btrim(\"value_text\") <> ''")),
  check("p_9586d4a70d9b2fe813_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_896a527599cce266cb_ck", sql.raw("\"recorded_disposition\" IS NULL OR btrim(\"recorded_disposition\") <> ''")),
  check("p_778eec4e74e7fe7136_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6c36aefe2763007a58_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a33d06117a64cb6816_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_695fc54c29d8ce21b4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3708b15dcd0b4e523a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8e16a9b61168489cf2_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1932580f26b4b93c6e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b75b78d98ffd2c8309_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f316b2e3d654f1c449_fk","columns":["data_space_id","run_id"],"target":"diagnostics.analysis_runs","targetColumns":["data_space_id","id"]},{"name":"p_6034b60e9e2158c504_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_867dfd69d6ca2759f3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ed1dfc84648dccdc91_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.quality_control_observations", qualityControlObservations);
