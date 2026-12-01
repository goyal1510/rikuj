import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const stockCounts = supplySchema.table("stock_counts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  counted_at: timestamp("counted_at", { withTimezone: true, precision: 6, mode: "string" }),
  counted_quantity: numeric("counted_quantity", { precision: 24, scale: 8 }).notNull(),
  unit_code: text("unit_code").notNull(),
  variance_context: text("variance_context"),
  lot_id: uuid("lot_id").notNull(),
  location_id: uuid("location_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_48dfdcdce18029a772_ck", columns: [t.id] }),
  uniqueIndex("p_3ec0329c55affc93f0_ix").on(t.public_id),
  uniqueIndex("p_b57d682df0b693ddc7_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_13d2b1889b11e721e1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_b18db34299520a8e5f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_3d4d84765ad07ddae3_ix").on(t.record_reference_id),
  index("p_d1787bf7e2a06f684c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f10c256dbd13fda9cb_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0ac826c39e6a02e676_ix").on(t.data_space_id, t.lot_id, t.id),
  index("p_9477c471da48979a97_ix").on(t.data_space_id, t.location_id, t.id),
  index("p_a1e2f51af14c385c1d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7a1893cfb1513fb637_ck", sql.raw("reference_kind_key = 'supply.stock_counts'")),
  check("p_92ed9588472981d0f3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5260b68400f2647bcf_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c61f5e7fc60677cbb5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a6137cb9f5fb9ec542_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bc88411ded23865b26_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_cc3eee29b7daaefbd7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0d403c0a589006c11e_ck", sql.raw("\"counted_at\" IS NULL OR isfinite(\"counted_at\")")),
  check("p_53039c7b444d2a12b1_ck", sql.raw("\"counted_quantity\" IS NULL OR \"counted_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_4e491b6dddfc771a43_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_0b27363f21050aad14_ck", sql.raw("\"variance_context\" IS NULL OR btrim(\"variance_context\") <> ''")),
  check("p_6867f571a7013f738e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_edec8ca3f7a6dcd658_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_20bf5b226c2fc10548_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_862808bb45c28dd9eb_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e20cbd95adbe81190b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_5cd7faeb7f6fccd0b8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f2fbc2f205e06b2123_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_97e79a43e686fc1ee5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a1762476eff606832b_fk","columns":["data_space_id","lot_id"],"target":"supply.stock_lots","targetColumns":["data_space_id","id"]},{"name":"p_939a274fe243c21485_fk","columns":["data_space_id","location_id"],"target":"organisation.locations","targetColumns":["data_space_id","id"]},{"name":"p_33280b076f78bedfbd_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_7b526c3c1a7891a369_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e5d972ef66bee4cba6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.stock_counts", stockCounts);
