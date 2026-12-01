import { uuid, text, timestamp, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { commercialSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const companyPaymentAllocations = commercialSchema.table("company_payment_allocations", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  allocated_at: timestamp("allocated_at", { withTimezone: true, precision: 6, mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  allocation_basis: text("allocation_basis"),
  invoice_id: uuid("invoice_id").notNull(),
  movement_evidence_id: uuid("movement_evidence_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  authority_period_id: uuid("authority_period_id"),
  source_event_key: text("source_event_key"),
  journal_entry_id: uuid("journal_entry_id"),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_690a9fed976c86e7a1_ck", columns: [t.id] }),
  uniqueIndex("p_a127d20aeed95e0661_ix").on(t.public_id),
  uniqueIndex("p_e9147fa7b440d43723_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_afc6f3971998b1f951_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_075a7b0a5c62bfa175_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_47a19cb23b5ffe6dae_ix").on(t.record_reference_id),
  index("p_b217901a93eae56ccc_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_dce1124b807494f870_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_58ccf4b23adccfc54e_ix").on(t.data_space_id, t.invoice_id, t.id),
  index("p_80fe1107fe063d844b_ix").on(t.data_space_id, t.movement_evidence_id, t.id),
  index("p_7ea28ea8ad02b0ed12_ix").on(t.data_space_id, t.authority_period_id, t.id).where(sql.raw("authority_period_id IS NOT NULL")),
  index("p_97c9cff7a018cf1cfd_ix").on(t.data_space_id, t.journal_entry_id, t.id).where(sql.raw("journal_entry_id IS NOT NULL")),
  index("p_ce4986089e8e621c71_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_df7af71f717b67c9eb_ck", sql.raw("reference_kind_key = 'commercial.company_payment_allocations'")),
  check("p_f623976bb0a4c88f48_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0d95861fbd2f337486_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_ebba92791ab349efd3_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6b74b283c42d42dfed_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_bc5cf4c01e79a8afdc_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_b23544eb327b945274_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_e41ef458b4262f41be_ck", sql.raw("\"allocated_at\" IS NULL OR isfinite(\"allocated_at\")")),
  check("p_fb292684a37e7a56de_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_800fb96fd07831a9b5_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_66fe64e479c9914cb8_ck", sql.raw("\"allocation_basis\" IS NULL OR btrim(\"allocation_basis\") <> ''")),
  check("p_4aa2718df22c8d7575_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_e75a131719cf3319bd_ck", sql.raw("\"source_event_key\" IS NULL OR btrim(\"source_event_key\") <> ''")),
  check("p_d76c745008b2bfa29e_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_9fd5bc764aa850a912_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_509af2c7df32ef85bd_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_3006dafd6530d7cfde_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_9e234f91cf87dbfcf0_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_f72f8947324734956d_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_aadd88d8d71bc3ef1d_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_35d021d8a3d0dc2923_fk","columns":["data_space_id","invoice_id"],"target":"commercial.company_invoice_versions","targetColumns":["data_space_id","id"]},{"name":"p_dd47e7f7490d2ae2ae_fk","columns":["data_space_id","movement_evidence_id"],"target":"finance.movement_evidence","targetColumns":["data_space_id","id"]},{"name":"p_1ba3206a99845ddfc2_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_fcde29dfb3b78fed88_fk","columns":["data_space_id","authority_period_id"],"target":"finance.authority_periods","targetColumns":["data_space_id","id"]},{"name":"p_d9122bc639ffdcbeff_fk","columns":["data_space_id","journal_entry_id"],"target":"finance.journal_entries","targetColumns":["data_space_id","id"]},{"name":"p_262a8ea98be8910ddb_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("commercial.company_payment_allocations", companyPaymentAllocations);
