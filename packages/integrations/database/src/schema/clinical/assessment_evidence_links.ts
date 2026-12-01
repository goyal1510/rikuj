import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const assessmentEvidenceLinks = clinicalSchema.table("assessment_evidence_links", {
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
  evidence_version_id: uuid("evidence_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_9c578768f60d2b2c75_ck", columns: [t.id] }),
  uniqueIndex("p_0af3b57a99a50cd46b_ix").on(t.public_id),
  uniqueIndex("p_b5c12bae6e4dd47a82_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_b8f48a2bc442836ea5_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_40aa618bd1daedb67d_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_da7de976a9e5dbf1df_ix").on(t.record_reference_id),
  index("p_9ce2b72dc0bacb605e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_84699101be618879a7_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1d28fa4b8256e7ab0b_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_97094036fd0e153d5e_ix").on(t.data_space_id, t.clinical_assessment_id, t.id),
  index("p_72ab73d2831889cd59_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_8ca2e34dae964e20e9_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a2e71c8be970696ac7_ck", sql.raw("reference_kind_key = 'clinical.assessment_evidence_links'")),
  check("p_1c5680edf4dbced3eb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_88f1a089ce5000a1dc_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e45fee7b56cad85bd0_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_5cc6dbd5a2a1df1324_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_5a1831e0d42990376c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5667d5741e07347a32_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0bbe0fd50190bd8758_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_09e03fa6c0f7401555_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_596a9813eb83125562_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b0944ce895511789e7_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_139a57c13e7eaa950f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b5277bd780fc8a8df0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ed0ff8822c9d3a7079_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b570315fb0d0938401_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e49fd0b2010571bc0c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_fc91392d03638c8785_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_4816afa51382767645_fk","columns":["data_space_id","clinical_assessment_id"],"target":"clinical.clinical_assessments","targetColumns":["data_space_id","id"]},{"name":"p_fa3e8d32d1d205e475_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_8f617b8cc11a777f5f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_87febd5bfdd3f27401_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.assessment_evidence_links", assessmentEvidenceLinks);
