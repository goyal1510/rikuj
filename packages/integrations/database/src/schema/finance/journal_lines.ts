import { uuid, text, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const journalLines = financeSchema.table("journal_lines", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  line_side: text("line_side").notNull(),
  amount: numeric("amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  functional_amount: numeric("functional_amount", { precision: 24, scale: 6 }),
  conversion_basis: text("conversion_basis"),
  journal_entry_id: uuid("journal_entry_id").notNull(),
  account_id: uuid("account_id").notNull(),
  responsibility_id: uuid("responsibility_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  line_side_version_id: uuid("line_side_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_8ff09ef5e3f48ecbcf_ck", columns: [t.id] }),
  uniqueIndex("p_ddf32697f16066764b_ix").on(t.public_id),
  uniqueIndex("p_1985719090ee2d7f44_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_4026d473cc58a37c72_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_25f173b787377aa0dc_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_2a21a488e83fd5c354_ix").on(t.record_reference_id),
  index("p_77396a05fc10912f3b_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_dfddbd4ba7675e1bb8_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_ebbb84d662d1583016_ix").on(t.data_space_id, t.journal_entry_id, t.id),
  index("p_7f4e7852e7c979edc2_ix").on(t.data_space_id, t.account_id, t.id),
  index("p_ae7da04df1a04f537d_ix").on(t.data_space_id, t.responsibility_id, t.id).where(sql.raw("responsibility_id IS NOT NULL")),
  index("p_2223a5eda7b99b4898_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_2ce07ab9f96b2bdb9a_ck", sql.raw("reference_kind_key = 'finance.journal_lines'")),
  check("p_0b1050386bd2e2d8c6_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_ec11ca0a95c654d34a_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_c78d792341fb6fde4a_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_10b8945aa32e6fdde2_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_b78af18f64d71be6f1_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_c55dd9fce4d1772ae7_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_88a50f8b0405f235f7_ck", sql.raw("\"line_side\" IS NULL OR btrim(\"line_side\") <> ''")),
  check("p_c07ec941bcc5839abf_ck", sql.raw("\"amount\" IS NULL OR \"amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_c6c18c02b67603b174_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_e5a6670d659feecdcf_ck", sql.raw("\"functional_amount\" IS NULL OR \"functional_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_0d24245b8a87e82278_ck", sql.raw("\"conversion_basis\" IS NULL OR btrim(\"conversion_basis\") <> ''")),
  check("p_28bfb388e9b33206f5_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_40ba1e0bcdb04561d6_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_54b4e38aec06f1b4f2_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c9f42748e1e946a16e_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_337c70126dfbbeec13_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_908cbfa495bfbacc18_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_5e1f1553f252349930_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_803096e0a23f3492ec_fk","columns":["data_space_id","journal_entry_id"],"target":"finance.journal_entries","targetColumns":["data_space_id","id"]},{"name":"p_58c24fded834773986_fk","columns":["data_space_id","account_id"],"target":"finance.ledger_accounts","targetColumns":["data_space_id","id"]},{"name":"p_8de756029b934eeafe_fk","columns":["data_space_id","responsibility_id"],"target":"finance.responsibility_portions","targetColumns":["data_space_id","id"]},{"name":"p_7ea56f83134815a82f_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_56d34f4e206c314144_fk","columns":["line_side_version_id","line_side"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_8765c99bafdc676c39_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.journal_lines", journalLines);
