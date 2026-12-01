import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { patientSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const identityReviewCases = patientSchema.table("identity_review_cases", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  review_purpose: text("review_purpose").notNull(),
  original_particulars_summary: text("original_particulars_summary"),
  match_basis: text("match_basis"),
  resolution_note: text("resolution_note"),
  resolved_at: timestamp("resolved_at", { withTimezone: true, precision: 6, mode: "string" }),
  patient_record_id: uuid("patient_record_id").notNull(),
  other_patient_record_id: uuid("other_patient_record_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_915bee6f8694bb6af6_ck", columns: [t.id] }),
  uniqueIndex("p_24e5def2e374a6997c_ix").on(t.public_id),
  uniqueIndex("p_3894eed5a8820a87dc_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3be533e80ac4aec122_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a6754b9a9276e313bd_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_4f7cb29f956736db73_ix").on(t.record_reference_id),
  index("p_a74440e150b041d0be_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5ce77db7bd84fecbdf_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_67fdc92ce271fd6b69_ix").on(t.data_space_id, t.other_patient_record_id, t.id).where(sql.raw("other_patient_record_id IS NOT NULL")),
  index("p_a1b24223a42cc580ae_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_893217f89d25040912_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_69568045b0570a9711_ck", sql.raw("reference_kind_key = 'patient.identity_review_cases'")),
  check("p_937a347cb15780001b_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_58a9b0202392251ee7_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_b5f7052358d5f65dc7_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9ca373fa5b33ecc06d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_cd9c8312a5450e75b3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_97c6b4fe627b2d5cc4_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_1d5c86802ba11ace87_ck", sql.raw("\"review_purpose\" IS NULL OR btrim(\"review_purpose\") <> ''")),
  check("p_bddb5a057846df668b_ck", sql.raw("\"original_particulars_summary\" IS NULL OR btrim(\"original_particulars_summary\") <> ''")),
  check("p_9e0d2bc19df5e4471c_ck", sql.raw("\"match_basis\" IS NULL OR btrim(\"match_basis\") <> ''")),
  check("p_09bf56e026d5bbddf5_ck", sql.raw("\"resolution_note\" IS NULL OR btrim(\"resolution_note\") <> ''")),
  check("p_d43684a60f0e419226_ck", sql.raw("\"resolved_at\" IS NULL OR isfinite(\"resolved_at\")")),
  check("p_1e8e468ce7af97b0f0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_61e33d8f655bd7a660_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_286ac27041364f862e_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_50eaf9735cfc1ba3b4_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_84f6c0a079c2d34c56_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ef163b32e53a3ca8be_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_5be2790d31bb66ba82_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_1b74b3c994e4fd9df1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_ae23bf85b5c88f5d01_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_3db53cfd344a72fc65_fk","columns":["data_space_id","other_patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_2d978e38a2c3b7269f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fe6d8784472bf6bbb1_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("patient.identity_review_cases", identityReviewCases);
