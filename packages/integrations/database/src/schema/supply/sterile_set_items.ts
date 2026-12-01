import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sterileSetItems = supplySchema.table("sterile_set_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  quantity: numeric("quantity", { precision: 24, scale: 8 }).notNull(),
  unit_code: text("unit_code").notNull(),
  included_from: text("included_from"),
  removed_at: timestamp("removed_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_item_context: text("source_item_context"),
  set_id: uuid("set_id").notNull(),
  device_unit_id: uuid("device_unit_id"),
  product_id: uuid("product_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6ee61615e9e02ace3e_ck", columns: [t.id] }),
  uniqueIndex("p_a3dea03dbba464cfd8_ix").on(t.public_id),
  uniqueIndex("p_8c91111b3b414a65fa_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_966cb4894fd445a924_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c0d17ca39ae5b8ed07_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5f73fea00a86799ca2_ix").on(t.record_reference_id),
  index("p_ea835799d2fa37f218_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3e2124d150c3c38983_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3cc9d8875c79f581ad_ix").on(t.data_space_id, t.set_id, t.id),
  index("p_6315ea441b45458b0c_ix").on(t.data_space_id, t.device_unit_id, t.id).where(sql.raw("device_unit_id IS NOT NULL")),
  index("p_86411b289e50a49d78_ix").on(t.data_space_id, t.product_id, t.id).where(sql.raw("product_id IS NOT NULL")),
  index("p_4df6089f30698725a4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_63c4710a3d4fcd62e1_ck", sql.raw("reference_kind_key = 'supply.sterile_set_items'")),
  check("p_f00120d896d90f3deb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6610e3ced9b74a7c51_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_799de27d4456a067e9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_da7cde75d288f6b145_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_9547a4b0f9f15e865b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a2b3ea5c00906f322d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_660e966af13fc762f7_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_60fc4738933dabecf9_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_3110609a0df3f4b10d_ck", sql.raw("\"included_from\" IS NULL OR btrim(\"included_from\") <> ''")),
  check("p_e692739559eefc1b73_ck", sql.raw("\"removed_at\" IS NULL OR isfinite(\"removed_at\")")),
  check("p_ec47aa3a64f9eba6a4_ck", sql.raw("\"source_item_context\" IS NULL OR btrim(\"source_item_context\") <> ''")),
  check("p_b1b0f10785da9b9aa6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_9a91a87b34e180cd41_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_acaadb9f001f65d7f0_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f82e9dc53782d3c291_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_183528443032f6f735_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_69f84163e0173889c7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_239ca8c038087b08e7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1a6ddd466a43050a60_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5376307ad888e4ac0a_fk","columns":["data_space_id","set_id"],"target":"supply.sterile_sets","targetColumns":["data_space_id","id"]},{"name":"p_fd2f9f1a29ae8f985c_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_f1592f0d08aba3902c_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_8b5fe2e4f72da9e6b8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_855b241fa5f9428bbc_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_bdea1b643d54d46c1e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.sterile_set_items", sterileSetItems);
