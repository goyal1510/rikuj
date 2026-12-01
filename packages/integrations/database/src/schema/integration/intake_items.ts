import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { integrationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const intakeItems = integrationSchema.table("intake_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_row_reference: text("source_row_reference").notNull(),
  source_digest: bytea("source_digest").notNull(),
  validation_result: text("validation_result").notNull(),
  error_context: text("error_context"),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  batch_id: uuid("batch_id").notNull(),
  context_reference_id: uuid("context_reference_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2a31df591ede1e6035_ck", columns: [t.id] }),
  uniqueIndex("p_e29045631b8110d70f_ix").on(t.public_id),
  uniqueIndex("p_bb78c2022f514ff5c4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5f51d8db72b616777c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_691fcdcd867e575e7a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4768fd00e23a3b488b_ix").on(t.record_reference_id),
  index("p_66818f058fd2be82d5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e188753fbdcbb29d32_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_32ca8dd8e9aea451db_ix").on(t.data_space_id, t.batch_id, t.id),
  index("p_796ca9ca3d9b9d5867_ix").on(t.data_space_id, t.context_reference_id, t.id).where(sql.raw("context_reference_id IS NOT NULL")),
  index("p_a24fbe44a9feebcf05_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4165195bbf931d7c6a_ck", sql.raw("reference_kind_key = 'integration.intake_items'")),
  check("p_2faa39bc7cdf72436f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8145a74d19910c239c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ceb218669731bbab51_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_db8768a682e2bc689f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6609bf3d8513312129_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4edf3f2bf0a02a90f6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_cb66801bf6f7f204c7_ck", sql.raw("\"source_row_reference\" IS NULL OR btrim(\"source_row_reference\") <> ''")),
  check("p_aeabbe9c0907c22a42_ck", sql.raw("\"validation_result\" IS NULL OR btrim(\"validation_result\") <> ''")),
  check("p_9d1bff07aecacc09ac_ck", sql.raw("\"error_context\" IS NULL OR btrim(\"error_context\") <> ''")),
  check("p_314a7c36e091e9d04d_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_e1a88acdc845bf49b1_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e9529fec1692a72250_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_cc7e39c6571a647061_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_863566fdf66e43d9fa_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3d17cbe0536b5d33a4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3a60f0af7e475c35e0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9c98d4fdf6d800a42f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_55e563a97c9733ad86_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ab51271142b4c1992a_fk","columns":["data_space_id","batch_id"],"target":"integration.intake_batches","targetColumns":["data_space_id","id"]},{"name":"p_8f8b16c46da06d5f14_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_4fb18cb2c2d12dd82b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_34b7b352081f16e375_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("integration.intake_items", intakeItems);
