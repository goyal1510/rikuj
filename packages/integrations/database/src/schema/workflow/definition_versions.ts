import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workflowSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const definitionVersions = workflowSchema.table("definition_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  domain_kind: text("domain_kind").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  configuration_purpose: text("configuration_purpose").notNull(),
  published_at: timestamp("published_at", { withTimezone: true, precision: 6, mode: "string" }),
  code_set_version_id: uuid("code_set_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  domain_kind_version_id: uuid("domain_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4cdaa85be913adde26_ck", columns: [t.id] }),
  uniqueIndex("p_0a21a30ad8236b295d_ix").on(t.public_id),
  uniqueIndex("p_2d3aeb95fa3b265cf6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_910e2f94a2b181a08a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_03107f9e3b652e0f6f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d8c0b876a2e99d1fdb_ix").on(t.record_reference_id),
  index("p_2920ee61dfeed95b49_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_981c17aa98c0596798_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_9934a55e6404351b68_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6bb55b594913dd03d8_ck", sql.raw("reference_kind_key = 'workflow.definition_versions'")),
  check("p_d8fc421926878ae389_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7461509c33f5ac1526_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d8bbd7c998885c7762_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_1c99e03fcdf1a43a77_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f26bb4e5d2b3faf09e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2b7f116f3df6d6805f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_22d03ddcbe0419e1e9_ck", sql.raw("\"domain_kind\" IS NULL OR btrim(\"domain_kind\") <> ''")),
  check("p_c7281b3a06a5ee7257_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_2b05c5b592f5efd2fd_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_1429bbe9743ff4717e_ck", sql.raw("\"configuration_purpose\" IS NULL OR btrim(\"configuration_purpose\") <> ''")),
  check("p_542a3c9b1e7eaf3542_ck", sql.raw("\"published_at\" IS NULL OR isfinite(\"published_at\")")),
  check("p_391a217f749d3fb57a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_7afb6ea88e85ebd292_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_b406f357c09334f185_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_147649758382c5742b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6ca2e6d28006efd2ac_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_06b5ff491a843b7ab6_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d1162a44389de27543_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b579682a98ec6e8137_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_07ced7e96d17bb7e64_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_4becfc75003fb95095_fk","columns":["code_set_version_id"],"target":"reference.code_set_versions","targetColumns":["id"]},{"name":"p_566308210224ea6944_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8cf2854be22113e54d_fk","columns":["domain_kind_version_id","domain_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_524cf2f57674ce8fc6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workflow.definition_versions", definitionVersions);
