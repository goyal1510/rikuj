import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const studyReportLinks = diagnosticsSchema.table("study_report_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  reporting_scope: text("reporting_scope"),
  reading_context: text("reading_context"),
  study_id: uuid("study_id").notNull(),
  report_version_id: uuid("report_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_527c44ddcda3b83280_ck", columns: [t.id] }),
  uniqueIndex("p_3b6092380b2e60da98_ix").on(t.public_id),
  uniqueIndex("p_2bcb468021ce8e610a_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_15dc7542ac89bc5f36_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_be0f5fc438ee8c4973_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5d63aa6aa4a7c4db12_ix").on(t.record_reference_id),
  index("p_6203413f1def0c8913_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f11d14b73c1ba6a819_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_87f1311891776f905c_ix").on(t.data_space_id, t.report_version_id, t.id),
  index("p_69dec1b575de99c04a_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_2813a8dd51a3ebcace_ix").on(t.data_space_id, t.study_id, t.report_version_id),
  check("p_e23718c8814b4282c4_ck", sql.raw("reference_kind_key = 'diagnostics.study_report_links'")),
  check("p_fb5905c9833eff3053_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_45d1b7ae97c144b605_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7fad9a7acdfc553029_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bda379f5bc15509d5d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2e3493434eed073e3e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5f6f471ce519c53b5b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ca6f9adc6353875fe2_ck", sql.raw("\"reporting_scope\" IS NULL OR btrim(\"reporting_scope\") <> ''")),
  check("p_4696f170fce4090f12_ck", sql.raw("\"reading_context\" IS NULL OR btrim(\"reading_context\") <> ''")),
  check("p_0d9b781597f9b33ea0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_1f569497d19fc042db_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_58655cd649af0ab248_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_75cfdbd645cd19d9c8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fbcd56f3c6a1bfac0f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_816d28ddd966088f3b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_96e20f0065225db23d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_fc8c2725672733ff3a_fk","columns":["data_space_id","study_id"],"target":"diagnostics.imaging_studies","targetColumns":["data_space_id","id"]},{"name":"p_7bc6d3fb65c4bf66cc_fk","columns":["data_space_id","report_version_id"],"target":"diagnostics.report_versions","targetColumns":["data_space_id","id"]},{"name":"p_1991b0d34084d77515_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d30e20b97e5879975b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.study_report_links", studyReportLinks);
