import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { bloodSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const components = bloodSchema.table("components", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  component_reference: text("component_reference").notNull(),
  component_kind: text("component_kind").notNull(),
  collected_at: timestamp("collected_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_expiry: text("source_expiry"),
  storage_context: text("storage_context"),
  donation_id: uuid("donation_id"),
  parent_component_id: uuid("parent_component_id"),
  specimen_id: uuid("specimen_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  component_kind_version_id: uuid("component_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_158a6c74ef258ca607_ck", columns: [t.id] }),
  uniqueIndex("p_a020c037c8dc90b025_ix").on(t.public_id),
  uniqueIndex("p_53fc73987bcec36c25_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_574147b56bfcff741b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_097f278477b6ebe497_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_20ef743868a77148b1_ix").on(t.record_reference_id),
  index("p_8bad094f27bc5455b1_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_dd111d18cec36514f9_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1eb8329054e4e44dde_ix").on(t.data_space_id, t.donation_id, t.id).where(sql.raw("donation_id IS NOT NULL")),
  index("p_ff04ef58734d07804a_ix").on(t.data_space_id, t.parent_component_id, t.id).where(sql.raw("parent_component_id IS NOT NULL")),
  index("p_d07f54aac8c16df1d8_ix").on(t.data_space_id, t.specimen_id, t.id).where(sql.raw("specimen_id IS NOT NULL")),
  index("p_5c413d66d6ba37ce29_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_e61e41f232430606db_ck", sql.raw("reference_kind_key = 'blood.components'")),
  check("p_f8378794eb96b9c10b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_76a752523695dc98f1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d53280bbd7b06a1f5a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a74ab266dfb94febdb_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4b462c9d1593272252_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7a9a78ca94602f90d7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_4b22a6fe22f67d96f8_ck", sql.raw("\"component_reference\" IS NULL OR btrim(\"component_reference\") <> ''")),
  check("p_cf6649e171ab7d1ffa_ck", sql.raw("\"component_kind\" IS NULL OR btrim(\"component_kind\") <> ''")),
  check("p_911850da274ec14b63_ck", sql.raw("\"collected_at\" IS NULL OR isfinite(\"collected_at\")")),
  check("p_6ffa34f512f84a765a_ck", sql.raw("\"source_expiry\" IS NULL OR btrim(\"source_expiry\") <> ''")),
  check("p_854d54f64d824226a8_ck", sql.raw("\"storage_context\" IS NULL OR btrim(\"storage_context\") <> ''")),
  check("p_a676c7b14fd75cca39_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_db3e09e79f7d621160_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a3a56961fe37a8f77c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_0ccd4b6d831f8b1418_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6e750e36f21995173b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1977ef7d5fff1c02b4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_25a135f83d7f7f128f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_90e29932dee28d3599_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c90851ac4b71414f81_fk","columns":["data_space_id","donation_id"],"target":"blood.donation_events","targetColumns":["data_space_id","id"]},{"name":"p_ccccba8fdc9b996168_fk","columns":["data_space_id","parent_component_id"],"target":"blood.components","targetColumns":["data_space_id","id"]},{"name":"p_406a6c9d905778735c_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_f1159ca576fccc8822_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_433e63e44b780c538a_fk","columns":["component_kind_version_id","component_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_70a2301e5e18551ed6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("blood.components", components);
