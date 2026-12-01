import { uuid, text, date, jsonb, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { automationSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const definitionVersions = automationSchema.table("definition_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  automation_kind: text("automation_kind").notNull(),
  version_label: text("version_label").notNull(),
  permitted_actions: jsonb("permitted_actions").$type<unknown>().notNull(),
  input_contract: jsonb("input_contract").$type<unknown>().notNull(),
  fallback_contract: text("fallback_contract").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  capability_id: uuid("capability_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  automation_kind_version_id: uuid("automation_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1fb651c9c3cc0922e5_ck", columns: [t.id] }),
  uniqueIndex("p_6262f814a5bb3132c7_ix").on(t.public_id),
  uniqueIndex("p_63d384fee7356cc035_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f1457ddf5ca5ba9e2d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_483b1029feb7852be2_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c4293b5ff207f82f6b_ix").on(t.record_reference_id),
  index("p_e42c35ee7ce5bc75ad_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_c0597fb1039e6193bf_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_c003afcae3acbaa946_ix").on(t.data_space_id, t.capability_id, t.id).where(sql.raw("capability_id IS NOT NULL")),
  index("p_34215850b256e5adcd_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_ec9e26f4d3223bb746_ck", sql.raw("reference_kind_key = 'automation.definition_versions'")),
  check("p_671421fe63146c4524_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8913d7941072c02dee_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_36d0db2a3413239bb6_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b72f7cd00461242219_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_74be9535ea9210f8a5_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b8df3fda4c355915c3_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d75dad321126a47541_ck", sql.raw("\"automation_kind\" IS NULL OR btrim(\"automation_kind\") <> ''")),
  check("p_18fd2ec9096987b001_ck", sql.raw("\"version_label\" IS NULL OR btrim(\"version_label\") <> ''")),
  check("p_3763f2088ff86f286b_ck", sql.raw("\"fallback_contract\" IS NULL OR btrim(\"fallback_contract\") <> ''")),
  check("p_b4395c0d91425c9e9a_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_a6526d7ac60a60cb12_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_f4651d76dcd78bd07a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e16b975c370c24e5b5_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_5733a0eb36678d0969_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_d847e44002d57d55cd_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_de1298a0e3f50613b1_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d34fe56c41262ea23a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_a916ef99e81d2830d7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_7fd15500ac70a09938_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_b8e30dff0abfa5f7dc_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a4b9dbf5fdf2e0c69f_fk","columns":["capability_id"],"target":"iam.capability_definitions","targetColumns":["id"]},{"name":"p_ae6b94477f1b75fc0b_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1950ca3af9106e1cbf_fk","columns":["automation_kind_version_id","automation_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e987a28e8d0e032051_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("automation.definition_versions", definitionVersions);
