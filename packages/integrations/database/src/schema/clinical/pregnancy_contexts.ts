import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const pregnancyContexts = clinicalSchema.table("pregnancy_contexts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_pregnancy_reference: text("source_pregnancy_reference"),
  recorded_start: text("recorded_start"),
  estimated_dates_context: text("estimated_dates_context"),
  closure_context: text("closure_context"),
  patient_record_id: uuid("patient_record_id"),
  subject_basis_code: text("subject_basis_code").notNull(),
  source_subject_ref: text("source_subject_ref"),
  source_subject_issuer: text("source_subject_issuer"),
  subject_description: text("subject_description"),
  subject_evidence_version_id: uuid("subject_evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  subject_basis_code_version_id: uuid("subject_basis_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_4fc513a69e0ad13a9b_ck", columns: [t.id] }),
  uniqueIndex("p_033ba23f700a6a9cf7_ix").on(t.public_id),
  uniqueIndex("p_35fd971f208d3f3cca_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_74678d6dff22d8b285_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c7f77a200a1d9cbe30_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7ffb5d4d032ce6e99b_ix").on(t.record_reference_id),
  index("p_b30c8b419d67bf69ff_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6044ccf23c83614729_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8805cb2de6f002ea45_ix").on(t.data_space_id, t.subject_evidence_version_id, t.id).where(sql.raw("subject_evidence_version_id IS NOT NULL")),
  index("p_858d23aae80f9772c0_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_8666f1e0e4e3480d6f_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_f30de631759b604eb6_ck", sql.raw("reference_kind_key = 'clinical.pregnancy_contexts'")),
  check("p_e1bda2f13f879b3be1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5207641452b8e4eb4e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9cf6502912358812a2_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b308eea80c821aad79_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c38f22f09cd65221f4_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6bfad7f8f95ca30946_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2f369b5b93e19f512e_ck", sql.raw("\"source_pregnancy_reference\" IS NULL OR btrim(\"source_pregnancy_reference\") <> ''")),
  check("p_6745bbffd0a8a91f25_ck", sql.raw("\"recorded_start\" IS NULL OR btrim(\"recorded_start\") <> ''")),
  check("p_3822a03637c15eea61_ck", sql.raw("\"estimated_dates_context\" IS NULL OR btrim(\"estimated_dates_context\") <> ''")),
  check("p_d632d80b1a36da8397_ck", sql.raw("\"closure_context\" IS NULL OR btrim(\"closure_context\") <> ''")),
  check("p_3da18e581dfcd9f121_ck", sql.raw("\"subject_basis_code\" IS NULL OR btrim(\"subject_basis_code\") <> ''")),
  check("p_d958ef8c32bd3a4432_ck", sql.raw("\"source_subject_ref\" IS NULL OR btrim(\"source_subject_ref\") <> ''")),
  check("p_12962a3c2858fc6ada_ck", sql.raw("\"source_subject_issuer\" IS NULL OR btrim(\"source_subject_issuer\") <> ''")),
  check("p_602b9f3ba9b4e5ec84_ck", sql.raw("\"subject_description\" IS NULL OR btrim(\"subject_description\") <> ''")),
  check("p_3e2db4c92e4bfe7911_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_61757a491319644694_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a61a3de4c4d9c033f6_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5c22ba96b17b94cb58_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_393b03cde41de1dedd_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e55af4e6b3668e1fad_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7268a3a95cefaf79b5_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b7c1181026f6f04c72_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_aad59f5e9f6336f87a_fk","columns":["data_space_id","subject_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5bd6a5c1138d5d7134_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_09db02ea3b06b90b6d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_a340e44ac5cc9e8fe8_fk","columns":["subject_basis_code_version_id","subject_basis_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.pregnancy_contexts", pregnancyContexts);
