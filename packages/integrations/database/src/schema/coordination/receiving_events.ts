import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const receivingEvents = coordinationSchema.table("receiving_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  event_kind: text("event_kind").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  receiver_context: text("receiver_context").notNull(),
  recorded_scope: text("recorded_scope"),
  response_id: uuid("response_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  event_kind_version_id: uuid("event_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_e5fc9a5f4682ac36a2_ck", columns: [t.id] }),
  uniqueIndex("p_a705ee42cb651b3d06_ix").on(t.public_id),
  uniqueIndex("p_85e491410c09791125_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2e3915725455225d24_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c586c2e5f326400b86_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_56b89d663fd0e4f785_ix").on(t.record_reference_id),
  index("p_f5629b7d24b3eeab94_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d198d08f4f2b8395ef_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_eeb4e3a461bbecfa3e_ix").on(t.data_space_id, t.response_id, t.id),
  index("p_f6de34e9dd786056ed_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_373630eaad3a0918ca_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8d6cac301497fed065_ck", sql.raw("reference_kind_key = 'coordination.receiving_events'")),
  check("p_d90347b57589848b25_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_16822e9e677c95723d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5a7149eb8a303d792e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_41fe41eb181cb84c7d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_60f600eac1f5b22c59_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_410cd2958b810eb8bd_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e135707e96e6c12ef6_ck", sql.raw("\"event_kind\" IS NULL OR btrim(\"event_kind\") <> ''")),
  check("p_560abca1a3e1defad8_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_fa3bb878167c19fe9d_ck", sql.raw("\"receiver_context\" IS NULL OR btrim(\"receiver_context\") <> ''")),
  check("p_016b7ffa16be6a1727_ck", sql.raw("\"recorded_scope\" IS NULL OR btrim(\"recorded_scope\") <> ''")),
  check("p_74d740929cfc051e4a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f26896e8ffc2cdc74b_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e87a351d6704cce6a5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4b2a7f9d9beb21f290_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_559642c59fa5fbe7e8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f8d32d0d740474a3e2_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c3e1f7ca14dee34b0a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4a4c3730f5095d3b81_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1534d0e52896251d92_fk","columns":["data_space_id","response_id"],"target":"coordination.referral_responses","targetColumns":["data_space_id","id"]},{"name":"p_c6e9f528b503875293_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8aea00cc5806e757c4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_96f97b85ab67eac8ab_fk","columns":["event_kind_version_id","event_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_36c61aa30730cfd4c4_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.receiving_events", receivingEvents);
