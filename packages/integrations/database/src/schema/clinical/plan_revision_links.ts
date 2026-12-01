import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const planRevisionLinks = clinicalSchema.table("plan_revision_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  new_plan_version_id: uuid("new_plan_version_id").notNull(),
  prior_plan_version_id: uuid("prior_plan_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  revision_scope: text("revision_scope").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_122635433699822c1c_ck", columns: [t.id] }),
  uniqueIndex("p_fe320aef0f303a0112_ix").on(t.public_id),
  uniqueIndex("p_ed0f93bfb26598829b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_90e512d4559f7debd4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_a149c93827d557c1d0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_cee7c33a6652e35730_ix").on(t.record_reference_id),
  index("p_a538ecb659e39a94c5_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_11589726ca558736b8_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_706616ac98ff76c04b_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_19ef5544065a15f560_ix").on(t.data_space_id, t.new_plan_version_id, t.id),
  index("p_9dc5c3f41ff3d9a872_ix").on(t.data_space_id, t.prior_plan_version_id, t.id),
  index("p_ff74dc8dcc0344d92a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4a58319ffe558c8839_ck", sql.raw("reference_kind_key = 'clinical.plan_revision_links'")),
  check("p_d6ea537ad636d6484d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ef5681a8a6bcecab05_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ba4615d67ceb7bbcb5_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2d2e201479b4b0be24_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_acadcaa0c7d6f7600a_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1bcebf09a010792475_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_eec5871a7a98bad007_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_5fa8ec444cb7aad7c7_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_0a79a558ccc5264717_ck", sql.raw("\"revision_scope\" IS NULL OR btrim(\"revision_scope\") <> ''")),
  check("p_5f8c89bd0a693b8ec5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_4d07dbdb3cbc83151a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c6bf48a4a5aab7fd31_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_03dc97b4e473489448_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6d87b6ccbe494ee269_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bbaa11382de4cd4527_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_00fdcdfc295bf7480c_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1cc610a0c078208eb0_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_c79843c0b294716a0a_fk","columns":["data_space_id","new_plan_version_id"],"target":"clinical.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_fdb76c859c4e29d828_fk","columns":["data_space_id","prior_plan_version_id"],"target":"clinical.plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_50e000536b91b2ac1e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_8cedcf1017ece4ed34_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.plan_revision_links", planRevisionLinks);
