import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { pharmacySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dispensedItems = pharmacySchema.table("dispensed_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  supplied_quantity: numeric("supplied_quantity", { precision: 24, scale: 8 }).notNull(),
  supplied_unit: text("supplied_unit").notNull(),
  substitution_basis: text("substitution_basis"),
  supply_status: text("supply_status"),
  source_price_basis: text("source_price_basis"),
  dispensing_id: uuid("dispensing_id").notNull(),
  prescription_item_id: uuid("prescription_item_id"),
  stock_lot_id: uuid("stock_lot_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  stock_movement_id: uuid("stock_movement_id"),
}, t => [
  primaryKey({ name: "p_a51083389747c7f80c_ck", columns: [t.id] }),
  uniqueIndex("p_fc0cd29d8e8e9c283d_ix").on(t.public_id),
  uniqueIndex("p_c7ad3690ffab181579_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_eb34f2ba4ad0b95d2b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a5d78646052b808cd6_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_182c9df50a35560f21_ix").on(t.record_reference_id),
  index("p_ee50f8a2a554a3d992_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e197161d23ee2ef5dc_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ea2308fed3d4f63f6c_ix").on(t.data_space_id, t.dispensing_id, t.id),
  index("p_737ba45c97b2ad0c2f_ix").on(t.data_space_id, t.prescription_item_id, t.id).where(sql.raw("prescription_item_id IS NOT NULL")),
  index("p_ccc7a4751b0240b30a_ix").on(t.data_space_id, t.stock_lot_id, t.id).where(sql.raw("stock_lot_id IS NOT NULL")),
  index("p_c13e7e6d8ccf12acf6_ix").on(t.data_space_id, t.stock_movement_id, t.id).where(sql.raw("stock_movement_id IS NOT NULL")),
  index("p_5391ca534258d1cf28_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e03a6d66238c80b2c0_ck", sql.raw("reference_kind_key = 'pharmacy.dispensed_items'")),
  check("p_90cc7e786ae7e905ee_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1f887286d5b5a5537a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_77e05f0aa4f418eb9a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6fedca0bad6d1faacb_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6e5fcb27dad2742b02_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7d06a9598151019c39_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9d8638c2f88a91ae10_ck", sql.raw("\"supplied_quantity\" IS NULL OR \"supplied_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_f17663024514efc2ab_ck", sql.raw("\"supplied_unit\" IS NULL OR btrim(\"supplied_unit\") <> ''")),
  check("p_0de7f6b9c86f085bcc_ck", sql.raw("\"substitution_basis\" IS NULL OR btrim(\"substitution_basis\") <> ''")),
  check("p_aa16f5a0c8dadc2f80_ck", sql.raw("\"supply_status\" IS NULL OR btrim(\"supply_status\") <> ''")),
  check("p_bb84e86ab866cfb5e2_ck", sql.raw("\"source_price_basis\" IS NULL OR btrim(\"source_price_basis\") <> ''")),
  check("p_9fc45f0accdfca96a7_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_103292404a10dfed7d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0002f7597aa2bb3297_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fd30a664d94bd97dc4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_664e31a9dd9910b2ea_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_459df472364dcd2913_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_fe64d133c84f21ab5b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e7b3e9fc650eb83662_fk","columns":["data_space_id","dispensing_id"],"target":"pharmacy.dispensing_events","targetColumns":["data_space_id","id"]},{"name":"p_82efd2c1f79efcbfc3_fk","columns":["data_space_id","prescription_item_id"],"target":"clinical.prescription_items","targetColumns":["data_space_id","id"]},{"name":"p_dca65cbbb8b52dff9c_fk","columns":["data_space_id","stock_lot_id"],"target":"supply.stock_lots","targetColumns":["data_space_id","id"]},{"name":"p_17447206383624be18_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fed11df9f96e52d1a7_fk","columns":["data_space_id","stock_movement_id"],"target":"supply.stock_movements","targetColumns":["data_space_id","id"]},{"name":"p_618050bc5398bbd51b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("pharmacy.dispensed_items", dispensedItems);
