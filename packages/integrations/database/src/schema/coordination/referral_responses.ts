import { uuid, text, timestamp, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { coordinationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const referralResponses = coordinationSchema.table("referral_responses", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  responded_at: timestamp("responded_at", { withTimezone: true, precision: 6, mode: "string" }),
  response_kind: text("response_kind").notNull(),
  accepted_scope: text("accepted_scope"),
  receiving_reference: text("receiving_reference"),
  referral_id: uuid("referral_id").notNull(),
  receiving_party_id: uuid("receiving_party_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  response_kind_version_id: uuid("response_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_63adf4bf4377daa01a_ck", columns: [t.id] }),
  uniqueIndex("p_849e0ba025587f6a15_ix").on(t.public_id),
  uniqueIndex("p_4be92f7bae9eabc037_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_711f5fed9df70e473b_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_69d609a9aaed889ff9_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_878512e41bd951d524_ix").on(t.record_reference_id),
  index("p_a64970e53f7de24edb_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ae9f8170462195eacb_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_1e7643f6e839043f80_ix").on(t.data_space_id, t.referral_id, t.id),
  index("p_a9a0f95dcafabb17b2_ix").on(t.data_space_id, t.receiving_party_id, t.id),
  index("p_e1c8b85d0c63b00a5a_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_f87bd832ab1eff9ca9_ck", sql.raw("reference_kind_key = 'coordination.referral_responses'")),
  check("p_d161ccb15ad582d95d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c114f67032d4a9432b_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_8f7fb016b0aaafc54d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_923e0802b48f190059_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d469baeadade1494c9_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_89ca6c88763ef43a21_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_709da1ae7deafbc6d9_ck", sql.raw("\"responded_at\" IS NULL OR isfinite(\"responded_at\")")),
  check("p_7be76a084343d488e8_ck", sql.raw("\"response_kind\" IS NULL OR btrim(\"response_kind\") <> ''")),
  check("p_f2d8be7f225a20062e_ck", sql.raw("\"accepted_scope\" IS NULL OR btrim(\"accepted_scope\") <> ''")),
  check("p_6254a89f444450e7d2_ck", sql.raw("\"receiving_reference\" IS NULL OR btrim(\"receiving_reference\") <> ''")),
  check("p_025608bb6bcd7d02fe_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_bf51e4bea9810a58c9_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_d32c29a4bdb3cc91ab_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3e3a045a4ccd63b96d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_45b13e14a1f4719bec_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_be0b4a68692ffb4cdf_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_bc64b804b6d789ec6e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_18cddb0aecaf517227_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_c736500cc3e9240cfd_fk","columns":["data_space_id","referral_id"],"target":"coordination.referral_requests","targetColumns":["data_space_id","id"]},{"name":"p_911d1678189f76af92_fk","columns":["data_space_id","receiving_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_d59a7dc63365cb7539_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_5e78fd4ace2e0e4880_fk","columns":["response_kind_version_id","response_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_2c23dec854ba513080_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("coordination.referral_responses", referralResponses);
