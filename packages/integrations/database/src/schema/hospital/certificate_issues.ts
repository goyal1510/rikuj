import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const certificateIssues = hospitalSchema.table("certificate_issues", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  certificate_kind: text("certificate_kind").notNull(),
  issued_at: timestamp("issued_at", { withTimezone: true, precision: 6, mode: "string" }),
  issuer_reference: text("issuer_reference"),
  recipient_context: text("recipient_context"),
  death_record_id: uuid("death_record_id"),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  certificate_kind_version_id: uuid("certificate_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_f40f2855e350965666_ck", columns: [t.id] }),
  uniqueIndex("p_c8f43b3f8695fd0843_ix").on(t.public_id),
  uniqueIndex("p_45556662631c7f2e50_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d8c74ebc710b5f8784_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0fb8029c924e13c66a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_616501599c59264d8c_ix").on(t.record_reference_id),
  index("p_26b02fd81d8bc4afba_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_af91adc22197e76e8b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ccc9bcd3b4e4cf1b48_ix").on(t.data_space_id, t.death_record_id, t.id).where(sql.raw("death_record_id IS NOT NULL")),
  index("p_788d3c717bb5010c63_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_6ec39af5c8cfe4a649_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ecbecfc9f1d383bb46_ck", sql.raw("reference_kind_key = 'hospital.certificate_issues'")),
  check("p_65acc26d5f5365b505_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_eb36d0d5611b58c3b6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3cfc61f94a2b032851_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_cc5bb0d64e7621d6ab_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8da3b2ec9fe4158b33_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_38382b4ecb3b02a61b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_6f7c2d00e323ba17a8_ck", sql.raw("\"certificate_kind\" IS NULL OR btrim(\"certificate_kind\") <> ''")),
  check("p_d6417c681322d46066_ck", sql.raw("\"issued_at\" IS NULL OR isfinite(\"issued_at\")")),
  check("p_0f2807d5a2ef8246f7_ck", sql.raw("\"issuer_reference\" IS NULL OR btrim(\"issuer_reference\") <> ''")),
  check("p_6f394db7640e76ffa9_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_85754f0b15fb16b3c2_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_da3955e78153db497a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2064061b9939d7cbc9_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e96d7b731fadc9d083_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f04fa879f13afdee05_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a97d955dee0462a105_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_787d91d4a704254bb7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_85c2a814d326d68ec0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ced1e4b51110f78cb7_fk","columns":["data_space_id","death_record_id"],"target":"hospital.death_records","targetColumns":["data_space_id","id"]},{"name":"p_370b2fc996c33a59d5_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bfe4191fb7cd2f4619_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ffc2c7003a286e6b22_fk","columns":["certificate_kind_version_id","certificate_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e5703eb7ff3bf662ee_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.certificate_issues", certificateIssues);
