import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { supportSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const linenMovements = supportSchema.table("linen_movements", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  item_kind: text("item_kind").notNull(),
  quantity: numeric("quantity", { precision: 24, scale: 8 }).notNull(),
  unit_code: text("unit_code").notNull(),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  from_custody: text("from_custody").notNull(),
  to_custody: text("to_custody").notNull(),
  condition_context: text("condition_context"),
  service_request_id: uuid("service_request_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  item_kind_version_id: uuid("item_kind_version_id").notNull(),
  unit_code_version_id: uuid("unit_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_afd77871bbe27c734c_ck", columns: [t.id] }),
  uniqueIndex("p_045d04399d0ba88d52_ix").on(t.public_id),
  uniqueIndex("p_7f79cd03c7ab0d6eea_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a248944e2a441c1801_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_9e6ed50e763cbbc690_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_e83574fd123c3f984d_ix").on(t.record_reference_id),
  index("p_893202671d2a16ecf0_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_a55aac7a6204de626e_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_013c9b6e6e39562b9a_ix").on(t.data_space_id, t.service_request_id, t.id).where(sql.raw("service_request_id IS NOT NULL")),
  index("p_1a1ea1dfe653ae8634_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_8341f69170cc10d80d_ck", sql.raw("reference_kind_key = 'support.linen_movements'")),
  check("p_65eeb86b760f79c499_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c3aea7fa7326dbb2f1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7ceb04fa435edb1c8b_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_ed4992b11aef64e18d_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_c78fc43468e938f2d3_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c644d347a2e3d95aa7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d34ef72b232e49dd08_ck", sql.raw("\"item_kind\" IS NULL OR btrim(\"item_kind\") <> ''")),
  check("p_de1b52c11b3ad30c6c_ck", sql.raw("\"quantity\" IS NULL OR \"quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_35d421e6494b28393f_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_6f2eb944af57f6655e_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_88c3f8b8f4f39e6c7a_ck", sql.raw("\"from_custody\" IS NULL OR btrim(\"from_custody\") <> ''")),
  check("p_b5819e5ded23677c84_ck", sql.raw("\"to_custody\" IS NULL OR btrim(\"to_custody\") <> ''")),
  check("p_a3b44002d5f020d9a7_ck", sql.raw("\"condition_context\" IS NULL OR btrim(\"condition_context\") <> ''")),
  check("p_d88ea7d79f588656a8_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_40255587acf0639945_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_be133985fbec26be8f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4142d0418934838a0a_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_aa98a6cc9e662b71ae_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_1cb97947e8113e978e_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0d0a45d4ec623b8615_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_03e33af9e5f5f2809d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_162948a48a01ee9daa_fk","columns":["data_space_id","service_request_id"],"target":"support.service_requests","targetColumns":["data_space_id","id"]},{"name":"p_fb383e0d0c45ab8841_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_35fa26eeb3c8eb8f76_fk","columns":["item_kind_version_id","item_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_01ee56ef6204f5e98c_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_6d5ce8be41db2e722d_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("support.linen_movements", linenMovements);
