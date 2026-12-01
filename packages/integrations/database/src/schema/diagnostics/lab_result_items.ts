import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const labResultItems = diagnosticsSchema.table("lab_result_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  result_text: text("result_text"),
  numeric_value: numeric("numeric_value", { precision: 30, scale: 10 }),
  unit_text: text("unit_text"),
  source_range_text: text("source_range_text"),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }),
  result_revision_reason: text("result_revision_reason"),
  test_item_id: uuid("test_item_id").notNull(),
  run_id: uuid("run_id"),
  previous_result_id: uuid("previous_result_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d05509d6d2e21be627_ck", columns: [t.id] }),
  uniqueIndex("p_9641a59928423284d5_ix").on(t.public_id),
  uniqueIndex("p_84474c91c0d79e8034_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3cb80702636faf0993_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_58670f9c678141af74_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_79153fd58f7e834859_ix").on(t.record_reference_id),
  index("p_3c1f3cb3d15457839a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_4458525b7fe2a7bdaf_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_eb15d934dbe56ebf0d_ix").on(t.data_space_id, t.test_item_id, t.id),
  index("p_472859da63724de3b6_ix").on(t.data_space_id, t.run_id, t.id).where(sql.raw("run_id IS NOT NULL")),
  index("p_a030b61117bf6a124c_ix").on(t.data_space_id, t.previous_result_id, t.id).where(sql.raw("previous_result_id IS NOT NULL")),
  index("p_ff6787979c9f28c48b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_5067d3222bd595ead7_ck", sql.raw("reference_kind_key = 'diagnostics.lab_result_items'")),
  check("p_3d6a07c3b86aa16d3b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_bfdcc68527711e0d50_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ca8baf999ebf0f5f97_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_af9b2baba2ae12c4e2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7ef415f22eae3f35de_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_fc46651f2abbccfe2b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_791e54a188d2e69999_ck", sql.raw("\"result_text\" IS NULL OR btrim(\"result_text\") <> ''")),
  check("p_a1924c01daa7acbc77_ck", sql.raw("\"numeric_value\" IS NULL OR \"numeric_value\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_5b705a388ece67fb5b_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_08acd50e3c33e94b5f_ck", sql.raw("\"source_range_text\" IS NULL OR btrim(\"source_range_text\") <> ''")),
  check("p_48ded8d30f5e344c8f_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_44d2629de30125d407_ck", sql.raw("\"result_revision_reason\" IS NULL OR btrim(\"result_revision_reason\") <> ''")),
  check("p_4541938588e3d1366f_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_77d641cd9e99285b40_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_c451b07030a5dc4c1a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c4f2c7ad660cb1cfbd_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_139f017015781b8be2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a9e7f520dc2d92a191_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5d3b0d01f923467e99_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_594328a3af12d7e2d7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f55132b10e9eb41206_fk","columns":["data_space_id","test_item_id"],"target":"diagnostics.lab_test_items","targetColumns":["data_space_id","id"]},{"name":"p_781456f9fb26ad0a12_fk","columns":["data_space_id","run_id"],"target":"diagnostics.analysis_runs","targetColumns":["data_space_id","id"]},{"name":"p_c753e3c5f11d83413a_fk","columns":["data_space_id","previous_result_id"],"target":"diagnostics.lab_result_items","targetColumns":["data_space_id","id"]},{"name":"p_c0e454dfe3f351d344_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_93172651a30f916c18_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.lab_result_items", labResultItems);
