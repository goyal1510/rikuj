import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const redactionVersions = recordsSchema.table("redaction_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  redaction_purpose: text("redaction_purpose").notNull(),
  prepared_at: timestamp("prepared_at", { withTimezone: true, precision: 6, mode: "string" }),
  reviewed_at: timestamp("reviewed_at", { withTimezone: true, precision: 6, mode: "string" }),
  excluded_portions_context: text("excluded_portions_context"),
  source_evidence_id: uuid("source_evidence_id").notNull(),
  redacted_evidence_id: uuid("redacted_evidence_id").notNull(),
  disclosure_request_id: uuid("disclosure_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7bd30cae290c8ad75c_ck", columns: [t.id] }),
  uniqueIndex("p_3a763a14d0ccf96b51_ix").on(t.public_id),
  uniqueIndex("p_4f10d2fd49504f192e_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_000b75a2010c0318a0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_ce351dad0b63527c0d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_920fa2b2682e6b9c91_ix").on(t.record_reference_id),
  index("p_9b355c4a7852070d27_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_971c3bf9cae627c72a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_49a0fadb25d2899b68_ix").on(t.data_space_id, t.source_evidence_id, t.id),
  index("p_ff5502609cab9b3859_ix").on(t.data_space_id, t.redacted_evidence_id, t.id),
  index("p_5918733386540bd5da_ix").on(t.data_space_id, t.disclosure_request_id, t.id).where(sql.raw("disclosure_request_id IS NOT NULL")),
  index("p_cbb0c2daef22c89f85_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a92d5b8ffc81caa130_ck", sql.raw("reference_kind_key = 'records.redaction_versions'")),
  check("p_7ffde68e3b069a4d78_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_53e5c8befa05ef8e88_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_dc61b4fc9c8307ca8b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8d68f81b59200bdb72_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_9c9ce46732eb275ee6_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5a4381dff19132761b_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_1b604087750930853e_ck", sql.raw("\"redaction_purpose\" IS NULL OR btrim(\"redaction_purpose\") <> ''")),
  check("p_3d4ced8a3a61a8db5d_ck", sql.raw("\"prepared_at\" IS NULL OR isfinite(\"prepared_at\")")),
  check("p_2f3220da6ccdbe578c_ck", sql.raw("\"reviewed_at\" IS NULL OR isfinite(\"reviewed_at\")")),
  check("p_63e5840c3ad1ffe50f_ck", sql.raw("\"excluded_portions_context\" IS NULL OR btrim(\"excluded_portions_context\") <> ''")),
  check("p_b6d07294532fa67693_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c5957ef1310b321acd_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_250e408aec85384fe4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_14581122f22f7b1ac5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_19c6b13e078ab43887_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_2206de77038ce2653d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5f19e7e5f0aa2eee37_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_2c9afe2d1fd310b0c6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7f4527eeffbf18349a_fk","columns":["data_space_id","source_evidence_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b642cc58809301c0ef_fk","columns":["data_space_id","redacted_evidence_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7e57124d63c3f43515_fk","columns":["data_space_id","disclosure_request_id"],"target":"records.disclosure_requests","targetColumns":["data_space_id","id"]},{"name":"p_9b1c40591b0a7e6d61_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3c1ba23412a90ece14_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.redaction_versions", redactionVersions);
