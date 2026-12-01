import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organisationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const credentialEvidenceLinks = organisationSchema.table("credential_evidence_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  evidence_purpose: text("evidence_purpose").notNull(),
  checked_source: text("checked_source"),
  captured_on: date("captured_on", { mode: "string" }),
  credential_id: uuid("credential_id").notNull(),
  evidence_version_id: uuid("evidence_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_5ed4352504eb8e175b_ck", columns: [t.id] }),
  uniqueIndex("p_5988e7ec1ec4280aaf_ix").on(t.public_id),
  uniqueIndex("p_7755e56cf2f33afd6d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f6bd7d090012409a12_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_cdf3634b4c49e63d7a_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_a84440b3861b3ce2f2_ix").on(t.record_reference_id),
  index("p_68b93705894cd11d7a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5473031369a7578eaa_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b1ffb27e11044eacdd_ix").on(t.data_space_id, t.credential_id, t.id),
  index("p_8eef4383a3ebc7ffc4_ix").on(t.data_space_id, t.evidence_version_id, t.id),
  index("p_c18119ca206af8943b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_747f934d6bc92fd7cb_ck", sql.raw("reference_kind_key = 'organisation.credential_evidence_links'")),
  check("p_fcc81a5e3f640e08fb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_cd669215fdaf363749_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_70fbd93cd452d56e90_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2eee2e17fd031dcc7e_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f2e151ef2a590a876d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ffd883704a738b9be1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_df5779496ccd9e8a4e_ck", sql.raw("\"evidence_purpose\" IS NULL OR btrim(\"evidence_purpose\") <> ''")),
  check("p_6f80df93117790ab9b_ck", sql.raw("\"checked_source\" IS NULL OR btrim(\"checked_source\") <> ''")),
  check("p_c645e7b943c83592bb_ck", sql.raw("\"captured_on\" IS NULL OR isfinite(\"captured_on\")")),
  check("p_456f2359610b37b62d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_43232b065877ac0071_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_db2aed9e297f9168e4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c6fc4a4455240e587b_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_dd10bbc3caca429fb0_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4948fef8bd9bee68cd_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_29fc2918d04e73bbc6_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_cf8ec61752c8229eac_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1a6a25ab6a7e506e12_fk","columns":["data_space_id","credential_id"],"target":"organisation.professional_credentials","targetColumns":["data_space_id","id"]},{"name":"p_850969cc150b8b15c4_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_246b9eec678a3f48c3_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_89b61a78e47b802bec_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("organisation.credential_evidence_links", credentialEvidenceLinks);
