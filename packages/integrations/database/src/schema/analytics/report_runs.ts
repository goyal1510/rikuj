import { uuid, text, timestamp, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { analyticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bytea } from "../common.ts";

export const reportRuns = analyticsSchema.table("report_runs", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  started_at: timestamp("started_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  completed_at: timestamp("completed_at", { withTimezone: true, precision: 6, mode: "string" }),
  as_of_at: timestamp("as_of_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  parameters_digest: bytea("parameters_digest").notNull(),
  scope_snapshot: jsonb("scope_snapshot").$type<unknown>().notNull(),
  source_watermarks: jsonb("source_watermarks").$type<unknown>().notNull(),
  completeness_context: text("completeness_context").notNull(),
  definition_version_id: uuid("definition_version_id").notNull(),
  actor_id: uuid("actor_id").notNull(),
  projection_version_id: uuid("projection_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c4f690bafe81574d8e_ck", columns: [t.id] }),
  uniqueIndex("p_f042caf570c448ef1a_ix").on(t.public_id),
  uniqueIndex("p_63047deebe54766be5_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9cd84906878013164e_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_66c933ce7ac86088db_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_84b2d98cce9cdbb57e_ix").on(t.record_reference_id),
  index("p_4192215fe7b5f5403d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0757cc1ccc8b322e81_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_546f41a15363802df8_ix").on(t.data_space_id, t.definition_version_id, t.id),
  index("p_84deefa3e7b3561c30_ix").on(t.data_space_id, t.actor_id, t.id),
  index("p_1d3189776a2cf89bec_ix").on(t.data_space_id, t.projection_version_id, t.id),
  index("p_4a095c0c276b035070_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_dd55d191e6af56e5a5_ck", sql.raw("reference_kind_key = 'analytics.report_runs'")),
  check("p_785a430052136b3134_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_09eab446f4b68421a9_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_046ff664afb23c55fa_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_a26b739ab035ac06d3_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_2326e4e09b26a853f8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_baccf1e25ea30cba72_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_61b1bf0fd8ffa897df_ck", sql.raw("\"started_at\" IS NULL OR isfinite(\"started_at\")")),
  check("p_b90dd37c443524a6ca_ck", sql.raw("\"completed_at\" IS NULL OR isfinite(\"completed_at\")")),
  check("p_ae9674af9b96aea3c7_ck", sql.raw("\"as_of_at\" IS NULL OR isfinite(\"as_of_at\")")),
  check("p_17af9d2e0f8bc687dc_ck", sql.raw("\"completeness_context\" IS NULL OR btrim(\"completeness_context\") <> ''")),
  check("p_18fd15e4de5e616e93_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_b95250116bd9e8e1df_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4bf2ad73d306a418c5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a139c3f4118febf319_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_49d57f92ae1a193264_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_b13bfe9a52ef85319d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_12d67e837555ed4363_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_80f0596947c632fe61_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_eb45e9c7bc92336d40_fk","columns":["data_space_id","definition_version_id"],"target":"analytics.report_definition_versions","targetColumns":["data_space_id","id"]},{"name":"p_9217db49043c979b55_fk","columns":["actor_id"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b32b47a79d4a289b98_fk","columns":["data_space_id","projection_version_id"],"target":"iam.field_projection_versions","targetColumns":["data_space_id","id"]},{"name":"p_d88e0b359deaad7b87_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d94930debde3ed28f4_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("analytics.report_runs", reportRuns);
