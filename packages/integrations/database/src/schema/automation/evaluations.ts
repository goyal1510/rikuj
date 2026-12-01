import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const evaluations = automationSchema.table("evaluations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  task_kind: text("task_kind").notNull(),
  baseline_context: text("baseline_context").notNull(),
  measured_error: numeric("measured_error", { precision: 24, scale: 8 }),
  measured_review_time: numeric("measured_review_time", { precision: 24, scale: 8 }),
  correction_cost_context: text("correction_cost_context"),
  evaluated_at: timestamp("evaluated_at", { withTimezone: true, precision: 6, mode: "string" }),
  outcome_context: text("outcome_context").notNull(),
  definition_version_id: uuid("definition_version_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  task_kind_version_id: uuid("task_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_420319018f76200457_ck", columns: [t.id] }),
  uniqueIndex("p_ce36bca0e56acb6995_ix").on(t.public_id),
  uniqueIndex("p_fd59aec4379b682020_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_daa1493e77dce5ea99_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_50615503b94d198d75_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_af2c9f863771974b2a_ix").on(t.record_reference_id),
  index("p_f3b84118b56951d644_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e17e146787b44a12bf_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0b50e74de3edae9bb3_ix").on(t.data_space_id, t.definition_version_id, t.id),
  index("p_957ccf1d5fec737b38_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_8ba60cb72cb8f0afce_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_cbdbd956af3ad3cf1b_ck", sql.raw("reference_kind_key = 'automation.evaluations'")),
  check("p_5c330f842701a3d1c9_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_246d01b923fd1ef934_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e79ca857cb7446b01a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d9520c80b01570f885_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_20dd7197ba3d7a0581_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_01ad77a945c29aba63_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_465e0cf9ce061af3ab_ck", sql.raw("\"task_kind\" IS NULL OR btrim(\"task_kind\") <> ''")),
  check("p_ff61828b08616f0d09_ck", sql.raw("\"baseline_context\" IS NULL OR btrim(\"baseline_context\") <> ''")),
  check("p_72e04fb86a209146fb_ck", sql.raw("\"measured_error\" IS NULL OR \"measured_error\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c055f785066ab62b5e_ck", sql.raw("\"measured_review_time\" IS NULL OR \"measured_review_time\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_3c82342ffc946b6cc9_ck", sql.raw("\"correction_cost_context\" IS NULL OR btrim(\"correction_cost_context\") <> ''")),
  check("p_6fa676a96fb0c9f5cc_ck", sql.raw("\"evaluated_at\" IS NULL OR isfinite(\"evaluated_at\")")),
  check("p_3994c8abfc0ce7abd2_ck", sql.raw("\"outcome_context\" IS NULL OR btrim(\"outcome_context\") <> ''")),
  check("p_8a4e7fc41b0172b44c_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c254ad2aaef4a98a0c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f1a14c7500bdc0edec_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_14a844268769d730cf_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f89dff2d42675dc4ec_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a9fe6134b145822de7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1d3fa90400cc1fe227_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2ab73253e1cf203774_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ac49b9ddddd3817d95_fk","columns":["data_space_id","definition_version_id"],"target":"automation.definition_versions","targetColumns":["data_space_id","id"]},{"name":"p_106c8779c421a421fc_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_a623d51f812372799f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_36df0ef2c83f159519_fk","columns":["task_kind_version_id","task_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_fbd5ca19ab5fd48089_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.evaluations", evaluations);
