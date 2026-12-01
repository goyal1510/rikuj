import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { integrationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const inboxReceipts = integrationSchema.table("inbox_receipts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  external_message_id: text("external_message_id"),
  received_at: timestamp("received_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  payload_digest: bytea("payload_digest").notNull(),
  processing_state: text("processing_state").notNull(),
  connection_id: uuid("connection_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  replay_key: text("replay_key").notNull(),
  replay_basis: text("replay_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  processing_state_version_id: uuid("processing_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_cdabc63d3d6ca645bd_ck", columns: [t.id] }),
  uniqueIndex("p_d32f69d04f9a526aee_ix").on(t.public_id),
  uniqueIndex("p_fcef9240e6ce489e44_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a012fc8bb893dd5d0e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_10e673555ddc19f4a0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_31d614fabca86b9825_ix").on(t.record_reference_id),
  index("p_f5fdb84547d928a683_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_fb4d4757d23d569045_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_2ec09321149a8b6b05_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_e301134619002dd4b9_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_e50a6998a1be6e9662_ix").on(t.data_space_id, t.processing_state, t.created_at, t.id),
  uniqueIndex("p_0078ef0cccc885109c_ix").on(t.data_space_id, t.connection_id, t.replay_key),
  check("p_fd5c61a54163866cec_ck", sql.raw("reference_kind_key = 'integration.inbox_receipts'")),
  check("p_72ade62ddb5a33e888_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4b4f5afed67784c8c6_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a8998ae2686d292d03_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bc8d9ddc04f689dc0b_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_dd87e5bd20b2136236_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1a8782b01f43d9d143_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_51359c471f67e33a9c_ck", sql.raw("\"external_message_id\" IS NULL OR btrim(\"external_message_id\") <> ''")),
  check("p_e4e8732794b594030d_ck", sql.raw("\"received_at\" IS NULL OR isfinite(\"received_at\")")),
  check("p_2c3530fe234c9096ab_ck", sql.raw("\"processing_state\" IS NULL OR btrim(\"processing_state\") <> ''")),
  check("p_054cde72b68e8150f4_ck", sql.raw("\"replay_key\" IS NULL OR btrim(\"replay_key\") <> ''")),
  check("p_ef92ebc190468371c1_ck", sql.raw("\"replay_basis\" IS NULL OR btrim(\"replay_basis\") <> ''")),
  check("p_0269f80aed35a54e4a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b658be4662823e2c6a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2cc0951e2d21b066ec_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2557ab50f76cc569ac_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2da62d01d4eb160df7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_73a644ac9fde1404f3_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2c47c00e19129623d4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bd35259009dd5fd1c4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_33d8c3fda0a09c4d36_fk","columns":["data_space_id","connection_id"],"target":"integration.connections","targetColumns":["data_space_id","id"]},{"name":"p_53a39f4361e22b1ceb_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_864a64d6106710ff0f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_b2a169e1d29039766d_fk","columns":["processing_state_version_id","processing_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_376f5ace31b237bfd8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("integration.inbox_receipts", inboxReceipts);
