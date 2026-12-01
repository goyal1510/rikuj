import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const sourceBalanceSnapshots = financeSchema.table("source_balance_snapshots", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  source_reference: text("source_reference").notNull(),
  as_of_at: timestamp("as_of_at", { withTimezone: true, precision: 6, mode: "string" }),
  balance_amount: numeric("balance_amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  responsibility_context: text("responsibility_context"),
  verification_basis: text("verification_basis"),
  authority_period_id: uuid("authority_period_id").notNull(),
  bill_id: uuid("bill_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_d947731094e4355b8c_ck", columns: [t.id] }),
  uniqueIndex("p_a3721bf04476f3ad95_ix").on(t.public_id),
  uniqueIndex("p_875e05f1c3e10030e3_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_e1fc67ffb22270eab7_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_da62e69e2154052a61_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_71dab2e8b01abd2553_ix").on(t.record_reference_id),
  index("p_8ed0f12e6d4081c236_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_313c8fbc8e7d7b981b_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_365ec22aa892cb53c6_ix").on(t.data_space_id, t.authority_period_id, t.id),
  index("p_d8b010282bc8d0d662_ix").on(t.data_space_id, t.bill_id, t.id).where(sql.raw("bill_id IS NOT NULL")),
  index("p_aec80c7205920b5448_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_2f6046463f33cdfbbd_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_7ac2029b9c214df318_ck", sql.raw("reference_kind_key = 'finance.source_balance_snapshots'")),
  check("p_af7882e15beba8ecc2_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_29883fa6a4aa727cd7_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d6cc23ebee567aded4_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_8d9d3d8780a41af0d0_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_f44877a76b0c87afab_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_2f076e2900abbbd34e_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_2536239a8fe7d51ceb_ck", sql.raw("\"source_reference\" IS NULL OR btrim(\"source_reference\") <> ''")),
  check("p_94c697761adcb04468_ck", sql.raw("\"as_of_at\" IS NULL OR isfinite(\"as_of_at\")")),
  check("p_1fab192be9624ecdc4_ck", sql.raw("\"balance_amount\" IS NULL OR \"balance_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_e3e0b612177a1d59da_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_27d09ff929d2d3fb62_ck", sql.raw("\"responsibility_context\" IS NULL OR btrim(\"responsibility_context\") <> ''")),
  check("p_a1488e86d12c699d66_ck", sql.raw("\"verification_basis\" IS NULL OR btrim(\"verification_basis\") <> ''")),
  check("p_155a6fc73caee9eb70_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_3aada5c4cce696c63d_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_8bd5fbce36416830b8_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_6a13d303ee9fb1ae83_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a6cdb606ea584f1e6c_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_57b421d49ee524f982_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f7585a753ff3840745_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9bf0c54e5f81210f81_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_a8e8be7e713317beaf_fk","columns":["data_space_id","authority_period_id"],"target":"finance.authority_periods","targetColumns":["data_space_id","id"]},{"name":"p_c079fa4bf4f2c9b7dc_fk","columns":["data_space_id","bill_id"],"target":"finance.bills","targetColumns":["data_space_id","id"]},{"name":"p_cebd71ccd8f89d21b5_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_9f2f132f0e37017e40_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_9d9cbb5270c9dbfeb8_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.source_balance_snapshots", sourceBalanceSnapshots);
