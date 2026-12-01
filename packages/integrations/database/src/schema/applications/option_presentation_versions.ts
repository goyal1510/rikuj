import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const optionPresentationVersions = applicationsSchema.table("option_presentation_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  display_label: text("display_label").notNull(),
  colour_token: text("colour_token").notNull(),
  icon_key: text("icon_key"),
  effective_from_at: timestamp("effective_from_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  effective_until_at: timestamp("effective_until_at", { withTimezone: true, precision: 6, mode: "string" }),
  option_value_id: uuid("option_value_id").notNull(),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7e356561c55aa7f82a_ck", columns: [t.id] }),
  uniqueIndex("p_2344e6ca3883310aa6_ix").on(t.public_id),
  uniqueIndex("p_9065a5816f52bf70cd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_296c826e9670154008_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7cb8b609676549db7c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2def1b8a33d0e111b5_ix").on(t.record_reference_id),
  index("p_88a7a15d1016a84b56_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_346a6593a20d9e02e7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a4df27fa13dfb0185c_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_533452f1be52044578_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a8e414aaf8c826fea3_ck", sql.raw("reference_kind_key = 'applications.option_presentation_versions'")),
  check("p_88c66764bbb978c4b0_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0ed880823d256471d4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2ad673b963d130cb75_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_cf0c91e60b97317b14_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_059866d1b018b18c74_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e231a9a4565e3b6685_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b0162f6b87bbbaa0f9_ck", sql.raw("\"display_label\" IS NULL OR btrim(\"display_label\") <> ''")),
  check("p_e48a713536f771f087_ck", sql.raw("\"colour_token\" IS NULL OR btrim(\"colour_token\") <> ''")),
  check("p_925a4ba04025aafc17_ck", sql.raw("\"icon_key\" IS NULL OR btrim(\"icon_key\") <> ''")),
  check("p_c8091421f362044b0d_ck", sql.raw("\"effective_from_at\" IS NULL OR isfinite(\"effective_from_at\")")),
  check("p_9530c621b1e88a0165_ck", sql.raw("\"effective_until_at\" IS NULL OR isfinite(\"effective_until_at\")")),
  check("p_19d7d9e9ef5c4ba074_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d004c5783ae92d7c9e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8c80c7d95ee07e0957_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6bfead34f5b3c23110_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5552c718c5fbd5c875_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_35754fbf6dc56b8696_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c9804029faa70eaff6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_db1ff60ed1b4d4e172_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5ae9e60deee07e6bd4_fk","columns":["option_value_id"],"target":"reference.code_values","targetColumns":["id"]},{"name":"p_17d009f900c0ea0274_fk","columns":["data_space_id","previous_version_id"],"target":"applications.option_presentation_versions","targetColumns":["data_space_id","id"]},{"name":"p_f1943625f00a78a63d_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ddacfca6a680c56a9f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.option_presentation_versions", optionPresentationVersions);
