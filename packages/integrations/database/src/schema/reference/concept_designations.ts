import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { referenceSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const conceptDesignations = referenceSchema.table("concept_designations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  language_tag: text("language_tag").notNull(),
  designation_kind: text("designation_kind").notNull(),
  display_text: text("display_text").notNull(),
  source_context: text("source_context"),
  concept_id: uuid("concept_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  designation_kind_version_id: uuid("designation_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_dfd1632f1d086db56f_ck", columns: [t.id] }),
  uniqueIndex("p_0f39198b6b8b7c4b5e_ix").on(t.public_id),
  uniqueIndex("p_58ad0472e046d90672_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b2403ee658659054d7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a471476b2243237460_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_61e0a63ac0e52580f0_ix").on(t.record_reference_id),
  index("p_9829df0ad711fe048d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_250df64acb71304284_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_17f6cdca6de8564e84_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b1e52186e0c2c63fec_ck", sql.raw("reference_kind_key = 'reference.concept_designations'")),
  check("p_f8e5acb7924005b3a5_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_cbee34cd2b41159d3b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_6af151e5814ba93035_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9e336de32b426db093_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_619d59444aa91e7c7e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_327c10a53ca8ec2bbc_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_4861be4ed86d59dee3_ck", sql.raw("\"language_tag\" IS NULL OR btrim(\"language_tag\") <> ''")),
  check("p_248e0d819f025c60d1_ck", sql.raw("\"designation_kind\" IS NULL OR btrim(\"designation_kind\") <> ''")),
  check("p_0e46294a200e381ea3_ck", sql.raw("\"display_text\" IS NULL OR btrim(\"display_text\") <> ''")),
  check("p_aae85dbe610c6472b8_ck", sql.raw("\"source_context\" IS NULL OR btrim(\"source_context\") <> ''")),
  check("p_6d4cba367f4629b4b0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a1ad1f1587567504f0_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9081a894db455a2410_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_87b542c79107079213_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1f30196e8b7164f4a2_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9b1c2fd00c720de79f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_609a049f339c94c1a0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e95f73b5807a1b519d_fk","columns":["data_space_id","concept_id"],"target":"reference.terminology_concepts","targetColumns":["data_space_id","id"]},{"name":"p_5cd47969f96caa2a38_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c8f93f35cdda8a9ed4_fk","columns":["designation_kind_version_id","designation_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_96eb6de1bc16afec63_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("reference.concept_designations", conceptDesignations);
