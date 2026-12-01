import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const cashHandovers = financeSchema.table("cash_handovers", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  handed_over_at: timestamp("handed_over_at", { withTimezone: true, precision: 6, mode: "string" }),
  accepted_at: timestamp("accepted_at", { withTimezone: true, precision: 6, mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  from_custodian_context: text("from_custodian_context").notNull(),
  to_custodian_context: text("to_custodian_context").notNull(),
  variance_note: text("variance_note"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_2f652e8527e752e65c_ck", columns: [t.id] }),
  uniqueIndex("p_6451324804dde4a7a7_ix").on(t.public_id),
  uniqueIndex("p_632ca29efdd127864e_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_05074e54774f539567_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_4e4dbb840a995ef16f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_794f5e38fec25b7250_ix").on(t.record_reference_id),
  index("p_efc5b1a95e82f32c5d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0d025c57820122fca9_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_b7d5d12e12e7c678c0_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_2e55f6967300d58924_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_5d0c3f9fedf8ff551b_ck", sql.raw("reference_kind_key = 'finance.cash_handovers'")),
  check("p_c8606580e6f0e0c6d9_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_5f600348ae8eaf637e_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_355bfd4db56c59fa16_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_cce6e6aa4a00adbe36_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bbb40dd73cbfb2b1d2_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_3316970f15b0f208f9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_734b1447a5c6f01a23_ck", sql.raw("\"handed_over_at\" IS NULL OR isfinite(\"handed_over_at\")")),
  check("p_3e9682de7e17af68c4_ck", sql.raw("\"accepted_at\" IS NULL OR isfinite(\"accepted_at\")")),
  check("p_f2ec9694252c2ca3f5_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_27fda628b127ad804e_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_64a41ce8f9bf6ed9f1_ck", sql.raw("\"from_custodian_context\" IS NULL OR btrim(\"from_custodian_context\") <> ''")),
  check("p_4fbda4619d3ece35a0_ck", sql.raw("\"to_custodian_context\" IS NULL OR btrim(\"to_custodian_context\") <> ''")),
  check("p_a8ce745c0d34049f96_ck", sql.raw("\"variance_note\" IS NULL OR btrim(\"variance_note\") <> ''")),
  check("p_9446574efffe2b7679_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_655de1c76196f6916a_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_c9c63efca57c9680de_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_fc8c78d6a126830177_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3820062bb3c4b0c1a3_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_6ecfba846b1ec29771_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f6d40e3ab4d61657ff_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_d49785953a109429b4_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_15a4fa9e66baf2e847_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_91a06f8a68cb0b6bff_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f098b8ead48b6953ac_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.cash_handovers", cashHandovers);
