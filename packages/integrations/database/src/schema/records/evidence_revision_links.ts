import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { recordsSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const evidenceRevisionLinks = recordsSchema.table("evidence_revision_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  new_evidence_version_id: uuid("new_evidence_version_id").notNull(),
  prior_evidence_version_id: uuid("prior_evidence_version_id").notNull(),
  association_basis: text("association_basis").notNull(),
  change_scope_note: text("change_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_a6c6a8a92285414f04_ck", columns: [t.id] }),
  uniqueIndex("p_b671295bf9b4768027_ix").on(t.public_id),
  uniqueIndex("p_16657e3fd500f82ba8_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_02f3b7fe6bbcc04317_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_7d14c573c51eff44c3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8865a7d64b6a510703_ix").on(t.record_reference_id),
  index("p_75b464f1be97604eac_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_6f2fd28db73946be1e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_feb76fe0adb192af5a_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_a349f52a33a099b307_ix").on(t.data_space_id, t.new_evidence_version_id, t.id),
  index("p_33e46ed06bbad55ea3_ix").on(t.data_space_id, t.prior_evidence_version_id, t.id),
  index("p_8337331eb2fef4a8a2_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_09480158372c223015_ck", sql.raw("reference_kind_key = 'records.evidence_revision_links'")),
  check("p_c0f087848bfc5f9450_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_4284e03a09cc5e971f_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_43b8167fadf403d720_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_201b35ca7b9ca5af2d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_82d6b7001c6e9c4087_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_7918a7f2d416458c10_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_71258b4c776b021c2a_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_4e471b29ba7935bfe0_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_cb8d7cb195a0326851_ck", sql.raw("\"change_scope_note\" IS NULL OR btrim(\"change_scope_note\") <> ''")),
  check("p_ebab8e3d877d0c4446_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d0b57f05fe9c0c9716_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_37859d9d6980d373ff_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c600832a6c5170e45a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d0dcce746821c7b0cd_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_9c1a54581a7819c7d5_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_274b27396dbcaf5ead_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e808b5fed6502dd243_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_7a941de4b74c7f3275_fk","columns":["data_space_id","new_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_996e2d9ad3df65006f_fk","columns":["data_space_id","prior_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9bab1114a3b6e0d3e9_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_812cb68ca17593cd0d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("records.evidence_revision_links", evidenceRevisionLinks);
