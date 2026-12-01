import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { integrationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const intakeBatches = integrationSchema.table("intake_batches", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  source_batch_reference: text("source_batch_reference"),
  digest: bytea("digest").notNull(),
  processing_state: text("processing_state").notNull(),
  source_control_total: numeric("source_control_total", { precision: 24, scale: 8 }),
  mapping_version_id: uuid("mapping_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  processing_state_version_id: uuid("processing_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_f5bb2d0ee319fbd936_ck", columns: [t.id] }),
  uniqueIndex("p_0f6ffc64bbb94e79bd_ix").on(t.public_id),
  uniqueIndex("p_0b626e2fe731379fd8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a0b02b1e17be124cc6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3f97c8b2c6b18e6599_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_cb031c6d31bf280040_ix").on(t.record_reference_id),
  index("p_4f10fca348d2867459_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2123547afa728ad250_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_00e2381776e900c121_ix").on(t.data_space_id, t.mapping_version_id, t.id),
  index("p_220bcb57ff2651e771_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_4ff8d66bd4dd69824d_ix").on(t.data_space_id, t.processing_state, t.created_at, t.id),
  check("p_9615c2b30c039d297e_ck", sql.raw("reference_kind_key = 'integration.intake_batches'")),
  check("p_5c2e6513efbfc3cbc6_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c27cbd0cbe56a0de02_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_049460dfb51fd2ef8c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_29787252612448a2b0_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_40b7bfd0a22ceac859_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_51efca509b99a37fcc_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_890f2b0550219ca7bf_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_71daafcf0bb4c79eb5_ck", sql.raw("\"source_batch_reference\" IS NULL OR btrim(\"source_batch_reference\") <> ''")),
  check("p_c698df3940be8588d2_ck", sql.raw("\"processing_state\" IS NULL OR btrim(\"processing_state\") <> ''")),
  check("p_788fb27b4ceeeb8f1d_ck", sql.raw("\"source_control_total\" IS NULL OR \"source_control_total\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_b1d7372cfe8ef5f4ef_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a19329c132928f91da_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2a1fda15cdb97603b7_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_07421a095898c9413a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ae23bd6c44cc78cfba_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f0934f410141ff5dd8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_eeb31044b93eb3abcb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_79deceadaac9d67a45_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5295b89b18e48ed902_fk","columns":["data_space_id","mapping_version_id"],"target":"integration.mapping_versions","targetColumns":["data_space_id","id"]},{"name":"p_19d07315be2a4d763f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ee49be59c063b76ae9_fk","columns":["processing_state_version_id","processing_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_02296af068deb03eb7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("integration.intake_batches", intakeBatches);
