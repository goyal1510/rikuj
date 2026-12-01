import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const planItemDecisionLinks = clinicalSchema.table("plan_item_decision_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  plan_item_version_id: uuid("plan_item_version_id").notNull(),
  scoped_care_decision_id: uuid("scoped_care_decision_id").notNull(),
  association_basis: text("association_basis").notNull(),
  decision_scope_note: text("decision_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_5b9e977d13e1dfd7d1_ck", columns: [t.id] }),
  uniqueIndex("p_97877a4a816419e3c3_ix").on(t.public_id),
  uniqueIndex("p_2f5b8cec7d6f6ff6a4_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_fa75cfae1d816dfe88_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_55361dc2a1169e721c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_74d598f8c88262c02f_ix").on(t.record_reference_id),
  index("p_72e6691d3f919afb15_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0bb52a962560036348_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3e06ec4116dfb82e82_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_c6c5e88d5b3f0c2880_ix").on(t.data_space_id, t.plan_item_version_id, t.id),
  index("p_45c273f9687c9e3e42_ix").on(t.data_space_id, t.scoped_care_decision_id, t.id),
  index("p_d3360d70d859811083_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_bcf768b7e03f39436d_ck", sql.raw("reference_kind_key = 'clinical.plan_item_decision_links'")),
  check("p_d8c5fc3be1d87f4648_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_75c807108c275a2470_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1d0d02aa3a350bbaf9_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_dbfcf8a88d41e91874_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_80afcdf24c887df924_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3cb0d5769f0f2a3f71_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_14a508c3291f364f41_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_54510ec154cc6e5a0a_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_fdfe5054d4ed230f74_ck", sql.raw("\"decision_scope_note\" IS NULL OR btrim(\"decision_scope_note\") <> ''")),
  check("p_d5e872e1e8fbd28a06_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6605ed12c63b4fc514_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4f2fbe11462eb815d0_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_48c527dd1e046a11f3_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_962f21d12a4150f0d0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_caa8852e0425714f32_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9dc743c2c48907b381_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_17618909dc484d9c5d_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_ed0c103e70670a35df_fk","columns":["data_space_id","plan_item_version_id"],"target":"clinical.plan_item_versions","targetColumns":["data_space_id","id"]},{"name":"p_aec8fe9ea28816a76e_fk","columns":["data_space_id","scoped_care_decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_58455d9b27b176853b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ed2853201cab8e5dd2_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.plan_item_decision_links", planItemDecisionLinks);
