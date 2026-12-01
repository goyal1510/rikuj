import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const labTestItems = diagnosticsSchema.table("lab_test_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  test_source_code: text("test_source_code"),
  test_description: text("test_description").notNull(),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  intended_reporting_context: text("intended_reporting_context"),
  outsourced_context: text("outsourced_context"),
  accession_id: uuid("accession_id").notNull(),
  order_item_id: uuid("order_item_id"),
  specimen_id: uuid("specimen_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  test_source_code_version_id: uuid("test_source_code_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_971ab4b077822d5408_ck", columns: [t.id] }),
  uniqueIndex("p_82d2cc6a9f0468b89e_ix").on(t.public_id),
  uniqueIndex("p_7fee421ebca116fbde_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_978d54d6106d569327_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c4862d31af715b6678_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_88727efeb780318d73_ix").on(t.record_reference_id),
  index("p_2945da3e8d71d12605_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_cf986a54968642a144_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_90b6878385fbb3839c_ix").on(t.data_space_id, t.accession_id, t.id),
  index("p_1a941ad65b2bfdfea8_ix").on(t.data_space_id, t.order_item_id, t.id).where(sql.raw("order_item_id IS NOT NULL")),
  index("p_74601a77c1f57a06bb_ix").on(t.data_space_id, t.specimen_id, t.id).where(sql.raw("specimen_id IS NOT NULL")),
  index("p_d4c5770ce0bbac6ba4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_dfca9a9ef7365b1af5_ck", sql.raw("reference_kind_key = 'diagnostics.lab_test_items'")),
  check("p_940e14676dffd082dc_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7269eacaef7dfae6bd_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9d0c1363d1dd616b66_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_30bab1e87546352dfa_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_049327663f59657c1d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_bc82890b5f4a272ca8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_84579261b3eb1c76a6_ck", sql.raw("\"test_source_code\" IS NULL OR btrim(\"test_source_code\") <> ''")),
  check("p_746b4cd3b4f027f27a_ck", sql.raw("\"test_description\" IS NULL OR btrim(\"test_description\") <> ''")),
  check("p_600e37948109466e99_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_c977d580aef60c8ddf_ck", sql.raw("\"intended_reporting_context\" IS NULL OR btrim(\"intended_reporting_context\") <> ''")),
  check("p_94331901990c04e2f6_ck", sql.raw("\"outsourced_context\" IS NULL OR btrim(\"outsourced_context\") <> ''")),
  check("p_6669ca62b92fe06f48_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6b5ab75ba301efef71_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ee0252d3ab777a1b1d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e745287a130234ea74_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2331938e2f4e819980_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3ad316b6d867cbf865_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e2f8a4e3e8d5092bec_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3a6edf7c90ddcc9c23_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_dd5b7920c86abfd2a8_fk","columns":["data_space_id","accession_id"],"target":"diagnostics.lab_accessions","targetColumns":["data_space_id","id"]},{"name":"p_9b19a4d99acb61a4bf_fk","columns":["data_space_id","order_item_id"],"target":"clinical.order_items","targetColumns":["data_space_id","id"]},{"name":"p_feb527c373ab3e831e_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_a423f3b18505ef2e09_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2a973bbff5f0337634_fk","columns":["test_source_code_version_id","test_source_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_bd55336fcc101e3d9a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.lab_test_items", labTestItems);
