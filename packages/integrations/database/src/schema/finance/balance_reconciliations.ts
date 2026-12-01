import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const balanceReconciliations = financeSchema.table("balance_reconciliations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  compared_at: timestamp("compared_at", { withTimezone: true, precision: 6, mode: "string" }),
  source_amount: numeric("source_amount", { precision: 24, scale: 6 }),
  local_amount: numeric("local_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code").notNull(),
  difference_amount: numeric("difference_amount", { precision: 24, scale: 6 }),
  timing_basis: text("timing_basis"),
  resolution_context: text("resolution_context"),
  snapshot_id: uuid("snapshot_id").notNull(),
  authority_period_id: uuid("authority_period_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_178a585e45943bf273_ck", columns: [t.id] }),
  uniqueIndex("p_0253120eca5ff91529_ix").on(t.public_id),
  uniqueIndex("p_608a3cedb77a30613f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_bc4c965340e587b600_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_433d1477d119917af3_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_81b94caaf94e698398_ix").on(t.record_reference_id),
  index("p_3aa9143f85638b66f3_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_966ab64d0751bedf7b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_78b02bff8cfea71420_ix").on(t.data_space_id, t.snapshot_id, t.id),
  index("p_ee7e2a31ddfe848650_ix").on(t.data_space_id, t.authority_period_id, t.id),
  index("p_6c82a0c0bf745c523f_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_0be07042a9ed2082cc_ck", sql.raw("reference_kind_key = 'finance.balance_reconciliations'")),
  check("p_8aaa03849919be9ab8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ae6f95f6a20a7669c1_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_5e2013f71771b30271_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_59faeb17f242225476_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4bb33ef3837c1f1172_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_5b4fb7a007bbdb72a7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_95f6baad5400750ac4_ck", sql.raw("\"compared_at\" IS NULL OR isfinite(\"compared_at\")")),
  check("p_be33d96f5845821b65_ck", sql.raw("\"source_amount\" IS NULL OR \"source_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_210ea5733d0a7518d6_ck", sql.raw("\"local_amount\" IS NULL OR \"local_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_d413e672ed990500af_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_15702f8d652dcdb68f_ck", sql.raw("\"difference_amount\" IS NULL OR \"difference_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_09208a1f1a6f98dc5d_ck", sql.raw("\"timing_basis\" IS NULL OR btrim(\"timing_basis\") <> ''")),
  check("p_6bf4cfbd14a56e2a6e_ck", sql.raw("\"resolution_context\" IS NULL OR btrim(\"resolution_context\") <> ''")),
  check("p_6415d0cc679865b384_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_13f2093e4bb859d013_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_6889b6c3aa0197caa4_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_d75ae94c302fb68fae_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6f018f57deaf144b5f_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_63dbe2db7fe50d9b12_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_0f83b6b48ae5f5188d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_e61f0aabf06e9dc8c0_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_de05ae112cb09e9e93_fk","columns":["data_space_id","snapshot_id"],"target":"finance.source_balance_snapshots","targetColumns":["data_space_id","id"]},{"name":"p_89dc60664066e96087_fk","columns":["data_space_id","authority_period_id"],"target":"finance.authority_periods","targetColumns":["data_space_id","id"]},{"name":"p_fa899a133f3da5d96a_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_83c75e27962fcb08ed_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.balance_reconciliations", balanceReconciliations);
