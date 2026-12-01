import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const recallLotLinks = supplySchema.table("recall_lot_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  scope_basis: text("scope_basis"),
  quarantined_at: timestamp("quarantined_at", { withTimezone: true, precision: 6, mode: "string" }),
  disposition_context: text("disposition_context"),
  recall_id: uuid("recall_id").notNull(),
  lot_id: uuid("lot_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_62a0ba7d618dfcc2bd_ck", columns: [t.id] }),
  uniqueIndex("p_97a0d6e54370553bda_ix").on(t.public_id),
  uniqueIndex("p_4d1feb7564b201e52d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a685408e74370376f2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d766f3fdcfa1f2789e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2dd3f7b706f847ce88_ix").on(t.record_reference_id),
  index("p_10712a3fafd00d42b9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_3913315bc1db11a96f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8d191703a4f2f1f5da_ix").on(t.data_space_id, t.lot_id, t.id),
  index("p_1d78f4e24ae2dd46b4_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_89a01f3f143e450f51_ix").on(t.data_space_id, t.recall_id, t.lot_id),
  check("p_261ef35ff363158c2e_ck", sql.raw("reference_kind_key = 'supply.recall_lot_links'")),
  check("p_7a5f12ab9022b56be3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_a2f2e555f106724684_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b84a4a0b88472f3a03_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f9df61c84f1f49eada_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_877927508c035efaf9_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4c53181af68024fba8_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a44e06a379476b67e1_ck", sql.raw("\"scope_basis\" IS NULL OR btrim(\"scope_basis\") <> ''")),
  check("p_29bde1f57124d3b2de_ck", sql.raw("\"quarantined_at\" IS NULL OR isfinite(\"quarantined_at\")")),
  check("p_2af00689e0ba1f0ca7_ck", sql.raw("\"disposition_context\" IS NULL OR btrim(\"disposition_context\") <> ''")),
  check("p_8d891f2713e349dcd6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bc472465dff257dd66_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_34e8c4d408479ff475_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_cf31f9c16b9ea417bd_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3aec55d63a11945337_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_0ee962f094afb67ac2_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9ca8e6602d59258aa1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c5accf93f488fe1902_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6cf4d4839688c726ce_fk","columns":["data_space_id","recall_id"],"target":"supply.recall_events","targetColumns":["data_space_id","id"]},{"name":"p_2fd429b38f6f138371_fk","columns":["data_space_id","lot_id"],"target":"supply.stock_lots","targetColumns":["data_space_id","id"]},{"name":"p_19a73f40955259b1d3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fadbd8ee3c7489ea3b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.recall_lot_links", recallLotLinks);
