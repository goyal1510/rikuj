import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { iamSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const delegationCapabilities = iamSchema.table("delegation_capabilities", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_author_label: text("source_author_label"),
  bounded_delegation_id: uuid("bounded_delegation_id").notNull(),
  capability_definition_id: uuid("capability_definition_id").notNull(),
  field_projection_version_id: uuid("field_projection_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
}, t => [
  primaryKey({ name: "p_05940ddbb9c1c0cd52_ck", columns: [t.id] }),
  uniqueIndex("p_57dec9b83167b084d1_ix").on(t.public_id),
  uniqueIndex("p_ffcce80894fea0879d_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_1479ad8de28eeb2650_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c0a907db767b8e6927_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_77863a63230c6cd8b9_ix").on(t.record_reference_id),
  index("p_cfd0521afaa4b541d2_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_1a7f1afe13ee5db55a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_01da75aba53ea3ad77_ix").on(t.data_space_id, t.bounded_delegation_id, t.id),
  index("p_c6ee3277e5bf3fb208_ix").on(t.data_space_id, t.capability_definition_id, t.id),
  index("p_fe06bd76a15ebb9794_ix").on(t.data_space_id, t.field_projection_version_id, t.id),
  index("p_16c800fbc5a327affc_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6c406ab64a34b945e6_ck", sql.raw("(get_byte(uuid_send(id), 6) >> 4) = 7 AND (get_byte(uuid_send(id), 8) & 192) = 128")),
  check("p_e2df356f464a367b17_ck", sql.raw("public_sequence > 0 AND row_version > 0 AND updated_at >= created_at")),
  check("p_2c3ec5bbb22c866fc2_ck", sql.raw("(record_origin_code IS NULL) = (record_origin_code_version_id IS NULL)")),
  check("p_ca0ec142a452ce935b_ck", sql.raw("btrim(\"public_id\") <> ''")),
  check("p_4e5f355341f823860b_ck", sql.raw("btrim(\"record_origin_code\") <> ''")),
  check("p_1df15078956bfbc429_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_e8a1e69dae38864496_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_0d23b09431e63b9486_ck", sql.raw("reference_kind_key = 'iam.delegation_capabilities'")),
  check("p_1189556ece817c8b57_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_783e90ba40eaaa6276_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_46f7aa99fb8b2781df_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3b842623268ca50650_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bd2b87f109f14f7d0e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_9d3dc884ebbef3f760_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_5f06fa394255f51303_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_51ca29bf19119980ca_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_a09e24646ef00f63f5_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bbb03afa2fe9ab1b3c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_83abce5c20bfb0a216_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_70005b6803694998c0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_3a0c2f6da5e10bc597_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_8290dc2a066e8d1db9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0dcdbfcfbb08a810ca_fk","columns":["data_space_id","bounded_delegation_id"],"target":"iam.bounded_delegations","targetColumns":["data_space_id","id"]},{"name":"p_1af19f65a6af7bc8a1_fk","columns":["capability_definition_id"],"target":"iam.capability_definitions","targetColumns":["id"]},{"name":"p_27ea2754898818d70e_fk","columns":["data_space_id","field_projection_version_id"],"target":"iam.field_projection_versions","targetColumns":["data_space_id","id"]},{"name":"p_e37ea75dd9b932fa19_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_6ddb699f62c5e824a0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("iam.delegation_capabilities", delegationCapabilities);
