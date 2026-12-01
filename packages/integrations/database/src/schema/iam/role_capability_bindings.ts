import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { iamSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const roleCapabilityBindings = iamSchema.table("role_capability_bindings", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_author_label: text("source_author_label"),
  role_template_version_id: uuid("role_template_version_id").notNull(),
  capability_definition_id: uuid("capability_definition_id").notNull(),
  authority_policy_version_id: uuid("authority_policy_version_id").notNull(),
  field_projection_version_id: uuid("field_projection_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_55066f04616b8d9fa5_ck", columns: [t.id] }),
  uniqueIndex("p_7a0683e50843af588a_ix").on(t.public_id),
  uniqueIndex("p_194460f2b839808e3b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3aa1c1a692d7655f2c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a3ffcab1a9f45bd889_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_1835943dc987dd86af_ix").on(t.record_reference_id),
  index("p_3cbd000cc86cab41ca_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_40ffeef2c56b7c2d43_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f2d62633827b1f39ef_ix").on(t.data_space_id, t.capability_definition_id, t.id),
  index("p_1304549ef45144bcf5_ix").on(t.data_space_id, t.authority_policy_version_id, t.id),
  index("p_27c56a5e55cedd6536_ix").on(t.data_space_id, t.field_projection_version_id, t.id),
  index("p_a8242502caa6dd9a22_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_35888aa0e7232fdb69_ix").on(t.data_space_id, t.role_template_version_id, t.capability_definition_id),
  check("p_f55ad1f6d17b949524_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_02d9e44c4684ac1583_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_b670a2f1a19e6d16d6_ck", sql.raw("(record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)")),
  check("p_796368a105a708dca2_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_a65a658f40e1b3e6ab_ck", sql.raw("btrim(\"record_origin_code\") <> ''")),
  check("p_7e5d4eb0fd77325bfe_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_33105974223798dd44_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0067d2ed3aa66df199_ck", sql.raw("reference_kind_key = 'iam.role_capability_bindings'")),
  check("p_398d9ed44d2354875f_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_d36907cb726173e98e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d4bc3405d324dadb15_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_fab6dd26bb8823738c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_7cd93d1a64fe5b7e05_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6721585100b1b8050e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b6ec42eeea6d0b03f7_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_41992c76e05d1e13a0_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_870aff24e8f49b9e9d_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_dc290b299909688d1e_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_2628963ab2037a6650_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_0145c8ad90f5cab4c0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_706e52c294b3f29440_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_9c4960cf38b3cccf59_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_a022a31798f9391cf5_fk","columns":["data_space_id","role_template_version_id"],"target":"iam.role_template_versions","targetColumns":["data_space_id","id"]},{"name":"p_090c771cace905e797_fk","columns":["capability_definition_id"],"target":"iam.capability_definitions","targetColumns":["id"]},{"name":"p_f3678a40af5b930115_fk","columns":["data_space_id","authority_policy_version_id"],"target":"iam.authority_policy_versions","targetColumns":["data_space_id","id"]},{"name":"p_9fd1081c8971555f6a_fk","columns":["data_space_id","field_projection_version_id"],"target":"iam.field_projection_versions","targetColumns":["data_space_id","id"]},{"name":"p_9602c0f52321cc55b1_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_136c9740536654b009_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("iam.role_capability_bindings", roleCapabilityBindings);
