import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const partnerAgreementVersions = commercialSchema.table("partner_agreement_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  agreement_purpose: text("agreement_purpose").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  accepted_scope: text("accepted_scope").notNull(),
  commercial_terms_reference: text("commercial_terms_reference"),
  party_id: uuid("party_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_006f6eebcc6337d70e_ck", columns: [t.id] }),
  uniqueIndex("p_54a605931cc45b91dd_ix").on(t.public_id),
  uniqueIndex("p_3ca20fe98e93b52005_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_d1f8f9f8edc2f763e1_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4e3631cf764af38c4b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f5914b6a4f3832e43c_ix").on(t.record_reference_id),
  index("p_34d039e2251d70d730_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_77ee0c8fb82a1cf9ba_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b1607c4f0da1283e9a_ix").on(t.data_space_id, t.party_id, t.id),
  index("p_6c01d59a7a4526d07f_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_35c2dacad712f020d1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_157975fe8f9c393ac2_ck", sql.raw("reference_kind_key = 'commercial.partner_agreement_versions'")),
  check("p_fc4f2dd6529b6d02c2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_27b856e9983ed64e48_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c73bc2f8a51c5a2163_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ead0bf51474c79a798_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_97c85762315fb82919_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_318f9dc98846dab288_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_56b4c52fd73d278d36_ck", sql.raw("\"agreement_purpose\" IS NULL OR btrim(\"agreement_purpose\") <> ''")),
  check("p_98e8675d4550516f2e_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_47e2ad16ca98608a5b_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_e4ab881146eb5ac8b9_ck", sql.raw("\"accepted_scope\" IS NULL OR btrim(\"accepted_scope\") <> ''")),
  check("p_165e60f181a76b0f87_ck", sql.raw("\"commercial_terms_reference\" IS NULL OR btrim(\"commercial_terms_reference\") <> ''")),
  check("p_1cb9a6904550d408a4_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ec4e9a75d51c4e5e4a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_ca37ce55bb8f38a867_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_3314ca8797f72b31b2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_850066cae9e4a693d5_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bf195dc9be1960323d_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ff2ea34162e396175d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ebb32d49f9382b1998_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_199f5c2ffa8caa00c7_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0bd4059b3ffcdcc328_fk","columns":["data_space_id","party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_361945a0176ea09596_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b4ebd71e19d10a34d4_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_a99381d801f0575ff6_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.partner_agreement_versions", partnerAgreementVersions);
