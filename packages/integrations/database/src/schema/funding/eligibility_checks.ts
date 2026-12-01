import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { fundingSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const eligibilityChecks = fundingSchema.table("eligibility_checks", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  requested_at: timestamp("requested_at", { withTimezone: true, precision: 6, mode: "string" }),
  service_from: date("service_from", { mode: "string" }),
  service_until: date("service_until", { mode: "string" }),
  requested_scope: text("requested_scope").notNull(),
  checked_at: timestamp("checked_at", { withTimezone: true, precision: 6, mode: "string" }),
  result_context: text("result_context"),
  coverage_id: uuid("coverage_id").notNull(),
  operation_id: uuid("operation_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_6cc341cbb82f4cf85b_ck", columns: [t.id] }),
  uniqueIndex("p_859c63cedc710d0b98_ix").on(t.public_id),
  uniqueIndex("p_dea257862d934b03e1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8e2611b27f04699120_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2f7a49a32aad5f7dab_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_7b8f752fd40ab8525d_ix").on(t.record_reference_id),
  index("p_68b773cc1b102ffd67_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_639b14abb838a94880_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f55cdc9b3eae1d9a5f_ix").on(t.data_space_id, t.coverage_id, t.id),
  index("p_3dcc1fd06e776e84ca_ix").on(t.data_space_id, t.operation_id, t.id).where(sql.raw("operation_id IS NOT NULL")),
  index("p_1b12a2da28b8e05d17_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_a59727c65a50a815a0_ck", sql.raw("reference_kind_key = 'funding.eligibility_checks'")),
  check("p_f8ccf7f948b3b0d552_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3c39d5d3ba97fcae9d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_e02bce4aef9a1dc390_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9b4ae1fc6786524ede_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_6c3e98bd88bf06684f_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e0e673a9d5f05315bf_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d641e6003134efda07_ck", sql.raw("\"requested_at\" IS NULL OR isfinite(\"requested_at\")")),
  check("p_86abf338a07f0a5035_ck", sql.raw("\"service_from\" IS NULL OR isfinite(\"service_from\")")),
  check("p_662cd7b2f4e4aae7aa_ck", sql.raw("\"service_until\" IS NULL OR isfinite(\"service_until\")")),
  check("p_0eccda2bb5ef9bf3d5_ck", sql.raw("\"requested_scope\" IS NULL OR btrim(\"requested_scope\") <> ''")),
  check("p_3e7c47ba53f244a1fa_ck", sql.raw("\"checked_at\" IS NULL OR isfinite(\"checked_at\")")),
  check("p_bf68a6ab0940f37c42_ck", sql.raw("\"result_context\" IS NULL OR btrim(\"result_context\") <> ''")),
  check("p_4ffdb705784e58196d_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a98050d7509b33470c_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_7fa4d736bc3f54a3c6_ck", sql.raw("\"service_until\" IS NULL OR \"service_from\" IS NULL OR \"service_until\" > \"service_from\"")),
  ...foreignKeys(t, [{"name":"p_72754c2169aac77091_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9ce9db1650cb7d0c0d_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_35f84eaa61a0280085_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_8f7f6b91449b1eac8a_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_392d07e328e28e239f_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_fb53a7890dd6ab0774_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_21380bbcde8fa02cff_fk","columns":["data_space_id","coverage_id"],"target":"funding.coverages","targetColumns":["data_space_id","id"]},{"name":"p_6d34373da0b39c65e1_fk","columns":["operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_209beba118f6f4b7a2_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9dc0e9a6053ae20e31_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("funding.eligibility_checks", eligibilityChecks);
