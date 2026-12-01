import { uuid, text, timestamp, date, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const journalEntries = financeSchema.table("journal_entries", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  occurred_at: timestamp("occurred_at", { withTimezone: true, precision: 6, mode: "string" }),
  posting_date: date("posting_date", { mode: "string" }).notNull(),
  journal_purpose: text("journal_purpose").notNull(),
  source_event_key: text("source_event_key").notNull(),
  posting_state: text("posting_state").notNull(),
  authority_period_id: uuid("authority_period_id").notNull(),
  reverses_entry_id: uuid("reverses_entry_id"),
  effect_version_id: uuid("effect_version_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  posting_state_version_id: uuid("posting_state_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_1cb4fcd11bb52a3271_ck", columns: [t.id] }),
  uniqueIndex("p_da4e9f41c2c18c9bca_ix").on(t.public_id),
  uniqueIndex("p_8916887bf482fb5b2f_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_3ceff29cdd7f1bdfc2_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_768baf6b71d8507e8f_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_0fc090edbdda88c0fc_ix").on(t.record_reference_id),
  index("p_e059ee88521048bbe4_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_e29a66cbad900bf2e3_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_6717f38f5250b47af8_ix").on(t.data_space_id, t.reverses_entry_id, t.id).where(sql.raw("reverses_entry_id IS NOT NULL")),
  index("p_d9f6043573d2986162_ix").on(t.data_space_id, t.effect_version_id, t.id),
  index("p_1bd0bf3a29381b36ec_ix").on(t.data_space_id, t.created_at, t.id),
  uniqueIndex("p_644d203ef95c988df3_ix").on(t.data_space_id, t.authority_period_id, t.source_event_key),
  check("p_f345bb6c71424c9faf_ck", sql.raw("reference_kind_key = 'finance.journal_entries'")),
  check("p_b15c93535933ce2aba_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_69c6a6f5ab13a670d2_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_7684158e88871c4502_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_dd0be58532c7f49662_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_36469ba7299a5c6c51_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_4f893b7b5e4a49c893_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_36d93f698a11a83b49_ck", sql.raw("\"occurred_at\" IS NULL OR isfinite(\"occurred_at\")")),
  check("p_5b1c24b249b889e880_ck", sql.raw("\"posting_date\" IS NULL OR isfinite(\"posting_date\")")),
  check("p_db54150fe06b40b590_ck", sql.raw("\"journal_purpose\" IS NULL OR btrim(\"journal_purpose\") <> ''")),
  check("p_92fd7aa2e36c767077_ck", sql.raw("\"source_event_key\" IS NULL OR btrim(\"source_event_key\") <> ''")),
  check("p_cb92dacaf40791e950_ck", sql.raw("\"posting_state\" IS NULL OR btrim(\"posting_state\") <> ''")),
  check("p_992909c174126d48f7_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_ddc33d4ee802d8a6f2_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_94a727a21c995925d1_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_7c0d8c27a291140d1c_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_60ac02a858de8234c4_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_13c03637c5d302e186_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_2c35f0efc11131fa3e_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_db850087f27f596420_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_b2a5140e4b68fbabd4_fk","columns":["data_space_id","authority_period_id"],"target":"finance.authority_periods","targetColumns":["data_space_id","id"]},{"name":"p_0f364b024dbddb3222_fk","columns":["data_space_id","reverses_entry_id"],"target":"finance.journal_entries","targetColumns":["data_space_id","id"]},{"name":"p_64a83ab660367ab2ac_fk","columns":["data_space_id","effect_version_id"],"target":"finance.effect_versions","targetColumns":["data_space_id","id"]},{"name":"p_bb58dffe7a0bca891c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_f044f8dae3e20004c1_fk","columns":["posting_state_version_id","posting_state"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_26b24f1fd721463435_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.journal_entries", journalEntries);
