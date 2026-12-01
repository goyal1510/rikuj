import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const dispositionEvents = recordsSchema.table("disposition_events", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  disposition_kind: text("disposition_kind").notNull(),
  proposed_at: timestamp("proposed_at", { withTimezone: true, precision: 6, mode: "string" }),
  approved_at: timestamp("approved_at", { withTimezone: true, precision: 6, mode: "string" }),
  executed_at: timestamp("executed_at", { withTimezone: true, precision: 6, mode: "string" }),
  result_context: text("result_context"),
  context_reference_id: uuid("context_reference_id").notNull(),
  rule_id: uuid("rule_id"),
  authority_request_id: uuid("authority_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  disposition_kind_version_id: uuid("disposition_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_fa08f13aeee6689951_ck", columns: [t.id] }),
  uniqueIndex("p_711b2ffb8ac91a1340_ix").on(t.public_id),
  uniqueIndex("p_18a5da7ee7704bd104_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_06012d632a4ed58a5d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1fd79245507cc5b6f8_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_708956af91197d8c8b_ix").on(t.record_reference_id),
  index("p_1ba146b88e7b730706_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_371848a5cfc604410b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_baaca8deaa7eaf77d4_ix").on(t.data_space_id, t.context_reference_id, t.id),
  index("p_bc0bfd6b98a9d6daa0_ix").on(t.data_space_id, t.rule_id, t.id).where(sql.raw("rule_id IS NOT NULL")),
  index("p_9050cb923e2a644229_ix").on(t.data_space_id, t.authority_request_id, t.id).where(sql.raw("authority_request_id IS NOT NULL")),
  index("p_f67a7e167e29dc76e4_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b3dfe9389a1a4a4918_ck", sql.raw("reference_kind_key = 'records.disposition_events'")),
  check("p_3189729b22ba0816bc_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_703b8f703209873cd8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b1a007c191d208e78e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0afe0782ae0574fd7d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_722ebd93f8e40a40c3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7a0ed5e28a68e4e1b9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_4270348bee9dcdce86_ck", sql.raw("\"disposition_kind\" IS NULL OR btrim(\"disposition_kind\") <> ''")),
  check("p_ce983c7189417b8a96_ck", sql.raw("\"proposed_at\" IS NULL OR isfinite(\"proposed_at\")")),
  check("p_6978df9bef3b7e6928_ck", sql.raw("\"approved_at\" IS NULL OR isfinite(\"approved_at\")")),
  check("p_f12dd8e7aebe376213_ck", sql.raw("\"executed_at\" IS NULL OR isfinite(\"executed_at\")")),
  check("p_7c7c49af8a825590b9_ck", sql.raw("\"result_context\" IS NULL OR btrim(\"result_context\") <> ''")),
  check("p_59cd3f060c68cb3daf_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_1a78e257f2a476e8e3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0e5a8f5b0c11f33e75_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_51f80395151cee4ae7_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_672b3ca039815c4521_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_290c3ee52ac5c121a4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0c1f27723c352e2553_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3dcf29e1274b0ed666_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f0bd80138baa7285ab_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_63f082b5d08e547e3f_fk","columns":["data_space_id","rule_id"],"target":"records.retention_rules","targetColumns":["data_space_id","id"]},{"name":"p_d0d5031d2e6cdfd143_fk","columns":["data_space_id","authority_request_id"],"target":"iam.authority_requests","targetColumns":["data_space_id","id"]},{"name":"p_1c71a92689e613da6a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fb3ccc5b8285ca2efe_fk","columns":["disposition_kind_version_id","disposition_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_7d8072189b8b5ccbef_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.disposition_events", dispositionEvents);
