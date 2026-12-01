import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const attendanceEvents = workforceSchema.table("attendance_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  entered_at: timestamp("entered_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_context: text("source_context"),
  correction_reason: text("correction_reason"),
  engagement_id: uuid("engagement_id").notNull(),
  roster_id: uuid("roster_id"),
  previous_event_id: uuid("previous_event_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7b15af588e5f7b0e80_ck", columns: [t.id] }),
  uniqueIndex("p_36da52de66e5d492a4_ix").on(t.public_id),
  uniqueIndex("p_c69f9e0b7cfd536535_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2383a5afeaf8ac9622_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_593774347fefe5bd8e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6b99e249d57cd9d4a9_ix").on(t.record_reference_id),
  index("p_ebcb1959f52fb9e38c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_74b35102fce63e1f61_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e67f137cb086e6642e_ix").on(t.data_space_id, t.engagement_id, t.id),
  index("p_dd7e8b6ccccbbd47e4_ix").on(t.data_space_id, t.roster_id, t.id).where(sql.raw("roster_id IS NOT NULL")),
  index("p_3e4798289b92e589cc_ix").on(t.data_space_id, t.previous_event_id, t.id).where(sql.raw("previous_event_id IS NOT NULL")),
  index("p_88df5e62ec97ebe8a6_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_911ee576f1710ebcf7_ck", sql.raw("reference_kind_key = 'workforce.attendance_events'")),
  check("p_bc75979d149622d5e2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_1b642ab598d72f92d9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a46aff709bd5bcbe2c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8a8c1758cd075fc060_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a7142a201a898047aa_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_be2c0ebea83e3fabce_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_dbe1174633067790fe_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_7ca07f55d0f30ad3cb_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_18585832ec0c7489e1_ck", sql.raw("\"entered_at\" IS NULL OR isfinite(\"entered_at\")")),
  check("p_7bfca53934abfdb1f6_ck", sql.raw("\"source_context\" IS NULL OR btrim(\"source_context\") <> ''")),
  check("p_11c716e37be3f44748_ck", sql.raw("\"correction_reason\" IS NULL OR btrim(\"correction_reason\") <> ''")),
  check("p_f20c0c9231aac73a47_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_164d95643c353c6058_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e3362d1fa0fc9e967c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9da4f5f2e03dd9b474_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_22dc17b841ca13f945_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_aa493da1e12fdc6fa8_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_8890bc672b4e6698e4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_78b5a202fb080d9ea7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_289ea8ebebc1e27afb_fk","columns":["data_space_id","engagement_id"],"target":"organisation.work_engagements","targetColumns":["data_space_id","id"]},{"name":"p_924fd77bab47d52f4c_fk","columns":["data_space_id","roster_id"],"target":"workforce.roster_entries","targetColumns":["data_space_id","id"]},{"name":"p_a5aee9af859fc981f5_fk","columns":["data_space_id","previous_event_id"],"target":"workforce.attendance_events","targetColumns":["data_space_id","id"]},{"name":"p_955af3bd41a66f83e5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_5ef33a924a8619e0b8_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e733cb16941390c747_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.attendance_events", attendanceEvents);
