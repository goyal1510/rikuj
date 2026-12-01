import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const allocationCorrections = financeSchema.table("allocation_corrections", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  correction_kind: text("correction_kind").notNull(),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  corrected_at: timestamp("corrected_at", { withTimezone: true, precision: 6, mode: "string" }),
  reason_text: text("reason_text"),
  original_allocation_id: uuid("original_allocation_id").notNull(),
  replacement_allocation_id: uuid("replacement_allocation_id"),
  effect_version_id: uuid("effect_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  correction_kind_version_id: uuid("correction_kind_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_96f9b53c0065298805_ck", columns: [t.id] }),
  uniqueIndex("p_dc1b723b1cd1170d7d_ix").on(t.public_id),
  uniqueIndex("p_00d07f14cf81e7b9d9_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4c6f229c978d6601cd_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_cded90626dada9743b_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d4e5ac2ae0ab24b3f0_ix").on(t.record_reference_id),
  index("p_3c109299f739d549a7_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_8648391a134af1e298_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_9234054ced31dbd316_ix").on(t.data_space_id, t.original_allocation_id, t.id),
  index("p_49e9f92bbc86ec261f_ix").on(t.data_space_id, t.replacement_allocation_id, t.id).where(sql.raw("replacement_allocation_id IS NOT NULL")),
  index("p_017a27bd88b0f0e145_ix").on(t.data_space_id, t.effect_version_id, t.id),
  index("p_13e0ebc3a6e8325124_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_482d15cf92d1985184_ck", sql.raw("reference_kind_key = 'finance.allocation_corrections'")),
  check("p_20fb3b2130358b77fd_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8040cd8084e4b56dae_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2f45be142568aaab1a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_9dac64722a14c64fe8_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b7eb5f011d726acbbb_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_6004ceee30b068fcb1_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2a17d160b4f01438c0_ck", sql.raw("\"correction_kind\" IS NULL OR btrim(\"correction_kind\") <> ''")),
  check("p_ac96b0114694b6ad7d_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_b5dbc2a5220599d6ac_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_23f1cf5d2debe8916a_ck", sql.raw("\"corrected_at\" IS NULL OR isfinite(\"corrected_at\")")),
  check("p_f33b3b8952a551d27d_ck", sql.raw("\"reason_text\" IS NULL OR btrim(\"reason_text\") <> ''")),
  check("p_3d990c5aaed8ade9a7_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6c2e9a5871b531f8d6_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_47a82de0d392db4928_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a829a7c577f882d973_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8f5f57a4358cb110b8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_f99c3ebb3ee2a3fc50_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_c08d0057ba41a96965_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_34e3edd8fa00cbab66_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_0ecffe7f2626e92324_fk","columns":["data_space_id","original_allocation_id"],"target":"finance.payment_allocations","targetColumns":["data_space_id","id"]},{"name":"p_cbaf03680c7a0f26fc_fk","columns":["data_space_id","replacement_allocation_id"],"target":"finance.payment_allocations","targetColumns":["data_space_id","id"]},{"name":"p_f298effb400e6e8ac7_fk","columns":["data_space_id","effect_version_id"],"target":"finance.effect_versions","targetColumns":["data_space_id","id"]},{"name":"p_d2cfb3bc53a7eccb68_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_790d327debd50ed330_fk","columns":["correction_kind_version_id","correction_kind"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_7c4033bd03748fb7d0_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.allocation_corrections", allocationCorrections);
