import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supplySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sterilisationCycles = supplySchema.table("sterilisation_cycles", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  cycle_reference: text("cycle_reference").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  release_state: text("release_state").notNull(),
  release_recorded_at: timestamp("release_recorded_at", { withTimezone: true, precision: 6, mode: "string" }),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  release_state_version_id: uuid("release_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6dd0a33eab584616a4_ck", columns: [t.id] }),
  uniqueIndex("p_a3bee051aa771fc3a9_ix").on(t.public_id),
  uniqueIndex("p_8da99e751555e91836_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c73929be1c09da10f7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_525f8a0a68b0d36320_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f72f6249ed7d28b748_ix").on(t.record_reference_id),
  index("p_6e0c46289dcf151c35_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_fba67f365236f14408_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_7f7bcaf836ab5afdc1_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_3e77f21891e81f9546_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f905ebed84c44e86e1_ck", sql.raw("reference_kind_key = 'supply.sterilisation_cycles'")),
  check("p_c79ff44edbe1059ff1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e684b01d4f86ec64e8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_37b3b8e812791b763f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6424f9bcab51307b52_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a5376c94f7393f3fce_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c60747ffda71c746bf_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5a6c1150699b9cf117_ck", sql.raw("\"cycle_reference\" IS NULL OR btrim(\"cycle_reference\") <> ''")),
  check("p_d1f4a1cff03135d768_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_d0aa452f6775502e0c_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_85e1bda18fb5662622_ck", sql.raw("\"release_state\" IS NULL OR btrim(\"release_state\") <> ''")),
  check("p_aa258ad9ff8c6ec258_ck", sql.raw("\"release_recorded_at\" IS NULL OR isfinite(\"release_recorded_at\")")),
  check("p_a02a7fabf02067494f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_52b7cb80815a7397b4_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ff3e36dd3ad3b73bfc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8e72f5d81cc9165f39_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e81d8daa8c41f98712_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_fb387dd326953af8cf_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1fb40712dc71f01cbe_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_30d333a5658fa91df0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_96818324e1fadec8d3_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_54e566422f816578ad_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f87dc6d9efb58a29ed_fk","columns":["release_state_version_id","release_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_229b62dbb420b0be51_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("supply.sterilisation_cycles", sterilisationCycles);
