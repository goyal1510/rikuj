import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const tariffVersions = financeSchema.table("tariff_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  tariff_name: text("tariff_name").notNull(),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  currency_code: text("currency_code").notNull(),
  source_reference: text("source_reference"),
  agreement_version_id: uuid("agreement_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_ab8c55612bf22e8f4e_ck", columns: [t.id] }),
  uniqueIndex("p_2e1ce3f183c5139ab1_ix").on(t.public_id),
  uniqueIndex("p_724e3f70e78e3a1a51_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5aea0baafbb831f9ad_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_fd5dd14442ec60ab3c_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_c64b8cf1ccb94a9cf4_ix").on(t.record_reference_id),
  index("p_823b6597fbcd7b19f3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_97ec4b7d5cf8e35f8c_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_5d4875add7309cad6b_ix").on(t.data_space_id, t.agreement_version_id, t.id).where(sql.raw("agreement_version_id IS NOT NULL")),
  index("p_58292a3b6c17e50bfd_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_1f8d05b170c3b939c9_ck", sql.raw("reference_kind_key = 'finance.tariff_versions'")),
  check("p_2d33971a8b1c5ce333_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_548521985c1b9ce464_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_14d0741f36934a224c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_0087c4abf9f83e4660_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_90c51aee42edb84ce3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_e623424246707ec210_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_281bbe9cf19cc5ac15_ck", sql.raw("\"tariff_name\" IS NULL OR btrim(\"tariff_name\") <> ''")),
  check("p_79e76fc43ccf5d361c_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_dcb7294d190f189ce0_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_6efc01fc680a2408be_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_1b9c5eaee4a0a7f51e_ck", sql.raw("\"source_reference\" IS NULL OR btrim(\"source_reference\") <> ''")),
  check("p_496c0fb94a24f63185_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_0029cc92e7be117290_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_a67a5fca6c89261c80_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_1c5f5b345e695bbee2_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f6743f3ca421163f10_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c59e3b667a8b4c6f10_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_ece6fc71b641b2a5f9_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_d66f70fb3d75476622_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_78c7c2c0485ead3307_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_620e206236c62e9d3a_fk","columns":["data_space_id","agreement_version_id"],"target":"commercial.agreement_versions","targetColumns":["data_space_id","id"]},{"name":"p_92452aefca4d656341_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4ce53992eb3a16225e_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.tariff_versions", tariffVersions);
