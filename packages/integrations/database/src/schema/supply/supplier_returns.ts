import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const supplierReturns = supplySchema.table("supplier_returns", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  returned_quantity: numeric("returned_quantity", { precision: 24, scale: 8 }).notNull(),
  quantity_unit: text("quantity_unit").notNull(),
  dispatched_at: timestamp("dispatched_at", { withTimezone: true, precision: 6, mode: "string" }),
  acknowledged_at: timestamp("acknowledged_at", { withTimezone: true, precision: 6, mode: "string" }),
  return_reason: text("return_reason"),
  receipt_item_id: uuid("receipt_item_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_69b8343482e0797ef5_ck", columns: [t.id] }),
  uniqueIndex("p_3d67788db9a1bb5994_ix").on(t.public_id),
  uniqueIndex("p_fb56ed4234e081e1ff_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1a77662bb6d3cdd621_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_cb91bfec93c23917b0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e235f30c79f087c4b5_ix").on(t.record_reference_id),
  index("p_b761c5d5bc49597b83_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_221f8f863e9b97faa9_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_bda417b8bd3e51e3d3_ix").on(t.data_space_id, t.receipt_item_id, t.id),
  index("p_a8c004488cff4b6ae1_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_dbd203d08b06a8afeb_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7a8edb281c988240d9_ck", sql.raw("reference_kind_key = 'supply.supplier_returns'")),
  check("p_b305c152d3ff604867_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6af89bbad904a5b80d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_245eb0be009a1c4e35_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_92fd763a8db0a591fc_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_86ccd097bfba526a21_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ebca37d2d67cbe016c_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_88500e8b6431abe1a2_ck", sql.raw("\"returned_quantity\" IS NULL OR \"returned_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_6143fecffa53356195_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_2777facb7eb8cb6c2b_ck", sql.raw("\"dispatched_at\" IS NULL OR isfinite(\"dispatched_at\")")),
  check("p_9b0d5bb9094319d8be_ck", sql.raw("\"acknowledged_at\" IS NULL OR isfinite(\"acknowledged_at\")")),
  check("p_41e78caa73e9308e64_ck", sql.raw("\"return_reason\" IS NULL OR btrim(\"return_reason\") <> ''")),
  check("p_220c419b8f5add9944_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e6a3c7c5d5f653cf8f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2fc5068ca282edaa7e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8503f7bc0bb178c750_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e5d17024d36033e992_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ad509448af62e673a3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_cfbc0c7159e17a0a6b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_48466cf57fe321c97a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_9bcba75dfa0292999f_fk","columns":["data_space_id","receipt_item_id"],"target":"supply.goods_receipt_items","targetColumns":["data_space_id","id"]},{"name":"p_18d51f50e3f6431b56_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_01302730a8f6f560d8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_10ea842f3f571d277b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.supplier_returns", supplierReturns);
