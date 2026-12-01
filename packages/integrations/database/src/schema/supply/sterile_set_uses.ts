import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sterileSetUses = supplySchema.table("sterile_set_uses", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  issued_at: timestamp("issued_at", { withTimezone: true, precision: 6, mode: "string" }),
  used_at: timestamp("used_at", { withTimezone: true, precision: 6, mode: "string" }),
  returned_at: timestamp("returned_at", { withTimezone: true, precision: 6, mode: "string" }),
  return_condition: text("return_condition"),
  set_id: uuid("set_id").notNull(),
  procedure_event_id: uuid("procedure_event_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c7d4b4f7723c016d06_ck", columns: [t.id] }),
  uniqueIndex("p_fde18d1d935a1cc5b7_ix").on(t.public_id),
  uniqueIndex("p_4b244582014cfa4450_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_55553bdf1df9feff53_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_5e7570751b5ed22b72_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e5d20a325996ad5874_ix").on(t.record_reference_id),
  index("p_9a545e573aa2cfa52c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7ba59f56902b1f998a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1ec233124e45a13859_ix").on(t.data_space_id, t.set_id, t.id),
  index("p_bb277f2ba09271e119_ix").on(t.data_space_id, t.procedure_event_id, t.id).where(sql.raw("procedure_event_id IS NOT NULL")),
  index("p_7642dca5ebbf7986a3_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6901ce6d194e370517_ck", sql.raw("reference_kind_key = 'supply.sterile_set_uses'")),
  check("p_712afa17f9c233c22e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b68844c363095fe226_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1d96c9f3bcb3b08952_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_7ad29b7825c1e08ab5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4242c8766bac840fe1_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e86fbde2f84bbc3566_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8500dec3e725130d24_ck", sql.raw("\"issued_at\" IS NULL OR isfinite(\"issued_at\")")),
  check("p_9f323b1cd238e8b307_ck", sql.raw("\"used_at\" IS NULL OR isfinite(\"used_at\")")),
  check("p_f0a96388a05070e7a4_ck", sql.raw("\"returned_at\" IS NULL OR isfinite(\"returned_at\")")),
  check("p_56f0a3e4e316ec02a6_ck", sql.raw("\"return_condition\" IS NULL OR btrim(\"return_condition\") <> ''")),
  check("p_bc78133239e1e6891f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1a2753a63843ac0ef8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_97db2d997c019c8b37_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_28b018f1b33bb2b20d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_12fd2ff6da9a8a2454_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fdbed00f1f2589ce1d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_46e793bb4e775f2ee9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_10a46b1ed6050c41cf_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e1ed508141cc4e56bc_fk","columns":["data_space_id","set_id"],"target":"supply.sterile_sets","targetColumns":["data_space_id","id"]},{"name":"p_e87c8ef668d5549281_fk","columns":["data_space_id","procedure_event_id"],"target":"hospital.procedure_events","targetColumns":["data_space_id","id"]},{"name":"p_3e1c1d3636aa46fc9a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4fc56af93dcd5a3ee0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.sterile_set_uses", sterileSetUses);
