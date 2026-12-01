import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const statementItems = financeSchema.table("statement_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  as_of_on: date("as_of_on", { mode: "string" }),
  statement_version_id: uuid("statement_version_id").notNull(),
  receivable_id: uuid("receivable_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_a84232430b820f1c45_ck", columns: [t.id] }),
  uniqueIndex("p_ff4487718a2e9f3cc7_ix").on(t.public_id),
  uniqueIndex("p_b990ebf5548e68aa9b_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_83ea6ddcabab1f9994_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_8f1f6e3ad1efa111a0_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_9685873e818c1a7661_ix").on(t.record_reference_id),
  index("p_a00c7754f1723270cc_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_484c84b2a0683699f2_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_5b946ce8e6e1fc4116_ix").on(t.data_space_id, t.statement_version_id, t.id),
  index("p_efe8482aec1ac8d823_ix").on(t.data_space_id, t.receivable_id, t.id),
  index("p_fdc189428f859d2f42_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_b46978390883b0650f_ck", sql.raw("reference_kind_key = 'finance.statement_items'")),
  check("p_dad5bad88f14db1849_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_f71991795961df009d_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_9616900e82cc8a629d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_60a6285574024e4908_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_8f6b254e2adb3370d8_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d49fa72a2f54c5df62_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_9de026f089f4504f3f_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_69d8153c68a1c51f9a_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_8d9e183d5dc2b858ff_ck", sql.raw("\"as_of_on\" IS NULL OR isfinite(\"as_of_on\")")),
  check("p_761c21b5ba3fa63c08_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_01566511709b02bc74_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_fc75ba65746d586e2c_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b11c7ba85c71e51d86_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_ec6933ab68ec07e9a8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_bcf5e95cd99459d79b_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_dba4eb7a759532e79b_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_290c2a86f292ab106a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_999e9114deef2c0566_fk","columns":["data_space_id","statement_version_id"],"target":"finance.statement_versions","targetColumns":["data_space_id","id"]},{"name":"p_dfbbc4774b4d01146d_fk","columns":["data_space_id","receivable_id"],"target":"finance.receivable_items","targetColumns":["data_space_id","id"]},{"name":"p_c19636bec43306fe46_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d48b81cac2811f3840_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.statement_items", statementItems);
