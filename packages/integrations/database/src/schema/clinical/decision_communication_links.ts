import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const decisionCommunicationLinks = clinicalSchema.table("decision_communication_links", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_issuer_party_id: uuid("source_issuer_party_id"),
  source_author_label: text("source_author_label"),
  scoped_care_decision_id: uuid("scoped_care_decision_id").notNull(),
  communication_id: uuid("communication_id").notNull(),
  association_basis: text("association_basis").notNull(),
  communicated_scope_note: text("communicated_scope_note").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_da0aa82305a1fbce8d_ck", columns: [t.id] }),
  uniqueIndex("p_5ea30433e8b5e33412_ix").on(t.public_id),
  uniqueIndex("p_95e30162686780eb46_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_50ef755010c2200ca4_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_8d1549a827cbffd5b9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_f84fb6caa6f8f8a97c_ix").on(t.record_reference_id),
  index("p_b911ecb50ed147e10f_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f610f7c3ab6ad7af93_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_354e5f6aad5b0487ab_ix").on(t.data_space_id, t.source_issuer_party_id, t.id).where(sql.raw("source_issuer_party_id IS NOT NULL")),
  index("p_0509a8cb1d310e9bba_ix").on(t.data_space_id, t.scoped_care_decision_id, t.id),
  index("p_6d75e9204d579fd3c2_ix").on(t.data_space_id, t.communication_id, t.id),
  index("p_19b6fb6c73b73528d9_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f845c7c2baac61e3b4_ck", sql.raw("reference_kind_key = 'clinical.decision_communication_links'")),
  check("p_0eba3c03b1da2176f2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_36c5e51c4a5e7f9af4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_1a6ef03e4ddb867f89_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9865a43d2a524ce625_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_413ae628324aea1e55_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_0477278a761961c75f_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3a0db3bf0fcbed6205_ck", sql.raw("\"source_author_label\" IS NULL OR btrim(\"source_author_label\") <> ''")),
  check("p_9a62762aa8ecefec8e_ck", sql.raw("\"association_basis\" IS NULL OR btrim(\"association_basis\") <> ''")),
  check("p_cdf62082dcc9dbd8c3_ck", sql.raw("\"communicated_scope_note\" IS NULL OR btrim(\"communicated_scope_note\") <> ''")),
  check("p_479932aba3adf66947_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_fe884d88a971a218bc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_44f0887ad4d24fba6f_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d456a468b87ae51bbd_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_bbc2da98d42bb4b16d_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a3acc5c82813265c26_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_34029388e6ce242506_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_73eea61ad40b20e983_fk","columns":["data_space_id","source_issuer_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_0f578325433e2112af_fk","columns":["data_space_id","scoped_care_decision_id"],"target":"clinical.scoped_care_decisions","targetColumns":["data_space_id","id"]},{"name":"p_2e719f64ada0b7c298_fk","columns":["data_space_id","communication_id"],"target":"coordination.communications","targetColumns":["data_space_id","id"]},{"name":"p_3263aca46eb3af5c44_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_ec713e15368c6b1314_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.decision_communication_links", decisionCommunicationLinks);
