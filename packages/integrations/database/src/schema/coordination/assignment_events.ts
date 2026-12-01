import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const assignmentEvents = coordinationSchema.table("assignment_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  assignment_reason: text("assignment_reason"),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  work_item_id: uuid("work_item_id").notNull(),
  assignee_actor_id: uuid("assignee_actor_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_82cf91727f8a906cd9_ck", columns: [t.id] }),
  uniqueIndex("p_ce42bf2b23f9fe3cf9_ix").on(t.public_id),
  uniqueIndex("p_362810172bea56f6a6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7e3db5f92baa0faea8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_101510ea30d0cf7f0a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6e90c461099aee8d5f_ix").on(t.record_reference_id),
  index("p_bba84ef605e43d68b5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7048a48edec4f4a32f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_7570c24518752c1e54_ix").on(t.data_space_id, t.work_item_id, t.id),
  index("p_a9740837fa67e4a707_ix").on(t.data_space_id, t.assignee_actor_id, t.id).where(sql.raw("assignee_actor_id IS NOT NULL")),
  index("p_14975a87482cc9add8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1debb2c6490a6c3f84_ck", sql.raw("reference_kind_key = 'coordination.assignment_events'")),
  check("p_8d7ef5cb9c4a1f97a3_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0876493e1c4da25b4e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_217fdfcfd2d488d1ec_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_54c8eb52fc9fff3478_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f68995667e6b14c12e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e6856990bc66516dba_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_c9a53956a21032f947_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_ec7abc348e6fab8aa8_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_7c516a0c5df34e1db7_ck", sql.raw("\"assignment_reason\" IS NULL OR btrim(\"assignment_reason\") <> ''")),
  check("p_e8407ce8aab1fc2869_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_dd53d2f8dbd498c8f9_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_fcaa255b791f74c8f4_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e1408fb1d1ae7e2cc4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6b8aea667ae6272dd5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_25f0989847a9f0630f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_7a7ce7da013041e8c1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ad02c903d4c187209f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_045da830739740a01b_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_2d4e226c06a14365a3_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_82f0b129b7c67f7c6b_fk","columns":["assignee_actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b4c6f7d6060e521a69_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d7e6f070005282431f_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_512c384ddf0aa3d113_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.assignment_events", assignmentEvents);
