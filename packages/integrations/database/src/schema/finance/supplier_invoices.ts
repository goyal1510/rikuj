import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const supplierInvoices = financeSchema.table("supplier_invoices", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  supplier_invoice_number: text("supplier_invoice_number").notNull(),
  issued_on: date("issued_on", { mode: "string" }),
  due_on: date("due_on", { mode: "string" }),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  supplier_party_id: uuid("supplier_party_id").notNull(),
  goods_receipt_id: uuid("goods_receipt_id"),
  evidence_version_id: uuid("evidence_version_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_5b5e155f767beb7e26_ck", columns: [t.id] }),
  uniqueIndex("p_118359c383f521e221_ix").on(t.public_id),
  uniqueIndex("p_3a3a90c4c72bd54da7_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4ab27518c2e0c9dcf0_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_6c83305af09c1c0628_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_cb48eeca68a69337a6_ix").on(t.record_reference_id),
  index("p_842d2927135995d367_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_2c2a591202fd23fdf3_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_f69722d2fa653f0b27_ix").on(t.data_space_id, t.supplier_party_id, t.id),
  index("p_ea9540a92eabd76ede_ix").on(t.data_space_id, t.goods_receipt_id, t.id).where(sql.raw("goods_receipt_id IS NOT NULL")),
  index("p_b4a2a67380f04f4d8c_ix").on(t.data_space_id, t.evidence_version_id, t.id).where(sql.raw("evidence_version_id IS NOT NULL")),
  index("p_900c99891dcafd15e1_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_4d5a92b75e0fcb0d94_ck", sql.raw("reference_kind_key = 'finance.supplier_invoices'")),
  check("p_0e029d59798f2ea63d_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ee0c08bb9c9e5aa661_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c4988c9a521752768e_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_1aa18c23bfb828ef83_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_4bc73bdc10edea3284_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_66e8be4f86fe665f36_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_374c84bd7276548d0c_ck", sql.raw("\"supplier_invoice_number\" IS NULL OR btrim(\"supplier_invoice_number\") <> ''")),
  check("p_7916176c94d4bb2652_ck", sql.raw("\"issued_on\" IS NULL OR isfinite(\"issued_on\")")),
  check("p_3722cef87552d9ef2c_ck", sql.raw("\"due_on\" IS NULL OR isfinite(\"due_on\")")),
  check("p_82d60d9713b012332e_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_7a441501f1e94348b2_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_2f59de4b52bd13b434_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_f298d7764caf083224_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_2a7da000921dbad815_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_e57a33d6cda52afdb9_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_53374aae0025172bbc_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d24d9d45abf9322a04_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_1a9522512fa6b7dacb_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_22a2f1477abfd346fb_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_edc863d8a7028e3714_fk","columns":["data_space_id","supplier_party_id"],"target":"organisation.parties","targetColumns":["data_space_id","id"]},{"name":"p_a3e8bca7c961690390_fk","columns":["data_space_id","goods_receipt_id"],"target":"supply.goods_receipts","targetColumns":["data_space_id","id"]},{"name":"p_0669301186b493d9ee_fk","columns":["data_space_id","evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_dbe004184caefafd5e_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_c8e7a7f557c4e9606f_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.supplier_invoices", supplierInvoices);
