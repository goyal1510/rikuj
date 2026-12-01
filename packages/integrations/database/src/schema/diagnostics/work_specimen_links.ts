import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { diagnosticsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const workSpecimenLinks = diagnosticsSchema.table("work_specimen_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  performed_work_id: uuid("performed_work_id").notNull(),
  specimen_id: uuid("specimen_id").notNull(),
  association_basis: text("association_basis").notNull(),
  material_role_code: text("material_role_code").notNull(),
  role_scope_note: text("role_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  material_role_code_version_id: uuid("material_role_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_b8c65de53eb82e9d4a_ck", columns: [t.id] }),
  uniqueIndex("p_3525ba95182488da92_ix").on(t.public_id),
  uniqueIndex("p_e7aaaac7d7b652a318_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1aac745fafa03457bd_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a24a1cfd2929bc679b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_271b350b183bbaf9c3_ix").on(t.record_reference_id),
  index("p_662ef57a276c33629b_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f216b89774ab49d576_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_621d2476ff978c0e8c_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_c79cb2359afdad38df_ix").on(t.data_space_id, t.performed_work_id, t.id),
  index("p_df7b322ade7c4d5ed5_ix").on(t.data_space_id, t.specimen_id, t.id),
  index("p_533c5815ecaa683d1a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_c83dec236bbdbcf43f_ck", sql.raw("reference_kind_key = 'diagnostics.work_specimen_links'")),
  check("p_8b9cb0bb815b4d76e2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0b844dae266dd907d8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ef7371553c5b21955c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_d85bf0a3fc5b9449c6_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_cc685d1f441000cb04_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b25f70d26f35e9c0d6_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5b4013f07d39cdc521_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_f48b3bd8ce5d872956_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_d9171c6fe8a05765f9_ck", sql.raw("\"material_role_code\" IS NULL OR btrim(\"material_role_code\") <> ''")),
  check("p_97bc3fdc4d9e1fe042_ck", sql.raw("\"role_scope_note\" IS NULL OR btrim(\"role_scope_note\") <> ''")),
  check("p_7a042060bd86c43609_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4d1e3d851730e7fb5f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_5735f20128d50be245_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2dd3e2f1085b797fa1_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_e85e7e33f9640c8368_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ab0bffb41e9de3341b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_7dfc22a96b9fd857c4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_44b76cb8cb0ddf7915_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_d185363125a2a79125_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_edd424384b05ac513f_fk","columns":["data_space_id","specimen_id"],"target":"diagnostics.specimens","targetColumns":["data_space_id","id"]},{"name":"p_8856177815627cbfae_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8db8b02b232a7b421b_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_2aad8af775da9fc511_fk","columns":["material_role_code_version_id","material_role_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("diagnostics.work_specimen_links", workSpecimenLinks);
