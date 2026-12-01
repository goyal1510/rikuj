import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { analyticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const metricDefinitionVersions = analyticsSchema.table("metric_definition_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  metric_key: text("metric_key").notNull(),
  numerator_definition: text("numerator_definition").notNull(),
  denominator_definition: text("denominator_definition").notNull(),
  date_basis: text("date_basis").notNull(),
  exclusion_policy: text("exclusion_policy").notNull(),
  freshness_policy: text("freshness_policy").notNull(),
  definition_version: text("definition_version").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_5c39c7114df2d9f44b_ck", columns: [t.id] }),
  uniqueIndex("p_4d5341d2b06ff8278b_ix").on(t.public_id),
  uniqueIndex("p_104405098d3db3c0b6_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_60100264cc40147628_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a7cfcbb1ddcf9d79a8_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9c0faf89443b6ef0b4_ix").on(t.record_reference_id),
  index("p_d2c5d370986d23ab53_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_82b8519732127e752e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f658dc51a179b986d8_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_254f7138cf7a7cf4b3_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_007536b503e151e5a6_ix").on(t.data_space_id, t.metric_key, t.definition_version),
  check("p_0d8e26354380e532ff_ck", sql.raw("reference_kind_key = 'analytics.metric_definition_versions'")),
  check("p_762fc4bbd9b8420c35_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_605a5222a39a78422a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1e09e2604b1f8b4077_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_61901b4fbf46c575f4_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6bc71d287f0a3f119b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a2dd389c34558f6502_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_13f0287282db0c6833_ck", sql.raw("\"metric_key\" IS NULL OR btrim(\"metric_key\") <> ''")),
  check("p_eecd4c05c9eda1bc8f_ck", sql.raw("\"numerator_definition\" IS NULL OR btrim(\"numerator_definition\") <> ''")),
  check("p_22593ca7b847e7f805_ck", sql.raw("\"denominator_definition\" IS NULL OR btrim(\"denominator_definition\") <> ''")),
  check("p_8803f08a38e3cd4062_ck", sql.raw("\"date_basis\" IS NULL OR btrim(\"date_basis\") <> ''")),
  check("p_46994e46b9cba5afa7_ck", sql.raw("\"exclusion_policy\" IS NULL OR btrim(\"exclusion_policy\") <> ''")),
  check("p_cca7d7800bf374b64b_ck", sql.raw("\"freshness_policy\" IS NULL OR btrim(\"freshness_policy\") <> ''")),
  check("p_6c770ac22843548f51_ck", sql.raw("\"definition_version\" IS NULL OR btrim(\"definition_version\") <> ''")),
  check("p_dc8b33227ca4997fbe_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_dfe3e26684b27b7365_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_35d35a73122dd2d15b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f58dd503b371d72027_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e063b1d8a9bd46fbe1_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ea8dcf46a41056352e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_618c8647b97dccbeae_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_fda2489e3cd856375e_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_215646580daf7d8cfe_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_59069e01905be04fa0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("analytics.metric_definition_versions", metricDefinitionVersions);
