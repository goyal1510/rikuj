import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const assetCommissioningEvents = supplySchema.table("asset_commissioning_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_check_result: text("source_check_result"),
  warranty_context: text("warranty_context"),
  device_unit_id: uuid("device_unit_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d28419f4caa714b05b_ck", columns: [t.id] }),
  uniqueIndex("p_e3e8d4e4442f58ad22_ix").on(t.public_id),
  uniqueIndex("p_0a0c2c5bb2aae8f00a_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_6dda44c86b5c18026b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_859407ace4cc6c4182_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_21625c0c011d04398d_ix").on(t.record_reference_id),
  index("p_5f4cb23eeaebadd8eb_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1e3986e85a676c1505_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_36be4815836ae4bbd1_ix").on(t.data_space_id, t.device_unit_id, t.id),
  index("p_ef8f562df14f1a1143_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_cedc7630a390d6adc4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f0a04347e69f2caf98_ck", sql.raw("reference_kind_key = 'supply.asset_commissioning_events'")),
  check("p_8793da1e9c1859fc49_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f0b652d289121bbc6e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e3edaf20778efed27a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_f62f0218434c4e4784_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8d2d7208aa696166e0_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d413bcd0cdc4375d1d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_27c7957bc62d4e769d_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_6cfd3e14f5f4824d97_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_10bad3e5ce1522ba44_ck", sql.raw("\"source_check_result\" IS NULL OR btrim(\"source_check_result\") <> ''")),
  check("p_f4cc404b7d78959eb9_ck", sql.raw("\"warranty_context\" IS NULL OR btrim(\"warranty_context\") <> ''")),
  check("p_b773221b5b858be26b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5f28f021bed44928f4_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_63990b5b791507f8db_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_af2ee293d4e2c0270c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_03380ddc5cee73e0bf_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_444a7af593bef9feff_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a164519546c101c7cb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_add96c3f1c535bb4b9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_af7946e391d3c6eac8_fk","columns":["data_space_id","device_unit_id"],"target":"supply.device_units","targetColumns":["data_space_id","id"]},{"name":"p_ed02cbaf34262f5056_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_ce974704beeb3e8648_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_46aa725f70ad1e750d_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_23812cfd1812ff59ca_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.asset_commissioning_events", assetCommissioningEvents);
