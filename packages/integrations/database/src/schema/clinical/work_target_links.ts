import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const workTargetLinks = clinicalSchema.table("work_target_links", {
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
  anatomical_target_id: uuid("anatomical_target_id").notNull(),
  association_basis: text("association_basis").notNull(),
  actual_scope_note: text("actual_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_a41445af511f077aa3_ck", columns: [t.id] }),
  uniqueIndex("p_3232b6148271e62759_ix").on(t.public_id),
  uniqueIndex("p_54656866b888b702d9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bc55b523c52e56581c_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_641d4da095b82666c9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_ada1598e1d149ee650_ix").on(t.record_reference_id),
  index("p_94bc79520dba14e2f1_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_920c71f6856ea79b8e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f2aab3fc3f4e9880ad_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_104f38226a1b923e5e_ix").on(t.data_space_id, t.performed_work_id, t.id),
  index("p_6fb7178d2b6923bb5f_ix").on(t.data_space_id, t.anatomical_target_id, t.id),
  index("p_92976b346d373627c5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_54ff3d6c039e2bee60_ck", sql.raw("reference_kind_key = 'clinical.work_target_links'")),
  check("p_2b600d5f7677c71ddd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0e7bf22402331c94fe_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2b76d008378c2290da_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_89bd4cd2bb320f7d34_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_97bb198d8068f7cbfd_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2349e8f24f6b22cc88_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_419719d607fc7c15ce_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_cc8fbaca0c5afc2e35_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_3c814e19bd734edead_ck", sql.raw("\"actual_scope_note\" IS NULL OR btrim(\"actual_scope_note\") <> ''")),
  check("p_a7e31143de79aadb5b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e46fb4bb03ce731462_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a64cbcd6548405f0d8_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_819959734d135c9609_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_56ad8448d2f245f913_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_e32e4055253f05bc22_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_80120654f8d79054d1_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_11ce637aa0fa2c84cd_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_b81ffbcf55e34a16fa_fk","columns":["data_space_id","performed_work_id"],"target":"clinical.performed_works","targetColumns":["data_space_id","id"]},{"name":"p_0ca20effa384cebfec_fk","columns":["data_space_id","anatomical_target_id"],"target":"clinical.anatomical_targets","targetColumns":["data_space_id","id"]},{"name":"p_6752bf5960e65a7b91_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_0c1f8f050709c73660_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.work_target_links", workTargetLinks);
