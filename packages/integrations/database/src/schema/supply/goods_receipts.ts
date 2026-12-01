import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const goodsReceipts = supplySchema.table("goods_receipts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  delivery_reference: text("delivery_reference"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }),
  receiving_context: text("receiving_context").notNull(),
  order_version_id: uuid("order_version_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_8c813071c4283fb002_ck", columns: [t.id] }),
  uniqueIndex("p_3b0461617594862ce2_ix").on(t.public_id),
  uniqueIndex("p_51a5b1d5dfd618dc77_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bca344a0d881ab9bd9_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a90c5b660299e313a8_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6e4da25d576470ee34_ix").on(t.record_reference_id),
  index("p_b40e3e2f30a6d2dab5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_eabce4da987204a0f0_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_d0f8dc599c41ec956a_ix").on(t.data_space_id, t.order_version_id, t.id).where(sql.raw("order_version_id IS NOT NULL")),
  index("p_8ae2c73821312b7e79_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_c26d64cd7d5de8fa37_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_37f3a9c40933217de8_ck", sql.raw("reference_kind_key = 'supply.goods_receipts'")),
  check("p_ff618911c8dee26182_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_575cf0b0e53896982f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0900d4f03c1c2703e7_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_520c07cf38249b730a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c606015097d0106d3c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_bbd6e3d1fd0e426b6f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_871cb6048d8fe343de_ck", sql.raw("\"delivery_reference\" IS NULL OR btrim(\"delivery_reference\") <> ''")),
  check("p_3815fa9f4db198d6ad_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_3c0d1331d2bf319f24_ck", sql.raw("\"receiving_context\" IS NULL OR btrim(\"receiving_context\") <> ''")),
  check("p_dc81dcaeb86d83553d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d3566730be076da276_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_69f42c00a500492c06_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8118955e01228c3375_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ded86c6c997c02a03b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_98b5a95626be9cb7ba_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f7da55658c5edfd635_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_cc817f1f575a86c499_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b58d5aad069c5bce53_fk","columns":["data_space_id","order_version_id"],"target":"supply.purchase_order_versions","targetColumns":["data_space_id","id"]},{"name":"p_b7de23b0fac927fb54_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_90a9a63771b8cab6e0_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ae3c411b80cfe511e3_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.goods_receipts", goodsReceipts);
