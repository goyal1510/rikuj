import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const rosterEntries = workforceSchema.table("roster_entries", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  planned_start: timestamp("planned_start", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  planned_end: timestamp("planned_end", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  shift_label: text("shift_label"),
  cover_context: text("cover_context"),
  assignment_id: uuid("assignment_id").notNull(),
  site_id: uuid("site_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_50c00f655541a79bb8_ck", columns: [t.id] }),
  uniqueIndex("p_81611d6898d6e0614e_ix").on(t.public_id),
  uniqueIndex("p_5af96d6901eb047df4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_2f8a1e0d5d80c4c45d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6d5c2f8b79b9ca7016_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ef85e0f30bceb83a75_ix").on(t.record_reference_id),
  index("p_8cfe676f90be75f4a3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_28ee1df19495ba9091_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1c309a6c5fa05d9c45_ix").on(t.data_space_id, t.assignment_id, t.id),
  index("p_6de21b3087c2978cd7_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_8e22ffc25fa1b7d337_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7d4cc395b94b457ba1_ck", sql.raw("reference_kind_key = 'workforce.roster_entries'")),
  check("p_270365b4ecf5873a95_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_7ee4f8b47b0c6098af_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_31606b7acdcab333ee_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_44479b9a1b33c19f3f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_99c2f97b5166bc717d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7e0ae0f463367d8b21_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_24628e78c79963cb7a_ck", sql.raw("\"planned_start\" IS NULL OR isfinite(\"planned_start\")")),
  check("p_b943bff31ca7ef5011_ck", sql.raw("\"planned_end\" IS NULL OR isfinite(\"planned_end\")")),
  check("p_ddf3527443b7b790ea_ck", sql.raw("\"shift_label\" IS NULL OR btrim(\"shift_label\") <> ''")),
  check("p_a91f30220db3aa3716_ck", sql.raw("\"cover_context\" IS NULL OR btrim(\"cover_context\") <> ''")),
  check("p_b17084816fbbd5db9c_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bce7c52edf7acd4129_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_5ba4b9b63245d3336b_ck", sql.raw("\"planned_end\" IS NULL OR \"planned_start\" IS NULL OR \"planned_end\" > \"planned_start\"")),
  ...foreignKeys(t, [{"name":"p_87f1f1d2262a063c45_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5a6885a62ce5feb28d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3981398d1b8c3510a0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_80f4ed0274a5c51a67_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d57aca78eb8625c974_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_afc729083d3540dcfe_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_8402eefdb8515f969e_fk","columns":["data_space_id","assignment_id"],"target":"organisation.work_assignments","targetColumns":["data_space_id","id"]},{"name":"p_7a0180497347f0b2b6_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_104f7aa68f1c8aabd4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_819b108dc32d3469c8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.roster_entries", rosterEntries);
