import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { communicationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const deliveryAttempts = communicationSchema.table("delivery_attempts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  attempted_at: timestamp("attempted_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  delivered_at: timestamp("delivered_at", { withTimezone: true, precision: 6, mode: "string" }),
  acknowledged_at: timestamp("acknowledged_at", { withTimezone: true, precision: 6, mode: "string" }),
  delivery_state: text("delivery_state").notNull(),
  error_context: text("error_context"),
  source_message_reference: text("source_message_reference"),
  intent_id: uuid("intent_id").notNull(),
  operation_attempt_id: uuid("operation_attempt_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  delivery_state_version_id: uuid("delivery_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4f051d3dc93d149244_ck", columns: [t.id] }),
  uniqueIndex("p_b03fa92ac7765439e2_ix").on(t.public_id),
  uniqueIndex("p_8c38cfad499980b8dd_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c648bd5f58715249ae_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_b4a2ffe3b52115147d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_1308ab0a4c50c2dcbb_ix").on(t.record_reference_id),
  index("p_f3897b5a6c2e29abee_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_31a814b5c96d380d96_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_d55e02366c822763c0_ix").on(t.data_space_id, t.intent_id, t.id),
  index("p_ec6bb9351acf40e01e_ix").on(t.data_space_id, t.operation_attempt_id, t.id),
  index("p_a2fd8cdf8c9927b7a3_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_a890c1af0bd5408f9d_ix").on(t.data_space_id, t.delivery_state, t.created_at, t.id),
  check("p_4bb39f020eda2a0cba_ck", sql.raw("reference_kind_key = 'communication.delivery_attempts'")),
  check("p_37235c0a140b972138_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7e85459c0f91e8fc33_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_60fd9faad3191387ca_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9dbe28a7c35a7c3cf5_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_3e46d69e69829870c2_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9cf529617c7e71e1db_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_20f7762cba1ad282e3_ck", sql.raw("\"attempted_at\" IS NULL OR isfinite(\"attempted_at\")")),
  check("p_02e500f47c3346a3eb_ck", sql.raw("\"delivered_at\" IS NULL OR isfinite(\"delivered_at\")")),
  check("p_9460a5b7bf6260eb1b_ck", sql.raw("\"acknowledged_at\" IS NULL OR isfinite(\"acknowledged_at\")")),
  check("p_146ad6e3c36fb290b4_ck", sql.raw("\"delivery_state\" IS NULL OR btrim(\"delivery_state\") <> ''")),
  check("p_8497db4a805cbe935f_ck", sql.raw("\"error_context\" IS NULL OR btrim(\"error_context\") <> ''")),
  check("p_225063ed4846e28ba3_ck", sql.raw("\"source_message_reference\" IS NULL OR btrim(\"source_message_reference\") <> ''")),
  check("p_8b62945903c75f9c3a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_224059694f7556d4aa_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_f2ef7f0ad33b530b8b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e9e2a2e773382c0ff5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7b66cf98723741d8b8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a8a799213602b620eb_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1ae9f720131f0387e3_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3f701f527e9455c7a9_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b8085a75511583ffc3_fk","columns":["data_space_id","intent_id"],"target":"communication.notification_intents","targetColumns":["data_space_id","id"]},{"name":"p_27e9be620eb6f187cb_fk","columns":["data_space_id","operation_attempt_id"],"target":"integration.operation_attempts","targetColumns":["data_space_id","id"]},{"name":"p_9b6797f93a6f980e11_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3f1df3ad8afba47ce1_fk","columns":["delivery_state_version_id","delivery_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_4a618fa94e734ab2ab_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("communication.delivery_attempts", deliveryAttempts);
