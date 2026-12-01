import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const paymentPlanInstalments = financeSchema.table("payment_plan_instalments", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  due_on: date("due_on", { mode: "string" }).notNull(),
  intended_amount: numeric("intended_amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  scheduled_state: text("scheduled_state"),
  plan_version_id: uuid("plan_version_id").notNull(),
  allocation_id: uuid("allocation_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  scheduled_state_version_id: uuid("scheduled_state_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_7787d521a0a81a7221_ck", columns: [t.id] }),
  uniqueIndex("p_d31d3b8f9c2958459c_ix").on(t.public_id),
  uniqueIndex("p_aa73ee4d021e2ac03e_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_fae2505525f0ddbd7d_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2a81bb94daf142d7b3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0efcb155071ff356d2_ix").on(t.record_reference_id),
  index("p_6aa17707b9b3a1192a_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_f110ba1857bc8da4e1_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_74f1f2494ffedd1fdc_ix").on(t.data_space_id, t.plan_version_id, t.id),
  index("p_d9de7bac90f20eecb1_ix").on(t.data_space_id, t.allocation_id, t.id).where(sql.raw("allocation_id IS NOT NULL")),
  index("p_2a2183384c1f2301f7_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_67c7877222376ed15a_ck", sql.raw("reference_kind_key = 'finance.payment_plan_instalments'")),
  check("p_25acc521a4bfcacba8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_3fe336cf9c19da2306_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2220e00fd3786b4e4c_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6c5825f4459515f09a_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_0ce1a1fc15f0a71b8c_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b6b6b06246da96072a_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d139413d2548388561_ck", sql.raw("\"due_on\" IS NULL OR isfinite(\"due_on\")")),
  check("p_9c305d871cbf222751_ck", sql.raw("\"intended_amount\" IS NULL OR \"intended_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_75d2e6f7af220e0de7_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_968e916bc1401da72d_ck", sql.raw("\"scheduled_state\" IS NULL OR btrim(\"scheduled_state\") <> ''")),
  check("p_e215c6b3a60281073a_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_657cacddbfbf6a3bbb_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_b89f0e4d680acbd14f_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c3011cf0bb58d5a9bb_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_425be2b66442f8957b_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_417c5049fcd7362888_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_8298d5986737be3a31_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_679cf8840b03d3d8dd_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_25b9e51b04090f1b93_fk","columns":["data_space_id","plan_version_id"],"target":"finance.payment_plan_versions","targetColumns":["data_space_id","id"]},{"name":"p_ee17c1e071d08ccd15_fk","columns":["data_space_id","allocation_id"],"target":"finance.payment_allocations","targetColumns":["data_space_id","id"]},{"name":"p_5d2bb2437c45929153_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_1cd58ebc6ba49d9f95_fk","columns":["scheduled_state_version_id","scheduled_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_daa4f75932f074bfb9_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.payment_plan_instalments", paymentPlanInstalments);
