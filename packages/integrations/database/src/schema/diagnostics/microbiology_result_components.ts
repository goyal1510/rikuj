import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const microbiologyResultComponents = diagnosticsSchema.table("microbiology_result_components", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  component_kind_code: text("component_kind_code").notNull(),
  organism_text: text("organism_text"),
  agent_text: text("agent_text"),
  result_text: text("result_text").notNull(),
  method_context: text("method_context"),
  source_unit: text("source_unit"),
  result_item_id: uuid("result_item_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  component_kind_code_version_id: uuid("component_kind_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_970515afe88c6c30ae_ck", columns: [t.id] }),
  uniqueIndex("p_4c4da374184a4cfd6a_ix").on(t.public_id),
  uniqueIndex("p_b2c0c6bfa7cc3e16c2_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f71d2b289f9dbaa378_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_78ee03e7d2f9b4e1de_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8e799357f3eba55b57_ix").on(t.record_reference_id),
  index("p_954da7c161a3ca7d98_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_bc31bf1721bc6924be_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6b69e10d7dabbe1925_ix").on(t.data_space_id, t.result_item_id, t.id),
  index("p_af4273dda4ad2ea7c2_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_af074a59f677260f9e_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c4901abcc59dafd6b5_ck", sql.raw("reference_kind_key = 'diagnostics.microbiology_result_components'")),
  check("p_bae2848e89ec5fb9c4_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_575212668764cef1c0_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_61c9d7267ddee78a3c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_613eac0594b360da45_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_15cb9fce09024d2641_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_48a42b4a78c17e08b6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_63b229cd839e950df0_ck", sql.raw("\"component_kind_code\" IS NULL OR btrim(\"component_kind_code\") <> ''")),
  check("p_6124fdc5c277d46042_ck", sql.raw("\"organism_text\" IS NULL OR btrim(\"organism_text\") <> ''")),
  check("p_b4618b50d6dea1d413_ck", sql.raw("\"agent_text\" IS NULL OR btrim(\"agent_text\") <> ''")),
  check("p_3f707f871c83a066a6_ck", sql.raw("\"result_text\" IS NULL OR btrim(\"result_text\") <> ''")),
  check("p_996dccf92c261526cc_ck", sql.raw("\"method_context\" IS NULL OR btrim(\"method_context\") <> ''")),
  check("p_c6277aee0973bf4ebd_ck", sql.raw("\"source_unit\" IS NULL OR btrim(\"source_unit\") <> ''")),
  check("p_06ce5d88adc011c921_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_dee93e102ae7e34dd0_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a928f4157806971b3b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ea5e4b310b2aecd001_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5b78df55fda3f384d3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e63b9ebea900db8b74_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d476a98fc7b82defe4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_8d56e8be92a05dc6aa_fk","columns":["data_space_id","result_item_id"],"target":"diagnostics.lab_result_items","targetColumns":["data_space_id","id"]},{"name":"p_5f36e26f1ae6c9ff27_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_982d24d49b1dd08fa2_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d22c505d262137d03b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_1bed13b32a30d2566b_fk","columns":["component_kind_code_version_id","component_kind_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.microbiology_result_components", microbiologyResultComponents);
