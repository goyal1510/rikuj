import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const goodsReceiptItems = supplySchema.table("goods_receipt_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  received_quantity: numeric("received_quantity", { precision: 24, scale: 8 }).notNull(),
  accepted_quantity: numeric("accepted_quantity", { precision: 24, scale: 8 }),
  rejected_quantity: numeric("rejected_quantity", { precision: 24, scale: 8 }),
  quantity_unit: text("quantity_unit").notNull(),
  rejection_reason: text("rejection_reason"),
  receipt_id: uuid("receipt_id").notNull(),
  order_item_id: uuid("order_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_8a2e1e41e2e2139307_ck", columns: [t.id] }),
  uniqueIndex("p_10489d2d5c0a122dd8_ix").on(t.public_id),
  uniqueIndex("p_63baac887b27bd88b6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_43a0ed13faf7e3ccfa_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_61f34fc6ead902bfc9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3b0016bb6747984b3a_ix").on(t.record_reference_id),
  index("p_8b8ae7e301f079ba6f_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d1bc3599955f14bd27_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ac6d8e3ec9d2171699_ix").on(t.data_space_id, t.receipt_id, t.id),
  index("p_505ab86afbaf38ef59_ix").on(t.data_space_id, t.order_item_id, t.id).where(sql.raw("order_item_id IS NOT NULL")),
  index("p_330c2e256e0932113d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_80024465c940a86209_ck", sql.raw("reference_kind_key = 'supply.goods_receipt_items'")),
  check("p_206962405e1686cfeb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_48dbeb0774dd744386_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7d99fe0cccbb745f7b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d8bcb8fdc9a1d6af9d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2f3cc0b35b03bbf8da_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b5857f7ef68e57dff9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_67c6d9c534b21abb82_ck", sql.raw("\"received_quantity\" IS NULL OR \"received_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d80f7eba6af15de155_ck", sql.raw("\"accepted_quantity\" IS NULL OR \"accepted_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d648f8446a1bdcb992_ck", sql.raw("\"rejected_quantity\" IS NULL OR \"rejected_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_684df5fe6769927e8d_ck", sql.raw("\"quantity_unit\" IS NULL OR btrim(\"quantity_unit\") <> ''")),
  check("p_2b36eb38f7f430fa49_ck", sql.raw("\"rejection_reason\" IS NULL OR btrim(\"rejection_reason\") <> ''")),
  check("p_a98400ea2d0d13326e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_84c501f07da45eaf4c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ccf24aefb84164588f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_53ba3a01575ee9e64f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c36126604f58a871ae_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_16360ca8f68fd65022_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9d257e9ab901c402a2_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_27891dd1e6743f3c68_fk","columns":["data_space_id","receipt_id"],"target":"supply.goods_receipts","targetColumns":["data_space_id","id"]},{"name":"p_ab3e88a2867fc8b7a9_fk","columns":["data_space_id","order_item_id"],"target":"supply.purchase_order_items","targetColumns":["data_space_id","id"]},{"name":"p_3448ef7cb40f13483f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_db2627eb211937f038_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.goods_receipt_items", goodsReceiptItems);
