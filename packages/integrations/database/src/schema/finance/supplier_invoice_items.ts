import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const supplierInvoiceItems = financeSchema.table("supplier_invoice_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  billed_quantity: numeric("billed_quantity", { precision: 24, scale: 8 }),
  unit_code: text("unit_code"),
  discrepancy_note: text("discrepancy_note"),
  invoice_id: uuid("invoice_id").notNull(),
  receipt_item_id: uuid("receipt_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  unit_code_version_id: uuid("unit_code_version_id"),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_60c4f4c854609b49e9_ck", columns: [t.id] }),
  uniqueIndex("p_ae1b86dcf1f74af744_ix").on(t.public_id),
  uniqueIndex("p_8100d740718fd19aa0_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_8b48699c3cc8b234e8_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_47936ada5377361971_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_6188a69ca63cdd9e61_ix").on(t.record_reference_id),
  index("p_e51bf65d47ce876f83_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e4380f522528f2686a_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_3bff74c2abd88b4558_ix").on(t.data_space_id, t.invoice_id, t.id),
  index("p_840e48674bf5a45ae5_ix").on(t.data_space_id, t.receipt_item_id, t.id).where(sql.raw("receipt_item_id IS NOT NULL")),
  index("p_7b49fabc777888b6e1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_18beaab4d85c2c4d06_ck", sql.raw("reference_kind_key = 'finance.supplier_invoice_items'")),
  check("p_41fcbaeaf06454ffd1_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_8d9e8ce2d89369329c_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_3f46f9dd314ae1c0c1_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_babaf1dd5e02c95f42_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4538681f4c13ffe90b_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_d498787f5401b30564_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_eed7633b6df9298dc7_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_2cb15144c7618853bb_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_0ac4e79cae1ce21aa0_ck", sql.raw("\"billed_quantity\" IS NULL OR \"billed_quantity\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c0510b9c366e9a44ba_ck", sql.raw("\"unit_code\" IS NULL OR btrim(\"unit_code\") <> ''")),
  check("p_1c217f2ded84dd4f63_ck", sql.raw("\"discrepancy_note\" IS NULL OR btrim(\"discrepancy_note\") <> ''")),
  check("p_4d0f6b5106c71f7718_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_e5259a9617f15c2721_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_f2c4d891e12ebb8537_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_99a89eb6040e9abda8_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_4abd08e54619cfe5ca_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1e99ef60e4a7838134_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_4ed1ecb9c3507547c8_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_977d6e1366deb5d590_fk","columns":["data_space_id","invoice_id"],"target":"finance.supplier_invoices","targetColumns":["data_space_id","id"]},{"name":"p_5143c1951c1cb1bc72_fk","columns":["data_space_id","receipt_item_id"],"target":"supply.goods_receipt_items","targetColumns":["data_space_id","id"]},{"name":"p_ffc836360f5b471b83_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_de2b0a61167c2b636f_fk","columns":["unit_code_version_id","unit_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_400f35d6ccc804137c_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.supplier_invoice_items", supplierInvoiceItems);
