import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const planAssessmentLinks = clinicalSchema.table("plan_assessment_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  plan_version_id: uuid("plan_version_id").notNull(),
  clinical_assessment_id: uuid("clinical_assessment_id").notNull(),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_6683471cd3ae9332fd_ck", columns: [t.id] }),
  uniqueIndex("p_49274bbe08a802bc60_ix").on(t.public_id),
  uniqueIndex("p_ef545a86c9de36d4e2_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ef7a25f68fbc3aeba7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_76377eeac83d9507f0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a868ced527ea9892f0_ix").on(t.record_reference_id),
  index("p_d0b4e7759098d35f3c_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2304980ca6ae858fa1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_a8931007f31ca9b1f8_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_45b733e18e2c3a59fd_ix").on(t.data_space_id, t.plan_version_id, t.id),
  index("p_d270a05e501e760944_ix").on(t.data_space_id, t.clinical_assessment_id, t.id),
  index("p_dc27b7feb8e82f21d8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c660f15affb39dcb27_ck", sql.raw("reference_kind_key = 'clinical.plan_assessment_links'")),
  check("p_e2e5aab3d89dc021e2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3c3c65186362cace6e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b91ef67e6b139bcd3c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_07f171db404c966850_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a421e7ce1553eb5948_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1fc954508f74bec0d6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_32a5244e8972233b39_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_2fa93f41a88a8811fe_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_b8ae9f966a8a1cc011_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_7edf2decfc42ef183c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_acc93f9740c7102206_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6440dee678d477b3b1_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e4cd5afab327c66aa6_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2a68c620963fb98db2_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_fe081fec2826c5c609_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_7c5942833c3a7836ff_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a93807b4184c12897e_fk","columns":["data_space_id","plan_version_id"],"target":"clinical.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_b6b8f7a22c81cf2cea_fk","columns":["data_space_id","clinical_assessment_id"],"target":"clinical.clinical_assessments","targetColumns":["data_space_id","id"]},{"name":"p_3c406884accf861474_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e0134981a8ff8ef548_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.plan_assessment_links", planAssessmentLinks);
