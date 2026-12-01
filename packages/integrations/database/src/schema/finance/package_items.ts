import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const packageItems = financeSchema.table("package_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  inclusion_kind: text("inclusion_kind").notNull(),
  quantity_basis: text("quantity_basis"),
  unit_basis: text("unit_basis"),
  item_limit_context: text("item_limit_context"),
  package_version_id: uuid("package_version_id").notNull(),
  tariff_item_id: uuid("tariff_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  inclusion_kind_version_id: uuid("inclusion_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_9661ed654b29552409_ck", columns: [t.id] }),
  uniqueIndex("p_9f97a6dbf5aa690bd0_ix").on(t.public_id),
  uniqueIndex("p_318353dc4df8265d8e_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0d4a7b7a987eab5e92_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_22bd522d72979ea963_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a395986b9a0f7098fb_ix").on(t.record_reference_id),
  index("p_ff1180258b90561c2d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d403bb043cac811432_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8b7e8371a6a2a484b0_ix").on(t.data_space_id, t.package_version_id, t.id),
  index("p_2983706e3f44917f7d_ix").on(t.data_space_id, t.tariff_item_id, t.id).where(sql.raw("tariff_item_id IS NOT NULL")),
  index("p_cad2ab7fba1138723f_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_99820785994f56cf04_ck", sql.raw("reference_kind_key = 'finance.package_items'")),
  check("p_5e24dba906a0fa12a1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c7a2baa10bb199ec90_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_329b0016b7647b2a10_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_dff9b3b1f6e91f9a78_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_176b36b2063b2db977_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_df9cad4b1ea5f4a182_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_db9eae0a86866bcff4_ck", sql.raw("\"inclusion_kind\" IS NULL OR btrim(\"inclusion_kind\") <> ''")),
  check("p_589e3281eabc83e59b_ck", sql.raw("\"quantity_basis\" IS NULL OR btrim(\"quantity_basis\") <> ''")),
  check("p_81cc0dc8f02163111a_ck", sql.raw("\"unit_basis\" IS NULL OR btrim(\"unit_basis\") <> ''")),
  check("p_713858e10f2c552f03_ck", sql.raw("\"item_limit_context\" IS NULL OR btrim(\"item_limit_context\") <> ''")),
  check("p_10258541cc43468ffd_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_cd83065efe769b5230_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3a9cd6169fbe5e2a57_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2506e21adcdd7b3f7d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9174325d7b39544288_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3a686c634682117153_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5d44c2187505586250_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4d3d6eadcd39e1dd28_fk","columns":["data_space_id","package_version_id"],"target":"finance.package_versions","targetColumns":["data_space_id","id"]},{"name":"p_2c4f14f54584e0d6c9_fk","columns":["data_space_id","tariff_item_id"],"target":"finance.tariff_items","targetColumns":["data_space_id","id"]},{"name":"p_512d09b8bff1adf494_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c5acf5575a112b46de_fk","columns":["inclusion_kind_version_id","inclusion_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_ad2250d69e65cba50a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.package_items", packageItems);
