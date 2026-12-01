import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { identitySchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sourceAssociations = identitySchema.table("source_associations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  patient_record_id: uuid("patient_record_id").notNull(),
  external_subject_ref: text("external_subject_ref").notNull(),
  external_subject_issuer: text("external_subject_issuer").notNull(),
  association_state_code: text("association_state_code").notNull(),
  association_basis: text("association_basis").notNull(),
  reviewer_person_id: uuid("reviewer_person_id"),
  reviewed_at: timestamp("reviewed_at", { withTimezone: true, precision: 6, mode: "string" }),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  association_state_code_version_id: uuid("association_state_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6193e92b9f1466303a_ck", columns: [t.id] }),
  uniqueIndex("p_c025ff772038db4f2d_ix").on(t.public_id),
  uniqueIndex("p_4b51852c3bb8cd8cd0_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_64f664b97c11d55670_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1f8a4d9e63b7bdc3fb_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_06a2e7daf4228cd187_ix").on(t.record_reference_id),
  index("p_f635bc870b0e9ecb09_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b2563d4f942cfb138a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_fc36b11dfa69971aa4_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_1d5039c3957e1e671a_ix").on(t.data_space_id, t.reviewer_person_id, t.id).where(sql.raw("reviewer_person_id IS NOT NULL")),
  index("p_49fe918ff60ea11f35_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_666b3d0e2ff6ef3537_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_aaf5d86ad6370c34e1_ck", sql.raw("reference_kind_key = 'identity.source_associations'")),
  check("p_c3efe8bd333a439680_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4b42d6fe2dc27512ec_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1b8f80122673d64798_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0ad9d88ac7344a9ad6_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0f3bd1bcdedc09bfc2_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_fc9e838d67da0db638_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_a64844004cfa7b7ba2_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_12462dfdd1f776c90b_ck", sql.raw("\"external_subject_ref\" IS NULL OR btrim(\"external_subject_ref\") <> ''")),
  check("p_927cfa0a730247c1d4_ck", sql.raw("\"external_subject_issuer\" IS NULL OR btrim(\"external_subject_issuer\") <> ''")),
  check("p_9c3e41d4a5663b1fb8_ck", sql.raw("\"association_state_code\" IS NULL OR btrim(\"association_state_code\") <> ''")),
  check("p_11525f8de0fdfdf8eb_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_4348a834b4879621f3_ck", sql.raw("\"reviewed_at\" IS NULL OR isfinite(\"reviewed_at\")")),
  check("p_040d6885c019f84dbd_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_770b7269458f565626_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_cac286430c3f6dd401_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_59e078b10ca2e51ffc_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7a83caa66ed7137f9c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c77274b1c399c32747_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_6a4d715b27915cecae_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9af2e1d470c6f0fae0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b6f224ed3b392ba373_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_4d9fc457f04bee9a0d_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_76bafaf9f75b4b180f_fk","columns":["data_space_id","reviewer_person_id"],"target":"identity.persons","targetColumns":["data_space_id","id"]},{"name":"p_9c7257932f9b5247af_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_3f6c03a99aeaab5bca_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_b3ecf005ddb381879d_fk","columns":["association_state_code_version_id","association_state_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("identity.source_associations", sourceAssociations);
