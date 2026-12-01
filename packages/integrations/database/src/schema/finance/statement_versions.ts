import { uuid, text, timestamp, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const statementVersions = financeSchema.table("statement_versions", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  statement_period_from: date("statement_period_from", { mode: "string" }),
  statement_period_until: date("statement_period_until", { mode: "string" }),
  issued_at: timestamp("issued_at", { withTimezone: true, precision: 6, mode: "string" }),
  opening_amount: numeric("opening_amount", { precision: 24, scale: 6 }),
  closing_amount: numeric("closing_amount", { precision: 24, scale: 6 }),
  currency_code: text("currency_code").notNull(),
  recipient_context: text("recipient_context").notNull(),
  patient_record_id: uuid("patient_record_id").notNull(),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_9fecf2d9c4c436374c_ck", columns: [t.id] }),
  uniqueIndex("p_f6703a683d057915d6_ix").on(t.public_id),
  uniqueIndex("p_fbea2dae24dfd70572_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e9ba1993b7c1176bea_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_12e67eeca214818102_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_bea748b32fe4a69717_ix").on(t.record_reference_id),
  index("p_0e278274007d13ad8b_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_183dbae15f9b96ceee_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_af609f06662df885c2_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_713bd82b1e35412bcb_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_78cf3608a01896b332_ix").on(t.data_space_id, t.patient_record_id, t.created_at, t.id),
  check("p_50ef59ac0bb7027ad4_ck", sql.raw("reference_kind_key = 'finance.statement_versions'")),
  check("p_2d50d0bffefbc9be55_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_10fc77823c0e592c00_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_97dda0bcb6474db17f_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_2393d409ad5a67105c_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_233639d29ab0608f80_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_61c24019eef29d4f91_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_d4f68b343cfc4e52a4_ck", sql.raw("\"statement_period_from\" IS NULL OR isfinite(\"statement_period_from\")")),
  check("p_4b89ffbc40e9f65e5b_ck", sql.raw("\"statement_period_until\" IS NULL OR isfinite(\"statement_period_until\")")),
  check("p_defae4a967a483d756_ck", sql.raw("\"issued_at\" IS NULL OR isfinite(\"issued_at\")")),
  check("p_4c7d3a64cc5d1a5876_ck", sql.raw("\"opening_amount\" IS NULL OR \"opening_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_02f3aec92a61bb9406_ck", sql.raw("\"closing_amount\" IS NULL OR \"closing_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_7b2b8486aab2cfa25b_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_78fdfdffe81d6f2033_ck", sql.raw("\"recipient_context\" IS NULL OR btrim(\"recipient_context\") <> ''")),
  check("p_954b36c6e8c0ab3d9b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_6d066e9ad18655fc21_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_ab2a03485c21f3fe28_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_8163b0bca762088a16_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_b6fbc639e7e6875c27_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_47bc40bc60d4e25cc5_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_52294b344dd903aad4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_04d3c35b98500e73a6_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_f6eda2a6c462f60b29_fk","columns":["data_space_id","patient_record_id"],"target":"patient.patient_records","targetColumns":["data_space_id","id"]},{"name":"p_42deed76b9581d1748_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_090141203dfa9b8ee9_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_098b3481f0d3a503f4_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.statement_versions", statementVersions);
