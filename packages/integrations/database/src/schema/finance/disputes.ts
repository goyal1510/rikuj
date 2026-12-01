import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const disputes = financeSchema.table("disputes", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  raised_at: timestamp("raised_at", { withTimezone: true, precision: 6, mode: "string" }),
  disputed_amount: numeric("disputed_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code"),
  dispute_reason: text("dispute_reason").notNull(),
  decision_context: text("decision_context"),
  resolved_at: timestamp("resolved_at", { withTimezone: true, precision: 6, mode: "string" }),
  responsibility_id: uuid("responsibility_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_81e8788228eeea8596_ck", columns: [t.id] }),
  uniqueIndex("p_68580a72ca8ca1bb49_ix").on(t.public_id),
  uniqueIndex("p_7e4bbe045ee41961ba_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_f8a9aa604d18673247_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_c6ea8449efe129de1e_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_5eca2b6a6fbf7af927_ix").on(t.record_reference_id),
  index("p_7df0da63c8884c8096_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_027885adaf3a2c5c24_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_0527d8f5bcde9d95fe_ix").on(t.data_space_id, t.responsibility_id, t.id),
  index("p_21047f74a3a3192251_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_7316a9a46ac79bcef5_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_937b335d96517d4a3d_ck", sql.raw("reference_kind_key = 'finance.disputes'")),
  check("p_95a764869aff589b61_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_6154352bb2fa485476_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c94c6d6af16d8703a7_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2b3a04c6cfaaade11f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_69caeb32c043df322d_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f00b4935ffd8e4eed5_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_b4b967e87d3e1a45e8_ck", sql.raw("\"raised_at\" IS NULL OR isfinite(\"raised_at\")")),
  check("p_8f3a610dc6be06d5fc_ck", sql.raw("\"disputed_amount\" IS NULL OR \"disputed_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_01753e60f2730ffddc_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_f18d9ee695fe913719_ck", sql.raw("\"dispute_reason\" IS NULL OR btrim(\"dispute_reason\") <> ''")),
  check("p_c88a9a345acf21637d_ck", sql.raw("\"decision_context\" IS NULL OR btrim(\"decision_context\") <> ''")),
  check("p_ea5053f0f107aedc85_ck", sql.raw("\"resolved_at\" IS NULL OR isfinite(\"resolved_at\")")),
  check("p_f2fe1675ce568e4c33_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_d1db8aac52e7ecd2fb_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ba3a6b52aedec3a925_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b329ddeb22d141b4f8_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c51b1352fe8b13d339_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c1a04c00b514fe0a99_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_a0e426c05cc6ca46be_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4f075dfed8e8d83de3_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b4d6e10b873138920d_fk","columns":["data_space_id","responsibility_id"],"target":"finance.responsibility_portions","targetColumns":["data_space_id","id"]},{"name":"p_8972b7a3342b0f5834_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_f1d4ebf3153b01f9ee_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_d6f64f717c7bb6e412_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.disputes", disputes);
