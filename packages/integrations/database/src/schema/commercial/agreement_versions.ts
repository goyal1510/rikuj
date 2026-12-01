import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const agreementVersions = commercialSchema.table("agreement_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  agreement_reference: text("agreement_reference"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  agreement_purpose: text("agreement_purpose").notNull(),
  signed_on: date("signed_on", { mode: "string" }),
  source_system_owner: text("source_system_owner"),
  account_id: uuid("account_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_c3a4174469d0052881_ck", columns: [t.id] }),
  uniqueIndex("p_3a1e5abb0e10a9d977_ix").on(t.public_id),
  uniqueIndex("p_f1a9ab1adc4c7ce732_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_38e194cc6b2fed4256_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_1482be2cc468794781_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_8667b5767b8a3bfaac_ix").on(t.record_reference_id),
  index("p_d5f5a0f29c45991b47_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_659dcf46fbab8302b5_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_8eec95904f3dae5137_ix").on(t.data_space_id, t.account_id, t.id),
  index("p_561a04d8a5e7b17e4e_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_b0b5607fe97949c8ad_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_bbcecc31914448a1a7_ck", sql.raw("reference_kind_key = 'commercial.agreement_versions'")),
  check("p_54e9308724a01abc25_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_83d2d7bc6102eb2db8_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_75ee9099a39d0b084e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b45a71fdb127575aa8_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_a798e1a5bd76f15878_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_59eed6adfde00a8611_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_3303e0e2f3551092e0_ck", sql.raw("\"agreement_reference\" IS NULL OR btrim(\"agreement_reference\") <> ''")),
  check("p_2f630fbd94548bf877_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_72504d15bde41c0713_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_0ef43def9ddf21929f_ck", sql.raw("\"agreement_purpose\" IS NULL OR btrim(\"agreement_purpose\") <> ''")),
  check("p_ec61cd98be752a2177_ck", sql.raw("\"signed_on\" IS NULL OR isfinite(\"signed_on\")")),
  check("p_44af752072fa57470f_ck", sql.raw("\"source_system_owner\" IS NULL OR btrim(\"source_system_owner\") <> ''")),
  check("p_e7c69b737b9f8cd7c3_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_02274f3a4a3b4f8a1f_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_e21d932fcf5a4301ac_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_c69fecd34e51265f4b_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7c52a706a2ee231893_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d1be42bee049c0dc6b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_27c5801cfa812d6290_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1067322f42aeafa645_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_931bbcaa6b3bcb149e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_1b79bde17ee4f94134_fk","columns":["data_space_id","account_id"],"target":"commercial.customer_accounts","targetColumns":["data_space_id","id"]},{"name":"p_313a500b6d3fd9a4a5_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_18e81b844ab33dc7d7_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_e9f40420653ae13cf0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.agreement_versions", agreementVersions);
