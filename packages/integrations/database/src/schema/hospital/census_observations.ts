import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { hospitalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns, bigintString } from "../common.ts";

export const censusObservations = hospitalSchema.table("census_observations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  observed_at: timestamp("observed_at", { withTimezone: true, precision: 6, mode: "string" }),
  census_date: date("census_date", { mode: "string" }),
  population_definition_context: text("population_definition_context").notNull(),
  observed_count: bigintString("observed_count").notNull(),
  source_scope: text("source_scope"),
  missingness_context: text("missingness_context"),
  site_id: uuid("site_id").notNull(),
  definition_version_id: uuid("definition_version_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7d44d09fd498ff7b4d_ck", columns: [t.id] }),
  uniqueIndex("p_5368d5183cb6d58803_ix").on(t.public_id),
  uniqueIndex("p_a2d24a2619f60f02f1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bd025219a21665b45f_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_34ec27d41b4846dc85_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c8583e237812cdeeb4_ix").on(t.record_reference_id),
  index("p_0a3a8c6709285a8fb2_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_03736afc8585730b71_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_afbe9a8136da95cfd7_ix").on(t.data_space_id, t.site_id, t.id),
  index("p_bdfa098cf9ba7284d8_ix").on(t.data_space_id, t.definition_version_id, t.id).where(sql.raw("definition_version_id IS NOT NULL")),
  index("p_67def7265f7649fc68_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_5b849b277dfead35b8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_39b1dd3a185f849cdf_ck", sql.raw("reference_kind_key = 'hospital.census_observations'")),
  check("p_9e4b8bfce238ddc92e_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0d51826b323e2db3ea_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_081496e7bc43cc51e2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_32fd78381ae73a48c8_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_690b293cb7eda0b3b4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_10b96ec982a7fe2d05_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_895fb422ac1358cef1_ck", sql.raw("\"observed_at\" IS NULL OR isfinite(\"observed_at\")")),
  check("p_f38dc59df29be595b9_ck", sql.raw("\"census_date\" IS NULL OR isfinite(\"census_date\")")),
  check("p_949aad1f1f590e5a15_ck", sql.raw("\"population_definition_context\" IS NULL OR btrim(\"population_definition_context\") <> ''")),
  check("p_1fdb4a9f74e589c150_ck", sql.raw("\"source_scope\" IS NULL OR btrim(\"source_scope\") <> ''")),
  check("p_1a326c5847db34a13b_ck", sql.raw("\"missingness_context\" IS NULL OR btrim(\"missingness_context\") <> ''")),
  check("p_545ecd6b8c6e0f5675_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_51e60bf53cda18c6b5_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_97fe8180a5cd87f20e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_cc03311888e498f5b2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b80e116903f7ff060b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_969fe298cb3fcc6fc0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a3f9bc2f27ec065105_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_84f890f3bcda89e320_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f7dfeaf01bbd8277a5_fk","columns":["data_space_id","site_id"],"target":"organisation.sites","targetColumns":["data_space_id","id"]},{"name":"p_bb9286c84deaa6e760_fk","columns":["data_space_id","definition_version_id"],"target":"analytics.metric_definition_versions","targetColumns":["data_space_id","id"]},{"name":"p_2678475bc8711d3690_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_61f391dff848633d3e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d121c8de898143cbf1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("hospital.census_observations", censusObservations);
