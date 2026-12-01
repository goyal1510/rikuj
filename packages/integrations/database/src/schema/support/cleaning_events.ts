import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const cleaningEvents = supportSchema.table("cleaning_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  cleaning_purpose: text("cleaning_purpose").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  checked_at: timestamp("checked_at", { withTimezone: true, precision: 6, mode: "string" }),
  check_result: text("check_result"),
  service_request_id: uuid("service_request_id").notNull(),
  location_id: uuid("location_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_856bb120e32d80b2b7_ck", columns: [t.id] }),
  uniqueIndex("p_926d56b8ce78b45f19_ix").on(t.public_id),
  uniqueIndex("p_08dca15c81b2ad4890_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_733908306d77c759f6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_dd220c7e295cab9623_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_81487a22c7fd6b9690_ix").on(t.record_reference_id),
  index("p_2a33f9eb38a712d3b9_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7c5efdbe36583e523d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2dd2a6883647cbc76b_ix").on(t.data_space_id, t.service_request_id, t.id),
  index("p_3bb057103341ca77a4_ix").on(t.data_space_id, t.location_id, t.id).where(sql.raw("location_id IS NOT NULL")),
  index("p_f3b413406a19b6f7bc_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b7cd9155d966d473fa_ck", sql.raw("reference_kind_key = 'support.cleaning_events'")),
  check("p_aba90197a496a38977_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b366d5545d894ee18d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b6c8ad9267df4df7f7_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_65138027f4140f390b_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_83af8768ee8a17e3ff_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0f68e52a37af164b9e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b5473dc1838ea2907f_ck", sql.raw("\"cleaning_purpose\" IS NULL OR btrim(\"cleaning_purpose\") <> ''")),
  check("p_a82bdfcdf5f4ee2c2b_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_01b45938c3fbd60122_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_4229a40043f1118b14_ck", sql.raw("\"checked_at\" IS NULL OR isfinite(\"checked_at\")")),
  check("p_37ad1961b153543555_ck", sql.raw("\"check_result\" IS NULL OR btrim(\"check_result\") <> ''")),
  check("p_d5001338fbe568c4ab_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5917a027534852d882_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_72acbdb3fd0ac1c47a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b57370af01e644d110_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8e297fa92a71802918_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_3ba7725b71ad664fc6_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e35b658eb373d62757_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_c5fac81c0103fc7b25_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0edcdd29a9d5a7061a_fk","columns":["data_space_id","service_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_03e7ff4777710d948b_fk","columns":["data_space_id","location_id"],"target":"organisation.locations","targetColumns":["data_space_id","id"]},{"name":"p_b4d0563dd29a93d2b5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1a84ec869e38832e8d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.cleaning_events", cleaningEvents);
