import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const stepAttempts = automationSchema.table("step_attempts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  step_key: text("step_key").notNull(),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  result_kind: text("result_kind").notNull(),
  request_digest: bytea("request_digest"),
  response_digest: bytea("response_digest"),
  tool_version: text("tool_version").notNull(),
  error_context: text("error_context"),
  run_id: uuid("run_id").notNull(),
  operation_attempt_id: uuid("operation_attempt_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  result_kind_version_id: uuid("result_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a690c52499e9e5f7b7_ck", columns: [t.id] }),
  uniqueIndex("p_2271cc3ede4f0dac33_ix").on(t.public_id),
  uniqueIndex("p_0d56c7a2c709cb9078_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5522b33aef47ca08ae_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_739a8e006355ecbf0c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_31ecafb68f67a8300f_ix").on(t.record_reference_id),
  index("p_f5811e0ba063cdb991_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_45a258b41bac055e03_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_db488f0e2b9be0d606_ix").on(t.data_space_id, t.run_id, t.id),
  index("p_028e5a344d2780425f_ix").on(t.data_space_id, t.operation_attempt_id, t.id).where(sql.raw("operation_attempt_id IS NOT NULL")),
  index("p_c3feb8607d1380aa9d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6ca7913e1f03d6e36d_ck", sql.raw("reference_kind_key = 'automation.step_attempts'")),
  check("p_c2ac412f79090a5c58_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8dba32b75af6a7c1c6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_15ea67f56cb0fc6fa5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_33f85341384a7e003d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_feae33a132ef3b35b3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_885e3e60643595fa16_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e994ab7150399f3172_ck", sql.raw("\"step_key\" IS NULL OR btrim(\"step_key\") <> ''")),
  check("p_098abba1ac0ea95b34_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_923bd0722a44233667_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_9bb01ea36eea305d12_ck", sql.raw("\"result_kind\" IS NULL OR btrim(\"result_kind\") <> ''")),
  check("p_eb6a23a91f0a082385_ck", sql.raw("\"tool_version\" IS NULL OR btrim(\"tool_version\") <> ''")),
  check("p_20590033c521c9ec15_ck", sql.raw("\"error_context\" IS NULL OR btrim(\"error_context\") <> ''")),
  check("p_d75372031b07302051_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_56093eb1cfcc2cf106_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_1bafbedecd8fe3ab02_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ac495fcd7d8199357c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_84bec2310c5266ce0d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b464ecab4544df425b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1e3c72f92549824b89_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_dfadd889e175a06a0e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_8e307fc3f1f00c03db_fk","columns":["data_space_id","run_id"],"target":"automation.runs","targetColumns":["data_space_id","id"]},{"name":"p_ace6cb856acb2573fe_fk","columns":["data_space_id","operation_attempt_id"],"target":"integration.operation_attempts","targetColumns":["data_space_id","id"]},{"name":"p_ef03844073eed31151_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e77d206631c38c2210_fk","columns":["result_kind_version_id","result_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_a42b6744cdc5c58248_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.step_attempts", stepAttempts);
