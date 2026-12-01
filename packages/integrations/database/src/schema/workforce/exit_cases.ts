import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workforceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const exitCases = workforceSchema.table("exit_cases", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  effective_exit_on: date("effective_exit_on", { mode: "string" }).notNull(),
  exit_basis: text("exit_basis").notNull(),
  clearance_context: text("clearance_context"),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  engagement_id: uuid("engagement_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_4e479081200fc2794c_ck", columns: [t.id] }),
  uniqueIndex("p_034ba2ae057acec6a3_ix").on(t.public_id),
  uniqueIndex("p_b1d9e4fad419704691_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_64deea194a5e2b42d6_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a8d5132b5f440da87e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e13aa955864b34441b_ix").on(t.record_reference_id),
  index("p_23b83416e79b6ae9d4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b5a93ae9f583862118_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a78eb67c5551c84c63_ix").on(t.data_space_id, t.engagement_id, t.id),
  index("p_76521b1810dee75b5f_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_bdfd045881c74631fc_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_5f304952a7fb346d02_ck", sql.raw("reference_kind_key = 'workforce.exit_cases'")),
  check("p_5373e2dd883ff6b40e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_aa37d9e54b65dd5e41_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c5acab10bce768251d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_980d1c70b95c444fe7_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7a92fe498eba189732_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a31beb82f0c72aa120_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_73bcf3997aedd257be_ck", sql.raw("\"effective_exit_on\" IS NULL OR isfinite(\"effective_exit_on\")")),
  check("p_df6ba81b74a2c2b3aa_ck", sql.raw("\"exit_basis\" IS NULL OR btrim(\"exit_basis\") <> ''")),
  check("p_0d48d00306aa6ea203_ck", sql.raw("\"clearance_context\" IS NULL OR btrim(\"clearance_context\") <> ''")),
  check("p_3cd8b07f9d6f95ca4d_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_c3bfa1467f38990e44_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_475e4fdc3faeb75881_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b376e743f2aa85b927_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8f557c2499a42b4826_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1960168dd3c0fe1a72_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1b099074270377bf7d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_42829688e6e9b764bd_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_66a0e4dff3d8ee0e96_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_63af0108981baf3b8f_fk","columns":["data_space_id","engagement_id"],"target":"organisation.work_engagements","targetColumns":["data_space_id","id"]},{"name":"p_20f6593340dfd6373a_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_5a4e790f42cf039070_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f1fb2a9e2d70f75ce5_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workforce.exit_cases", exitCases);
