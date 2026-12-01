import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const terminologyConcepts = referenceSchema.table("terminology_concepts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_code: text("source_code").notNull(),
  concept_kind: text("concept_kind").notNull(),
  preferred_display: text("preferred_display").notNull(),
  active_from: date("active_from", { mode: "string" }),
  active_until: date("active_until", { mode: "string" }),
  source_status: text("source_status"),
  release_id: uuid("release_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  concept_kind_version_id: uuid("concept_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_194beb78626ceb55e1_ck", columns: [t.id] }),
  uniqueIndex("p_64caa00be8f5ab9792_ix").on(t.public_id),
  uniqueIndex("p_d8da5a298573f502a8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_479997e3d3c4510ae5_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1b09b2aaed3d564b0f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5ccd85bff679f7b660_ix").on(t.record_reference_id),
  index("p_99d90437ee5ac8695d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_aec225bbd4a6fb284d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_00a39840806022f4d9_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_17731ae24578c26005_ix").on(t.data_space_id, t.release_id, t.source_code),
  check("p_f14425836291f45edc_ck", sql.raw("reference_kind_key = 'reference.terminology_concepts'")),
  check("p_18b2d842ae16b4dba4_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fcf2fa87de08709b4f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6e32422b9756bdf753_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0934744604bea1bdcf_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ea6415ad0ab361f82b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5c117cd59e8ed0f412_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e6377fb8526096b475_ck", sql.raw("\"source_code\" IS NULL OR btrim(\"source_code\") <> ''")),
  check("p_8a726f1662f3998899_ck", sql.raw("\"concept_kind\" IS NULL OR btrim(\"concept_kind\") <> ''")),
  check("p_622687f4c097bd8647_ck", sql.raw("\"preferred_display\" IS NULL OR btrim(\"preferred_display\") <> ''")),
  check("p_48076f7fe83187de54_ck", sql.raw("\"active_from\" IS NULL OR isfinite(\"active_from\")")),
  check("p_e24f885fdb7f021e73_ck", sql.raw("\"active_until\" IS NULL OR isfinite(\"active_until\")")),
  check("p_25db1df697b8795a9b_ck", sql.raw("\"source_status\" IS NULL OR btrim(\"source_status\") <> ''")),
  check("p_0f07a7d4de0d5db76d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_76ab030efefe120bb3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_82290a006df84a0810_ck", sql.raw("\"active_until\" IS NULL OR \"active_from\" IS NULL OR \"active_until\" > \"active_from\"")),
  ...foreignKeys(t, [{"name":"p_dadfadbfaf9aaef119_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f09164f8f4681a74bc_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_12269bef5859c6c0e0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_cc6e73cf2e6f8a9bc6_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9a90ec9b8e1ff7d49b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_6958f1d0e841153cdc_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_777ec559299304de5b_fk","columns":["data_space_id","release_id"],"target":"reference.terminology_releases","targetColumns":["data_space_id","id"]},{"name":"p_ff47a0a3c2f085dba0_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_440389e182dee3857c_fk","columns":["concept_kind_version_id","concept_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3a06529c345c045b9a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("reference.terminology_concepts", terminologyConcepts);
