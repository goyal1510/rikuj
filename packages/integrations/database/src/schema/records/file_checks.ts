import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const fileChecks = recordsSchema.table("file_checks", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  check_kind: text("check_kind").notNull(),
  checked_at: timestamp("checked_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  result_code: text("result_code").notNull(),
  engine_version: text("engine_version").notNull(),
  failure_context: text("failure_context"),
  file_object_id: uuid("file_object_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  check_kind_version_id: uuid("check_kind_version_id").notNull(),
  result_code_version_id: uuid("result_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
  check_policy_revision: text("check_policy_revision").notNull(),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  safe_failure_code: text("safe_failure_code"),
}, t => [
  primaryKey({ name: "p_21acb465ccb72920a2_ck", columns: [t.id] }),
  uniqueIndex("p_bc2b5d2814b938b9ad_ix").on(t.public_id),
  uniqueIndex("p_b7f81687f43c127f6b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a937f123fc840622b4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c253526b87c5728010_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_45c35fb051bbb1d2fb_ix").on(t.record_reference_id),
  index("p_4dc2745ee9c9407cbd_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2169822525aa7caccd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_d186d1964c80288280_ix").on(t.data_space_id, t.file_object_id, t.id),
  index("p_4e520fc4cd6bc36835_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_598ff9017e98995844_ck", sql.raw("reference_kind_key = 'records.file_checks'")),
  check("p_3aada8ca678780a080_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5381a0b318eaf8e459_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_dc2c9adfe00251e58f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_37d7a94fad5401163d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_1b0dfc770f97ff6130_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4aa5bcfd4bb43bb1e3_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_88bdbbdbcf2e7426ba_ck", sql.raw("\"check_kind\" IS NULL OR btrim(\"check_kind\") <> ''")),
  check("p_8d3da82f7c37a16dc0_ck", sql.raw("\"checked_at\" IS NULL OR isfinite(\"checked_at\")")),
  check("p_5c1073a6e9ff87f121_ck", sql.raw("\"result_code\" IS NULL OR btrim(\"result_code\") <> ''")),
  check("p_e0b79220343e5e5c25_ck", sql.raw("\"engine_version\" IS NULL OR btrim(\"engine_version\") <> ''")),
  check("p_d4354d2f8b1b0798dc_ck", sql.raw("\"failure_context\" IS NULL OR btrim(\"failure_context\") <> ''")),
  check("p_88f8537fee4326d046_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d64064081bfdf8e885_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_92e83019617d1670aa_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3b842d4f56ee1b1b8e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_17cf9e0a9857c926d5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b7c274b5d0bc8f17c7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b2363150373b401a25_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f3d04e4a7a1fa86745_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c0c3fbf6bd2ca40331_fk","columns":["data_space_id","file_object_id"],"target":"records.file_objects","targetColumns":["data_space_id","id"]},{"name":"p_7d602d4d9e1e1a0367_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_018eb4e573d1425733_fk","columns":["check_kind_version_id","check_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_33648986676979373b_fk","columns":["result_code_version_id","result_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_a871a644cb8bc644e1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.file_checks", fileChecks);
