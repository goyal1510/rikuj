import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const reportResultLinks = diagnosticsSchema.table("report_result_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  inclusion_purpose: text("inclusion_purpose").notNull(),
  source_section_label: text("source_section_label"),
  report_version_id: uuid("report_version_id").notNull(),
  result_item_id: uuid("result_item_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_d991975224cc6b6b6a_ck", columns: [t.id] }),
  uniqueIndex("p_f86dfb32a2381ed114_ix").on(t.public_id),
  uniqueIndex("p_18c5c14b63e8c8e49f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1f317fdb22f2c4069f_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_0a64502cb4a9b5bcf9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_719a50c91d57db3eaa_ix").on(t.record_reference_id),
  index("p_e8545a939ad441fadf_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1ddd1b89eae4287181_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_93dd6fef59663e4350_ix").on(t.data_space_id, t.result_item_id, t.id),
  index("p_243b40f11cdd46ed88_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_88796d9b5e76d92055_ix").on(t.data_space_id, t.report_version_id, t.result_item_id),
  check("p_444cc3400d01f92422_ck", sql.raw("reference_kind_key = 'diagnostics.report_result_links'")),
  check("p_ce944f8161e0c4a15f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_428ecf3bfa0ed495b3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_697dc425d8cca3964a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3258b48e1ee3c0059e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_921a3740c2a8162261_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_34ce512f813fecce99_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5cb7f70be9cee9f91e_ck", sql.raw("\"inclusion_purpose\" IS NULL OR btrim(\"inclusion_purpose\") <> ''")),
  check("p_e25009e6383a69390b_ck", sql.raw("\"source_section_label\" IS NULL OR btrim(\"source_section_label\") <> ''")),
  check("p_53a40928e9ca57ab1b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6622e7b366d5135523_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a1e691781aead70c39_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_91d671db4c2ca4f917_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a9bbf7f8eebfebbdf1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a1b29112ab9ae574f5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_eb2a444ae9818e03e4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_51419b428696389e71_fk","columns":["data_space_id","report_version_id"],"target":"diagnostics.report_versions","targetColumns":["data_space_id","id"]},{"name":"p_d68328e98b7a980601_fk","columns":["data_space_id","result_item_id"],"target":"diagnostics.lab_result_items","targetColumns":["data_space_id","id"]},{"name":"p_59b5d403d9207fcf92_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_30451646b21a039a96_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.report_result_links", reportResultLinks);
