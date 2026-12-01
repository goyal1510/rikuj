import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const coverages = fundingSchema.table("coverages", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_policy_number: text("source_policy_number"),
  source_beneficiary_reference: text("source_beneficiary_reference"),
  relation_context: text("relation_context"),
  active_from: date("active_from", { mode: "string" }),
  active_until: date("active_until", { mode: "string" }),
  verified_source_context: text("verified_source_context"),
  patient_record_id: uuid("patient_record_id").notNull(),
  plan_version_id: uuid("plan_version_id").notNull(),
  policy_membership_id: uuid("policy_membership_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_b7a43d4d6cd34df12f_ck", columns: [t.id] }),
  uniqueIndex("p_d86a2f27dcd6f993d1_ix").on(t.public_id),
  uniqueIndex("p_01168c879a258c89c9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_c5e19bce5e9392fb2a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_754f175ae724cfc209_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9ea8ec2b2a64d5b13d_ix").on(t.record_reference_id),
  index("p_3408175245b0ab89ac_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_408234a4342a8cef65_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_375a81a754950de884_ix").on(t.data_space_id, t.plan_version_id, t.id),
  index("p_8d7f434bd99a616319_ix").on(t.data_space_id, t.policy_membership_id, t.id).where(sql.raw("policy_membership_id IS NOT NULL")),
  index("p_cd9c1fb5af2b9bb633_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_1f4a7c9ecbda9ac440_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_73ceed2dc419557a68_ck", sql.raw("reference_kind_key = 'funding.coverages'")),
  check("p_396f840ca508e0bfd8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0671ceef9647ab0279_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_4563fc93ec9c45bac7_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_52b998ce94be61c95d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0dd9e5b554a10d4e6f_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b092699c6dd1faf8c2_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_f2171bc1bdfbbd6873_ck", sql.raw("\"source_policy_number\" IS NULL OR btrim(\"source_policy_number\") <> ''")),
  check("p_d5be356798466224ed_ck", sql.raw("\"source_beneficiary_reference\" IS NULL OR btrim(\"source_beneficiary_reference\") <> ''")),
  check("p_12af3a1f7a14a96935_ck", sql.raw("\"relation_context\" IS NULL OR btrim(\"relation_context\") <> ''")),
  check("p_feaeca4e952ff564f0_ck", sql.raw("\"active_from\" IS NULL OR isfinite(\"active_from\")")),
  check("p_35c830334ccece182f_ck", sql.raw("\"active_until\" IS NULL OR isfinite(\"active_until\")")),
  check("p_046746a4cdbbc1ae02_ck", sql.raw("\"verified_source_context\" IS NULL OR btrim(\"verified_source_context\") <> ''")),
  check("p_ced64da415c447fa5c_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_87846a0018ff5ec58a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_1c82d344f2d0c33ef4_ck", sql.raw("\"active_until\" IS NULL OR \"active_from\" IS NULL OR \"active_until\" > \"active_from\"")),
  ...foreignKeys(t, [{"name":"p_d160ecda1b05a7d29f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_91b1c32cc6e99e9cf5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ea9582802652dc1eb2_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1618e3d4d015f62d4a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_349ba154c4488cd1b1_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_54e5338838dbb35d2a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_5f334a71fe8e60411b_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_0bfe70816fa60d48fa_fk","columns":["data_space_id","plan_version_id"],"target":"funding.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_0f6e43a68f82f52509_fk","columns":["data_space_id","policy_membership_id"],"target":"funding.policy_memberships","targetColumns":["data_space_id","id"]},{"name":"p_e59640b7d379a27a7e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c10841e3eff752307a_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.coverages", coverages);
