import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { bloodSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const screeningResults = bloodSchema.table("screening_results", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  screening_kind: text("screening_kind").notNull(),
  tested_at: timestamp("tested_at", { withTimezone: true, precision: 6, mode: "string" }),
  recorded_result: text("recorded_result"),
  method_context: text("method_context"),
  component_id: uuid("component_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  screening_kind_version_id: uuid("screening_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9fb7e7a20bd94e1a8a_ck", columns: [t.id] }),
  uniqueIndex("p_0a3c77108e169cc046_ix").on(t.public_id),
  uniqueIndex("p_a09bc6588968c5a843_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_17fc8f14eed03caa7d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_29c66576bbe1a8312f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8bb39cac2a991e5efa_ix").on(t.record_reference_id),
  index("p_8e71c5be9a2df7dd69_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5d85f514286c29bc62_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_606b69fa5207a3073d_ix").on(t.data_space_id, t.component_id, t.id),
  index("p_8a6108a66e9d67957f_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_2b26d6cfa13fe5f559_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_dbf5c66b9b78312597_ck", sql.raw("reference_kind_key = 'blood.screening_results'")),
  check("p_c8d595a487402fd9b7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_21179461c3d25f62eb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_dc662f91bae3a11b9d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ab7a5d1eaf10ae90cf_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_5f0570955376037462_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a0767602070c651e2d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b5e72cbd11364c2fd0_ck", sql.raw("\"screening_kind\" IS NULL OR btrim(\"screening_kind\") <> ''")),
  check("p_fc5eaad3eaa0bc2cd1_ck", sql.raw("\"tested_at\" IS NULL OR isfinite(\"tested_at\")")),
  check("p_a73b72b2627c19b8cf_ck", sql.raw("\"recorded_result\" IS NULL OR btrim(\"recorded_result\") <> ''")),
  check("p_5a07591713344fbd87_ck", sql.raw("\"method_context\" IS NULL OR btrim(\"method_context\") <> ''")),
  check("p_c779d678a62b08f11d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_548c94ab7dc825d5fe_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f97586b80724ca28cd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1af6c76461d3c45627_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_eb401595a2987dd24c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b63f1d4ec0721a2788_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_76e6d8aa5a58145d3e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b7c0bf9d690cff3cc6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c64c1fba148b5a439f_fk","columns":["data_space_id","component_id"],"target":"blood.components","targetColumns":["data_space_id","id"]},{"name":"p_9c35bad6c5027c3191_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6bf87fa3943542cf32_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_6451f504e2cdf28e84_fk","columns":["screening_kind_version_id","screening_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_c23583e1a998b28c55_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("blood.screening_results", screeningResults);
