import { uuid, text, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { analyticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const reportDefinitionVersions = analyticsSchema.table("report_definition_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  report_key: text("report_key").notNull(),
  population_contract: text("population_contract").notNull(),
  parameters_contract: jsonb("parameters_contract").$type<unknown>().notNull(),
  permitted_projection: jsonb("permitted_projection").$type<unknown>().notNull(),
  drilldown_contract: jsonb("drilldown_contract").$type<unknown>().notNull(),
  previous_version_id: uuid("previous_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_c47f48bc50e9da7800_ck", columns: [t.id] }),
  uniqueIndex("p_62e50d3af545a652d6_ix").on(t.public_id),
  uniqueIndex("p_8754ec71d11f640b0d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b9bd56de630a42ef65_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_df5aa87ce844ebbe32_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5e24cb1aa6e1de5c78_ix").on(t.record_reference_id),
  index("p_4b2a9d521bbc5b721c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_1994094341352eb31f_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4be8135944248edef0_ix").on(t.data_space_id, t.previous_version_id, t.id).where(sql.raw("previous_version_id IS NOT NULL")),
  index("p_05a5752b027daec515_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_eb6ba20d8fba38c5b0_ck", sql.raw("reference_kind_key = 'analytics.report_definition_versions'")),
  check("p_1311f83bb5ff160449_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b7eae0cf683a712f4c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_905bfc1eb6a77b2698_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b458071446be823168_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b3d2697a234f5ca013_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c1d8600630ac53d80c_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_f45e548f321e1ef266_ck", sql.raw("\"report_key\" IS NULL OR btrim(\"report_key\") <> ''")),
  check("p_0199df41b5f0b839c4_ck", sql.raw("\"population_contract\" IS NULL OR btrim(\"population_contract\") <> ''")),
  check("p_c60d211bde9fd02477_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_3cb4f60bb48e2fd7eb_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_859bb21054ffc82cf3_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e5c465a9045d3facff_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6f7ffb557942d7f9fe_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3de55329f927c2fdcd_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_05ea796fe9638a016e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_150a562bfaa8cb8871_fk","columns":["data_space_id","previous_version_id"],"target":"analytics.report_definition_versions","targetColumns":["data_space_id","id"]},{"name":"p_ce711841d85cd8e676_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_2a101d2e176f092d90_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("analytics.report_definition_versions", reportDefinitionVersions);
