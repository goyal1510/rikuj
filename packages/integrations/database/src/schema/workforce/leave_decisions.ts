import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const leaveDecisions = workforceSchema.table("leave_decisions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_from: date("requested_from", { mode: "string" }).notNull(),
  requested_until: date("requested_until", { mode: "string" }).notNull(),
  decided_at: timestamp("decided_at", { withTimezone: true, precision: 6, mode: "string" }),
  decision_kind: text("decision_kind").notNull(),
  leave_basis: text("leave_basis"),
  engagement_id: uuid("engagement_id").notNull(),
  authority_request_id: uuid("authority_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  decision_kind_version_id: uuid("decision_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_76eae95898ba850756_ck", columns: [t.id] }),
  uniqueIndex("p_cdbd5235e2c822b4f8_ix").on(t.public_id),
  uniqueIndex("p_3e4927fa37651cae86_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a13691ff5c99ac1d0c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c9c2d9510f770960fe_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6e2b6504f51e95bff8_ix").on(t.record_reference_id),
  index("p_f77e9c660aae8b5f10_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e11a6c1ad6ed3f3761_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6e32e5af3d412e2989_ix").on(t.data_space_id, t.engagement_id, t.id),
  index("p_0b534db9a1e845ea46_ix").on(t.data_space_id, t.authority_request_id, t.id).where(sql.raw("authority_request_id IS NOT NULL")),
  index("p_3bf3f9b67dd11ef38d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_45b4a37ad7ffc6f282_ck", sql.raw("reference_kind_key = 'workforce.leave_decisions'")),
  check("p_9e7acbe4185e61c1bd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_9593012930c49da1da_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_60aa55d09c4f583b73_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_87efbf4e162961acbb_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_642d8fc91bd559e502_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_48a4688002e0854c6d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5dd41b6bd3d0842e54_ck", sql.raw("\"requested_from\" IS NULL OR isfinite(\"requested_from\")")),
  check("p_5170a958be5ad2a4b2_ck", sql.raw("\"requested_until\" IS NULL OR isfinite(\"requested_until\")")),
  check("p_39c5a401750394bf1c_ck", sql.raw("\"decided_at\" IS NULL OR isfinite(\"decided_at\")")),
  check("p_83ec0059cd44f92006_ck", sql.raw("\"decision_kind\" IS NULL OR btrim(\"decision_kind\") <> ''")),
  check("p_7c2068690d694a7964_ck", sql.raw("\"leave_basis\" IS NULL OR btrim(\"leave_basis\") <> ''")),
  check("p_13277fa11b6f9dd5b5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_938f69569c9f3861e7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_88948830dce9ca68e8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_897453da297f99e702_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c2fac97ba5921ad423_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6cf8ce3af941b088c5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bba3479c187b7e9bdd_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5cf2fd2560194fd5ef_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6f99d1b12dc77c5597_fk","columns":["data_space_id","engagement_id"],"target":"organisation.work_engagements","targetColumns":["data_space_id","id"]},{"name":"p_cb0fa119d7f62206b6_fk","columns":["data_space_id","authority_request_id"],"target":"iam.authority_requests","targetColumns":["data_space_id","id"]},{"name":"p_75c6b1433bb34ae516_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8ce3d88d1b8c174b5a_fk","columns":["decision_kind_version_id","decision_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_882c81269b2081770f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.leave_decisions", leaveDecisions);
