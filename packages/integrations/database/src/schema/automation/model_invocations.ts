import { uuid, text, timestamp, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const modelInvocations = automationSchema.table("model_invocations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  model_identifier: text("model_identifier").notNull(),
  prompt_version: text("prompt_version").notNull(),
  input_digest: bytea("input_digest").notNull(),
  output_digest: bytea("output_digest"),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  ended_at: timestamp("ended_at", { withTimezone: true, precision: 6, mode: "string" }),
  token_counts: jsonb("token_counts").$type<unknown>(),
  cost_context: text("cost_context"),
  run_id: uuid("run_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_f1f645c693e0934696_ck", columns: [t.id] }),
  uniqueIndex("p_3ff4243d1338e81d1c_ix").on(t.public_id),
  uniqueIndex("p_642bd598efeb9fde3d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_99ddbfff0932118e03_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_d520769a0ed57ee95a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_21c428e79e45e7165c_ix").on(t.record_reference_id),
  index("p_bb5f3586d71f1c13c1_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f8152b34ebd3477fbd_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_656d2c78ac601febd0_ix").on(t.data_space_id, t.run_id, t.id),
  index("p_94c59ae24948a5ff66_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_c39cf5bfe09ffaf92c_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f731600f85f4479bab_ck", sql.raw("reference_kind_key = 'automation.model_invocations'")),
  check("p_5feb5855c0caea6567_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7747db895b56b82e95_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5d2e32d702800e9199_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_54ee8622ca7a1074b3_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_1e4039f27b56022ef3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_48f7fbf616219868f3_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b9a5cb5627d16bf2d0_ck", sql.raw("\"model_identifier\" IS NULL OR btrim(\"model_identifier\") <> ''")),
  check("p_99f6160920e3ceb9b5_ck", sql.raw("\"prompt_version\" IS NULL OR btrim(\"prompt_version\") <> ''")),
  check("p_dd2f302fc47a139737_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_82373865e8028ff2ff_ck", sql.raw("\"ended_at\" IS NULL OR isfinite(\"ended_at\")")),
  check("p_5914a4c14fb3bcce38_ck", sql.raw("\"cost_context\" IS NULL OR btrim(\"cost_context\") <> ''")),
  check("p_388404a8a3a2fb13d6_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c9561a90863be4e7bf_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_927493edcb72a891ef_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f228e9336e645c5bd6_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e6ed1630f923bae151_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f07413a61209ef7d4d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_4ecc5ba32b2717a8d2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_dcc61c28a285a40e4e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_abf8e11e8728550066_fk","columns":["data_space_id","run_id"],"target":"automation.runs","targetColumns":["data_space_id","id"]},{"name":"p_60143ee09e595908a7_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e192b0903a715458f7_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d6a768a7c3e21110b7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.model_invocations", modelInvocations);
