import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { applicationsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const supportCases = applicationsSchema.table("support_cases", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  opened_at: timestamp("opened_at", { withTimezone: true, precision: 6, mode: "string" }),
  support_purpose: text("support_purpose").notNull(),
  diagnostic_context: text("diagnostic_context"),
  closed_at: timestamp("closed_at", { withTimezone: true, precision: 6, mode: "string" }),
  account_id: uuid("account_id").notNull(),
  support_session_id: uuid("support_session_id"),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1da7d3f1d2990dbd0e_ck", columns: [t.id] }),
  uniqueIndex("p_b58e84fea9afccbe4b_ix").on(t.public_id),
  uniqueIndex("p_8e1525a1d0c8e0810f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1738e2008b0f6442c6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9286f9bf849333dc00_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8593df3e7f97ac217a_ix").on(t.record_reference_id),
  index("p_08b344546e2d757846_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a93ee7a0bf046bc636_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_025d34be44f3844bd8_ix").on(t.data_space_id, t.account_id, t.id),
  index("p_f16dad50894a2f869b_ix").on(t.data_space_id, t.support_session_id, t.id).where(sql.raw("support_session_id IS NOT NULL")),
  index("p_b44bcd1dd6687068a2_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_e070aa6f0902bbc137_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_2ddfb88ab9293d5710_ck", sql.raw("reference_kind_key = 'applications.support_cases'")),
  check("p_dc24f8873e9412949e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b2169cef9864d63a26_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_530c46ca97f53d8c4d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_bce43a0e0ee8931047_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_82860313da6cebc915_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b736b3b2ca34176acd_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_8ed28ccbf8f87a1ebc_ck", sql.raw("\"opened_at\" IS NULL OR isfinite(\"opened_at\")")),
  check("p_a4b48cfd2fbf9c2146_ck", sql.raw("\"support_purpose\" IS NULL OR btrim(\"support_purpose\") <> ''")),
  check("p_864e4de09667477037_ck", sql.raw("\"diagnostic_context\" IS NULL OR btrim(\"diagnostic_context\") <> ''")),
  check("p_680cb037ae50bfa62c_ck", sql.raw("\"closed_at\" IS NULL OR isfinite(\"closed_at\")")),
  check("p_e39eb1b34ecfd3ab71_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_2f4549755b619b922b_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4ed4c29ec89c9dd08f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_33187e9b3fae6fad75_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8d975aed969e51454b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_0ec4c8d77b44aaf670_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a899ae8437d423c475_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0ac403b3e384f9e56c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_61824c7652896d0c39_fk","columns":["data_space_id","account_id"],"target":"commercial.customer_accounts","targetColumns":["data_space_id","id"]},{"name":"p_b13c67d03f8b1de426_fk","columns":["data_space_id","support_session_id"],"target":"iam.support_access_sessions","targetColumns":["data_space_id","id"]},{"name":"p_95e0ca5135d34287c9_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_49e1de284220af1fa4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_cfa957252f35e13421_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("applications.support_cases", supportCases);
