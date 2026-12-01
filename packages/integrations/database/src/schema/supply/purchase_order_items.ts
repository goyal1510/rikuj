import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const purchaseOrderItems = supplySchema.table("purchase_order_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  ordered_quantity: numeric("ordered_quantity", { precision: 24, scale: 8 }).notNull(),
  quantity_unit: text("quantity_unit").notNull(),
  unit_price: numeric("unit_price", { precision: 24, scale: 6 }),
  price_currency: text("price_currency"),
  source_price_unit: text("source_price_unit"),
  order_version_id: uuid("order_version_id").notNull(),
  product_id: uuid("product_id"),
  request_item_id: uuid("request_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_867eb4f22fda6e5ea9_ck", columns: [t.id] }),
  uniqueIndex("p_bdba9fae72dec5ee07_ix").on(t.public_id),
  uniqueIndex("p_4f817db02f70c74a84_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ed52c9c0ad2ccc5e0c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_e2e8158a378e15ce70_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_81d792793bef75d42b_ix").on(t.record_reference_id),
  index("p_934378107a44545d5e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6e0b4a4a770f396c99_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c6fb58fe62a97abd64_ix").on(t.data_space_id, t.order_version_id, t.id),
  index("p_612426dd0596322561_ix").on(t.data_space_id, t.product_id, t.id).where(sql.raw("product_id IS NOT NULL")),
  index("p_1a846e73ffcb8a7580_ix").on(t.data_space_id, t.request_item_id, t.id).where(sql.raw("request_item_id IS NOT NULL")),
  index("p_a705c07a5d529c6609_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f05d7a039215570906_ck", sql.raw("reference_kind_key = 'supply.purchase_order_items'")),
  check("p_a91e739aa70288681f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_25c115d4de40b7fcf5_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5e387534f0700924d0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_de8dd8a54804d60be6_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_36219ece193c91e155_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_60368190c673ed8b53_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_ffefc5252c2ad7240a_ck", sql.raw("\"ordered_quantity\" IS NULL OR \"ordered_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c26fbb479ea9ddde23_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_2cabb27a95afaa4aed_ck", sql.raw("\"unit_price\" IS NULL OR \"unit_price\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_8cf8d416a3e8e9e9d6_ck", sql.raw("\"price_currency\" IS NULL OR btrim(\"price_currency\") <> ''")),
  check("p_0e4511128bd7ac693e_ck", sql.raw("\"source_price_unit\" IS NULL OR btrim(\"source_price_unit\") <> ''")),
  check("p_d99a6b6c26103336b4_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_5f463d55230c562d7a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_df5eda0d1216899d81_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_11a2daacd420073f52_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_27f50251079f67b931_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5231765a93558e8eb7_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f15642f9a8245feb6c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_60d2a27480b07d2d7d_fk","columns":["data_space_id","order_version_id"],"target":"supply.purchase_order_versions","targetColumns":["data_space_id","id"]},{"name":"p_b1f268de24de757cc0_fk","columns":["data_space_id","product_id"],"target":"catalogue.product_definitions","targetColumns":["data_space_id","id"]},{"name":"p_2dc001dcc4388bfb94_fk","columns":["data_space_id","request_item_id"],"target":"supply.purchase_request_items","targetColumns":["data_space_id","id"]},{"name":"p_99896062585c1c0169_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_66666d070053776f43_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.purchase_order_items", purchaseOrderItems);
