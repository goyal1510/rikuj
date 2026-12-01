import { uuid, text, date, numeric, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { financeSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const receivableItems = financeSchema.table("receivable_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  responsible_branch: text("responsible_branch").notNull(),
  opening_amount: numeric("opening_amount", { precision: 24, scale: 6 }),
  outstanding_amount: numeric("outstanding_amount", { precision: 24, scale: 6 }).notNull(),
  currency_code: text("currency_code").notNull(),
  aging_basis_date: date("aging_basis_date", { mode: "string" }).notNull(),
  next_action_context: text("next_action_context"),
  responsibility_id: uuid("responsibility_id").notNull(),
  work_item_id: uuid("work_item_id"),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  responsible_branch_version_id: uuid("responsible_branch_version_id").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
  source_timing_text: text("source_timing_text"),
}, t => [
  primaryKey({ name: "p_84ade3b7d31d2bdb75_ck", columns: [t.id] }),
  uniqueIndex("p_390aceb530741f9fcd_ix").on(t.public_id),
  uniqueIndex("p_e9a3c058f49ec38675_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_5c46308f3501f68431_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_900d9fe1c5b2d65161_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_1446110c39522a627d_ix").on(t.record_reference_id),
  index("p_7898c8a5b60d9c542d_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_5d82e83df92d3c9369_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_177fad1a6f884482e6_ix").on(t.data_space_id, t.responsibility_id, t.id),
  index("p_3e7eb26c7379e3570b_ix").on(t.data_space_id, t.work_item_id, t.id).where(sql.raw("work_item_id IS NOT NULL")),
  index("p_978d87a2cda704136a_ix").on(t.data_space_id, t.created_at, t.id),
  index("p_00ca2b38ca1394b53c_ix").on(t.data_space_id, t.responsible_branch, t.aging_basis_date, t.id),
  check("p_ef8b16cb408f70bac5_ck", sql.raw("reference_kind_key = 'finance.receivable_items'")),
  check("p_c7c5551ab9b7f9e79c_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_fb67b3b0414a7db1b4_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_a296b3b14f74a9d115_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_6b5d24bc67d6b4bfac_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_ad59a40662a4562565_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_1ced537ff17424db52_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_4f406a8b204f76b196_ck", sql.raw("\"responsible_branch\" IS NULL OR btrim(\"responsible_branch\") <> ''")),
  check("p_7760bba86fd1474bd7_ck", sql.raw("\"opening_amount\" IS NULL OR \"opening_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_f57e04c581a68aa13f_ck", sql.raw("\"outstanding_amount\" IS NULL OR \"outstanding_amount\" NOT IN ('NaN'::numeric, 'Infinity'::numeric, '-Infinity'::numeric)")),
  check("p_4cdb88dc2a3be01ad3_ck", sql.raw("\"currency_code\" IS NULL OR btrim(\"currency_code\") <> ''")),
  check("p_d47243d86f950a52c5_ck", sql.raw("\"aging_basis_date\" IS NULL OR isfinite(\"aging_basis_date\")")),
  check("p_a38bbb0e13e3d417b5_ck", sql.raw("\"next_action_context\" IS NULL OR btrim(\"next_action_context\") <> ''")),
  check("p_ece3f0b4b4e59a3c10_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  check("p_c11ec542b9b03970b7_ck", sql.raw("\"source_timing_text\" IS NULL OR btrim(\"source_timing_text\") <> ''")),
  ...foreignKeys(t, [{"name":"p_69b237d04e9bfa1851_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_9cffce7be53c0d4114_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_c8140ef98099fd6854_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_c3d811db3b1c5ced37_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_add1432e3e7337aaee_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_adea21fc2c918708db_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_e7634053fb40dcb41d_fk","columns":["data_space_id","responsibility_id"],"target":"finance.responsibility_portions","targetColumns":["data_space_id","id"]},{"name":"p_e3eafe2b331a26b2a9_fk","columns":["data_space_id","work_item_id"],"target":"coordination.work_items","targetColumns":["data_space_id","id"]},{"name":"p_e37362dd98b492fc3c_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4b4e5d52fef5ba6e13_fk","columns":["responsible_branch_version_id","responsible_branch"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]},{"name":"p_e5092d97b82be9f6ab_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("finance.receivable_items", receivableItems);
