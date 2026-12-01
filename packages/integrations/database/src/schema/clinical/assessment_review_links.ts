import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const assessmentReviewLinks = clinicalSchema.table("assessment_review_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  clinical_assessment_id: uuid("clinical_assessment_id").notNull(),
  clinical_review_id: uuid("clinical_review_id").notNull(),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_ab69f6cae50b819ab8_ck", columns: [t.id] }),
  uniqueIndex("p_4031dfd5db105dc425_ix").on(t.public_id),
  uniqueIndex("p_9d67cdd3c0bf2e859b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f92c6ddb0f7f09d369_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_03e3cf10e853098ca2_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5491c0be10626e2fa8_ix").on(t.record_reference_id),
  index("p_ddcf67201e9baa80df_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_18c2acf93f066fadbb_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e03460d486c1751371_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_6112a4254b7b392ef0_ix").on(t.data_space_id, t.clinical_assessment_id, t.id),
  index("p_2ffa9b41c5b65aa821_ix").on(t.data_space_id, t.clinical_review_id, t.id),
  index("p_de8ad1d4ba762f8f79_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f3abb934aeb472da0d_ck", sql.raw("reference_kind_key = 'clinical.assessment_review_links'")),
  check("p_bb92fc6e0fed65b898_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e82cc1018000c60dc3_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_f148809fc63d0d1426_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b9b2244c14ce0aafbc_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_9ca1df0608bc501381_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e25cda5056f3fa30ed_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_080f0089018fa49837_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_8960a76ff809eaa2c7_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_7488edce129ae3f9c3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_7fdec4a83f219f6c0a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f0a4c15f3aeceee6c7_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_84daa151917ab890f6_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_63d705a18835746296_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b9e857f89a90d9385a_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_da4a419aee3f2ae039_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c4183f48b3c6403620_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a2f4e6ceaa2699394c_fk","columns":["data_space_id","clinical_assessment_id"],"target":"clinical.clinical_assessments","targetColumns":["data_space_id","id"]},{"name":"p_81dc2819d4ca6c2a9d_fk","columns":["data_space_id","clinical_review_id"],"target":"clinical.clinical_reviews","targetColumns":["data_space_id","id"]},{"name":"p_e8fc18cc568b9a7f84_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9fbe63db8fe084a5db_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.assessment_review_links", assessmentReviewLinks);
