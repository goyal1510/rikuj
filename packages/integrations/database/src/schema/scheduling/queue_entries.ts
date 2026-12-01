import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { schedulingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const queueEntries = schedulingSchema.table("queue_entries", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  token_reference: text("token_reference"),
  entered_at: timestamp("entered_at", { withTimezone: true, precision: 6, mode: "string" }),
  requested_priority_context: text("requested_priority_context"),
  current_routing_state: text("current_routing_state"),
  queue_id: uuid("queue_id").notNull(),
  attendance_id: uuid("attendance_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  current_routing_state_version_id: uuid("current_routing_state_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4c8493d3617c7fc5ac_ck", columns: [t.id] }),
  uniqueIndex("p_662186c65c7c2523b3_ix").on(t.public_id),
  uniqueIndex("p_63b978002ee5af2679_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_7933e1e2c10e788ca3_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_87f8f784168241b19a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ba9b30cf609fdff1b5_ix").on(t.record_reference_id),
  index("p_8f0a75f5973b5c31b8_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d03597dfc87db32d8e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_05026f3777f820376d_ix").on(t.data_space_id, t.queue_id, t.id),
  index("p_bcc71b784c140bc5af_ix").on(t.data_space_id, t.attendance_id, t.id),
  index("p_29f8e2faf32d41d3fa_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_89ba93bff6223852e0_ck", sql.raw("reference_kind_key = 'scheduling.queue_entries'")),
  check("p_69cf882e04e1d91922_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e3d1529947c0a289be_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3bb8fb143a2b583462_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3a8f49d3d3875a0242_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_24ebe025986faa1d93_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_093769a66613cd068e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_26cd8c0e8d8aea956d_ck", sql.raw("\"token_reference\" IS NULL OR btrim(\"token_reference\") <> ''")),
  check("p_2e7a0becba3d205ad7_ck", sql.raw("\"entered_at\" IS NULL OR isfinite(\"entered_at\")")),
  check("p_c35f2eb374175563ac_ck", sql.raw("\"requested_priority_context\" IS NULL OR btrim(\"requested_priority_context\") <> ''")),
  check("p_79b9f4aedec5396a0e_ck", sql.raw("\"current_routing_state\" IS NULL OR btrim(\"current_routing_state\") <> ''")),
  check("p_a58feb17feba33163e_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_86be7ccd69d659f1e8_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_16edb1cb94709ddb39_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3db78435c8d763d8d4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_eea20e2c757af10506_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b5726e650a826adf20_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e5f69399895cf7c343_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_722c1e4e1a17c6560f_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_3b793b6b501d09b0f8_fk","columns":["data_space_id","queue_id"],"target":"scheduling.queue_definitions","targetColumns":["data_space_id","id"]},{"name":"p_5667053af4dade3e0a_fk","columns":["data_space_id","attendance_id"],"target":"scheduling.attendances","targetColumns":["data_space_id","id"]},{"name":"p_7f229e0c8fdec1c6fd_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_def6710807d650be2b_fk","columns":["current_routing_state_version_id","current_routing_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_27097eb071cc8ba4e5_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("scheduling.queue_entries", queueEntries);
