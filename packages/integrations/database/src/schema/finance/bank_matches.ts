import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const bankMatches = financeSchema.table("bank_matches", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  matched_amount: numeric("matched_amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  matched_at: timestamp("matched_at", { withTimezone: true, precision: 6, mode: "string" }),
  match_basis: text("match_basis"),
  bank_transaction_id: uuid("bank_transaction_id").notNull(),
  movement_evidence_id: uuid("movement_evidence_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2d8d6cb32cc95ebd7c_ck", columns: [t.id] }),
  uniqueIndex("p_6f4526f288909edcfd_ix").on(t.public_id),
  uniqueIndex("p_41bdc2273bdf571ad0_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_9165942f9c292e7892_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_29abb5f57c462014be_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_384a2b375109d1c616_ix").on(t.record_reference_id),
  index("p_f0fa94737592e91efa_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_9dac29d2559781b672_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_338e2fa69fb8b0b7e8_ix").on(t.data_space_id, t.bank_transaction_id, t.id),
  index("p_4b15fabaaaff852e1b_ix").on(t.data_space_id, t.movement_evidence_id, t.id),
  index("p_49a6c0e73bba63cb8b_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4889ce690fe9eb379d_ck", sql.raw("reference_kind_key = 'finance.bank_matches'")),
  check("p_1dc94e456b0e71a0a8_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_95bfdfc88904e13401_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_2379501c67f2b63b34_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_69669c88cc4ce2403f_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_fd05156eaf06196d5b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ff660f121aa6013576_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_fc89f780bd8e13fe4c_ck", sql.raw("\"matched_amount\" IS NULL OR \"matched_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c3b8fda84dff8bc246_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_4e238d4dd880c61acd_ck", sql.raw("\"matched_at\" IS NULL OR isfinite(\"matched_at\")")),
  check("p_23983f103df60c75e6_ck", sql.raw("\"match_basis\" IS NULL OR btrim(\"match_basis\") <> ''")),
  check("p_4c91dc91f8e596fe90_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c633ea1170c5312875_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_0b80b9ceeaf06bce53_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_bb26e415f2816afbad_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_4f569d591b6ca5a0a5_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d9dfef101fcd450227_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ed382233518f64b165_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_fe25e13b3b88dfb6de_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_629e4b5cdd7bbd60cb_fk","columns":["data_space_id","bank_transaction_id"],"target":"finance.bank_transactions","targetColumns":["data_space_id","id"]},{"name":"p_a05bdcf917309f2a17_fk","columns":["data_space_id","movement_evidence_id"],"target":"finance.movement_evidence","targetColumns":["data_space_id","id"]},{"name":"p_dc5a8dbac44869c3bf_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_47d737bcd14ed21802_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.bank_matches", bankMatches);
