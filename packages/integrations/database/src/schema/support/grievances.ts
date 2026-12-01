import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const grievances = supportSchema.table("grievances", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  complaint_purpose: text("complaint_purpose").notNull(),
  complainant_context: text("complainant_context").notNull(),
  response_due_at: timestamp("response_due_at", { withTimezone: true, precision: 6, mode: "string" }),
  response_context: text("response_context"),
  context_reference_id: uuid("context_reference_id"),
  conversation_id: uuid("conversation_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_813450b9c5c24a5fef_ck", columns: [t.id] }),
  uniqueIndex("p_82e238501d5906df43_ix").on(t.public_id),
  uniqueIndex("p_5088068cf7e43ee161_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_79e84d18456a7d2d15_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a16a3c2f2796d49d79_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_22c0ddf43dfa05f24a_ix").on(t.record_reference_id),
  index("p_05bf3b627b1aee88fa_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1628899eab51e845e3_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_252ab4e4bfb3ab226c_ix").on(t.data_space_id, t.context_reference_id, t.id).where(sql.raw("context_reference_id IS NOT NULL")),
  index("p_f2832807c0f5d28e4e_ix").on(t.data_space_id, t.conversation_id, t.id).where(sql.raw("conversation_id IS NOT NULL")),
  index("p_1178e76ddaa2f4682b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_81be2c3b2ce8b69406_ck", sql.raw("reference_kind_key = 'support.grievances'")),
  check("p_ee7dba58d47c198a64_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f6e8fb93e6c5805d9b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6e0d7badcaecaf72fc_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5256cedab73294d239_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ac688c6b4ff12027d4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3c39c119302bea6ccc_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_bc3f8c97b1ddf88538_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_e2d530044423413366_ck", sql.raw("\"complaint_purpose\" IS NULL OR btrim(\"complaint_purpose\") <> ''")),
  check("p_b9b45b5fb9da7de074_ck", sql.raw("\"complainant_context\" IS NULL OR btrim(\"complainant_context\") <> ''")),
  check("p_8b102df877df4149e6_ck", sql.raw("\"response_due_at\" IS NULL OR isfinite(\"response_due_at\")")),
  check("p_26a4ca79fd391663b1_ck", sql.raw("\"response_context\" IS NULL OR btrim(\"response_context\") <> ''")),
  check("p_bbcddda75e94f0ccbc_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b9edb23547b3e56e4f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_491441c56779644194_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b0433fc9404e9ce14b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d3f6e44e8966d6e26d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_dbd19e5681d7fa41f6_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7882a2ce09d7a95664_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2c42b593969ec9ed9b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_337426d09091bcbc72_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_7a4ef001817bae88dc_fk","columns":["data_space_id","conversation_id"],"target":"coordination.conversations","targetColumns":["data_space_id","id"]},{"name":"p_7906be181d8f9c808a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_182839fe92d3883fc0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.grievances", grievances);
