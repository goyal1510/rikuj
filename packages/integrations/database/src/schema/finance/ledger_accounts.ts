import { uuid, text, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const ledgerAccounts = financeSchema.table("ledger_accounts", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  account_code: text("account_code").notNull(),
  account_name: text("account_name").notNull(),
  account_purpose: text("account_purpose").notNull(),
  currency_policy: text("currency_policy"),
  effective_from: date("effective_from", { mode: "string" }),
  effective_until: date("effective_until", { mode: "string" }),
  authority_period_id: uuid("authority_period_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  account_code_version_id: uuid("account_code_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_17c405b34ed6f4353c_ck", columns: [t.id] }),
  uniqueIndex("p_a211dc02bcd8b25e4e_ix").on(t.public_id),
  uniqueIndex("p_d60b5d26c46945570f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_a061a53b496b86b12a_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_2050a6afbb8c204a81_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_d102a16efa1957ec51_ix").on(t.record_reference_id),
  index("p_755c1b0af02756aa12_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_0ca1dd920822f693d9_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_68003a2e02aae403a4_ix").on(t.data_space_id, t.authority_period_id, t.id),
  index("p_b135501f80478fc2be_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_3d4c4c12de7dba0719_ck", sql.raw("reference_kind_key = 'finance.ledger_accounts'")),
  check("p_319689ae631768c2b9_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_0910afbd8dc5d693b5_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_647a30663cf4863f4d_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_3245b1f86e4a436e14_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_1716f61fc725355fcc_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_f266866dbb34e52084_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_0bd9b56723fa7decaf_ck", sql.raw("\"account_code\" IS NULL OR btrim(\"account_code\") <> ''")),
  check("p_7451fdb90003ba6848_ck", sql.raw("\"account_name\" IS NULL OR btrim(\"account_name\") <> ''")),
  check("p_f474240890ffec44a4_ck", sql.raw("\"account_purpose\" IS NULL OR btrim(\"account_purpose\") <> ''")),
  check("p_dba3d1505fe3ebcd6d_ck", sql.raw("\"currency_policy\" IS NULL OR btrim(\"currency_policy\") <> ''")),
  check("p_3b7b61e550e453fa99_ck", sql.raw("\"effective_from\" IS NULL OR isfinite(\"effective_from\")")),
  check("p_a16f950d1dfb33285b_ck", sql.raw("\"effective_until\" IS NULL OR isfinite(\"effective_until\")")),
  check("p_0ef91adde975898746_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ae2d6a5554e5844f77_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  check("p_6ad99cfc97a00bceab_ck", sql.raw("\"effective_until\" IS NULL OR \"effective_from\" IS NULL OR \"effective_until\" > \"effective_from\"")),
  ...foreignKeys(t, [{"name":"p_f9fb745bd88f2ae337_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_a271aa7dfc5500d485_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_44d61359a976785c2a_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_d5fb00b426a7fcb801_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_ecaa5bc3e31f40c3a4_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_33cfa29b384eb6b284_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_dcc7eab2b23a031b86_fk","columns":["data_space_id","authority_period_id"],"target":"finance.authority_periods","targetColumns":["data_space_id","id"]},{"name":"p_70de569c08c02d1589_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4f127a8f6bb9388c41_fk","columns":["account_code_version_id","account_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_3722a0ee537e06f3f5_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.ledger_accounts", ledgerAccounts);
