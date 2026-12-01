import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const claimSubmissions = fundingSchema.table("claim_submissions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  attempted_at: timestamp("attempted_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_submission_reference: text("source_submission_reference"),
  delivery_state: text("delivery_state").notNull(),
  acknowledgement_at: timestamp("acknowledgement_at", { withTimezone: true, precision: 6, mode: "string" }),
  uncertainty_context: text("uncertainty_context"),
  packet_version_id: uuid("packet_version_id").notNull(),
  operation_attempt_id: uuid("operation_attempt_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  delivery_state_version_id: uuid("delivery_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a6b3b80f77c7cb7927_ck", columns: [t.id] }),
  uniqueIndex("p_c06c406bed1647dcb3_ix").on(t.public_id),
  uniqueIndex("p_ddbc870d677b25b619_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_ef963eff3cb1229a49_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_eaa90b839fad998332_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7626c3efb5592a3257_ix").on(t.record_reference_id),
  index("p_3d12f4f1f41d2f826e_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_7c32e2a13150aaa518_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f2fd2fd7d0b9956c7b_ix").on(t.data_space_id, t.packet_version_id, t.id),
  index("p_7253676382306a9e8c_ix").on(t.data_space_id, t.operation_attempt_id, t.id),
  index("p_5cc91b52798fde2641_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_2f758708bda86012b7_ix").on(t.data_space_id, t.delivery_state, t.created_at, t.id),
  check("p_26b01106599bfbcce6_ck", sql.raw("reference_kind_key = 'funding.claim_submissions'")),
  check("p_1a186cf3740b4d125d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_809267ac3211d1d890_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_20b09f22aa0f588c8b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_33f9d890df1147c1ca_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b7722e844c68389c4e_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_8440302cb4229c2e75_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3c49f839e5fc46d42d_ck", sql.raw("\"attempted_at\" IS NULL OR isfinite(\"attempted_at\")")),
  check("p_5c98348c6fdaacba99_ck", sql.raw("\"source_submission_reference\" IS NULL OR btrim(\"source_submission_reference\") <> ''")),
  check("p_f5df042e686b4bb199_ck", sql.raw("\"delivery_state\" IS NULL OR btrim(\"delivery_state\") <> ''")),
  check("p_58a01b2fd91b8f5531_ck", sql.raw("\"acknowledgement_at\" IS NULL OR isfinite(\"acknowledgement_at\")")),
  check("p_b58045d264c9d11d01_ck", sql.raw("\"uncertainty_context\" IS NULL OR btrim(\"uncertainty_context\") <> ''")),
  check("p_742a7d5edf2d848fae_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_9d9ee20a34e7b77ed7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8b7e4278ee46c18e8a_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fe5443cabbddd5aa00_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3b1bceb397da48ccaf_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_033ad29ea8eaed8469_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1f932a8f46fd1dbbe3_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_349d85bd7da542a9b3_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_09c17da0f71199767e_fk","columns":["data_space_id","packet_version_id"],"target":"funding.claim_packet_versions","targetColumns":["data_space_id","id"]},{"name":"p_aeafadb085674308d9_fk","columns":["data_space_id","operation_attempt_id"],"target":"integration.operation_attempts","targetColumns":["data_space_id","id"]},{"name":"p_9c3dfe9246899f1dea_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fd3066a9b43d3314f6_fk","columns":["delivery_state_version_id","delivery_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_9f1900001596d79a8f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.claim_submissions", claimSubmissions);
