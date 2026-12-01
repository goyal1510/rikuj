import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { integrationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const reconciliationCases = integrationSchema.table("reconciliation_cases", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  opened_at: timestamp("opened_at", { withTimezone: true, precision: 6, mode: "string" }),
  reconciliation_purpose: text("reconciliation_purpose").notNull(),
  external_reference: text("external_reference"),
  finding_context: text("finding_context"),
  resolution_context: text("resolution_context"),
  resolved_at: timestamp("resolved_at", { withTimezone: true, precision: 6, mode: "string" }),
  attempt_id: uuid("attempt_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b8f63ded22430d503c_ck", columns: [t.id] }),
  uniqueIndex("p_80f400eb04195874d1_ix").on(t.public_id),
  uniqueIndex("p_a8006c8095a2bf1639_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2377f0a28d0ee6e5c1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_3596c897ff92ac49bf_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6f0edd739105181243_ix").on(t.record_reference_id),
  index("p_1505bcb6d6d5042105_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_739961c992ddf9af7e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_773c74ea2739d98945_ix").on(t.data_space_id, t.attempt_id, t.id),
  index("p_f329d93544f20fb5e5_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_09b6a160bd2f8da146_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_95261090f934e0cb9c_ck", sql.raw("reference_kind_key = 'integration.reconciliation_cases'")),
  check("p_4334ebee39f156e7dd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fd27d92674c52c006c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_cd6f9579a6f03ce32e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_1e38012facc7ee1165_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f73f6e7c870fcde3c4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8f611d378bb94b7ab9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5115d0c26b4c8b70a3_ck", sql.raw("\"opened_at\" IS NULL OR isfinite(\"opened_at\")")),
  check("p_120578b8662f5928d7_ck", sql.raw("\"reconciliation_purpose\" IS NULL OR btrim(\"reconciliation_purpose\") <> ''")),
  check("p_b2b89a7e651412fbe6_ck", sql.raw("\"external_reference\" IS NULL OR btrim(\"external_reference\") <> ''")),
  check("p_72b82c70d241d88791_ck", sql.raw("\"finding_context\" IS NULL OR btrim(\"finding_context\") <> ''")),
  check("p_f8c851f9be79bd1ad5_ck", sql.raw("\"resolution_context\" IS NULL OR btrim(\"resolution_context\") <> ''")),
  check("p_a7653b904ae93113cd_ck", sql.raw("\"resolved_at\" IS NULL OR isfinite(\"resolved_at\")")),
  check("p_f92131106f4f2b2821_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a0acc44ae617489fd3_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3e987153f31a7603e8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_de9c1790aa195ea6c8_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e140cb3b0818bd1b36_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f4b88fcedf0e38b166_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bca98bf82d79c9c7f2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_3d88a4cc77c5a5bfee_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5c9ccebc13f38eee3d_fk","columns":["data_space_id","attempt_id"],"target":"integration.operation_attempts","targetColumns":["data_space_id","id"]},{"name":"p_13973baab1b00d324c_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_c8f29688fcb097fba8_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_44ef071f00a0d76ef4_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("integration.reconciliation_cases", reconciliationCases);
