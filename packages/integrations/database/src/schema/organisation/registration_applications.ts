import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organisationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const registrationApplications = organisationSchema.table("registration_applications", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  application_purpose: text("application_purpose").notNull(),
  submitted_on: date("submitted_on", { mode: "string" }),
  source_reference: text("source_reference"),
  issuing_authority_name: text("issuing_authority_name"),
  jurisdiction_text: text("jurisdiction_text"),
  facility_id: uuid("facility_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2c60aaee0118ce611e_ck", columns: [t.id] }),
  uniqueIndex("p_0edfb6356766843570_ix").on(t.public_id),
  uniqueIndex("p_7298b6ec5057af389f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9ed9d359f296aa07ba_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4af7796af3f72e1e9c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_55375e6cbd44b0598e_ix").on(t.record_reference_id),
  index("p_b4ec23bff29d609eed_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0e5b7eff287e0e1723_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_7cbabf0c36585deac5_ix").on(t.data_space_id, t.facility_id, t.id),
  index("p_576b3cb2c2dc3cefb0_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_489e3d193d52ad617f_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4bfb888430a25eb377_ck", sql.raw("reference_kind_key = 'organisation.registration_applications'")),
  check("p_9db4e3748e30bf22b7_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fd97884033508326fb_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e0ea8cc3cfea32516a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_61757c48f86fe22df1_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_243aec8eb068f889fd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_dc1f587b90a9a5ec1c_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0c1b75b9bcacbdce5f_ck", sql.raw("\"application_purpose\" IS NULL OR btrim(\"application_purpose\") <> ''")),
  check("p_cb1ce935b9f5852bce_ck", sql.raw("\"submitted_on\" IS NULL OR isfinite(\"submitted_on\")")),
  check("p_6ede8d68bb2b2b26d7_ck", sql.raw("\"source_reference\" IS NULL OR btrim(\"source_reference\") <> ''")),
  check("p_c18bff3556ff5faef2_ck", sql.raw("\"issuing_authority_name\" IS NULL OR btrim(\"issuing_authority_name\") <> ''")),
  check("p_991f413adeeb42fd79_ck", sql.raw("\"jurisdiction_text\" IS NULL OR btrim(\"jurisdiction_text\") <> ''")),
  check("p_1afd51c2d1d0eae9af_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f40bc611d1980b6cc7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4338a96b955c53384a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_900504c2590929e4df_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ba9fdcc93088d356a7_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_716d3bfe071715697f_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b39b7ca05cf2ed6b38_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4c6d5de5ab0373a1cb_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c91cc201e96535e7cb_fk","columns":["data_space_id","facility_id"],"target":"organisation.facilities","targetColumns":["data_space_id","id"]},{"name":"p_26aedd36dbde4f71d8_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_bd1e93cb9dd4f923e1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_40d438c470cfd1ad6d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("organisation.registration_applications", registrationApplications);
