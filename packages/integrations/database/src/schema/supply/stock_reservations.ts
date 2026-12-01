import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const stockReservations = supplySchema.table("stock_reservations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  reserved_quantity: numeric("reserved_quantity", { precision: 24, scale: 8 }).notNull(),
  unit_code: text("unit_code").notNull(),
  reserved_from: timestamp("reserved_from", { withTimezone: true, precision: 6, mode: "string" }),
  released_at: timestamp("released_at", { withTimezone: true, precision: 6, mode: "string" }),
  reservation_purpose: text("reservation_purpose").notNull(),
  lot_id: uuid("lot_id").notNull(),
  order_item_id: uuid("order_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_15fb9a17e8f30bb09d_ck", columns: [t.id] }),
  uniqueIndex("p_ff2a90cccb886f9a0d_ix").on(t.public_id),
  uniqueIndex("p_a71e38637b0d638270_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_66c81eb19985f5cdb2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_84f6b407a22bb4fe91_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_33dbf661fd5158d631_ix").on(t.record_reference_id),
  index("p_54fe808119a58c795b_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_567c813727f0b8cc61_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c8739207fb85cdb0bf_ix").on(t.data_space_id, t.lot_id, t.id),
  index("p_f3d48362d8516d394c_ix").on(t.data_space_id, t.order_item_id, t.id).where(sql.raw("order_item_id IS NOT NULL")),
  index("p_65342552ce88d4ec31_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_98e75fbe0a89840b4c_ck", sql.raw("reference_kind_key = 'supply.stock_reservations'")),
  check("p_ef920f966692c9637c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_eebc09c17babffab3c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d5a6a5cb637a3eec98_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3329281ab436575468_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_e3eab795c976d704da_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1b4ce2fcbe301e3126_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3ea30782f9061b3d1e_ck", sql.raw("\"reserved_quantity\" IS NULL OR \"reserved_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_9edfa04b7073070583_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_305c9f8f80e3b58f31_ck", sql.raw("\"reserved_from\" IS NULL OR isfinite(\"reserved_from\")")),
  check("p_28ce3a01c774001d99_ck", sql.raw("\"released_at\" IS NULL OR isfinite(\"released_at\")")),
  check("p_55dc07443d762cbbcb_ck", sql.raw("\"reservation_purpose\" IS NULL OR btrim(\"reservation_purpose\") <> ''")),
  check("p_12bd5528b9e6d4fd21_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ff34f0b29010bb8485_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d1cee18aa82453aeab_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_54a5bcacbaf5bbf60f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ed5acf1870777f97e2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_33ba94ec6a4fda8177_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7b7ff952fec9028910_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c651f4e251024779d0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b12dc9a8cae2076bea_fk","columns":["data_space_id","lot_id"],"target":"supply.stock_lots","targetColumns":["data_space_id","id"]},{"name":"p_00e86cb88ed2beea62_fk","columns":["data_space_id","order_item_id"],"target":"clinical.order_items","targetColumns":["data_space_id","id"]},{"name":"p_7394d615c35e1941b6_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e386371394ad4c1580_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_def69a9e0d658f0d69_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.stock_reservations", stockReservations);
