import { uuid, text, index, uniqueIndex, primaryKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { clinicalSchema } from "../namespaces.ts";
import { foreignKeys, registerTable } from "../foreign-keys.ts";
import { commonColumns } from "../common.ts";

export const medicineReconciliationItems = clinicalSchema.table("medicine_reconciliation_items", {
  ...commonColumns(),
  data_space_id: uuid("data_space_id").notNull(),
  record_origin_code: text("record_origin_code").notNull(),
  source_evidence_version_id: uuid("source_evidence_version_id"),
  source_issuer_label: text("source_issuer_label"),
  source_record_ref: text("source_record_ref"),
  logical_operation_id: uuid("logical_operation_id"),
  reconciliation_disposition: text("reconciliation_disposition").notNull(),
  clarification_note: text("clarification_note"),
  reconciliation_id: uuid("reconciliation_id").notNull(),
  statement_id: uuid("statement_id").notNull(),
  record_reference_id: uuid("record_reference_id").notNull(),
  reference_kind_key: text("reference_kind_key").notNull(),
  record_origin_code_version_id: uuid("record_origin_code_version_id").notNull(),
}, t => [
  primaryKey({ name: "p_55342f3a0f13bad883_ck", columns: [t.id] }),
  uniqueIndex("p_58d7aad3428140706c_ix").on(t.public_id),
  uniqueIndex("p_e1304c1cc1d8fbbd50_ix").on(t.identifier_namespace_id, t.public_sequence),
  uniqueIndex("p_6b6db807c62206ec61_ix").on(t.data_space_id, t.id),
  uniqueIndex("p_efeb0537fc851e30d5_ix").on(t.record_reference_id, t.reference_kind_key),
  uniqueIndex("p_bfb693d12358fcfa77_ix").on(t.record_reference_id),
  index("p_d929460c37f2d1ae36_ix").on(t.data_space_id, t.source_evidence_version_id, t.id).where(sql.raw("source_evidence_version_id IS NOT NULL")),
  index("p_ccabe216d08ea683ff_ix").on(t.data_space_id, t.logical_operation_id, t.id).where(sql.raw("logical_operation_id IS NOT NULL")),
  index("p_148a335305d9a8b53b_ix").on(t.data_space_id, t.reconciliation_id, t.id),
  index("p_da568dfd08230c82a4_ix").on(t.data_space_id, t.statement_id, t.id),
  index("p_128bed13b108d53a20_ix").on(t.data_space_id, t.created_at, t.id),
  check("p_fa36572cf1629d6192_ck", sql.raw("reference_kind_key = 'clinical.medicine_reconciliation_items'")),
  check("p_2cd42aac591c71d397_ck", sql.raw("\"created_at\" IS NULL OR isfinite(\"created_at\")")),
  check("p_c9ea4dcb8bba803570_ck", sql.raw("\"updated_at\" IS NULL OR isfinite(\"updated_at\")")),
  check("p_d78086fbda43380c54_ck", sql.raw("\"public_id\" IS NULL OR btrim(\"public_id\") <> ''")),
  check("p_b04feb673ac465f2e6_ck", sql.raw("\"record_origin_code\" IS NULL OR btrim(\"record_origin_code\") <> ''")),
  check("p_33bf838e83b0d89479_ck", sql.raw("\"source_issuer_label\" IS NULL OR btrim(\"source_issuer_label\") <> ''")),
  check("p_ed4a57c89efdd992e9_ck", sql.raw("\"source_record_ref\" IS NULL OR btrim(\"source_record_ref\") <> ''")),
  check("p_40c12381477b1c1901_ck", sql.raw("\"reconciliation_disposition\" IS NULL OR btrim(\"reconciliation_disposition\") <> ''")),
  check("p_81557e5ec98da8bdff_ck", sql.raw("\"clarification_note\" IS NULL OR btrim(\"clarification_note\") <> ''")),
  check("p_4be21fdc1bf881ce1b_ck", sql.raw("\"reference_kind_key\" IS NULL OR btrim(\"reference_kind_key\") <> ''")),
  ...foreignKeys(t, [{"name":"p_446c2cbed025f186fc_fk","columns":["created_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_629dd5a4c77e118ca1_fk","columns":["updated_by"],"target":"iam.actors","targetColumns":["id"]},{"name":"p_38afb9177914443418_fk","columns":["identifier_namespace_id"],"target":"platform.identifier_namespaces","targetColumns":["id"]},{"name":"p_25ff69c7c89d0dbdd7_fk","columns":["data_space_id"],"target":"platform.data_spaces","targetColumns":["id"]},{"name":"p_b09458708a028c97a9_fk","columns":["data_space_id","source_evidence_version_id"],"target":"records.evidence_versions","targetColumns":["data_space_id","id"]},{"name":"p_24e5df7728fc28342a_fk","columns":["logical_operation_id"],"target":"platform.logical_operations","targetColumns":["id"]},{"name":"p_25b8fbc1345dcdcfeb_fk","columns":["data_space_id","reconciliation_id"],"target":"clinical.medicine_reconciliations","targetColumns":["data_space_id","id"]},{"name":"p_d6cc4ea94337fc7a44_fk","columns":["data_space_id","statement_id"],"target":"clinical.medicine_use_statements","targetColumns":["data_space_id","id"]},{"name":"p_eb2952c00fefe5b022_fk","columns":["record_reference_id","reference_kind_key"],"target":"platform.record_references","targetColumns":["id","target_kind_key"]},{"name":"p_4154a5ed84a987a8ae_fk","columns":["record_origin_code_version_id","record_origin_code"],"target":"reference.code_values","targetColumns":["code_set_version_id","code"]}])
]).enableRLS();
registerTable("clinical.medicine_reconciliation_items", medicineReconciliationItems);
