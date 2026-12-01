import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { iamSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const clinicalScopeCredentialLinks = iamSchema.table("clinical_scope_credential_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_author_label: text("source_author_label"),
  individual_clinical_scope_id: uuid("individual_clinical_scope_id").notNull(),
  professional_credential_id: uuid("professional_credential_id").notNull(),
  credential_check_id: uuid("credential_check_id"),
  supported_scope_note: text("supported_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_2d1dbb1647a4944b50_ck", columns: [t.id] }),
  uniqueIndex("p_29cf473c9d8236668f_ix").on(t.public_id),
  uniqueIndex("p_253022db0b9c4b3018_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9622ec8d2257675871_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_187c9d89a0e0597eee_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_36887aae601fcbd2ab_ix").on(t.record_reference_id),
  index("p_86850386be9116fb8b_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_fdd14050e5aafb09a8_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_d5d68936bd441cf7b9_ix").on(t.data_space_id, t.individual_clinical_scope_id, t.id),
  index("p_0fdcf7ff7c0e072a82_ix").on(t.data_space_id, t.professional_credential_id, t.id),
  index("p_c52c4d335221eadc0e_ix").on(t.data_space_id, t.credential_check_id, t.id).where(sql.raw("credential_check_id IS NOT NULL")),
  index("p_a53f28399fad479f93_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4d36df29a952a2fd99_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_5716335be2ccefd257_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_eff703690638be4f06_ck", sql.raw("(record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)")),
  check("p_22f982d330dc8f87d8_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_e9dd413c044510b6a0_ck", sql.raw("btrim(\"record_origin_code\") <> ''")),
  check("p_789963455886848bef_ck", sql.raw("btrim(\"supported_scope_note\") <> ''")),
  check("p_75707fa43ede0ac968_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_b436000f301213a8f8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_10bba70d1bfca6b7dc_ck", sql.raw("reference_kind_key = 'iam.clinical_scope_credential_links'")),
  check("p_aafeca906873f2a383_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5bb4a3720dfd2613bd_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_cc7438b9dc25c012f9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_561ec1013d7c85313d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_aa793e2927663c0334_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_a387267aa8ebe6e48d_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_95362e5f9192a74666_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_fc191a2f05d03077e2_ck", sql.raw("\"supported_scope_note\" IS NULL OR btrim(\"supported_scope_note\") <> ''")),
  check("p_77105534b2fb372914_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_28a2fb94373a80d7c1_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bc49a2710eb49e3c63_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6a703717d49a46f571_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4ca98d9c8151c0488d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_664206edc7fab174e2_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_e05c66d7c82ed7ae3f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_52e03b4ef7c015b05e_fk","columns":["data_space_id","individual_clinical_scope_id"],"target":"iam.individual_clinical_scopes","targetColumns":["data_space_id","id"]},{"name":"p_d66a1f6103d6367bc8_fk","columns":["data_space_id","professional_credential_id"],"target":"organisation.professional_credentials","targetColumns":["data_space_id","id"]},{"name":"p_90c5c5dfc6f3b9647a_fk","columns":["data_space_id","credential_check_id"],"target":"organisation.credential_checks","targetColumns":["data_space_id","id"]},{"name":"p_a2a5c33091095972b9_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_27f5cb9ce9b4cbfbfe_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("iam.clinical_scope_credential_links", clinicalScopeCredentialLinks);
