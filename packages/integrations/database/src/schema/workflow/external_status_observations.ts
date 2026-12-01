import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { workflowSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const externalStatusObservations = workflowSchema.table("external_status_observations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }).notNull(),
  source_status_code: text("source_status_code").notNull(),
  source_description: text("source_description"),
  source_reported_at: timestamp("source_reported_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_reference: text("source_reference"),
  context_reference_id: uuid("context_reference_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b3aa5e088d5e044ce3_ck", columns: [t.id] }),
  uniqueIndex("p_4d95c3dccbb51212f3_ix").on(t.public_id),
  uniqueIndex("p_1876b6f5c5b56330fe_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_cca3bb23c8261f2a2d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_dea5a50d03ca124123_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e4c790915a3d8acb6b_ix").on(t.record_reference_id),
  index("p_e819c0751fd99fbb6e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b72cb2f7582c7a8440_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1b9ea0a197b07f56d9_ix").on(t.data_space_id, t.context_reference_id, t.id),
  index("p_cb9efda20d72d28524_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_3a9675575b13406e3d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_d90f66e6e6318f88c8_ck", sql.raw("reference_kind_key = 'workflow.external_status_observations'")),
  check("p_135ca2e6a9311622ca_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_dddc867ca301ee50b7_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7fbf07e47b0e99008b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_e058ca39703d89c2cd_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_912da220a8fbdcf1eb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e6ba077adcde45a867_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_cba1e50757d0eb0864_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_fe3d6716e0e692e645_ck", sql.raw("\"source_status_code\" IS NULL OR btrim(\"source_status_code\") <> ''")),
  check("p_c87312a2e68818ae46_ck", sql.raw("\"source_description\" IS NULL OR btrim(\"source_description\") <> ''")),
  check("p_8d31b8e77e74da01e9_ck", sql.raw("\"source_reported_at\" IS NULL OR isfinite(\"source_reported_at\")")),
  check("p_da7a203b3073f0d8c6_ck", sql.raw("\"source_reference\" IS NULL OR btrim(\"source_reference\") <> ''")),
  check("p_ec8e1163eef45b7362_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_65e555bf5088e2adeb_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_62febb9836565caa3c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1f9f2de8c986f2e6ea_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5ab3528d3763e8ae4f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_853672589dd3eaa331_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f56515f418e7c80a97_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5fb61d438524c4f8ae_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_38bd3021847739ac81_fk","columns":["context_reference_id"],"target":"platform.record_references","targetColumns":["id"]},{"name":"p_f8af97111ab63aa9c0_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_f64dafe26acd4eb3cd_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e0b26187fa2b2afd08_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("workflow.external_status_observations", externalStatusObservations);
