import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const renditionLinks = recordsSchema.table("rendition_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  transform_purpose: text("transform_purpose").notNull(),
  generated_at: timestamp("generated_at", { withTimezone: true, precision: 6, mode: "string" }),
  generator_version: text("generator_version").notNull(),
  derivation_context: text("derivation_context"),
  source_file_id: uuid("source_file_id").notNull(),
  derived_file_id: uuid("derived_file_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_be7c9ccec3c4ff9c42_ck", columns: [t.id] }),
  uniqueIndex("p_abcb247cbc5674685d_ix").on(t.public_id),
  uniqueIndex("p_d0e173a1f8f34884a8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_11f136888e23a6a33a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5369c7de709ec316b3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9a398767894a454e31_ix").on(t.record_reference_id),
  index("p_2df6e612143bc6bcd4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_478e04f435f0d9e838_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_82c1f61126a8989707_ix").on(t.data_space_id, t.source_file_id, t.id),
  index("p_1f496eaec52b110836_ix").on(t.data_space_id, t.derived_file_id, t.id),
  index("p_0019160fbf96489e6c_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_d61e64310e49ad8830_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_dd69a09db3dbbed891_ck", sql.raw("reference_kind_key = 'records.rendition_links'")),
  check("p_6686ae7b701601d0f6_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_927d6f70da7b699671_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_526af8cf333e0bfeab_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_67036922515c514a7c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_81014d79bd80109f56_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ff6ddc2415560b037d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ab337652d0e64ca810_ck", sql.raw("\"transform_purpose\" IS NULL OR btrim(\"transform_purpose\") <> ''")),
  check("p_e78cbf1c747c66e98e_ck", sql.raw("\"generated_at\" IS NULL OR isfinite(\"generated_at\")")),
  check("p_33a92f1248aa53b717_ck", sql.raw("\"generator_version\" IS NULL OR btrim(\"generator_version\") <> ''")),
  check("p_cee99259abf9349946_ck", sql.raw("\"derivation_context\" IS NULL OR btrim(\"derivation_context\") <> ''")),
  check("p_7275d9158a3410232d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2121e7827c86129737_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_42ceacc78f908aeb4b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_280054419dc172e9aa_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_16940be46b6e2214bc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_06cbe85c82661b8a80_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_765ace8accb0912c49_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_02c166fbad74b5ae43_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_645f4d46b8bccc32f8_fk","columns":["data_space_id","source_file_id"],"target":"records.file_objects","targetColumns":["data_space_id","id"]},{"name":"p_57964a487e68c7a1c7_fk","columns":["data_space_id","derived_file_id"],"target":"records.file_objects","targetColumns":["data_space_id","id"]},{"name":"p_82c618715939036238_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ec81ab25ba71ec0178_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f24e671cbf4e6c0c27_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.rendition_links", renditionLinks);
