import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const mealFulfilments = supportSchema.table("meal_fulfilments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  meal_context: text("meal_context").notNull(),
  intended_at: timestamp("intended_at", { withTimezone: true, precision: 6, mode: "string" }),
  supplied_at: timestamp("supplied_at", { withTimezone: true, precision: 6, mode: "string" }),
  quantity: numeric("quantity", { precision: 24, scale: 8 }).notNull(),
  unit_text: text("unit_text").notNull(),
  exception_note: text("exception_note"),
  diet_instruction_id: uuid("diet_instruction_id"),
  service_request_id: uuid("service_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_710407e7d48f0ec968_ck", columns: [t.id] }),
  uniqueIndex("p_d4137836d4055f814b_ix").on(t.public_id),
  uniqueIndex("p_4f8bed7a13f6673fa1_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5b0fd676d34c9228c0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_db6496b36b83a7d906_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0d0a394c8eecba447f_ix").on(t.record_reference_id),
  index("p_852c61a9673a2cbd51_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_b11ddf4b1f7b1cd895_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_e40fd4138057b665a7_ix").on(t.data_space_id, t.diet_instruction_id, t.id).where(sql.raw("diet_instruction_id IS NOT NULL")),
  index("p_f43ae2ce7dd59556ca_ix").on(t.data_space_id, t.service_request_id, t.id).where(sql.raw("service_request_id IS NOT NULL")),
  index("p_e239536fccb2c94ec8_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_6de5e2eb5714162648_ck", sql.raw("reference_kind_key = 'support.meal_fulfilments'")),
  check("p_473a7c6573146ac8bb_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_cd6ce2061d51484837_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a2e4c6517582908d13_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0572857f323e21274a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_d7d28b7922ce4baa08_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_59bda2493219d39465_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e72d25e6f40abd626f_ck", sql.raw("\"meal_context\" IS NULL OR btrim(\"meal_context\") <> ''")),
  check("p_c560ee257159801d90_ck", sql.raw("\"intended_at\" IS NULL OR isfinite(\"intended_at\")")),
  check("p_f728ef2aeaad2043ae_ck", sql.raw("\"supplied_at\" IS NULL OR isfinite(\"supplied_at\")")),
  check("p_fd516ec067864e0f95_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_ace544c1fe607ae32f_ck", sql.raw("\"unit_text\" IS NULL OR btrim(\"unit_text\") <> ''")),
  check("p_7dce370e2aa1d52acf_ck", sql.raw("\"exception_note\" IS NULL OR btrim(\"exception_note\") <> ''")),
  check("p_702ee8bf3d1619cc46_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_a24faadd73c3d6acb2_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_eb0a54bf7a1c8ee886_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_1120c7062ca2c11477_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_820f6a3b8e4ac37371_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_594bac9b00ad64d5c4_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_21dd23e8a9ee76b545_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_0dbe0ecbebe6d4d00e_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_6be796bf0e2d70a1ad_fk","columns":["data_space_id","diet_instruction_id"],"target":"support.diet_instructions","targetColumns":["data_space_id","id"]},{"name":"p_9a3c881d1490fb2b21_fk","columns":["data_space_id","service_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_6746eddb66cc39c2e5_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_968e058157cf8f7276_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.meal_fulfilments", mealFulfilments);
