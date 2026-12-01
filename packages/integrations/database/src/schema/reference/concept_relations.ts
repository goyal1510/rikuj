import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const conceptRelations = referenceSchema.table("concept_relations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  relation_kind: text("relation_kind").notNull(),
  source_equivalence: text("source_equivalence"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  mapping_basis: text("mapping_basis").notNull(),
  source_concept_id: uuid("source_concept_id").notNull(),
  target_concept_id: uuid("target_concept_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  relation_kind_version_id: uuid("relation_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c535a55f3d9c3eb167_ck", columns: [t.id] }),
  uniqueIndex("p_ab0054b669ed0a2785_ix").on(t.public_id),
  uniqueIndex("p_811b5c5c891d8d8ffa_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_0a5091da677e4848c4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4c54df6d0962a3a2f3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8a7ed047ce77da7c07_ix").on(t.record_reference_id),
  index("p_6481e7c80206b1da14_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_75385ed5b5ec6dd89d_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_4ad6480ceb9853793d_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_61d2d529c01a509950_ck", sql.raw("reference_kind_key = 'reference.concept_relations'")),
  check("p_567433662423ca30af_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e1082c75ab3422b993_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_adde42f24e65b1695c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b7d279a7116f181310_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_1d715b1c0bd9c6b129_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_fa24ad3b2c3b27b9ad_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_c11f2b51d3cc2dd2f1_ck", sql.raw("\"relation_kind\" IS NULL OR btrim(\"relation_kind\") <> ''")),
  check("p_9e48f5a6f3eab98806_ck", sql.raw("\"source_equivalence\" IS NULL OR btrim(\"source_equivalence\") <> ''")),
  check("p_253877077432a60949_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_c8b6374f538cde48c7_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_feb6aac5c47601d3f9_ck", sql.raw("\"mapping_basis\" IS NULL OR btrim(\"mapping_basis\") <> ''")),
  check("p_e3b5497fd31b6cfc33_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_5a2cf7d12b3a118e39_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_2e4295efd9ec4fd3c0_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_824cf7081c3578c069_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f59642482ab1444e69_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5a5f68cf91cb9a2b14_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_22c1d7ea6d86e25b36_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e292515e7e99a9b89e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7be8036fb58eaa69f1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6f1cb9cd0f865772e0_fk","columns":["data_space_id","source_concept_id"],"target":"reference.terminology_concepts","targetColumns":["data_space_id","id"]},{"name":"p_e6b3f350c8114dd1fd_fk","columns":["data_space_id","target_concept_id"],"target":"reference.terminology_concepts","targetColumns":["data_space_id","id"]},{"name":"p_37fe05e14a26604549_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1d011ae84f47da3947_fk","columns":["relation_kind_version_id","relation_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_f166567e85e46c4ca7_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("reference.concept_relations", conceptRelations);
